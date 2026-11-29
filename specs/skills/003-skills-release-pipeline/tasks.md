# Tasks: 主线技能按环境构建与发布

**输入** [原始发布需求](../../../temp/b/1.md) · [原始评审需求](../../../temp/b/2.md) · [规格](spec.md) · [实施计划](plan.md) · [六个里程碑](mvu.md)

US1 为按环境构建，US2 为版本及发布，US3 为安装，US4 为代码评审和清理，US5 为分阶段接入。任务按原功能点与实施依赖编排。同一任务在相关里程碑中共享。工程开始前按项目约定保存并确认该 Task 的实施方案。实际测试、S3 回读与公网安装结果按 [验收指南](quickstart.md) 分别留证。

## 准备与前置验证

按待验提交建立干净输入，执行 [工具与基线检查](quickstart.md#1-本地工具和基线) 并将结果纳入 T001。其它功能正在开发的 profile 源码以所属工作的实际提交为准，组装候选时核对被测 SHA 和来源文件清单。T006、T011、T013 分别承担构建时序、安装包校验和发布边界的技术前置，后续实现沿各自通过的验证骨架推进。

## 流水线编排底座

- [ ] T023 [US2] 按 FR-015 在 `.github/workflows/` 拆出 `skills-job-test.yml`、`skills-job-build.yml`、`skills-job-prepare-release.yml` 和 `skills-job-upload.yml` 四个独立可复用 job，由 `skills-pipeline-release.yml` 编排测试 → 构建 → 定版 → 上传的依赖。交付以文件与调用关系为准。新入口保留在底座状态，现有入口继续承接发布，切换归 T017。各 job 的业务 step 和相关测试留到后续任务，生产入口由 T019 接入。

## 构建插件评审与优化

- [x] T001 [US4] 在仓库代码风格文档记录用户手写风格、可定位源码和当前规则，在 T001 实施记录保存构建及回归基线。 [代码风格](coding-style.md) · [T001 实施记录与复跑基线](implementation/T001.md)
- [x] T002 [US4] 在 T001 后全量评审 packages/skills/build/plugins 及其构建、安装和测试调用链，将问题、调用影响、实际证据和处置归属存入本 Spec 的 analysis/build-plugin-review.md。 [实施方案](implementation/T002.md) · [评审与复跑证据](analysis/build-plugin-review.md)

最新代码的集中评审与优化安排在 [T003](#专项改动后的构建评审与优化)，已完成的 T002 保留为对照。

## 旧脚本引用核查与清理

- [x] T004 [P] [US4] 逐文件审阅 packages/skills/script，核对直接和动态引用、构建入口、安装、工作流、测试与历史迁移，将真实消费者、失效路径、夹具和用途未定项写入本 Spec 的 analysis/legacy-script-review.md。 [实施方案](implementation/T004.md) · [逐文件核查与复跑](analysis/legacy-script-review.md)
- [ ] T005 [US4] 在 T001 和 T004 后，仅清理 packages/skills/script 内已证实无消费者的旧代码，用受影响的调用及回归核对删除结果，在 analysis/legacy-script-review.md 逐项记录保留理由。

## 环境机制

T007 保留实施当时的任务与证据；当前构建入口和集合矩阵按 [T008 验收口径](implementation/T008.md)，不再要求 T007 当时的三个独立构建脚本。

- [x] T006 [US1] 在 T001 和 T002 后，用隔离 Vite 构建验证配置回调和插件上下文能取得实际 `mode`：默认 build 为 `production`，显式 development、release、production 分别保持原值；在同一进程连续构建时不得串用上次 mode。记录命令、观察值和失败边界，形成 T007 的 mode 传递验证依据；不改工作流或直接调用 Vite 的脚本。 [实施方案与实测](implementation/T006.md)
- [x] T007 [US1] 在 T006 验证通过后，为集合配置增加布尔值或按 Vite mode 求值的 `enabled`，由共享扫描函数接收并校验当次 mode，先过滤集合再扫描技能；显式 `enabled` 优先，缺省时兼容旧 `publish`。移除扫描调用方各自传入的 `publishOnly` 环境判断，避免与统一 mode 来源冲突。在 packages/skills/package.json 增加 `build:development`、`build:release`、`build:prod`，令既有 `build` 保持 Vite 默认 production。更新集合配置与分发回归，确认环境选择及 `build`/`build:prod` 一致；暂不改工作流、scripts/dev/mount-speckit.sh 和其他直接调用 Vite 的脚本。 [实施方案与实测](implementation/T007.md)
- [x] T008 [US1] 在 T007 后复验技能复制、集合插件、隐匿及包内挂载产物均采用同次选择。通过同一 `build` 覆盖默认 `production` 和显式 `--mode production`、`development`、`release`，按当前配置保留 `profile`，用隔离夹具验证禁用集合及技能级禁用项，并确认 `release` 保留测试发布材料。用隔离 Vite 构建验证 `outDir`、`write: false`，并验证默认容器导出及归档。不修改或执行临时脚本 `scripts/dev/mount-speckit.sh`，不改工作流；生产发布要求仍由 T019 验收。 [验收方案与实测](implementation/T008.md) · [复验证据](implementation/T008.md#2026-11-27-续接验收) · [范围确认](requirements/raw/2026-11-26-temporary-mount-script-scope.md)

## 临时版本管理

- [x] T009 [US2] 在 T001、T002 和 T008 后更新 packages/skills/build/plugins/vite-plugin-version/index.ts，每次构建开始时取一次当前 UTC 毫秒时间并写进 VERSION。验证两字段、固定测试时钟的同源构建字节一致，以及从隔离归档读取的时间戳与候选标识对齐。按 [数据模型](data-model.md) 核对包版本来自 package.json，UTC 毫秒时间戳采用固定宽度 YYYYMMDDTHHmmssSSSZ。 [实施方案与验收](implementation/T009.md)
- [ ] T010 [US2] 在 T009 和 T023 后，于 `.github/workflows/skills-job-prepare-release.yml` 补齐定版 step，以符合候选契约的隔离制品夹具和受控 S3 响应完成验收。T014 负责用同次实际构建制品验证跨 job 交接。下载成功时另存新条目置顶的版本表，保留历史原值和顺序以及源 ETag。明确缺失时新建并记录缺失状态，其他读取错误、无效表及标识冲突终止。按 [数据模型](data-model.md#版本表与准备快照) 校验候选发布标识、固定归档地址、字节长度和 SHA-256，交接新表制品与源状态。 [原方案与历史验收](implementation/T010.md) · [当前状态](implementation/T010.md#当前状态) · [流水线内准备确认](requirements/raw/2026-11-27-release-table-workflow.md)
- [ ] T011 [US3] 在 T001、T002 后用 packages/skills/tests/distribution/hidden-contract.test.mjs 的真实归档和隔离 HTTPS 夹具验证包内 VERSION 读取、归档成员检查及项目写入边界，保留通过的测试骨架。
- [ ] T012 [US3] 在 T009 和 T011 后调整 packages/skills/build/plugins/vite-plugin-curl/install.source.sh 与入口生成。实际验收默认首条和显式版本，分别验证 SHA-256、长度、VERSION 不匹配时零项目写入，并复验包内引擎及适用选项。同步 packages/skills/README.md 中安装契约与参数。

## 专项改动后的构建评审与优化

- [ ] T003 [US4] 在 T002、T009 和 T012 完成后、T014 接入发布工作流前，先评审本轮评审开始前的最新 `packages/skills/build/plugins` 及相关调用链，记录评审快照和纳入的相关未提交改动。对照 T002 历史结果确认仍成立的问题和新发现，再实施确认范围内的优化；专项问题保留原任务归属，用正常入口和分发回归核对处理结果。 [评审输入确认](requirements/raw/2026-11-26-review-current-code.md)

## R2 目录结构修改

### 隔离发布与平台前置

- [ ] T013 [US2] 在 T001、T002 和 T023 后，依据 [发布契约](contracts/build-and-publish.md) 在 step 阶段针对 `.github/workflows/skills-pipeline-release.yml` 验证同目标排队、制品交接及 S3 明确缺失、条件冲突和超时的可观察信号。隔离验证可继续，需真实平台的结果在与外部配置相关的实现和运行前按授权补齐，证据回填到本 Spec 的 analysis。
- [ ] T014 [US2] 在 T023 和 T003 完成，且 T010、T012 和 T013 的适用前置通过后，在 `.github/workflows/skills-job-build.yml` 和 `.github/workflows/skills-job-upload.yml` 接通构建和上传 step，通过 `.github/workflows/skills-pipeline-release.yml` 接入 T010 的定版交接，并验证同次实际构建制品能传给定版和上传。验证目标白名单、从归档 VERSION 读取并校验发布标识、同次候选及新表交接、读表至回读串行、固定归档后写入口再条件写表，以及失败终止和零重试。将测试目标构建接到 `build --mode release`，同步包内说明的构建和发布入口。按 [数据模型](data-model.md) 核对以下约束。「正式候选的目标与环境一致：release 对应测试桶，production 对应生产桶；先接 release，生产入口由 T019 接入。」 「固定键 release/<时间戳>/skills.tar.gz、正的安全整数字节数、小写 64 字符十六进制 SHA-256。」 「同候选的入口原字节摘要和长度，上传根入口前后核对。」 「由目标确定的 HTTPS 下载根。access 标明公网或需认证的 S3 验收，仅作为交接和运行证据。」 「工作流运行身份，供跨 job 核对和结果追溯。」
- [ ] T015 [US2] 在 T014 后用 packages/skills/tests/distribution 的实际发布实现与隔离对象存储复验首发、补发、并发、归档身份和中途写失败，记录同目标旧历史保留及三对象可读证据。旧工作流测试只移植仍有效的断言。

## 测试流水线

- [ ] T016 [US2] 在 T008、T012 和 T015 后于 packages/skills/package.json 串起 test:release，实际运行已有三组构建、选包和连续发布证据，验证缺工具、失败、跳过均返回不放行。
- [ ] T017 [US2] 在 T014 和 T016 后在 `.github/workflows/skills-job-test.yml` 实现测试 step 并接入 `.github/workflows/skills-pipeline-release.yml`，以触发 SHA 核对被测及待构建提交。验证三组同次真通过才进入部署、删除事件跳过及失败零放行。门禁接通后，将现有推送和可复用调用从 `.github/workflows/skills-deploy-release.yml` 迁至新入口，核对调用方连续性和同一事件仅有一条发布链。按 [数据模型](data-model.md) 核对以下约束。「实际检出的完整提交 SHA，三组门禁、构建及制品核验采用同值。」

## 环境接入与验收

本阶段接续 R2 目录结构修改里程碑。公网安装和生产接入有各自的前置。

- [ ] T018 [US5] 在 T017 和实际测试桶操作授权具备后，按本 Spec 的 quickstart.md 执行 release 真实部署与同次三对象回读，保存目标和候选、归档 SHA-256、入口原字节与索引首条的证据。
- [ ] T019 [US5] 在 T018 的三组门禁与实际回读通过后，参考已有的 `.github/workflows/skills-deploy-prod.yml.example` 草稿接入 `.github/workflows/skills-pipeline-production.yml` 手动入口并复用四个 job。每次生产发布先对所选提交实际运行三组门禁，核对测试、`production` 模式的发布构建和交接候选的 SHA 一致及生产桶身份；确认正式候选排除 `profile` 及其派生数据、发布材料齐备，且未改变默认 `build`。用受控失败场景验证门禁失败、跳过、结果缺失或 SHA 不符均为零部署。实际外部操作按对应授权执行。
- [ ] T020 [US5] 在 T018 及测试桶真实公网根和相应授权具备后，依据本 Spec 的 quickstart.md 核对缓存和绑定实际 HTTPS 根的入口字节。发现历史认证 S3 地址时，先备份版本表并核对对应归档，经维护者明确授权完成地址切换，回读确认只变更必要的 URL，保留版本、顺序、归档键、长度和摘要。在隔离项目验证公网默认安装。发生历史地址迁移时，在另一个项目显式安装一个受影响版本。按实际前置和结果留证。
- [ ] T021 [US5] 在 T018 后依据当前有效入口更新 packages/skills/README.md 或受影响的既有说明，分别说明测试桶、生产及公网的实际状态，并核对示例路径、参数和必要前置。生产或公网待验时记录前置，取得 T019 或 T020 的新证据后同步。

## 结案前清理

- [ ] T022 在本期实施及适用验证后、整体结案前，核对 packages/skills、.github/workflows 和本 Spec 中的临时探针、失效代码与过程文档。记录位置、用途依据、清理或保留结果及引用回归。保护有效版本管理逻辑、验证骨架、历史事实及证据。无清理项时同样留证。

## 用户故事与独立验收

主任务用用户故事标记定位，表中的共享前置由原任务提供。各故事验收按规格独立取证。

| 用户故事             | 主任务                                                                                   | 独立验收信号                                                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| US1 按环境交付       | [T006 至 T008](#环境机制)                                                                | 读取真实产物，默认 `build` 与显式 `--mode production` 选择一致；`development`、`release` 按声明选择，四类消费者一致。 |
| US2 连续发布         | [T023](#流水线编排底座)、[T009、T010](#临时版本管理)、[T013 至 T015](#r2-目录结构修改)、[T016、T017](#测试流水线) | 从无索引起在隔离目标连续发布两次，首条指向后次，首发仍可取回。故障时同次零重试和未完成版本零登记，门禁按同提交取实际结果。 |
| US3 固定入口安装     | [T011、T012](#临时版本管理)                                                              | 用两份真实归档核对默认首条和显式版本的实际下载、安装文件。摘要、长度或包内版本不匹配均为零项目写入。                       |
| US4 插件评审与旧脚本 | [T001、T002](#构建插件评审与优化)、[T003](#专项改动后的构建评审与优化)、[T004、T005](#旧脚本引用核查与清理) | 从源码复核风格、逐项评审、直接和动态引用及处置记录，带有效消费者的文件零误删。                                             |
| US5 分阶段接入       | [T018 至 T021](#环境接入与验收)                                                          | 同次测试桶归档、入口和索引首条读回与候选一致。生产使用选定提交和生产桶，公网安装由实际 HTTPS 地址独立验证。                |

## 依赖与推荐顺序

T001 先固定风格和回归基线。T002 与 T004 的调用调查可并行，各自写评审记录。主线先做 T008 环境产物验收，再做 T009 版本插件与 T012 安装入口；两项代码改动完成后做 T003 集中评审，用评审开始时的最新代码验证整体构建行为，再接入 T014 发布工作流。T023 可先完成测试环境的编排底座，T010、T013、T014 和 T017 在后续 step 阶段推进。T011 的包读取夹具可独立推进。所有实现和授权检查沿原 Task 的适用前置生效。

隔离发布的 T015 为 T016 第三组门禁提供实际逻辑。T017 通过后进入 T018，T019 与 T020 在 T018 后按各自条件推进。T020 的公网状态单独报告，生产接入以 T018 的门禁及实际 S3 回读为准。T022 位于执行序列末尾。

[用户故事和里程碑依赖图](analysis/spec-analysis/README.md#里程碑流转) 展示共享前置、隔离发布对测试门禁的输入，以及测试环境验收后的两个分支。

## 并行安排

- US4 起步时 T001 与 T004 可并行调查，分别记录用户手写风格和旧脚本调用。T005 依赖两者的结果。
- US1 与 US3 在 T001、T002 完成后可以分别推进 T006 的 Vite 夹具和 T011 的归档夹具。安装入口改动仍等候选身份和安装前置通过。
- US2 可先做 T023，同时推进独立的 T011 安装夹具。T023 后，T010 的定版 step 和 T013 的平台前置可并行；上传依赖同次版本表与候选，三组门禁在三类结果具备后统一接入。
- US5 在 T018 通过后，T019 生产入口准备与 T020 公网验证可按各自前置独立推进，共享同次测试桶证据。

## 交付顺序

首个可独立验收的交付范围是 US1 环境机制。先完成 T001、T002 的风格与评审前置，随后用 T006 至 T008 交付可核对的模式产物。接下来交付版本身份和安装，复核最新构建代码及适用回归，再完成隔离发布、三组门禁及经过授权的测试桶回读。末尾复用 T022 做结案前清理。
