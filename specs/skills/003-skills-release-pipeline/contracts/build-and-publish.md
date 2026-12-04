# 构建与发布契约

## 构建入口

集合选择直接使用 Vite 当次 `mode`。技能包仅保留 `build`：不传 `--mode` 时使用默认 `production`，也可传入 `--mode development`、`--mode release` 或 `--mode production`。默认与显式 `production` 选择一致。扫描函数接收插件从 Vite 构建环境取得的 mode，`vite.config.ts` 不代传，不在 Node 扫描模块读取 `import.meta.env.MODE`，也不增加自定义环境变量。集合配置支持静态布尔值与按 mode 计算的 `enabled`。下表是 T008 已验证的当前集合配置，不是正式生产发布的候选清单。 [验收结果](../implementation/T008.md#实际结果)

| 集合     | development    | release | production（含默认 build） |
| -------- | -------------- | ------- | -------------------------- |
| coding   | 启用           | 启用    | 启用                       |
| frontend | 启用           | 启用    | 启用                       |
| workflow | 启用           | 启用    | 启用                       |
| eval     | 沿当前本地开关 | 排除    | 排除                       |
| profile  | 启用           | 启用    | 启用                       |

扫描优先使用集合配置的有效 `enabled`（布尔值或按当前 mode 求值）。当前 `defineCollectionHandle` 默认填入 `enabled: true`；只有扫描实际收到的配置没有 `enabled` 时，才走旧规则：`development` 纳入集合，`release` 和 `production` 仅纳入 `publish: true` 的集合。随后才选择技能级 `enabled`。集合插件发现额外尊重已有 plugin 开关，可以运行没有启用技能但声明了适用插件的启用集合。继续保留已有的缺配置、导入错误、链接和安装名冲突处理，并确认消费者间原有差异的实际影响。

同次快照为技能复制、引擎插件发现、隐匿列表和 Spec Kit 挂载提供依据。真实写出使用当次解析的输出目录，安装映射与技能复制共用包内相对路径。T008 已用含空格的相对和绝对 `outDir` 验证映射与正文在同一输出目录。内存构建返回生成的挂载材料，保持磁盘输出不被改写。测试发布和正式生产的构建制品应包含同次 `core/VERSION.JSON`、`core/install.sh`、`core/download-base.txt`、适用的引擎和技能、安装映射、说明、许可和实际必要的通知文件。归档成员来自 `core/payload/`。正式生产候选的交付范围和材料由 T019 验收，默认 `build` 继续按上表选择集合。 [T008 分项验证](../implementation/T008.md#分项修复与剩余验收)

## 入口、配置与制品交接

- 完整发布按「测试 → 构建 → 定版 → 上传」执行四个独立 job。事件工作流以 `skills-pipeline-*.yml` 命名，直接声明 job 及依赖。首轮范围及后续测试时机见 [规划](../plan.md)。
- 发布工作流通过 `$/` 引用同一工作流提交下 `.github/actions/skill/` 的复合 Action。各业务操作使用独立具名步骤，job 负责解析环境配置和交接输入输出。R2 凭据通过上传 Action 的输入传入，仅用于对象存储操作。 [同仓库 Action 引用](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#example-using-an-action-in-the-same-repository-as-the-workflow-at-the-running-commit-recommended)
- `skills-pipeline-release.yml` 接收 `feature/init` 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [测试环境入口](../../../../.github/workflows/skills-pipeline-release.yml) · [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
- 测试流水线显式传入 `release` 模式，构建、定版与上传绑定 GitHub `release` 环境。Vite 按模式加载必填的 `VITE_SKILLS_DOWNLOAD_BASE_URL`，将同一个 HTTPS 下载根写入 `core/install.sh` 和 `core/download-base.txt`。上传接收 GitHub `release` 环境中的 R2 桶配置和凭据。生产入口接入时以 `production` 模式构建，上传使用对应的生产桶配置和凭据。 [构建 Action](../../../../.github/actions/skill/build/action.yml) · [上传 Action](../../../../.github/actions/skill/upload/action.yml)
- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。测试作业生成锁文件并按它安装，三组测试通过后将锁文件作为 `skills-release-lock` Artifact 交给构建。构建用同一份锁文件和同一工具配置生成目标模式的 `dist/`，以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。
- Vite 各生产插件直接写入 `dist/core/` 和 `dist/docs/`。`core/payload/` 展开引擎与技能。`vite-plugin-pack-sha` 用 GNU tar 打包该目录内的文件，生成 `core/payload.gz` 后，把归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON` 的 `sha256`。`core/install.sh` 提供同次入口，归档之外的发布说明、许可和技能清单位于 `docs/`。定版读取同次 `core/download-base.txt` 的下载根、`core/VERSION.JSON` 的时间戳和 SHA-256，以及 `core/payload.gz` 的字节长度，通过 `versionJson` 输出单条 JSON。 [定版 Action](../../../../.github/actions/skill/prepare-release/action.yml)
- 上传下载同次 `skills-build-dist`，原样使用 `core/payload.gz` 和 `core/install.sh`。定版 job 通过 `outputs` 导出 `versionJson`，上传 job 通过 `needs` 取值并传给上传 Action。上传随后通过 S3 判断目标桶根 `release.json` 是否存在。明确缺表时创建本地空表，已有表时下载并保留同次 GET 的源 ETag。两个分支都交接本地版本表路径，供后续将 `versionJson` 的条目置顶。源 ETag 或缺失状态用于最后一步条件写表。[数据模型](../data-model.md)
- 版本插件在构建开始时向时钟取值一次，将 `packageVersion` 和 `releaseTimestamp` 写入 `core/VERSION.JSON`。定版使用同次版本文件的 `releaseTimestamp` 确定版本记录的 `version` 和固定归档 URL，并原样输出该文件的 `sha256`。`core/VERSION.JSON` 缺失或无效时定版失败。上传用 `versionJson.version` 组装归档键，将同一条记录放到版本表首位。归档的实算摘要、入口原字节及版本表首条由独立验收核对。 [候选字段](../data-model.md#发布候选)
- 从调度进入到版本表写入完成，整条事件发布流水线按已验证目标分组，启用 queue: max 且不取消在途。多次触发以实际成功登记顺序置顶。队列满由平台取消，保留运行记录。旧工作流运行的重新尝试不进入部署，维护者另行触发时生成独立候选。 [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)

## R2 写入与核验顺序

| 次序                   | 对象或输入                                | 所需结果                                                                          |
| ---------------------- | ----------------------------------------- | --------------------------------------------------------------------------------- |
| 接收制品和版本记录     | 当次 `skills-build-dist` 与 `versionJson` | Artifact 提供归档和入口原文件，定版输出提供本次版本记录。                         |
| 判断线上版本表是否存在 | 目标桶根 release.json                     | 按前缀列举并精确匹配根键，输出 `source_missing`。权限、桶不存在或连接错误均终止。 |
| 创建空版本表           | 明确缺表                                  | 写入本地 `[]` 并输出 `path`。                                                     |
| 下载线上版本表         | 确认已有表                                | 下载旧表原文件，输出 `path` 和同次 GET 的 `source_etag`。下载失败终止。           |
| 生成待发布版本表       | 分支交接的本地版本表和本次版本记录        | 将本次条目置顶并保留历史原值及顺序，输出本地 `release.json` 的 `path`。           |
| 组装待上传文件         | 同次构建归档和入口、待发布版本表          | 按目标 R2 键在本地复制三份文件，输出目录 `path` 和固定归档键 `archive_key`。      |
| 创建归档               | release/<时间戳>/skills.tar.gz            | 用 If-None-Match: * 创建。冲突失败并保留现有对象。                                |
| 写入入口               | 根 install.sh                             | 写入同次构建的 core/install.sh 原字节。公网下载安装在真实下载根补齐后独立验收。   |
| 登记版本               | 根 release.json                           | 首发用 If-None-Match: * 创建，后续用基准 ETag 的 If-Match 更新。                  |

「上传到 R2」是最后一个 step，依次写入固定归档、根入口和版本表。测试桶验收时单独读取三份对象，核对归档摘要和长度、入口原字节及版本表首条。

发生错误即终止本次部署。网络中断导致请求提交状态未明时，可进行独立只读核对并记录实际信号。无论诊断结果如何，本次运行保留失败状态。先前部署的归档和旧 SHA 路径交由维护者处理。 [R2 条件写入](https://developers.cloudflare.com/r2/api/s3/conditional-operations/) · [R2 一致性](https://developers.cloudflare.com/r2/reference/consistency/) · [完整验证步骤](../quickstart.md)

## 下载根与切换

测试和生产发布分别在相应 Vite 模式配置实际 HTTPS 下载根。定版使用同次构建交付的下载根生成归档 URL。R2 S3 地址用于上传和按对象键认证回读。持久数据和运行证据中禁止存预签名 URL 或凭据。

测试桶切换公网下载时，核对根 install.sh 绑定的实际 HTTPS 下载根及现有索引是否含认证 S3 地址。有此类条目时，备份当前版本表，按实际归档键核对每条归档的摘要和字节长度，经维护者单独授权后迁移该条的 URL 到对应固定归档的公网地址。迁移后回读比对，保持版本、条目顺序、归档键、长度和 SHA-256。常规发布仍按原契约新增并保留历史条目。分别检查根入口与版本表缓存及固定归档，在隔离项目验收默认版本。存在迁移时，在另一个隔离项目显式安装至少一个已迁移的历史版本。 [R2 公网访问](https://developers.cloudflare.com/r2/buckets/public-buckets/) · [R2 缓存行为](https://developers.cloudflare.com/r2/reference/consistency/#caching)
