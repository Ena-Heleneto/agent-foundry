# Tasks: 主线技能按环境构建与发布

**输入** [原始发布需求](../../../temp/b/1.md) · [原始评审需求](../../../temp/b/2.md) · [规格](spec.md) · [实施计划](plan.md) · [六个里程碑](mvu.md)

US1 为按环境构建，US2 为版本及发布，US3 为安装，US4 为代码评审和清理，US5 为分阶段接入。任务按原功能点与实施依赖编排。同一任务在相关里程碑中共享。工程开始前按项目约定保存并确认该 Task 的实施方案。实际测试、S3 回读与公网安装结果按 [验收指南](quickstart.md) 分别留证。

## 准备与前置验证

按待验提交建立干净输入，执行 [工具与基线检查](quickstart.md#1-本地工具和基线) 并将结果纳入 T001。其它功能正在开发的 profile 源码以所属工作的实际提交为准，组装候选时核对被测 SHA 和来源文件清单。T006、T011、T013 分别承担构建时序、安装包校验和发布边界的技术前置，后续实现沿各自通过的验证骨架推进。

## Job 底座

- [x] T023 [US2] 按 FR-015 在 `.github/workflows/` 创建 `skills-job-test.yml`、`skills-job-build.yml`、`skills-job-prepare-release.yml` 和 `skills-job-upload.yml`。首轮验收四个文件各自的可复用调用声明和基础 job 结构。业务 step 和相应测试按后续任务逐文件完成，事件流水线在四个 job 完成后由 T017 设计。 [实施顺序确认](spec.md#session-2026-11-30) · [实施方案与验收](implementation/T023.md)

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

构建 job 验收后，定版读取同次 `dist/` 并输出版本记录。 [T010 定版 job](#定版-job)

- [x] T009 [US2] 在 T001、T002 和 T008 后更新 packages/skills/build/plugins/vite-plugin-version/index.ts，每次构建开始时取一次当前 UTC 毫秒时间并写进 VERSION。验证两字段、固定测试时钟的同源构建字节一致，以及从隔离归档读取的时间戳与候选标识对齐。按 [数据模型](data-model.md) 核对包版本来自 package.json，UTC 毫秒时间戳采用固定宽度 YYYYMMDDTHHmmssSSSZ。 [实施方案与验收](implementation/T009.md)
- [x] T011 [US3] 在 T001、T002 后用 packages/skills/tests/distribution/hidden-contract.test.mjs 的真实归档和隔离 HTTPS 夹具验证包内 VERSION 读取、归档成员检查及项目写入边界，保留通过的测试骨架。 [验证方案与结果](implementation/T011.md)
- [ ] T012 [US3] 在 T009 和 T011 后调整 packages/skills/build/core/vite-plugin-curl/install.source.sh 与入口生成。实际验收默认首条和显式版本，分别验证归档 SHA-256、长度、下载地址与选中版本不匹配时零项目写入，并复验包内引擎及适用选项。同步 packages/skills/README.md 中安装契约与参数。 [SHA-256 实测](implementation/T012.md#sha-256-实测)

T009 和 T011 的包内 `VERSION` 取证对应原归档布局。当前发布标识取自构建输出的 `core/VERSION.JSON`。T012 沿用 T011 的归档成员和项目写入边界验证，用当前归档及版本记录按安装契约复验。 [构建复验](implementation/T024.md#2026-12-01-构建版本文件复验) · [安装契约](contracts/install.md#安装前置与结果)

## 专项改动后的构建评审与优化

- [ ] T003 [US4] 在 T002、T009 和 T012 完成后、T017 正式候选验收前，先评审本轮评审开始前的最新 `packages/skills/build/plugins` 及相关调用链，记录评审快照和纳入的相关未提交改动。对照 T002 历史结果确认仍成立的问题和新发现，再实施确认范围内的优化。专项问题保留原任务归属，用正常入口和分发回归核对处理结果。 [评审输入确认](requirements/raw/2026-11-26-review-current-code.md)

## R2 目录结构修改

### 构建 job

- [x] T024 [US2] 在 T023 后逐个补齐 `.github/workflows/skills-job-build.yml` 的业务 step。用 mise 准备环境，执行 `build --mode release`，由原构建插件直接写入 `dist/core/` 和 `dist/docs/`，由 `vite-plugin-pack-sha` 从 `core/payload/` 生成 `core/payload.gz` 并将归档摘要写入同次 `core/VERSION.JSON`。将 `dist/` 作为 `skills-build-dist` Artifact 交接给定版和上传。验收干净检出的实际构建与上传配置，检出步骤提供实际源码版本。 [构建方案](implementation/T024.md) · [独立构建验证结果](implementation/T024.md#独立构建验证结果)

### 定版 job

- [x] T010 [US2] 在 T009、T023 和 T024 完成后，于 `.github/workflows/skills-job-prepare-release.yml` 按业务操作逐个补齐定版 step。下载同次 `skills-build-dist`，读取 `core/VERSION.JSON` 的发布时间戳和 SHA-256，再填入归档字节长度和目标 HTTPS 下载地址。以 `versionJson` 输出包含 `version`、`url`、`bytes` 和 `sha256` 的版本记录。用 `dist/` 夹具核对输出及同次构建制品的原字节。 [候选和版本记录](data-model.md#发布候选) · [当前方案](implementation/T010.md#当前方案) · [只读交接复验](implementation/T010.md#本地只读交接复验) · [历史验收](implementation/T010.md#独立定版验证结果)

### 隔离发布与平台前置

- [ ] T013 [US2] 已用受控 S3 响应验证对象明确缺失、条件冲突和超时的可观察信号，供上传 step 使用。真实 R2 响应由获授权的测试环境运行及所需的独立故障验证补证，记录到本 Spec 的 analysis。同目标排队和实际跨 job 制品交接由 T017 验证。 [验证方案](implementation/T013.md) · [本地实测](analysis/s3-upload-preflight.md)
- [x] T014 [US2] 在 T010 完成且 T013 的适用前置通过后，逐个补齐 `.github/workflows/skills-job-upload.yml` 的业务 step。下载同次 `skills-build-dist`，接收定版的 [`versionJson` 记录](data-model.md#发布候选)。判断线上 `release.json` 是否存在，明确缺表时创建本地空表，已有表时下载并保留同次 GET 的源 ETag。两个分支都交接本地文件路径，供后续把本次条目置顶，保留历史原值和顺序。查询、下载或合并失败时终止。将归档、入口和版本表按目标对象键在本地组装。用最后一个「上传到 R2」step 依次 PUT 固定归档、根入口和版本表。在隔离对象存储验证请求顺序、三份文件原字节、条件冲突、失败终止与零重试。上传步骤已通过本地隔离对象存储验收。真实测试桶由后续平台验收验证。 [写入与核验顺序](contracts/build-and-publish.md#r2-写入与核验顺序) · [实施记录](implementation/T014.md)

### 隔离发布回归

- [x] T015 [US2] 在 T010 和 T014 完成后，于 `packages/skills/tests/distribution` 直接用实际定版和上传步骤及隔离对象存储复验首发、补发、并发条件冲突、归档身份和中途写失败，记录同目标旧历史保留及三对象可读证据，为 T016 的连续发布门禁提供用例。旧工作流测试只移植仍有效的断言。 [隔离连续发布实测](implementation/T015.md#本地验收)

## 测试流水线

- [x] T016 [US2] 在 `packages/skills/package.json` 提供 `test:release`，运行 T008 的环境构建、T012 已验收的选包与 SHA-256 验证、T015 的隔离连续发布。三组用例本地通过，缺工具、缺用例、失败或跳过时返回失败。安装入口的固定归档键与长度校验沿 T012 继续验收。 [本地验收](implementation/T017.md#本地验收与待验项)
- [ ] T025 [US2] `.github/workflows/skills-job-test.yml` 已接通真实门禁。三组通过后才交接 `skills-release-lock`，输出 `passed` 和实际检出的完整 SHA。三组命令和 SHA 核对已在本地复验，实际 GitHub 作业的输出与构建消费在 T017 首跑核对。 [实施与本地证据](implementation/T025.md)

## 测试环境流水线接入

- [ ] T017 [US2] 本地已按 FR-015 接通 `.github/workflows/skills-pipeline-release.yml` 的测试 → 构建 → 定版 → 上传。待提交并推送到 `feature/init` 后在 GitHub 核对同一事件只跑一条发布链，验收测试与构建 SHA、锁文件、`dist/`、`versionJson`、目标和 mode、同目标排队及真实 `release` 环境取值。三组均通过且 SHA 一致才放行，删除事件和运行重试跳过发布。失败或缺失结果均为零部署。正式候选评审证据由 T003 提供。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)

## 环境接入与验收

本阶段接续 R2 目录结构修改里程碑。公网安装和生产接入有各自的前置。

- [ ] T018 [US5] 按适用授权验收 T017 中真实 `release` 流水线写入测试桶的结果。上传成功后按 [验收指南](quickstart.md#4-从测试桶回读同次对象) 独立回读同次三份对象，保存目标、候选、归档 SHA-256、入口原字节与索引首条证据。公网根缺省时使用认证 S3 地址完成本轮验收。
- [ ] T019 [US5] 在 T018 的三组门禁与实际回读通过后，依据 [发布契约](contracts/build-and-publish.md#入口配置与制品交接) 接入 `.github/workflows/skills-pipeline-production.yml` 手动入口并复用四个 job。每次生产发布先对所选提交实际运行三组门禁，核对测试、`production` 模式的发布构建和交接候选的 SHA 一致及生产桶身份；确认正式候选排除 `profile` 及其派生数据、发布材料齐备，且未改变默认 `build`。用受控失败场景验证门禁失败、跳过、结果缺失或 SHA 不符均为零部署。实际外部操作按对应授权执行。
- [ ] T020 [US5] 在 T018 及测试桶真实公网根和相应授权具备后，依据本 Spec 的 quickstart.md 核对缓存和绑定实际 HTTPS 根的入口字节。发现历史认证 S3 地址时，先备份版本表并核对对应归档，经维护者明确授权完成地址切换，回读确认只变更必要的 URL，保留版本、顺序、归档键、长度和摘要。在隔离项目验证公网默认安装。发生历史地址迁移时，在另一个项目显式安装一个受影响版本。按实际前置和结果留证。
- [ ] T021 [US5] 在 T018 后依据当前有效入口更新 packages/skills/README.md 或受影响的既有说明，分别说明测试桶、生产及公网的实际状态，并核对示例路径、参数和必要前置。生产或公网待验时记录前置，取得 T019 或 T020 的新证据后同步。

## 结案前清理

- [ ] T022 在本期实施及适用验证后、整体结案前，核对 packages/skills、.github/workflows 和本 Spec 中的临时探针、失效代码与过程文档。记录位置、用途依据、清理或保留结果及引用回归。保护有效版本管理逻辑、验证骨架、历史事实及证据。无清理项时同样留证。

## 用户故事与独立验收

主任务用用户故事标记定位，表中的共享前置由原任务提供。各故事验收按规格独立取证。

| 用户故事             | 主任务                                                                                                                                             | 独立验收信号                                                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| US1 按环境交付       | [T006 至 T008](#环境机制)                                                                                                                          | 读取真实产物，默认 `build` 与显式 `--mode production` 选择一致；`development`、`release` 按声明选择，四类消费者一致。      |
| US2 连续发布         | [T023](#job-底座)、[T009](#临时版本管理)、[T024、T010、T013、T014、T015](#r2-目录结构修改)、[T016、T025](#测试流水线)、[T017](#测试环境流水线接入) | 从无索引起在隔离目标连续发布两次，首条指向后次，首发仍可取回。故障时同次零重试和未完成版本零登记，门禁按同提交取实际结果。 |
| US3 固定入口安装     | [T011、T012](#临时版本管理)                                                                                                                        | 用两份真实归档核对默认首条和显式版本的实际下载、安装文件。归档 SHA-256、长度或下载地址与所选版本不匹配时，项目写入为零。   |
| US4 插件评审与旧脚本 | [T001、T002](#构建插件评审与优化)、[T003](#专项改动后的构建评审与优化)、[T004、T005](#旧脚本引用核查与清理)                                        | 从源码复核风格、逐项评审、直接和动态引用及处置记录，带有效消费者的文件零误删。                                             |
| US5 分阶段接入       | [T018 至 T021](#环境接入与验收)                                                                                                                    | 同次测试桶归档、入口和索引首条读回与候选一致。生产使用选定提交和生产桶，公网安装由实际 HTTPS 地址独立验证。                |

## 依赖与推荐顺序

T001 先固定风格和回归基线。T002 与 T004 的调用调查可并行，各自写评审记录。T008 的环境产物及 T009 的版本插件已验收，T012 安装入口完成后做 T003 集中评审，用评审开始时的最新代码验证整体构建行为，为正式发布候选验收提供前置。

T023 交付四个 job 底座，T024 与 T010 已验收独立构建和定版输出，T014 与 T015 已验收隔离上传和连续发布。T016 已接入三组门禁并在本地通过，T025 的真实测试步骤及 T017 的流水线已接通。GitHub 首跑核对门禁输出、同次制品、队列和实际环境配置。

T017 的实际 GitHub 运行通过后，T018 独立回读该次测试桶对象。T019 与 T020 在 T018 后按各自条件推进。T020 的公网状态单独报告，生产接入以三组门禁及 T018 的实际 S3 回读为准。T022 位于执行序列末尾。

[用户故事和里程碑依赖图](analysis/spec-analysis/README.md#里程碑流转) 展示共享前置、隔离发布对测试门禁的输入，以及测试环境验收后的两个分支。

## 并行安排

- US4 起步时 T001 与 T004 可并行调查，分别记录用户手写风格和旧脚本调用。T005 依赖两者的结果。
- US1 与 US3 在 T001、T002 完成后可以分别推进 T006 的 Vite 夹具和 T011 的归档夹具。安装入口改动仍等候选身份和安装前置通过。
- US2 可先做 T023，同时推进独立的 T011 安装夹具。T023 后，T013 的对象存储前置可独立于定版和集中评审推进。业务 step 按上文顺序逐个 job 文件完成。
- US5 在 T018 通过后，T019 生产入口准备与 T020 公网验证可按各自前置独立推进，共享同次测试桶证据。

## 交付顺序

US1 环境机制、隔离发布与三组门禁已在本地完成验证。提交本轮流水线变更后，先验证 GitHub 运行和测试桶回读，再按各自前置完成生产接入及公网安装验收。末尾复用 T022 做结案前清理。
