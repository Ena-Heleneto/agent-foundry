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

同次快照为技能复制、引擎插件发现、隐匿列表和 Spec Kit 挂载提供依据。真实写出使用当次解析的输出目录，安装映射与技能复制共用包内相对路径。T008 已用含空格的相对和绝对 `outDir` 验证映射与正文在同一输出目录。内存构建返回生成的挂载材料，保持磁盘输出不被改写。测试发布和正式生产的构建制品应包含同次 `core/VERSION`、`core/install.sh`、适用的引擎和技能、安装映射、说明、许可和实际必要的通知文件。归档成员来自 `core/payload/`。正式生产候选的交付范围和材料由 T019 验收，默认 `build` 继续按上表选择集合。 [T008 分项验证](../implementation/T008.md#分项修复与剩余验收)

## 入口、配置与制品交接

- 完整发布按「测试 → 构建 → 定版 → 上传」调用四个独立的 `skills-job-*.yml` 文件。事件流水线以 `skills-pipeline-*.yml` 命名，按事件选择 job 并声明依赖。首轮范围及后续测试时机见 [规划](../plan.md)。
- 测试入口沿用 feature/init 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
- 事件流水线复用同一组 job，按阶段接入 `release` 和 `production`，核对目标、mode、环境绑定与各自 R2 桶。沿用 SKILL_DEPLOY_RELEASE_R2 / SKILL_DEPLOY_R2 的账户和桶变量以及共用凭据。计划给相应前缀提供 DOWNLOAD_BASE_URL 非秘密配置。R2 凭据只在上传作业注入。上传作业执行受信工作流版本的脚本，候选字节作为输入读取。
- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。构建使用与门禁一致的锁定依赖和工具配置，生成目标模式的 `dist/` 并以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。
- Vite 各生产插件直接写入 `dist/core/` 和 `dist/docs/`。`core/payload/` 展开引擎与技能。`vite-plugin-pack-sha` 用 GNU tar 打包该目录内的文件，生成 `core/payload.gz`。`core/install.sh` 和 `core/VERSION` 提供同次入口与版本。`docs/` 接收已生成的说明、许可及技能清单。定版从同次构建的 `core/` 取得入口、版本和归档，将 `payload.gz` 原样交接为 `skills.tar.gz`，计算归档字节长度和 SHA-256 并生成 `version.json`。`skills-release-candidate` 制品包含归档、根入口和本次版本记录。
- 上传下载同次定版制品，核对归档与 `version.json`，保留定版交付的入口原字节，再通过 S3 读取目标桶根 `release.json`，将 `version.json` 的条目合并到首位。上传作业内保留同次读取的源 ETag 或明确缺失状态，供最后一步条件写表。 [数据模型](../data-model.md)
- 版本插件在构建开始时向时钟取值一次并写入 `core/VERSION`。定版读取其中的 `releaseTimestamp`，以校验后的值确定固定对象键和版本表 `version`。上传作业核对归档对象键、`version.json` 和版本表采用同一版本值。 [候选字段](../data-model.md#发布候选)
- 从调度进入到 S3 回读，整条事件发布流水线按已验证目标分组，启用 queue: max 且不取消在途。多次触发以实际成功登记顺序置顶。队列满由平台取消，保留运行记录。旧工作流运行的重新尝试不进入部署，维护者另行触发时生成独立候选。 [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)

## R2 写入与核验顺序

| 次序       | 对象或输入                     | 所需结果                                                                                                                                      |
| ---------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 校验交接   | 当次候选与单条 version.json    | 文件齐备，归档摘要和长度与版本条目相符，入口来自同次定版，下载地址与目标相符。                                                                |
| 准备版本表 | 目标桶根 release.json          | 上传作业读取旧表并合并本次条目，保留同次 GET 的 ETag。明确 NoSuchKey 时初始化。权限、桶不存在、连接错误、无效表、不兼容历史或重复标识均终止。 |
| 创建归档   | release/<时间戳>/skills.tar.gz | 用 If-None-Match: * 创建。成功后实际 S3 GET 回读，比对 SHA-256 和长度。冲突失败并保留现有对象。                                               |
| 写入入口   | 根 install.sh                  | 写入同次构建的 core/install.sh 字节，再回读。入口须可消费该目标已有的适用版本表。                                                             |
| 登记版本   | 根 release.json                | 首发用 If-None-Match: *，后续使用基准 ETag 的 If-Match。保留历史顺序和内容。                                                                  |
| 验收回读   | 同次三个对象键                 | 回读固定归档、根入口和根表，比对原始归档摘要、入口原字节和首条记录，记录版本历史与候选身份。                                                  |

发生错误即终止本次部署。网络中断导致请求提交状态未明时，可进行独立只读核对并记录实际信号。无论诊断结果如何，本次运行保留失败状态。先前部署的归档和旧 SHA 路径交由维护者处理。 [R2 条件写入](https://developers.cloudflare.com/r2/api/s3/conditional-operations/) · [R2 一致性](https://developers.cloudflare.com/r2/reference/consistency/) · [完整验证步骤](../quickstart.md)

## 下载根与切换

生产发布需配置实际生产 HTTPS 下载根。测试桶未配置公网根时，使用实际桶的 R2 S3 HTTPS 根加固定对象键形成仅供认证回读的 URL，将公网安装记录为缺前置。公开版本表使用实际公网下载根。持久数据和运行证据中禁止存预签名 URL 或凭据。

测试桶切换公网下载时，核对根 install.sh 绑定的实际 HTTPS 下载根及现有索引是否含认证 S3 地址。有此类条目时，备份当前版本表，按实际归档键核对每条归档的摘要和字节长度，经维护者单独授权后迁移该条的 URL 到对应固定归档的公网地址。迁移后回读比对，保持版本、条目顺序、归档键、长度和 SHA-256。常规发布仍按原契约新增并保留历史条目。分别检查根入口与版本表缓存及固定归档，在隔离项目验收默认版本。存在迁移时，在另一个隔离项目显式安装至少一个已迁移的历史版本。 [R2 公网访问](https://developers.cloudflare.com/r2/buckets/public-buckets/) · [R2 缓存行为](https://developers.cloudflare.com/r2/reference/consistency/#caching)
