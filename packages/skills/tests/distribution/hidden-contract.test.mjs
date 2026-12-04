import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { execFile, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import process from 'node:process'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import vitePluginCurl from '../../build/core/vite-plugin-curl/index.ts'
import { createEngineInstallScript } from '../../build/core/vite-plugin-engine/install-script.ts'
import { createHiddenInstallScript } from '../../build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/index.ts'
import { minifyShellScript } from '../../build/utils/minify-shell-script.ts'
import { createHttpsSource } from './helpers/https-source.mjs'
import { createSandbox } from './sandbox.mjs'

/**
 * 两组安装测试共用的正式入口源码位置。
 */
const installerSource = new URL('../../build/core/vite-plugin-curl/install.source.sh', import.meta.url)

/**
 * 在隔离环境运行实际命令，保留标准输出和退出状态。
 */
function run(sandbox, command, args) {
  /**
   * 所有命令在隔离的项目和用户目录中运行。
   */
  const result = spawnSync(command, args, { cwd: sandbox.project, env: sandbox.env, encoding: 'utf8', timeout: 15_000 })
  assert.ifError(result.error)
  return result
}

/**
 * 在测试拥有的目录写入夹具。
 */
function write(root, relative, content, mode) {
  /**
   * 夹具在独占根目录中的实际路径。
   */
  const file = join(root, relative)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content, { mode })
  return file
}

/**
 * 建立只含本地配置的临时 Git 仓库并预置已有规则。
 */
function repository(t) {
  /**
   * 每次隐匿请求都在独立的项目和用户目录执行。
   */
  const sandbox = createSandbox()
  t.after(sandbox.cleanup)
  assert.equal(run(sandbox, 'git', ['init', '-q']).status, 0)
  return { ...sandbox, exclude: write(sandbox.project, '.git/info/exclude', '# 保留原规则\nexisting.tmp') }
}

/**
 * 写入本次成功名单并执行实际生成的 Bash，读取独立结果。
 */
function runHidden(sandbox, candidates, successful, project = sandbox.project) {
  /**
   * 每次调用使用不同的结果文件，便于检查重复请求。
   */
  const work = join(sandbox.root, 'requests', String(sandbox.requestCount ?? 0))
  sandbox.requestCount = (sandbox.requestCount ?? 0) + 1
  /**
   * 实际模板生成的 Bash 文件。
   */
  const script = write(work, 'hidden-install.sh', createHiddenInstallScript(candidates.map(name => ({ name }))))
  /**
   * 独立传入本次成功名单。
   */
  const input = write(work, 'successful.json', JSON.stringify(successful))
  /**
   * 脚本在该路径写入独立结果。
   */
  const output = join(work, 'result.json')
  /**
   * 子进程结果和脚本写出的 JSON 分别读取。
   */
  const result = run(sandbox, 'bash', [script, '--project', project, '--agent-root', '.agents/skills', '--successful-skills-file', input, '--result-file', output])
  return { ...result, report: existsSync(output) ? JSON.parse(readFileSync(output, 'utf8')) : null }
}

/**
 * 表示一个技能的已安装或不完整结果。
 */
function selection(project, name, complete = true) {
  return { name, installRelativeDirectory: name, installedPath: join(project, '.agents/skills', name), complete }
}

/**
 * 从 Git 实际结果观察技能正文是否可见。
 */
function ignored(sandbox, name) {
  /**
   * check-ignore 的退出码 0 和 1 对应实际忽略与可见。
   */
  const result = run(sandbox, 'git', ['check-ignore', '-q', '--', `.agents/skills/${name}/SKILL.md`])
  assert.ok([0, 1].includes(result.status), result.stderr)
  return result.status === 0
}

test('隐匿只处理本次成功的候选并保留历史、跟踪和未完成内容', (t) => {
  /**
   * 同时测试新增技能和不应被隐藏的候选目录。
   */
  const sandbox = repository(t)
  /**
   * 包含 Git 通配符、单引号、空格和反斜杠的技能应按字面路径处理。
   */
  const current = 'current [x]\'\\?*'
  /**
   * 实际项目目录包括历史、已跟踪和未知候选。
   */
  const names = [current, 'historical', 'tracked', 'incomplete', 'outside', 'uncatalogued']
  for (const name of names)
    write(sandbox.project, `.agents/skills/${name}/SKILL.md`, name)
  assert.equal(run(sandbox, 'git', ['add', '--', '.agents/skills/tracked/SKILL.md']).status, 0)
  /**
   * 只给出本次复制或尝试过的条目，保留一个项目外路径反例。
   */
  const successful = [
    selection(sandbox.project, current),
    selection(sandbox.project, 'tracked'),
    selection(sandbox.project, 'incomplete', false),
    selection(sandbox.root, 'outside'),
    selection(sandbox.project, 'uncatalogued'),
  ]
  /**
   * 用原始字节核对现有规则的保留情况。
   */
  const before = readFileSync(sandbox.exclude, 'utf8')
  /**
   * 只有构建候选能进入本次排除范围。
   */
  const candidates = [current, 'historical', 'tracked', 'incomplete', 'outside']
  /**
   * 对生成产物发起一次真实隐匿请求。
   */
  const result = runHidden(sandbox, candidates, successful)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(ignored(sandbox, 'historical'), false)
  assert.equal(ignored(sandbox, current), true)
  assert.equal(ignored(sandbox, 'tracked'), false)
  assert.equal(ignored(sandbox, 'incomplete'), false)
  assert.equal(ignored(sandbox, 'outside'), false)
  assert.equal(ignored(sandbox, 'uncatalogued'), false)
  assert.equal(run(sandbox, 'git', ['ls-files', '--', '.agents/skills/tracked']).stdout, '.agents/skills/tracked/SKILL.md\n')
  assert.equal(result.report.status, 'success')
  assert.deepEqual(result.report.processed, [`.agents/skills/${current}`])
  assert.equal(result.report.skipped.length, 4)
  /**
   * 重新执行时原规则及本次新增规则都保持原字节。
   */
  const after = readFileSync(sandbox.exclude, 'utf8')
  assert.ok(after.startsWith(`${before}\n`))
  assert.equal(after.slice(before.length).trim().split('\n').length, 1)
  assert.equal(runHidden(sandbox, candidates, successful).status, 0)
  assert.equal(readFileSync(sandbox.exclude, 'utf8'), after)
})

test('生成的隐匿脚本可在 Node 调用失败时写入规则', (t) => {
  /**
   * 将 Node 替身限制在当前隔离项目，任何调用都会留下记录并退出失败。
   */
  const sandbox = repository(t)
  write(sandbox.root, 'bin/node', '#!/usr/bin/env bash\n: > node-ran\nexit 73\n', 0o755)
  sandbox.env.PATH = `${join(sandbox.root, 'bin')}:${process.env.PATH}`
  write(sandbox.project, '.agents/skills/current/SKILL.md', '技能正文\n')
  /**
   * 用 Git 的实际结果核对脚本完成了隐匿。
   */
  const result = runHidden(sandbox, ['current'], [selection(sandbox.project, 'current')])
  assert.equal(result.status, 0, result.stderr)
  assert.equal(ignored(sandbox, 'current'), true)
  assert.equal(existsSync(join(sandbox.project, 'node-ran')), false)
})

test('排除规则去重时区分 CRLF 与未换行的末尾回车', (t) => {
  /**
   * 只有完整行的行尾回车参与 CRLF 归一，原文件字节始终保留。
   */
  for (const [ending, addition] of [['\r\n', ''], ['\r', '\n/.agents/skills/current/\n']]) {
    /**
     * 两种已有规则各使用独立的 Git 仓库。
     */
    const sandbox = repository(t)
    /**
     * 当前技能规则所在行的原始字节。
     */
    const before = `# 已有规则\r\n/.agents/skills/current/${ending}`
    writeFileSync(sandbox.exclude, before)
    write(sandbox.project, '.agents/skills/current/SKILL.md', '技能正文\n')
    /**
     * 核对实际增量，保留尾部任意已有字符。
     */
    const result = runHidden(sandbox, ['current'], [selection(sandbox.project, 'current')])
    assert.equal(result.status, 0, result.stderr)
    assert.equal(readFileSync(sandbox.exclude, 'utf8'), before + addition)
  }
})

test('Git 索引跟踪了技能目录名本身时跳过该技能', (t) => {
  /**
   * 索引记录原文件，工作区中同名位置现在是目录。
   */
  const sandbox = repository(t)
  /**
   * 先添加原文件，保留索引条目并用技能目录替换工作树路径。
   */
  const indexed = write(sandbox.project, '.agents/skills/current', '原文件\n')
  assert.equal(run(sandbox, 'git', ['add', '--', '.agents/skills/current']).status, 0)
  unlinkSync(indexed)
  write(sandbox.project, '.agents/skills/current/SKILL.md', '技能正文\n')
  /**
   * 只查询目录子树会漏过这个已跟踪路径。
   */
  const result = runHidden(sandbox, ['current'], [selection(sandbox.project, 'current')])
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.report?.status, 'skipped')
  assert.equal(result.report.skipped[0].reasonCode, 'tracked')
  assert.equal(ignored(sandbox, 'current'), false)
  assert.equal(readFileSync(sandbox.exclude, 'utf8'), '# 保留原规则\nexisting.tmp')
})

test('子目录和 .git 文件跳过隐匿且保留父仓库规则', (t) => {
  /**
   * 父仓库内已有本地排除规则。
   */
  const sandbox = repository(t)
  /**
   * 子项目依次代表无 Git 的目录和使用 .git 文件的工作树。
   */
  const child = join(sandbox.project, 'child')
  write(child, '.agents/skills/current/SKILL.md', '子目录技能\n')
  for (const gitFile of [false, true]) {
    if (gitFile)
      write(child, '.git', 'gitdir: ../.git\n')
    /**
     * 指定子目录后，父仓库的 .git 与进程当前目录都不能被选中。
     */
    const result = runHidden(sandbox, ['current'], [selection(child, 'current')], child)
    assert.equal(result.status, 0, result.stderr)
    assert.equal(result.report?.status, 'skipped')
    assert.equal(readFileSync(sandbox.exclude, 'utf8'), '# 保留原规则\nexisting.tmp')
  }
})

test('技能根是外部链接时不写规则', (t) => {
  /**
   * 候选看起来在技能根下，实际通过链接指向沙箱中的另一目录。
   */
  const sandbox = repository(t)
  write(sandbox.root, 'external/current/SKILL.md', '外部技能\n')
  mkdirSync(join(sandbox.project, '.agents'))
  symlinkSync(join(sandbox.root, 'external'), join(sandbox.project, '.agents/skills'))
  /**
   * 检查只读取项目内普通目录，外部链接仍完整保留。
   */
  const result = runHidden(sandbox, ['current'], [selection(sandbox.project, 'current')])
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.report?.status, 'skipped')
  assert.equal(readFileSync(sandbox.exclude, 'utf8'), '# 保留原规则\nexisting.tmp')
})

test('排除文件是外部链接时报告失败且保留外部原文件', (t) => {
  /**
   * 把项目的排除文件替换为指向沙箱内其他位置的链接。
   */
  const sandbox = repository(t)
  /**
   * 记录外部原文件，确认没有越界追加。
   */
  const external = write(sandbox.root, 'external-exclude', '# 外部规则\n')
  unlinkSync(sandbox.exclude)
  symlinkSync(external, sandbox.exclude)
  write(sandbox.project, '.agents/skills/current/SKILL.md', '已安装正文\n')
  /**
   * 排除写入失败应独立报告，不改变文件或安装结果。
   */
  const result = runHidden(sandbox, ['current'], [selection(sandbox.project, 'current')])
  assert.equal(result.status, 1)
  assert.equal(result.report?.reasonCode, 'exclude-write-failed')
  assert.equal(readFileSync(external, 'utf8'), '# 外部规则\n')
  assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), '已安装正文\n')
})

test('项目反向规则使隐匿失效时返回失败并保留实际技能', (t) => {
  /**
   * .gitignore 的反向规则优先于本地 exclude。
   */
  const sandbox = repository(t)
  /**
   * 在隐匿失败后读回正文验证技能仍在。
   */
  const skill = write(sandbox.project, '.agents/skills/current/SKILL.md', '已安装正文\n')
  write(sandbox.project, '.gitignore', '!/.agents/skills/current/\n')
  /**
   * 写入规则后必须使用 Git 实际检查结果。
   */
  const result = runHidden(sandbox, ['current'], [selection(sandbox.project, 'current')])
  assert.equal(result.status, 1)
  assert.equal(result.report?.status, 'failed')
  assert.equal(result.report.failed[0].path, '.agents/skills/current')
  assert.equal(ignored(sandbox, 'current'), false)
  assert.equal(readFileSync(skill, 'utf8'), '已安装正文\n')
})

/**
 * 通过测试专用 npm 替身提供本地 jq，保留入口实际使用的工具路径。
 */
function prepareInstallerJq(sandbox, jq) {
  write(sandbox.root, 'bin/npm', `#!/usr/bin/env bash
set -eu
while [[ "$1" != --prefix ]]; do shift; done
mkdir -p -- "$2/node_modules/node-jq/bin"
ln -s -- "$FOUNDRY_FIXTURE_JQ" "$2/node_modules/node-jq/bin/jq"
`, 0o755)
  write(sandbox.root, 'bin/jq', '#!/usr/bin/env bash\nexit 74\n', 0o755)
  Object.assign(sandbox.env, {
    FOUNDRY_FIXTURE_JQ: jq,
    PATH: `${join(sandbox.root, 'bin')}:${process.env.PATH}`,
  })
}

/**
 * 打包真实隐匿及引擎模板和普通技能，替换远端下载及 npm 下载 jq 的外部步骤。
 *
 * @param t 测试生命周期，负责清理独占项目。
 * @param names 本次安装的技能名。
 * @param options 夹具可替换同包路径及脚本正文，默认使用当前产物布局。
 * @param options.hiddenPath 包内的隐匿脚本路径。
 * @param options.hiddenScript 用于协议或运行异常的脚本正文。
 * @param options.mountPath 包内的挂载脚本路径。
 * @param options.mountSource 用于观察挂载结果的脚本正文。
 * @param options.engineSource 用于观察安装器实际调用的自定义入口。
 */
function installerFixture(t, names, {
  hiddenPath = 'engine/script/hidden-install.sh',
  hiddenScript,
  mountPath = 'engine/script/speckit-mount.sh',
  mountSource = 'printf "mounted\\n" > mount-result\n',
  engineSource,
} = {}) {
  /**
   * 离线测试用系统 jq 提供与 node-jq 相同的 CLI，uv 仅供入口前置探测。
   */
  const jq = spawnSync('sh', ['-c', 'command -v jq && command -v uv >/dev/null'], { encoding: 'utf8' })
  if (jq.status !== 0) {
    t.skip('隔离安装入口需要 jq 和 uv')
    return
  }
  /**
   * 安装项目与下载源均独享同一个临时沙箱。
   */
  const sandbox = repository(t)
  /**
   * 把技能与模板产物放进同版 tar 的根目录。
   */
  const source = join(sandbox.root, 'bundle')
  /**
   * 下载替身交付真实 tar，入口仍执行摘要校验和解包。
   */
  const archive = join(sandbox.root, 'content.tar.gz')
  for (const name of names)
    write(source, `skill/coding/${name}/SKILL.md`, name)
  write(source, hiddenPath, hiddenScript ?? createHiddenInstallScript([...names, 'historical'].map(name => ({ name }))))
  write(source, mountPath, mountSource)
  if (mountPath.startsWith('engine/'))
    write(source, 'engine/install.sh', engineSource ?? createEngineInstallScript([mountPath.slice('engine/'.length)]))
  assert.equal(run(sandbox, 'tar', ['-czf', archive, '-C', source, '.']).status, 0)
  write(sandbox.root, 'release.json', JSON.stringify([
    { version: '0.1.0', url: 'https://fixture.invalid/content.tar.gz', sha256: createHash('sha256').update(readFileSync(archive)).digest('hex') },
  ]))
  write(sandbox.root, 'bin/curl', `#!/usr/bin/env bash
set -eu
while [[ "$1" != --output ]]; do shift; done
case "$3" in
  */release.json) cp -- "$FOUNDRY_FIXTURE/release.json" "$2" ;;
  https://fixture.invalid/content.tar.gz) cp -- "$FOUNDRY_FIXTURE/content.tar.gz" "$2" ;;
  *) exit 7 ;;
esac
`, 0o755)
  sandbox.env.FOUNDRY_FIXTURE = sandbox.root
  prepareInstallerJq(sandbox, jq.stdout.trim())
  return sandbox
}

/**
 * 执行压缩后的安装入口并透传本次安装选项。
 */
function install(sandbox, ...options) {
  /**
   * 以真实安装源作为压缩工具的输入。
   */
  const source = readFileSync(installerSource, 'utf8')
  /**
   * 在隔离目录执行与构建产物同样的 Bash 内容。
   */
  const script = write(sandbox.root, 'install.sh', minifyShellScript(source))
  return run(sandbox, 'bash', [script, ...options])
}

/**
 * T011 用于生成和核验真实归档的测试专用工具。
 */
const archiveProbe = fileURLToPath(new URL('./helpers/release-archive-probe.py', import.meta.url))
/**
 * 版本表中的默认和显式选择对应两个不同的真实归档。
 */
const releaseVersions = { latest: '20261127T032010678Z', previous: '20261126T091322123Z' }
/**
 * 带空格且超出传统 tar 短名称长度的合法附件。
 */
const archiveAttachment = `references/${'长'.repeat(40)} guide.md`

/**
 * 创建隔离项目和本地 HTTPS 服务，证书信任只传给安装子进程。
 */
async function httpsInstallerFixture(t) {
  /**
   * 每个版本与失败用例都使用独立项目、用户目录和下载源。
   */
  const sandbox = repository(t)
  /**
   * 用本机 jq 支持现行入口的版本表解析，固定其调用位置。
   */
  const jq = run(sandbox, 'sh', ['-c', 'command -v jq'])
  assert.equal(jq.status, 0, 'T011 需要本地 jq')
  prepareInstallerJq(sandbox, jq.stdout.trim())
  /**
   * 每组实验只信任该环回 HTTPS 服务的测试证书。
   */
  const source = await createHttpsSource(sandbox.root)
  t.after(source.close)
  Object.assign(sandbox.env, {
    CURL_CA_BUNDLE: source.ca,
    CURL_HOME: sandbox.userHome,
    https_proxy: 'http://127.0.0.1:1',
    NO_PROXY: '127.0.0.1',
    no_proxy: '127.0.0.1',
  })
  return { sandbox, source }
}

/**
 * 构建两份版本可区分的最小技能包，包括会留下执行结果的同包引擎。
 */
function releaseMembers(name, timestamp = releaseVersions.latest) {
  return [
    { name: './VERSION', text: `${JSON.stringify({ packageVersion: '0.1.0', releaseTimestamp: timestamp })}\n` },
    { name: `skill/coding/${name}/SKILL.md`, text: name },
    { name: `skill/coding/${name}/${archiveAttachment}`, text: `${name} 附件` },
    { name: 'engine/install.sh', text: createEngineInstallScript(['script/speckit-mount.sh']) },
    { name: 'engine/script/speckit-mount.sh', text: `printf '%s\\n' '${name}' > mount-result\n` },
  ]
}

/**
 * 把实际 gzip tar 原始字节提供给 HTTPS 源，并生成同一份字节的版本记录。
 */
function publishArchive({ sandbox, source }, key, version, members, format = 'pax') {
  /**
   * 以手写成员描述独立生成归档，可保留重复路径及扩展头。
   */
  const description = write(sandbox.root, `${key}.json`, JSON.stringify(members))
  /**
   * 对外资源和测试输出都以本次生成的真实归档为准。
   */
  const path = `/${key}.tar.gz`
  /**
   * 归档位于测试根目录，安装器仍从 HTTPS 实际下载。
   */
  const archive = join(sandbox.root, `${key}.tar.gz`)
  /**
   * Python 标准库仅用于准备测试归档。
   */
  const created = run(sandbox, 'python3', [archiveProbe, 'create', archive, description, format])
  assert.equal(created.status, 0, created.stderr)
  /**
   * 版本表记录归档原字节的 SHA-256 和长度。
   */
  const bytes = readFileSync(archive)
  source.files.set(path, bytes)
  return {
    version,
    url: `${source.url}${path}`,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    bytes: bytes.length,
  }
}

/**
 * 异步运行已准备好的安装入口，让同进程 HTTPS 服务可响应下载。
 * @param sandbox 安装子进程的项目和环境。
 * @param content 安装入口产物字节。
 * @param args 传给安装脚本的命令行参数。
 */
function runHttpsInstaller(sandbox, content, ...args) {
  /**
   * 在临时目录保存要执行的入口原字节。
   */
  const script = write(sandbox.root, 'tls-install.sh', content)
  return new Promise((resolve, reject) => {
    execFile('bash', [script, ...args], {
      cwd: sandbox.project,
      env: { ...sandbox.env, FOUNDRY_T011_ARCHIVE_PROBE: archiveProbe },
      encoding: 'utf8',
      timeout: 15_000,
    }, (error, stdout, stderr) => {
      if (error && typeof error.code !== 'number') {
        reject(error)
        return
      }
      resolve({ status: error?.code ?? 0, stdout, stderr })
    })
  })
}

/**
 * 执行 T011 的隔离探针，归档检查通过后沿用入口的项目写入逻辑。
 * @param fixture 本次安装使用的隔离 HTTPS 夹具。
 * @param fixture.sandbox 安装子进程使用的隔离项目和环境。
 * @param fixture.source 专用于 T011 探针的 HTTPS 源。
 * @param args 传给安装脚本的命令行参数。
 */
function installWithArchiveProbe({ sandbox, source }, ...args) {
  /**
   * 实际入口源码提供下载、选包和安装流程。
   */
  const original = readFileSync(installerSource, 'utf8')
  /**
   * 测试探针挂在首次项目写入前的解包点。
   */
  const extraction = 'tar -xzf "$downloaded_content" -C "$extract_dir"'
  assert.ok(original.includes(extraction), '现有安装入口应保留可识别的隔离解包点')
  /**
   * 历史归档场景只替换隔离地址和解包探针。
   */
  const probeSource = original
    .replace(/^release_url='[^']+'$/mu, `release_url='${source.url}/prod'`)
    .replace(extraction, 'python3 "$FOUNDRY_T011_ARCHIVE_PROBE" preflight "$downloaded_content" "$version" "$extract_dir"')
  return runHttpsInstaller(sandbox, minifyShellScript(probeSource), ...args)
}

/**
 * 记录项目中的路径及文件字节，包括已有技能和 Git 排除规则。
 */
function snapshotProject(project) {
  return new Map(readdirSync(project, { recursive: true, withFileTypes: true }).map((entry) => {
    /**
     * 用完整路径读取原字节，以相对路径比较目录结构。
     */
    const path = join(entry.parentPath, entry.name)
    return [relative(project, path), entry.isFile() ? readFileSync(path) : entry.isDirectory()]
  }))
}

/**
 * 断言实际下载后在任何项目写入或同包引擎调用之前拒绝该归档。
 */
async function expectArchiveRejection(t, members, reason, format) {
  /**
   * 既有文件可捕获意外覆盖，独立路径快照同时捕获新文件。
   */
  const fixture = await httpsInstallerFixture(t)
  write(fixture.sandbox.project, '.agents/skills/existing/SKILL.md', '保留原技能\n')
  /**
   * 安装前记录实际项目字节，不依赖归档校验的实现。
   */
  const before = snapshotProject(fixture.sandbox.project)
  fixture.source.files.set('/prod/release.json', Buffer.from(JSON.stringify([
    publishArchive(fixture, 'invalid', releaseVersions.latest, members, format),
  ])))
  /**
   * 先核对特定错误，再确认失败过程没有改动项目。
   */
  const result = await installWithArchiveProbe(fixture)
  assert.equal(result.status, 2, result.stderr)
  assert.match(result.stderr, reason)
  assert.deepEqual(snapshotProject(fixture.sandbox.project), before)
  assert.equal(existsSync(join(fixture.sandbox.project, 'mount-result')), false)
}

test('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {
  await expectArchiveRejection(t, releaseMembers('mismatch', releaseVersions.previous), /VERSION.*不匹配/u)
})

test('T011 从真实 HTTPS 安装默认与显式版本', async (t) => {
  /**
   * 正常路径分别消费 PAX 和 GNU 格式的实际长名称。
   */
  const selections = [
    { name: 'latest', args: [] },
    { name: 'previous', args: [releaseVersions.previous] },
  ]
  /**
   * 分别用默认和显式参数检验各自选中的归档。
   */
  for (const { name, args } of selections) {
    await t.test(name, async (scenario) => {
      /**
       * 在同一版本表内同时发布两个可区分的包。
       */
      const fixture = await httpsInstallerFixture(scenario)
      fixture.source.files.set('/prod/release.json', Buffer.from(JSON.stringify([
        publishArchive(fixture, 'latest', releaseVersions.latest, releaseMembers('latest')),
        publishArchive(fixture, 'previous', releaseVersions.previous, releaseMembers('previous', releaseVersions.previous), 'gnu'),
      ])))
      /**
       * 项目文件、实际附件字节和引擎标记对应同一个选中包。
       */
      const result = await installWithArchiveProbe(fixture, ...args)
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(readdirSync(join(fixture.sandbox.project, '.agents/skills')), [name])
      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', name, 'SKILL.md'), 'utf8'), name)
      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', name, archiveAttachment), 'utf8'), `${name} 附件`)
      assert.equal(readFileSync(join(fixture.sandbox.project, 'mount-result'), 'utf8'), `${name}\n`)
    })
  }
})

test('T011 拒绝异常 VERSION 和归档成员且项目零写入', async (t) => {
  /**
   * 各失败归档保留正常安装材料，使边界校验决定是否可进入复制。
   */
  const [version, ...installable] = releaseMembers('candidate')
  /**
   * 拒绝的成员覆盖路径、类型、版本唯一性和扩展头的有效名称。
   */
  const cases = [
    { label: '仅有子目录 VERSION', members: [...installable, { ...version, name: 'nested/VERSION' }], reason: /缺少普通 VERSION/u },
    { label: 'VERSION 是目录', members: [...installable, { name: 'VERSION', type: '5' }], reason: /缺少普通 VERSION/u },
    { label: 'VERSION 不是 JSON', members: [...installable, { ...version, text: 'invalid' }], reason: /VERSION JSON 无效/u },
    { label: '根 VERSION 重复', members: [version, ...installable, { ...version, name: 'VERSION' }], reason: /成员路径重复/u },
    { label: '目录大小写冲突', extra: { name: 'skill/coding/Candidate/alternate.md' }, reason: /路径冲突/u },
    { label: '绝对路径', extra: { name: '/t011-fixture/invalid.txt' }, reason: /成员路径不安全/u },
    { label: '越界路径', extra: { name: '../invalid.txt' }, reason: /成员路径不安全/u },
    { label: '软链接', extra: { name: 'alias', type: '2', linkname: 'VERSION' }, reason: /成员类型不受支持/u },
    { label: '硬链接', extra: { name: 'alias', type: '1', linkname: 'VERSION' }, reason: /成员类型不受支持/u },
    { label: 'FIFO 成员', extra: { name: 'fifo', type: '6' }, reason: /成员类型不受支持/u },
    { label: '设备成员', extra: { name: 'device', type: '3' }, reason: /成员类型不受支持/u },
    { label: 'PAX 路径覆盖', extra: { name: 'visible', pax: { path: '../invalid.txt' } }, reason: /成员路径不安全/u },
    { label: 'GNU 越界长名称', extra: { name: `../${'a'.repeat(110)}.txt` }, format: 'gnu', reason: /成员路径不安全/u },
  ]
  /**
   * 每个失败场景在独占项目中执行，并核对对应的拒绝原因。
   */
  for (const { label, members, extra, reason, format } of cases)
    await t.test(label, scenario => expectArchiveRejection(scenario, members ?? [version, ...installable, extra], reason, format))
})

test('Vite 按 mode 生成固定下载根的入口并安装对应的技能包', async (t) => {
  /**
   * 保存调用测试时继承的下载根，隔离本用例的两份 mode 配置。
   */
  const currentDownloadBase = process.env.VITE_SKILLS_DOWNLOAD_BASE_URL
  delete process.env.VITE_SKILLS_DOWNLOAD_BASE_URL
  t.after(() => {
    if (currentDownloadBase !== undefined)
      process.env.VITE_SKILLS_DOWNLOAD_BASE_URL = currentDownloadBase
  })
  /**
   * 两次构建各自绑定下载根。测试包还验证显式版本和挂载参数。
   */
  const cases = [
    { mode: 'production', args: [], expected: 'production-skill' },
    { mode: 'release', args: ['--no-mount', releaseVersions.previous], expected: 'test-skill' },
  ]

  for (const { mode, args, expected } of cases) {
    await t.test(mode, async (scenario) => {
      /**
       * 两个渠道的索引共用一个 HTTPS 服务，各自提供不同技能。
       */
      const fixture = await httpsInstallerFixture(scenario)
      fixture.source.files.set('/prod/release.json', Buffer.from(JSON.stringify([
        publishArchive(fixture, `prod/release/${releaseVersions.latest}/skills`, releaseVersions.latest, releaseMembers('production-skill')),
      ])))
      fixture.source.files.set('/test/release.json', Buffer.from(JSON.stringify([
        publishArchive(fixture, `test/release/${releaseVersions.latest}/skills`, releaseVersions.latest, releaseMembers('test-latest')),
        publishArchive(fixture, `test/release/${releaseVersions.previous}/skills`, releaseVersions.previous, releaseMembers('test-skill', releaseVersions.previous)),
      ])))
      /**
       * 为同一公共域名准备两份由 Vite 按 mode 加载的构建配置。
       */
      const root = fixture.sandbox.root
      write(root, '.env.production', `VITE_SKILLS_DOWNLOAD_BASE_URL=${fixture.source.url}/prod/\n`)
      write(root, '.env.release', `VITE_SKILLS_DOWNLOAD_BASE_URL=${fixture.source.url}/test/\n`)
      /**
       * 最小构建只加载实际入口插件并在内存中交付成品。
       */
      const output = await build({
        root,
        configFile: false,
        mode,
        logLevel: 'silent',
        plugins: [vitePluginCurl()],
        build: {
          write: false,
          rolldownOptions: { input: write(root, 'entry.mjs', 'export default 0\n') },
        },
      })
      assert.ok('output' in output)
      /**
       * 按构建资产名找到应部署的同次安装脚本。
       */
      const installer = output.output.find(item => item.type === 'asset' && item.fileName === 'core/install.sh')
      assert.ok(installer)
      /**
       * 执行 Vite 产出的原字节，按安装正文及挂载结果核对模式。
       */
      const result = await runHttpsInstaller(fixture.sandbox, installer.source, ...args)
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(readdirSync(join(fixture.sandbox.project, '.agents/skills')), [expected])
      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', expected, 'SKILL.md'), 'utf8'), expected)
      assert.equal(existsSync(join(fixture.sandbox.project, 'mount-result')), mode === 'production')
    })
  }
})

test('归档 SHA-256 不符时安装入口拒绝写入项目', (t) => {
  /**
   * 保留原发布记录，只替换下载服务提供的归档字节。
   */
  const sandbox = installerFixture(t, ['current'])
  if (!sandbox)
    return
  /**
   * 将一个额外字节写进隔离下载源。
   */
  const archive = readFileSync(join(sandbox.root, 'content.tar.gz'))
  write(sandbox.root, 'content.tar.gz', Buffer.concat([archive, Buffer.from([0])]))
  /**
   * 记录安装前的项目目录与文件原字节。
   */
  const before = snapshotProject(sandbox.project)
  /**
   * 实际入口应在解包和安装之前报告摘要不符。
   */
  const result = install(sandbox, '--no-mount')
  assert.equal(result.status, 2, result.stderr)
  assert.match(result.stderr, /SHA-256 校验失败/u)
  assert.deepEqual(snapshotProject(sandbox.project), before)
})

test('安装入口仅在 --hidden 时隐匿本次复制的技能', (t) => {
  /**
   * 核对默认挂载、跳过挂载与显式隐匿的组合。
   */
  for (const options of [[], ['--no-mount'], ['--hidden'], ['--hidden', '--no-mount']]) {
    /**
     * 历史技能是同包模板候选，但不属于本次安装。
     */
    const sandbox = installerFixture(t, ['current'])
    if (!sandbox)
      return
    write(sandbox.project, '.agents/skills/historical/SKILL.md', '历史技能\n')
    /**
     * 每次真实安装都产生正文，仅显式请求时写排除。
     */
    const result = install(sandbox, ...options)
    assert.equal(result.status, 0, result.stderr)
    assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), 'current')
    assert.equal(ignored(sandbox, 'current'), options.includes('--hidden'))
    assert.equal(ignored(sandbox, 'historical'), false)
    assert.equal(existsSync(join(sandbox.project, 'mount-result')), !options.includes('--no-mount'))
  }
})

test('引擎入口能从包根下的旧脚本路径执行显式隐匿', (t) => {
  /**
   * 引擎支持参数协议，隐匿脚本位于旧布局中的包根 script 目录。
   */
  const sandbox = installerFixture(t, ['current'], { hiddenPath: 'script/hidden-install.sh' })
  if (!sandbox)
    return
  /**
   * 旧脚本位置也须通过真实运行及 Git 排除核验。
   */
  const result = install(sandbox, '--hidden', '--no-mount')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(ignored(sandbox, 'current'), true)
})

test('第二次复制失败时只隐匿先前完整复制的技能', (t) => {
  /**
   * 在保留第一次真实复制的同时，注入有残留目录的第二次复制错误。
   */
  const sandbox = installerFixture(t, ['first', 'second'])
  if (!sandbox)
    return
  write(sandbox.root, 'bin/cp', `#!/usr/bin/env bash
set -eu
if [[ "$1" == -R ]]; then
  if [[ -f "$FOUNDRY_FIXTURE/copy-first" ]]; then
    mkdir -p -- "$4"
    printf 'partial' > "$4/SKILL.md"
    exit 9
  fi
  touch "$FOUNDRY_FIXTURE/copy-first"
fi
exec "$FOUNDRY_FIXTURE_CP" "$@"
`, 0o755)
  sandbox.env.FOUNDRY_FIXTURE_CP = spawnSync('sh', ['-c', 'command -v cp'], { encoding: 'utf8' }).stdout.trim()
  /**
   * 错误码保留，两个条目均以当前目录实况独立观察。
   */
  const result = install(sandbox, '--hidden')
  assert.equal(result.status, 9)
  for (const name of ['first', 'second'])
    assert.equal(ignored(sandbox, name), readFileSync(join(sandbox.project, '.agents/skills', name, 'SKILL.md'), 'utf8') !== 'partial')
  assert.equal(existsSync(join(sandbox.project, 'mount-result')), false)
})

test('同包隐匿协议未知时保留安装并继续默认挂载', (t) => {
  /**
   * 有可观察副作用的未知版本脚本必须保持未执行。
   */
  const sandbox = installerFixture(t, ['current'], {
    hiddenScript: '#!/usr/bin/env bash\n# foundry-hidden-interface: 2\n: > unknown-script-ran\n',
  })
  if (!sandbox)
    return
  /**
   * 入口独立报告后置步骤结果，并保留真实复制和挂载输出。
   */
  const result = install(sandbox, '--hidden')
  assert.equal(result.status, 1)
  assert.match(result.stderr, /隐匿失败/)
  assert.equal(existsSync(join(sandbox.project, 'unknown-script-ran')), false)
  assert.equal(existsSync(join(sandbox.project, 'mount-result')), true)
  assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), 'current')
  assert.equal(ignored(sandbox, 'current'), false)
})

test('缺引擎入口时保留技能，隐匿和挂载均需经统一入口', (t) => {
  /**
   * 此包只有旧业务脚本，没有本次约定的统一入口。
   */
  const sandbox = installerFixture(t, ['current'], { mountPath: 'script/speckit-mount.sh' })
  if (!sandbox)
    return
  /**
   * 缺入口不能被业务脚本的存在掩盖。
   */
  const result = install(sandbox, '--hidden')
  assert.equal(result.status, 127, result.stderr)
  assert.match(result.stderr, /engine\/install\.sh/u)
  assert.equal(existsSync(join(sandbox.project, 'mount-result')), false)
  assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), 'current')
  assert.equal(ignored(sandbox, 'current'), false)
})

test('安装器直接透传引擎参数及退出码', (t) => {
  /**
   * 入口正文记录每次调用收到的参数，退出码由入口决定。
   */
  const sandbox = installerFixture(t, ['current'], {
    engineSource: 'printf "%s\\n" "$@" >> engine-arguments\nexit 31\n',
  })
  if (!sandbox)
    return
  /**
   * 显式隐匿和跳过挂载的选项须到达同一次入口调用。
   */
  const result = install(sandbox, '--hidden', '--no-mount')
  assert.equal(result.status, 31, result.stderr)
  /**
   * 路径与选项必须作为独立参数传给入口。
   */
  const args = readFileSync(join(sandbox.project, 'engine-arguments'), 'utf8').trimEnd().split('\n')
  assert.equal(args.length, 10)
  assert.deepEqual(args.slice(0, 6), ['--no-mount', '--hidden', '--project', sandbox.project, '--agent-root', '.agents/skills'])
  assert.equal(args[6], '--successful-skills-file')
  assert.match(args[7], /\/successful-skills\.json$/u)
  assert.equal(args[8], '--result-file')
  assert.match(args[9], /\/hidden-result\.json$/u)
})

test('安装器经真实引擎入口执行其他子插件脚本', (t) => {
  /**
   * 安装器无需知道该子插件的业务名称或目录。
   */
  const sandbox = installerFixture(t, ['current'], { mountPath: 'engine/custom/other-plugin.sh' })
  if (!sandbox)
    return
  /**
   * 通过真实归档、解包、复制及生成入口观察最终业务效果。
   */
  const result = install(sandbox)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(readFileSync(join(sandbox.project, 'mount-result'), 'utf8'), 'mounted\n')
  assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), 'current')
})

test('安装器保留经引擎执行的子脚本失败码及已安装技能', (t) => {
  /**
   * 子脚本使用独立退出码证明安装器没有误报成功或改写错误。
   */
  const sandbox = installerFixture(t, ['current'], { mountPath: 'engine/custom/failure.sh', mountSource: 'exit 31\n' })
  if (!sandbox)
    return
  /**
   * 安装成功和后置业务失败分别通过文件及退出码观察。
   */
  const result = install(sandbox)
  assert.equal(result.status, 31, result.stderr)
  assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), 'current')
})

test('隐匿脚本退出 0 且缺少核验明细时保留安装并报告隐匿失败', (t) => {
  /**
   * 脚本标记合法，结果只自报成功，没有已核验路径。
   */
  const sandbox = installerFixture(t, ['current'], {
    hiddenScript: `#!/usr/bin/env bash
# foundry-hidden-interface: 1
while [[ "$1" != --result-file ]]; do shift; done
printf '{"status":"success"}\n' > "$2"
`,
  })
  if (!sandbox)
    return
  /**
   * 验证入口还需要证实本次结果文件的内容。
   */
  const result = install(sandbox, '--hidden', '--no-mount')
  assert.equal(result.status, 1)
  assert.match(result.stderr, /隐匿失败/)
  assert.equal(readFileSync(join(sandbox.project, '.agents/skills/current/SKILL.md'), 'utf8'), 'current')
  assert.equal(ignored(sandbox, 'current'), false)
})
