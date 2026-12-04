import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'
import { createSandbox } from './sandbox.mjs'

/**
 * 上传 Action 消费同次构建产物的实际组装步骤。
 */
const assembleRelease = parse(readFileSync(new URL('../../../../.github/actions/skill/upload/action.yml', import.meta.url), 'utf8'))
  .runs
  .steps
  .find(step => step.id === 'assemble-release-files')

/**
 * 在独占临时目录写入源文件或上一次构建的产物。
 */
function write(root, path, bytes) {
  /**
   * 当前输入在夹具中的绝对文件路径。
   */
  const target = join(root, path)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, bytes)
}

/**
 * 在夹具中配置一个技能，同时保留对应的旧构建产物。
 */
function addSkill(packageRoot, category, directory, name, requiresSkills = [], publish = true) {
  write(packageRoot, `src/${category}/collection.config.ts`, `export default ${JSON.stringify({
    packageName: category,
    mcp: false,
    publish: publish ?? undefined,
    skill: { [directory]: { enabled: true, requiresSkills } },
  })}`)
  /**
   * 保留声明名和安装目录名可不同的真实映射。
   */
  const body = ['---', `name: ${name}`, '---', '# 技能正文', ''].join('\n')
  write(packageRoot, ['src', category, directory, 'SKILL.md'].join('/'), body)
  write(packageRoot, ['dist/core/payload/skill', category, directory, 'SKILL.md'].join('/'), body)
}

/**
 * 准备动态配置以及待本次构建清理的旧 dist。
 */
function fixture(t) {
  /**
   * 项目、文件输出及临时副本均归测试独占。
   */
  const sandbox = createSandbox()
  t.after(sandbox.cleanup)
  sandbox.env.VITE_SKILLS_DOWNLOAD_BASE_URL = 'https://downloads.example.invalid/test'
  /**
   * 模拟 runner 检出的技能包位置。
   */
  const packageRoot = join(sandbox.project, 'packages/skills')
  write(packageRoot, 'package.json', '{"type":"module","version":"0.1.0"}')
  write(packageRoot, 'README.md', '# 技能包\n')
  copyFileSync(new URL('../../../../LICENSE', import.meta.url), join(sandbox.project, 'LICENSE'))
  addSkill(packageRoot, 'coding', 'coding-demo', 'primary', ['foundation'])
  addSkill(packageRoot, 'frontend', 'foundation', 'foundation')
  addSkill(packageRoot, 'workflow', 'workflow-demo', 'workflow-demo')
  addSkill(packageRoot, 'profile', 'internal-notes', 'internal-notes', [], false)
  addSkill(packageRoot, 'eval', 'local-eval', 'local-eval', [], null)
  /**
   * 带空格的二进制附件检验归档过程完整保留路径及字节。
   */
  const attachment = Buffer.from([0, 1, 0x80, 0xFF])
  write(packageRoot, 'src/coding/coding-demo/references/full guide.bin', attachment)
  write(packageRoot, 'dist/core/payload/skill/coding/coding-demo/references/full guide.bin', attachment)
  return { root: sandbox.root, packageRoot, attachment, env: sandbox.env }
}

/**
 * 运行实际的 Vite 发布构建，保留退出状态和日志。
 */
function runViteBuild(context) {
  /**
   * 直接调用项目依赖中的 Vite，和流水线的发布模式一致。
   */
  const result = spawnSync('node', [
    fileURLToPath(new URL('bin/vite.js', import.meta.resolve('vite/package.json'))),
    'build',
    '--mode',
    'release',
    '--config',
    fileURLToPath(new URL('../../vite.config.ts', import.meta.url)),
  ], {
    cwd: context.packageRoot,
    encoding: 'utf8',
    env: context.env,
  })
  assert.ifError(result.error)
  return result
}

/**
 * 确认发布构建成功，并返回构建日志中的警告。
 */
function runReleaseBuild(context) {
  /**
   * 与测试发布工作流一致的 Vite 构建结果。
   */
  const result = runViteBuild(context)
  assert.equal(result.status, 0, result.stderr)
  return result.stderr
}

test('发布构建在生成入口前拒绝无效的 Vite 下载根', (t) => {
  /**
   * 提供无效的 HTTPS 下载根配置。
   */
  const context = fixture(t)
  context.env.VITE_SKILLS_DOWNLOAD_BASE_URL = 'http://downloads.example.invalid/test'
  /**
   * 必须在生成可发布的安装入口前终止。
   */
  const result = runViteBuild(context)
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /VITE_SKILLS_DOWNLOAD_BASE_URL 需要有效的 HTTPS 下载根/u)
  assert.equal(existsSync(join(context.packageRoot, 'dist/core/install.sh')), false)
})

test('发布构建缺少 Vite 下载根时停止生成安装入口', (t) => {
  /**
   * 夹具没有环境文件，并显式清除进程中的下载根配置。
   */
  const context = fixture(t)
  delete context.env.VITE_SKILLS_DOWNLOAD_BASE_URL
  /**
   * 缺少配置时构建应给出明确错误。
   */
  const result = runViteBuild(context)
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /VITE_SKILLS_DOWNLOAD_BASE_URL 需要有效的 HTTPS 下载根/u)
  assert.equal(existsSync(join(context.packageRoot, 'dist/core/install.sh')), false)
})

test('发布构建按 payload 打包并为同次归档记录 SHA-256', (t) => {
  /**
   * 加入本次启用的技能，并预留需要被清理的旧产物。
   */
  const context = fixture(t)
  delete context.env.VITE_SKILLS_DOWNLOAD_BASE_URL
  write(context.packageRoot, '.env.release', 'VITE_SKILLS_DOWNLOAD_BASE_URL=https://downloads.example.invalid/test/\n')
  addSkill(context.packageRoot, 'extras', 'opt-in-skill', 'opt-in-skill')
  write(context.packageRoot, 'dist/core/payload/skill/coding/coding-demo/old.txt', '上一次构建留下的文件')
  runReleaseBuild(context)

  /**
   * 外层目录同时交付入口、下载根、版本文件和归档。
   */
  const core = join(context.packageRoot, 'dist/core')
  /**
   * 展开文件和归档成员共用同一次技能选择。
   */
  const payload = join(core, 'payload')
  assert.equal(existsSync(join(payload, 'skill/profile')), false)
  assert.equal(existsSync(join(payload, 'skill/eval')), false)
  assert.equal(existsSync(join(payload, 'skill/coding/coding-demo/old.txt')), false)
  assert.match(readFileSync(join(core, 'install.sh'), 'utf8'), /https:\/\/downloads\.example\.invalid\/test['";\n]/u)
  assert.equal(readFileSync(join(core, 'download-base.txt'), 'utf8'), 'https://downloads.example.invalid/test\n')

  /**
   * 使用实际生成的 gzip tar 核对成员与附件。
   */
  const archive = join(core, 'payload.gz')
  /**
   * 读取真实归档的一个成员。
   * @param {string} path 包内相对路径。
   * @returns {Buffer} 成员原字节。
   */
  const member = path => execFileSync('tar', ['-xOzf', archive, '--', path])
  assert.deepEqual(member('skill/coding/coding-demo/references/full guide.bin'), context.attachment)
  assert.deepEqual(member('engine/install.sh'), readFileSync(join(payload, 'engine/install.sh')))
  assert.match(member('engine/script/hidden-install.sh').toString(), /coding-demo/u)
  assert.match(member('engine/script/hidden-install.sh').toString(), /opt-in-skill/u)
  assert.doesNotMatch(member('engine/script/hidden-install.sh').toString(), /internal-notes|local-eval/u)

  /**
   * 归档成员应与展开目录中本次生成的普通文件完全对应。
   */
  const files = readdirSync(payload, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => relative(payload, join(entry.parentPath, entry.name)))
    .sort()
  assert.deepEqual(execFileSync('tar', ['-tzf', archive], { encoding: 'utf8' }).trimEnd().split('\n').sort(), files)

  /**
   * 外层构建版本文件必须记录同次归档的摘要与时间戳。
   */
  const version = JSON.parse(readFileSync(join(core, 'VERSION.JSON'), 'utf8'))
  assert.equal(version.packageVersion, '0.1.0')
  assert.match(version.releaseTimestamp, /^\d{8}T\d{9}Z$/u)
  assert.equal(version.sha256, createHash('sha256').update(readFileSync(archive)).digest('hex'))
})

test('发布归档沿用本次扫描结果，跳过缺配置的集合', (t) => {
  /**
   * 仅移除集合配置，保留该集合的旧产物和源技能待清理。
   */
  const context = fixture(t)
  rmSync(join(context.packageRoot, 'src/coding/collection.config.ts'))
  assert.match(runReleaseBuild(context), /缺少集合配置.*coding/u)
  assert.equal(existsSync(join(context.packageRoot, 'dist/core/payload/skill/coding')), false)
  assert.doesNotMatch(execFileSync('tar', ['-tzf', join(context.packageRoot, 'dist/core/payload.gz')], { encoding: 'utf8' }), /skill\/coding/u)
})

/**
 * 正式构建拒绝缺失的引用附件。
 */
test('正式技能缺少正文引用的附件时停止构建', (t) => {
  /**
   * 附件在技能源中缺失，保留旧 dist 验证不能借用旧文件。
   */
  const context = fixture(t)
  write(context.packageRoot, 'src/coding/coding-demo/SKILL.md', '---\nname: primary\n---\n[附件](references/missing.bin)\n')
  write(context.packageRoot, 'dist/core/payload/skill/coding/coding-demo/references/missing.bin', '旧附件')
  /**
   * 错误应在发布构建中报告。
   */
  const result = runViteBuild(context)
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /缺少引用附件/u)
  assert.equal(existsSync(join(context.packageRoot, 'dist/core/payload.gz')), false)
})

test('技能源附件含链接时停止发布构建', (t) => {
  /**
   * 在本次构建的源技能内放入符号链接。
   */
  const context = fixture(t)
  symlinkSync(join(context.packageRoot, 'README.md'), join(context.packageRoot, 'src/coding/coding-demo/references/alias.md'))
  /**
   * 确认真实构建拒绝链接输入。
   */
  const result = runViteBuild(context)
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /链接/u)
  assert.equal(existsSync(join(context.packageRoot, 'dist/core/payload.gz')), false)
})

test('缺少安装入口时组装步骤失败且没有上传交接路径', (t) => {
  /**
   * 使用真实构建产物的临时副本模拟缺少安装入口。
   */
  const context = fixture(t)
  runReleaseBuild(context)
  /**
   * 与上传工作流一致的组装工作目录。
   */
  const core = join(context.packageRoot, 'dist/core')
  /**
   * 输出应在完成所有复制后才出现。
   */
  const outputs = join(context.root, 'step-output')
  rmSync(join(core, 'install.sh'))
  write(context.root, 'release.json', '[]\n')

  /**
   * 执行真实组装 Bash，并核对其失败信号。
   */
  const result = spawnSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', assembleRelease.run], {
    cwd: core,
    encoding: 'utf8',
    env: {
      ...context.env,
      RUNNER_TEMP: context.root,
      GITHUB_OUTPUT: outputs,
      ARCHIVE_KEY: 'release/20261201T123456789Z/skills.tar.gz',
      RELEASE_TABLE_PATH: join(context.root, 'release.json'),
    },
  })
  assert.ifError(result.error)
  assert.equal(result.status, 1, result.stderr)
  assert.match(result.stderr, /install\.sh/u)
  assert.equal(existsSync(outputs), false)
})

test('技能依赖必须指向参与发布的声明名且无环', (t) => {
  /**
   * 内部技能存在于默认 dist 也无法作为正式依赖。
   */
  const missing = fixture(t)
  addSkill(missing.packageRoot, 'workflow', 'workflow-demo', 'workflow-demo', ['internal-notes'])
  /**
   * 仅能在本次发布的技能中解析依赖。
   */
  const missingDependency = runViteBuild(missing)
  assert.equal(missingDependency.status, 1, missingDependency.stderr)
  assert.match(missingDependency.stderr, /未知技能依赖/u)
  /**
   * 两条依赖均存在且必须通过有向环检查。
   */
  const cycle = fixture(t)
  addSkill(cycle.packageRoot, 'frontend', 'foundation', 'foundation', ['primary'])
  /**
   * 相互依赖的映射须终止构建。
   */
  const cyclicDependency = runViteBuild(cycle)
  assert.equal(cyclicDependency.status, 1, cyclicDependency.stderr)
  assert.match(cyclicDependency.stderr, /循环依赖/u)
})
