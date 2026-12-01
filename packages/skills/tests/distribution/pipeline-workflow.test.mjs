import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'yaml'

/**
 * 从仓库的现行入口读取 Actions 配置。
 * @param {string} name 工作流文件名，不含扩展名。
 * @returns {object} 实际工作流声明。
 */
function readWorkflow(name) {
  return parse(readFileSync(new URL(`../../../../.github/workflows/${name}.yml`, import.meta.url), 'utf8'))
}

/**
 * 构造 YAML 中保留原样的 GitHub Actions 表达式。
 * @param {string} source 表达式正文。
 * @returns {string} 包含外层标记的表达式。
 */
function actionsExpression(source) {
  return `\${{ ${source} }}`
}

test('测试环境入口沿同次提交执行测试、构建、定版和上传', () => {
  /**
   * 承接推送和复用调用的新发布流水线。
   */
  const release = readWorkflow('skills-pipeline-release')
  /**
   * 已退役的发布入口和测试配置应从工作流目录移除。
   */
  const retired = readdirSync(new URL('../../../../.github/workflows/', import.meta.url))
    .filter(name => name.startsWith('skills-deploy-') || name === 'skills-test.yml')
  /**
   * 发布链的四个可复用作业。
   */
  const { test: gate, build, 'prepare-release': prepare, upload } = release.jobs

  assert.deepEqual(release.on.push.branches, ['feature/init'])
  assert.ok(release.on.workflow_call)
  assert.deepEqual(retired, [])
  assert.equal(release.concurrency.queue, 'max')
  assert.match(gate.if, /!github\.event\.deleted/u)
  assert.equal(gate.uses, './.github/workflows/skills-job-test.yml')
  assert.equal(gate.with.sourceRevision, actionsExpression('github.sha'))
  assert.equal(build.needs, 'test')
  assert.equal(build.uses, './.github/workflows/skills-job-build.yml')
  assert.match(build.if, /needs\.test\.outputs\.passed == 'true'/u)
  assert.match(build.if, /needs\.test\.outputs\.sourceRevision == github\.sha/u)
  assert.equal(build.with.sourceRevision, actionsExpression('needs.test.outputs.sourceRevision'))
  assert.equal(prepare.needs, 'build')
  assert.match(prepare.if, /needs\.build\.outputs\.sourceRevision == github\.sha/u)
  assert.equal(prepare.uses, './.github/workflows/skills-job-prepare-release.yml')
  assert.equal(upload.needs, 'prepare-release')
  assert.match(upload.if, /github\.run_attempt == 1/u)
  assert.equal(upload.uses, './.github/workflows/skills-job-upload.yml')
  assert.equal(upload.with.versionJson, actionsExpression('needs.prepare-release.outputs.versionJson'))
})

test('构建 job 检出指定提交并在同次构建完成后上传 dist', () => {
  /**
   * 供新发布链复用的构建工作流及其作业。
   */
  const workflow = readWorkflow('skills-job-build')
  /**
   * 检出与制品上传在同一个作业，提交通过两层输出交接。
   */
  const build = workflow.jobs.build
  /**
   * 实际检出步骤必须采用调用方提供的提交。
   */
  const checkout = build.steps[0]
  /**
   * Artifact 保存同次构建的完整产物目录。
   */
  const artifact = build.steps.at(-1)

  assert.deepEqual(workflow.permissions, { contents: 'read' })
  assert.equal(workflow.on.workflow_call.inputs.sourceRevision.required, true)
  assert.match(checkout.uses, /^actions\/checkout@/u)
  assert.equal(checkout.with.ref, actionsExpression('inputs.sourceRevision'))
  assert.equal(checkout.with['persist-credentials'], false)
  assert.equal(build.outputs.sourceRevision, actionsExpression('steps.checkout.outputs.commit'))
  assert.equal(workflow.on.workflow_call.outputs.sourceRevision.value, actionsExpression('jobs.build.outputs.sourceRevision'))
  assert.ok(build.steps.some(step => step.with?.name === 'skills-release-lock' && step.uses?.startsWith('actions/download-artifact@')))
  assert.ok(build.steps.some(step => step.run === 'pnpm install --frozen-lockfile --ignore-scripts'))
  assert.ok(build.steps.slice(1, -1).some(step => step.run === 'pnpm --filter @foundry/skills run build --mode release'))
  assert.match(artifact.uses, /^actions\/upload-artifact@/u)
  assert.deepEqual(artifact.with, {
    'name': 'skills-build-dist',
    'path': 'packages/skills/dist/',
    'if-no-files-found': 'error',
    'include-hidden-files': true,
  })
})

test('定版和上传取得同次构建制品，版本记录走可复用工作流接口', () => {
  /**
   * 定版工作流生成一条结构化版本记录。
   */
  const prepare = readWorkflow('skills-job-prepare-release')
  /**
   * 上传直接消费构建制品与定版输出。
   */
  const upload = readWorkflow('skills-job-upload')
  /**
   * 两个工作流的首步下载同名构建制品。
   */
  const downloads = [prepare.jobs['prepare-release'].steps[0], upload.jobs.upload.steps[0]]

  /**
   * 逐个核对制品下载的同次范围及目标目录。
   */
  for (const download of downloads) {
    assert.match(download.uses, /^actions\/download-artifact@/u)
    assert.deepEqual(download.with, { name: 'skills-build-dist', path: `${actionsExpression('runner.temp')}/skills-build-dist` })
  }
  assert.equal(prepare.jobs['prepare-release'].steps.length, 2)
  assert.equal(prepare.jobs['prepare-release'].environment, 'release')
  assert.equal(upload.jobs.upload.environment, 'release')
  assert.equal(prepare.jobs['prepare-release'].outputs.versionJson, actionsExpression('steps.version.outputs.versionJson'))
  assert.equal(prepare.on.workflow_call.outputs.versionJson.value, actionsExpression('jobs.prepare-release.outputs.versionJson'))
  assert.equal(upload.on.workflow_call.inputs.versionJson.type, 'string')
  assert.equal(upload.on.workflow_call.inputs.versionJson.required, true)
})
