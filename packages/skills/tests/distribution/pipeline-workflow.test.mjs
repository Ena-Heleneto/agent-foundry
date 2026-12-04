import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'yaml'

/**
 * 读取测试环境发布入口的实际作业声明。
 * @returns {object} 当前发布流水线。
 */
function readReleasePipeline() {
  return parse(readFileSync(new URL('../../../../.github/workflows/skills-pipeline-release.yml', import.meta.url), 'utf8'))
}

/**
 * 沿作业实际引用找到由同次工作流提交提供的复合 Action。
 * @param {object} job 调用 Action 的作业。
 * @param {string} name 技能发布 Action 目录名。
 * @returns {object} 实际 Action 声明。
 */
function readSkillAction(job, name) {
  assert.equal(job.steps?.[0]?.uses, `$/.github/actions/skill/${name}`)
  /**
   * 从作业引用读取实现，以便断言覆盖 Job 实际执行的步骤。
   */
  const action = parse(readFileSync(new URL(`../../../../${job.steps[0].uses.slice(2)}/action.yml`, import.meta.url), 'utf8'))
  assert.equal(action.runs.using, 'composite')
  return action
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
  const release = readReleasePipeline()
  /**
   * 已退役的发布入口、测试配置和独立作业文件。
   */
  const retired = readdirSync(new URL('../../../../.github/workflows/', import.meta.url))
    .filter(name => name.startsWith('skills-deploy-')
      || name === 'skills-test.yml'
      || /^skills-job-(?:test|build|prepare-release|upload)\.yml$/u.test(name))
  /**
   * 发布入口直接编排的四个作业。
   */
  const { test: gate, build, 'prepare-release': prepare, upload } = release.jobs

  assert.deepEqual(release.on.push.branches, ['feature/init'])
  assert.equal(release.on.workflow_call.outputs.passed.value, actionsExpression('jobs.test.outputs.passed'))
  assert.deepEqual(retired, [])
  assert.equal(release.concurrency.queue, 'max')
  assert.match(gate.if, /github\.run_attempt == 1/u)
  assert.match(gate.if, /!github\.event\.deleted/u)
  assert.equal(gate.steps[0].with.sourceRevision, actionsExpression('github.sha'))
  assert.equal(build.needs, 'test')
  assert.match(build.if, /needs\.test\.outputs\.passed == 'true'/u)
  assert.match(build.if, /needs\.test\.outputs\.sourceRevision == github\.sha/u)
  assert.deepEqual(build.steps[0].with, {
    sourceRevision: actionsExpression('needs.test.outputs.sourceRevision'),
    mode: 'release',
  })
  assert.equal(prepare.needs, 'build')
  assert.equal(prepare.if, actionsExpression('needs.build.outputs.sourceRevision == github.sha'))
  assert.equal(upload.needs, 'prepare-release')
  assert.match(upload.if, /github\.run_attempt == 1/u)
  assert.match(upload.if, /needs\.prepare-release\.outputs\.versionJson != ''/u)
  assert.equal(upload.steps[0].with.versionJson, actionsExpression('needs.prepare-release.outputs.versionJson'))
})

test('测试 job 在同次提交通过门禁后才交接锁文件和放行结果', () => {
  /**
   * 流水线的测试作业负责向复合 Action 传入目标提交并交接结果。
   */
  const gate = readReleasePipeline().jobs.test
  /**
   * 从门禁作业加载的复合 Action。
   */
  const action = readSkillAction(gate, 'test')
  /**
   * 最后三步依次运行发布测试、上传锁文件和输出放行。
   */
  const [runTests, artifact, result] = action.runs.steps.slice(-3)

  assert.deepEqual(gate.permissions, { contents: 'read' })
  assert.equal(action.runs.steps[0].with.ref, actionsExpression('inputs.sourceRevision'))
  assert.equal(runTests.run, 'pnpm --filter @foundry/skills run test:release')
  assert.match(artifact.uses, /^actions\/upload-artifact@/u)
  assert.deepEqual(artifact.with, { 'name': 'skills-release-lock', 'path': 'pnpm-lock.yaml', 'if-no-files-found': 'error' })
  assert.equal(result.id, 'gate')
  assert.equal(action.outputs.passed.value, actionsExpression('steps.gate.outputs.passed'))
  assert.equal(action.outputs.sourceRevision.value, actionsExpression('steps.gate.outputs.sourceRevision'))
  assert.equal(gate.outputs.passed, actionsExpression('steps.test.outputs.passed'))
  assert.equal(gate.outputs.sourceRevision, actionsExpression('steps.test.outputs.sourceRevision'))
})

test('构建 job 检出指定提交并在同次构建完成后上传 dist', () => {
  /**
   * 检出与制品上传在发布流水线的同一个构建作业。
   */
  const build = readReleasePipeline().jobs.build
  /**
   * 由构建作业调用的检出、构建和制品上传步骤。
   */
  const action = readSkillAction(build, 'build')
  /**
   * 实际检出步骤必须采用调用方提供的提交。
   */
  const checkout = action.runs.steps[0]
  /**
   * 构建步骤选择 Vite 模式，由 Vite 加载该模式的配置。
   */
  const bundle = action.runs.steps.find(step => step.name === '构建技能包')
  /**
   * Artifact 保存同次构建的完整产物目录。
   */
  const artifact = action.runs.steps.at(-1)

  assert.deepEqual(build.permissions, { contents: 'read' })
  assert.equal(build.environment, 'release')
  assert.deepEqual(Object.keys(action.inputs).sort(), ['mode', 'sourceRevision'])
  assert.equal(action.inputs.sourceRevision.required, true)
  assert.equal(action.inputs.mode.required, true)
  assert.match(checkout.uses, /^actions\/checkout@/u)
  assert.equal(checkout.with.ref, actionsExpression('inputs.sourceRevision'))
  assert.equal(checkout.with['persist-credentials'], false)
  assert.deepEqual(Object.keys(action.outputs), ['sourceRevision'])
  assert.equal(action.outputs.sourceRevision.value, actionsExpression('steps.checkout.outputs.commit'))
  assert.deepEqual(build.outputs, { sourceRevision: actionsExpression('steps.build.outputs.sourceRevision') })
  assert.ok(action.runs.steps.some(step => step.with?.name === 'skills-release-lock' && step.uses?.startsWith('actions/download-artifact@')))
  assert.ok(action.runs.steps.some(step => step.run === 'pnpm install --frozen-lockfile --ignore-scripts'))
  assert.deepEqual(bundle.env, { SKILLS_BUILD_MODE: actionsExpression('inputs.mode') })
  assert.match(bundle.run, /pnpm --filter @foundry\/skills run build --mode "\$SKILLS_BUILD_MODE"/u)
  assert.match(artifact.uses, /^actions\/upload-artifact@/u)
  assert.deepEqual(artifact.with, {
    'name': 'skills-build-dist',
    'path': 'packages/skills/dist/',
    'if-no-files-found': 'error',
    'include-hidden-files': true,
  })
})

test('定版和上传取得同次构建制品并通过流水线作业交接版本', () => {
  /**
   * 发布入口给定版和上传作业声明环境、输入和输出。
   */
  const workflow = readReleasePipeline()
  /**
   * 定版生成版本记录，上传消费同次构建制品与定版输出。
   */
  const { 'prepare-release': prepare, upload } = workflow.jobs
  /**
   * 使用定版作业所调用的实际步骤。
   */
  const prepareAction = readSkillAction(prepare, 'prepare-release')
  /**
   * 使用上传作业所调用的实际步骤。
   */
  const uploadAction = readSkillAction(upload, 'upload')
  /**
   * 两个 Action 的首步下载同一份构建制品。
   */
  const downloads = [prepareAction.runs.steps[0], uploadAction.runs.steps[0]]

  /**
   * 逐个核对制品下载的同次范围及目标目录。
   */
  for (const download of downloads) {
    assert.match(download.uses, /^actions\/download-artifact@/u)
    assert.deepEqual(download.with, { name: 'skills-build-dist', path: `${actionsExpression('runner.temp')}/skills-build-dist` })
  }
  assert.equal(prepareAction.runs.steps.length, 2)
  assert.deepEqual(workflow.permissions, {})
  assert.deepEqual(prepare.permissions ?? workflow.permissions, {})
  assert.deepEqual(upload.permissions ?? workflow.permissions, {})
  assert.equal(prepare.environment, 'release')
  assert.equal(upload.environment, 'release')
  assert.equal(prepare.steps[0].with, undefined)
  assert.equal(prepareAction.inputs, undefined)
  assert.equal(prepareAction.outputs.versionJson.value, actionsExpression('steps.version.outputs.versionJson'))
  assert.equal(prepare.outputs.versionJson, actionsExpression('steps.prepare.outputs.versionJson'))
  assert.equal(uploadAction.inputs.versionJson.required, true)
  assert.equal(upload.steps[0].with.r2AccessKeyId, actionsExpression('secrets.SKILL_DEPLOY_R2_ACCESS_KEY_ID'))
  assert.equal(upload.steps[0].with.r2SecretAccessKey, actionsExpression('secrets.SKILL_DEPLOY_R2_SECRET_ACCESS_KEY'))
})
