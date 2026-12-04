# 验收指南：主线技能按环境构建与发布

按下列步骤复验，独立保存门禁、S3 回读和公网安装结果。当前工作区的 `release` 构建、同次定版和三组门禁已通过本地验证。更新后的 GitHub 运行、同次测试桶回读和公网安装待验。 [范围与现状](spec.md) · [本地实测](implementation/T012.md#构建制品交接下载根)

测试环境入口按「测试 → 构建 → 定版 → 上传」编排四个 job。验收时核对同次锁文件、构建制品、版本 JSON、排队和放行结果。 [流水线接入](implementation/T017.md)

## 1. 本地工具和基线

以待验证的明确提交建立干净工作区。准备 mise 工具链，生成本次锁文件并按它安装依赖。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。

运行实际构建前，在对应 Vite 模式提供有效的 HTTPS 下载根 `VITE_SKILLS_DOWNLOAD_BASE_URL`。测试配置使用 `packages/skills/.env.release`，生产配置使用 `packages/skills/.env.production`。 [模式与制品交接](contracts/build-and-publish.md#入口配置与制品交接)

```bash
git rev-parse HEAD
pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts
pnpm install --frozen-lockfile --ignore-scripts
pnpm --filter @foundry/preset-config run build
pnpm --filter @foundry/skills run check-types
pnpm --filter @foundry/skills run lint
pnpm --filter @foundry/skills run test
node --test packages/skills/tests/distribution/{vite-plugin-skill,vite-plugin-engine,speckit-mount,hidden-contract}.test.mjs
node --test packages/skills/tests/distribution/{pipeline-workflow,runner-archive,collection-mode,vite-mode}.test.mjs
```

预期满足目标包的类型检查和相关回归。验证实际动态加载的挂载子插件也进入类型检查。此前基线为 Node 64 项和 Python 39 项，Node 运行前需具备 jq。工作流与归档回归读取现行 YAML，核对真实 Vite 构建、构建制品交接和组装失败信号。

## 2. 在同一提交运行三组门禁

CI 与本地验收均调用技能包的 `test:release`。提交核对后执行如下命令。

```bash
command -v jq
command -v uv
command -v aws
git rev-parse HEAD
pnpm --filter @foundry/skills run test:release
```

| 用例         | 输入和操作                                                                                                                           | 预期观察                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 按环境选择   | 运行无参数的 `build` 以及显式 `--mode development`、`--mode release`、`--mode production`，加入集合与技能级开关夹具。                | 默认与显式 `production` 选择一致；各 mode 按配置过滤集合，`release` 生成测试发布材料。未知 mode 失败。                  |
| 安装器选包   | 生成两份不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再为实际入口提供 SHA-256 不匹配的归档。 | 请求的下载地址和安装文件对应选中记录。SHA-256 不符时失败且无项目写入。默认挂载、`--no-mount`、`--hidden` 沿原接口复核。 |
| 持久化与顺序 | 在独立对象存储边界执行实际版本准备及发布逻辑，首发后补发旧提交，并模拟同目标连续请求、读表错误、条件冲突和中途写入失败。             | 第一轮从确认缺失开始，第二轮置顶并保留首发。归档目录与同次构建版本标识一致。失败运行零重试、零未完整条目登记。          |

本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。实际队列调度在 GitHub 联调时验收。 [发布契约](contracts/build-and-publish.md) · [T012](implementation/T012.md#收尾验收)

连续发布用例可单独运行，需 Node、Python 3、jq 和 PATH 中的 AWS CLI v2。

```bash
python3 -B packages/skills/tests/distribution/test_release_upload.py
```

<a id="容器构建与产物导出"></a>

### Vite 构建归档验收

构建 job 用 mise 管理环境并执行技能包的 Vite 构建。依赖就绪后，从仓库根以相同命令验证隔离目录中的归档。

```bash
(
  set -euo pipefail
  archive_check_dir="$(mktemp -d)"
  mise exec -- pnpm --filter @foundry/skills run build --mode release --outDir "$archive_check_dir"
  archive="$archive_check_dir/core/payload.gz"
  test -d "$archive_check_dir/core/payload/engine"
  test -d "$archive_check_dir/core/payload/skill"
  test -d "$archive_check_dir/docs"
  tar -tzf "$archive" engine/install.sh skill/coding/document-changed-symbols/SKILL.md >/dev/null
  mkdir "$archive_check_dir/extracted"
  tar -xzf "$archive" -C "$archive_check_dir/extracted"
  diff -qr "$archive_check_dir/core/payload" "$archive_check_dir/extracted"
  archive_sha="$(sha256sum < "$archive")"
  jq -e --arg sha256 "${archive_sha%% *}" '
    (.packageVersion | type == "string" and length > 0)
    and (.releaseTimestamp | type == "string" and test("^[0-9]{8}T[0-9]{9}Z$"))
    and (.sha256 == $sha256)
  ' "$archive_check_dir/core/VERSION.JSON" >/dev/null
  test -s "$archive_check_dir/core/install.sh"
)
```

记录构建输入、实际归档成员、`VERSION.JSON` 中的归档摘要和入口字节。构建 job 将归档及版本文件随 `dist/` 交接，定版直接采用版本文件的时间戳和摘要，并用同一归档的字节长度生成 `versionJson` 输出。上传取得同次 `dist/` 和这条记录。

## 3. 比较同源构建与交接候选

用两个干净输出目录及同一已确认的源码 SHA、依赖和构建模式。下例仅在隔离验收的 Node 进程中固定测试时钟，版本插件读取当次时间并写入 `VERSION.JSON`。

```bash
(
  set -euo pipefail
  comparison_dir="$(mktemp -d)"
  cat > "$comparison_dir/clock.cjs" <<'JS'
Date.now = () => Date.parse('2026-11-25T12:09:05.123Z')
JS
  export NODE_OPTIONS="--require=\"$comparison_dir/clock.cjs\""
  pnpm --filter @foundry/skills run build --mode release --outDir "$comparison_dir/first"
  pnpm --filter @foundry/skills run build --mode release --outDir "$comparison_dir/second"
  diff -qr "$comparison_dir/first" "$comparison_dir/second"
  jq -e '.releaseTimestamp == "20261125T120905123Z"' "$comparison_dir/first/core/VERSION.JSON" >/dev/null
)
```

预期两份输出的文件相对路径和原字节一致。准备发布时核对 `core/VERSION.JSON` 的 `releaseTimestamp` 与候选对象键及版本表条目同值，并比较同次版本文件的 `sha256`、归档实算摘要和定版 `versionJson` 输出的 `sha256`。再核对定版记录的字节长度及入口原字节。Vite 按稳定路径顺序打包并统一成员时间，定版和上传复用本次生成的归档原字节。

## 4. 从测试桶回读同次对象

在已有适用授权的情况下，将本轮工作流、门禁脚本、构建改动和旧文件删除随目标提交推送到 `feature/init`，由 `skills-pipeline-release.yml` 触发。`release` 构建的工作区须具备 `packages/skills/.env.release` 的真实 HTTPS 下载根配置 `VITE_SKILLS_DOWNLOAD_BASE_URL`。上传使用 GitHub `release` 环境的 R2 配置。 [推送入口](../../../.github/workflows/skills-pipeline-release.yml) · [配置约定](contracts/build-and-publish.md#入口配置与制品交接)

在同次 GitHub 运行中记录触发与被测及实际构建 SHA、三组测试结果、实际目标和上传步骤。下载同次 `skills-build-dist`，从 `core/VERSION.JSON` 取得发布时间戳和摘要，以 `core/download-base.txt` 的下载根和固定归档键得到 `CANDIDATE_ARCHIVE_URL`。用 `core/payload.gz` 与 `core/install.sh` 作为归档和入口的回读对照。上传成功后用已有授权配置的 AWS CLI 独立回读三个对象。以下操作只读取 R2。

```bash
(
  set -euo pipefail
  : "${RELEASE_BUCKET:?需要本次实际测试桶}"
  : "${RELEASE_R2_ENDPOINT:?需要本次实际 R2 S3 地址}"
  : "${RELEASE_VERSION:?需要本次实际发布时间戳}"
  : "${CANDIDATE_ARCHIVE:?需要本次原始归档路径}"
  : "${CANDIDATE_ENTRY:?需要本次安装脚本路径}"
  : "${CANDIDATE_ARCHIVE_URL:?需要本次候选的固定归档地址}"
  readback_dir="$(mktemp -d)"
  aws --endpoint-url "$RELEASE_R2_ENDPOINT" s3api get-object \
    --bucket "$RELEASE_BUCKET" --key "release/$RELEASE_VERSION/skills.tar.gz" "$readback_dir/skills.tar.gz"
  aws --endpoint-url "$RELEASE_R2_ENDPOINT" s3api get-object \
    --bucket "$RELEASE_BUCKET" --key install.sh "$readback_dir/install.sh"
  aws --endpoint-url "$RELEASE_R2_ENDPOINT" s3api get-object \
    --bucket "$RELEASE_BUCKET" --key release.json "$readback_dir/release.json"
  archive_sha256="$(sha256sum "$CANDIDATE_ARCHIVE" | cut -d ' ' -f 1)"
  archive_bytes="$(wc -c < "$CANDIDATE_ARCHIVE")"
  readback_sha256="$(sha256sum "$readback_dir/skills.tar.gz" | cut -d ' ' -f 1)"
  readback_bytes="$(wc -c < "$readback_dir/skills.tar.gz")"
  [[ "$readback_sha256" == "$archive_sha256" ]] || { printf '%s\n' '归档 SHA-256 不匹配' >&2; exit 1; }
  [[ "$readback_bytes" == "$archive_bytes" ]] || { printf '%s\n' '归档字节长度不匹配' >&2; exit 1; }
  cmp "$CANDIDATE_ENTRY" "$readback_dir/install.sh"
  jq -e --arg version "$RELEASE_VERSION" --arg url "$CANDIDATE_ARCHIVE_URL" \
    --arg sha256 "$archive_sha256" --argjson bytes "$archive_bytes" \
    '.[0] | .version == $version and .url == $url and .sha256 == $sha256 and .bytes == $bytes' \
    "$readback_dir/release.json"
)
```

在该次发布完成后单独回读。若已发生后续发布，当前根对象可能属于随后运行，使用已有的同次验收证据或另作授权验收。预期归档实际 SHA-256 和字节数一致，入口原字节一致，首条的 version、url、bytes、sha256 全部对应实际候选和归档键。任一读取或比对失败即结束本次验收并返回失败。第一次明确缺表、第二次含历史及故障结果各按实际过程记录。

## 5. 公网验证与生产接入

完成三组门禁和测试桶回读后，可依授权接入手动生产入口。每次手动运行对该次所选提交实际执行三组门禁。核对测试、`production` 模式的发布构建和交接候选的 SHA 一致以及生产桶身份。检查候选归档不含 `profile` 技能、插件及适用派生内容，并具备构建契约要求的完整发布材料。分别以门禁失败、跳过、缺结果和候选 SHA 不符进行受控验收，预期均无部署。

测试桶公网下载安装在实际 HTTPS 根和授权具备后独立执行。以测试环境的完整下载根作为 `PUBLIC_DOWNLOAD_ROOT`，运行同次 `release` 构建生成的入口，再核对实际版本表。历史条目若存认证 S3 地址，备份版本表并按对象键逐项核对归档长度和摘要。取得维护者授权后迁移必要 URL，确认回读只改变下载地址，版本、顺序和固定归档保持一致。记录迁移及缓存核对结果。 [下载根与切换](contracts/build-and-publish.md#下载根与切换)

```bash
(
  set -euo pipefail
  : "${PUBLIC_DOWNLOAD_ROOT:?需要测试环境完整的 HTTPS 下载根}"
  : "${ISOLATED_SPEC_KIT_PROJECT:?需要已准备的隔离项目}"
  : "${CANDIDATE_ENTRY:?需要对应公网发布的原始入口路径}"
  if [[ -n "${HISTORICAL_RELEASE_VERSION:-}" ]]; then
    : "${HISTORICAL_SPEC_KIT_PROJECT:?需要另一个隔离项目}"
    [[ ! "$ISOLATED_SPEC_KIT_PROJECT" -ef "$HISTORICAL_SPEC_KIT_PROJECT" ]] || {
      printf '%s\n' '默认与历史版本验收须使用不同项目' >&2
      exit 1
    }
  fi
  public_check_dir="$(mktemp -d)"
  curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' \
    "${PUBLIC_DOWNLOAD_ROOT%/}/install.sh" --output "$public_check_dir/install.sh"
  cmp "$CANDIDATE_ENTRY" "$public_check_dir/install.sh"
  (
    cd "$ISOLATED_SPEC_KIT_PROJECT"
    bash "$public_check_dir/install.sh" --no-mount
  )
  if [[ -n "${HISTORICAL_RELEASE_VERSION:-}" ]]; then
    cd "$HISTORICAL_SPEC_KIT_PROJECT"
    bash "$public_check_dir/install.sh" "$HISTORICAL_RELEASE_VERSION" --no-mount
  fi
)
```

入口字节比对失败时，安装器不执行。对照实际索引首条、HTTPS 下载对象、安装摘要和项目文件。发生历史地址迁移时，将 HISTORICAL_RELEASE_VERSION 设为其中一个受影响的版本，在另一个隔离项目显式安装，并将实际地址、校验值和安装结果与迁移后版本表对应。适用挂载和隐匿另核对真实调用及其输出。公网状态不足时记录缺前置，S3 校验结果保留自身判定。
