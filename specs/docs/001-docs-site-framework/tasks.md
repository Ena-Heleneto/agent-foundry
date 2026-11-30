---
description: "Agent Foundry 文档站框架的实现任务"
---

# Tasks: Agent Foundry 文档站框架

**Input**: `specs/docs/001-docs-site-framework/` 中的 `spec.md`、`plan.md`、`mvu.md`、`research.md`、`data-model.md`、`contracts/site-navigation.md` 与 `quickstart.md`

先搭建并验收全站骨架，再沿用骨架逐模块填充业务内容。每个 checkbox 记录该任务的工程状态，详细方案在开工前写入 `implementation/<Task ID>.md`。

## Phase 1: Setup（共享技术前置）

**Purpose**: 验证 Nuxt UI 与现有应用基础的集成，为模块页面和导航提供共享组件能力。

- [x] T001 在 `apps/docs/package.json`、`apps/docs/nuxt.config.ts` 和根 `pnpm-lock.yaml` 接入 Nuxt UI；核对其 Nuxt 配置及与现有 UnoCSS `presetWind3`、属性化前缀 `un-` 的样式共存，运行 docs workspace lint、类型检查和构建。若发现冲突，记录可复现输入、影响与恢复方案，不静默替换 Nuxt UI。 [实施及验收](implementation/T001.md)

## Phase 2: 搭建基础骨架的路由和布局

让五个模块和样例集合有可访问的页面容器。每个模块先用可区分的标题和占位区，四套布局提供共享顶栏、主内容区和适用的侧栏位置。

- [x] T002 沿用 `apps/docs/app/app.vue`，在 `apps/docs/app/layouts/` 用 Nuxt UI 页面组件搭建 `home`、`skill`、`work-with-speckit`、`empty` 四套布局，预留顶栏、主区和适用侧栏。按导航契约建立 `/`、`/skills`、`/skills/{collection}`、`/mcp`、`/workflow`、`/development` 的最小页面。逐项核对五个模块入口及既有安装指南的直达与刷新，未知文档继续返回 404。 [实施及验收](implementation/T002.md)
- [ ] T009 在 `apps/docs/app/data/skills.ts` 提供 `frontend`、`workflow` 两个可替换样例集合及每集合至少一个技能，保存集合标识、名称、说明占位、技能标识、技能名和归属。样例集合页用此数据识别有效集合，两处集合导航共用这份数据。用两个样例验证稳定标识能定位对应集合页。

## Phase 3: 接通并验收基础骨架的全局导航

US1（P1）用最小页面验收整站入口。桌面和手机读者能切换四个文档模块、用品牌返回首页，并在技能模块通过子菜单打开样例集合。

- [ ] T003 [US1] 在 `apps/docs/app/components/docs/global-navigation.vue` 实现桌面品牌、四个一级入口及仅在技能模块显示的集合子菜单，并接入四套布局的共享顶栏。品牌指向 `/`，各入口采用导航契约的路径，集合子菜单读取 T009 的样例数据。
- [ ] T004 [US1] 在 `apps/docs/app/components/docs/mobile-global-menu.vue` 接入可开关的手机全局菜单，提供四个一级入口及技能模块的集合子菜单。在开发服务操作菜单开关和各链接，确认集合链接进入对应骨架页，桌面导航亦可使用。
- [ ] T005 [US1] 在 `apps/docs/app/pages/[...slug].vue` 保持未知文档的 404 和「文档不存在」提示。用桌面和手机从五个模块操作全局导航、品牌和技能集合入口，逐项直达并刷新 `/`、`/skills`、`/mcp`、`/workflow`、`/development`、`/getting-started/installation`，并核对未知文档的 404 和提示。US1 浏览器验收通过后进入内容填充。

## Phase 4: 填充技能集合与详情

US3（P1）先让样例详情地址可用，再把两级目录接到技能布局的侧栏。使用两个样例集合及各自技能独立验收两处入口一致、目录操作、内容、直达、刷新和 404。

- [ ] T011 [US3] 复用 `skill` 布局和 T009 数据，在 `apps/docs/app/pages/skills/[collection]/index.vue` 填充可替换的说明区域，在 `apps/docs/app/pages/skills/[collection]/[skill].vue` 提供详情路由，显示技能名称、所属集合和「文档待补充」。
- [ ] T010 [US3] 在 `apps/docs/app/components/skills/directory.vue` 使用 T009 的同一份数据生成侧栏两级目录，接入 T011 的集合和技能地址。操作集合展开和收起、手机目录开关，核对当前集合和技能标记，以及与 `docs/global-navigation.vue` 一致的集合名称和目标。
- [ ] T012 [US3] 在集合和详情路由对无效集合、技能返回 404 和「文档不存在」提示。直达并刷新各样例的集合及技能地址，确认 `/skills` 的展示范围为 T009 样例目录。

## Phase 5: 填充 Spec Kit 栏目和占位文档

US4（P1）在骨架内填入两个可替换栏目和两类占位文档。桌面和手机独立验收栏目切换，以及两个文档入口的直达与刷新。

- [ ] T013 [US4] 在 `apps/docs/app/data/workflow.ts` 定义至少两个示例栏目，提供标识、可替换的名称、标题和正文。在 `apps/docs/app/pages/workflow/[section].vue` 和 `apps/docs/app/components/workflow/navigation.vue` 接入栏目路由及一级侧栏，在桌面和手机切换栏目时核对 URL、选中态、标题及正文同步。
- [ ] T014 [US4] 在 `apps/docs/app/pages/mcp.vue` 和 `apps/docs/app/pages/development.vue` 的 `empty` 布局页填入各自的标题和占位说明。从共享菜单进入，再直接打开并刷新 `/mcp`、`/development`，核对各页内容与入口。

## Phase 6: 填充首页章节和 3D

US2（P1）先交付可纵向翻阅的静态章节，再为两章接入相互独立的模型。桌面和手机分别使每章模型失败或 WebGL 不可用，核对本章静态替代、另一章、正文和全局导航。

- [ ] T007 [US2] 沿用 T002 的 `apps/docs/app/pages/index.vue`，用 `apps/docs/app/components/home/section.vue` 实现 Skills、MCP 两个纵向全屏章节。SSR 呈现包名、可替换占位正文和静态替代，桌面和手机均可按顺序翻阅并读取内容。
- [ ] T006 [US2] 在 `apps/docs/package.json` 和 `pnpm-lock.yaml` 加入 Three.js，用 `apps/docs/app/components/home/model-scene.client.vue` 的最小场景验证客户端渲染隔离。分别触发 WebGL 不可用和资源加载失败，核对失败可捕获、已创建资源可释放。将实测状态和失败转移更新到 [技术图示](diagrams.md)，运行 docs 类型检查和构建。
- [ ] T008 [US2] 复用 T006 验证通过的 `home/model-scene.client.vue`，在 T007 的两章分别接入独立 Three.js 模型与失败回退。逐章注入模型加载失败，确认本章替代可见、另一章正常、共享菜单可操作，并按实际实现复核 [技术图示](diagrams.md)。

## Phase 7: User Story 5 - 在技能包产物就绪后接入集合说明（Priority: P2）

**Goal**: 从技能包实际 `dist/docs` 读取集合说明，遵守省略、`true`、文件名、`false` 和缺失文件规则；缺失隔离于单个集合。

**Independent Test**: 使用技能包真实构建并验收的 `dist/docs`，验证省略/`true` 读 README、字符串读取指定文件、`false` 不读取、缺文件告警并占位且其他集合继续显示。

### Implementation

- [ ] T015 [US5] 在实现 `apps/docs/` 接入前确认 `packages/skills` 已交付并通过其发布流程验收的真实 `dist/docs` 产物；将源产物路径、元数据字段及默认 README/指定文件布局记录在 `specs/docs/001-docs-site-framework/analysis/` 的实际验收材料中，前置缺失时记录缺项与恢复条件，不以临时模拟内容判定已接入。
- [ ] T016 [US5] 在 `apps/docs/content.config.ts`、`apps/docs/nuxt.config.ts` 及 `apps/docs/app/` 按真实产物接入各集合说明；省略或 `true` 读取默认 README、字符串读取集合目录指定文件、`false` 跳过说明；分别以真实五类输入验收，缺文件警告准确定位且仅影响该集合，其他有效说明仍展示。

## Phase 8: User Story 6 - 一次启动将原型页面和状态转换为可编辑画板（Priority: P2）

**Goal**: 基于实际原型清单先验收代表性批次，再运行一次全量转换并保存可复用方法和逐项证据。

**Independent Test**: 获得真实原型与可编辑目标 Design 文件后，先用首页和至少一个内页的桌面/手机版本一次生成至少四块可编辑画板；代表性验收通过后再一次全量运行并核对全部清单。

### Implementation

- [x] T017 [P] [US6] 在 `specs/docs/001-docs-site-framework/analysis/figma-conversion.md` 建立真实原型盘点和输入记录；取得可访问的 Figma Make 原型或可运行源码、以及可编辑目标 Design 文件/工作区权限后，逐项记录五模块可达页面/视图、适用桌面/手机视口、默认画面、改变可见导航布局的展开态和不同正文的 Spec Kit 栏目。缺任何前置时记录阻塞原因与恢复条件。 [实施方案](implementation/T017.md) · [盘点记录](analysis/figma-conversion.md)
- [x] T018 [US6] 在 `specs/docs/001-docs-site-framework/analysis/figma-conversion.md` 对照真实清单比较批量 URL 导入、Figma MCP Code to canvas，以及至少一种 AI 或脚本驱动的清单采集方式对页面/交互状态的覆盖能力；记录各自限制、实际采用方式、运行输入及目标文件，不以公开文档能力替代本项目实测。 [实施方案](implementation/T018.md) · [转换方式实测](analysis/figma-conversion.md#t018-转换方式实测)
- [x] T019 [US6] 在 `specs/docs/001-docs-site-framework/analysis/figma-conversion.md` 执行一次代表性转换：覆盖首页和至少一个内页各自适用的桌面、手机视图，一次启动在同一 Design 文件生成至少四块具名画板；逐项检查文字/布局可编辑性、正文/导航状态、字体/图片差异及 3D/动画处理，保存画板链接、结果和设计协作者对替代项的确认。 [实施方案](implementation/T019.md) · [代表性试转记录](analysis/figma-conversion.md#t019-代表性试转)
- [x] T020 [US6] 仅在 T019 代表性批次验收通过后，于 `specs/docs/001-docs-site-framework/analysis/figma-conversion.md` 对真实全量清单执行一次转换；核对清单每项唯一对应同一 Design 文件内具名画板，满足 FR-012 条件的比例为 100%，保存全部链接、逐项结果、差异和失败/未执行恢复条件。 [实施方案](implementation/T020.md) · [验收记录](analysis/figma-conversion.md#t020-全量转换)
- [x] T021 [US6] 仅在 T020 全量验收通过后，将实际可复用输入、权限、页面清单维护方式、批量运行步骤、画板组织/链接、动态内容处理和失败重跑方法写入 `specs/docs/001-docs-site-framework/spec.md` 的「转换方法复用」章节；未通过或前置缺失时如实记录结果，不填写推测的方法。 [实施方案](implementation/T021.md) · [复用方法](spec.md#转换方法复用)

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: 对已具备前置的交付范围完成工程和端到端核验，并清理开发过程产物。

- [ ] T022 在 `specs/docs/001-docs-site-framework/quickstart.md` 和 `specs/docs/001-docs-site-framework/analysis/` 记录实际执行的 docs lint、类型检查、build 及桌面/手机验收输入、预期和结果；失败、未执行、缺前置分别列明，不把构建成功代替用户流程验收。
- [ ] T023 在 `apps/docs/` 及 `specs/docs/001-docs-site-framework/` 按代码调用、配置、文档语义和引用核对开发期间产生的临时/失效产物；清理可确认无用项并在 `specs/docs/001-docs-site-framework/analysis/` 记录定位、依据、处置与引用检查，无需清理或用途未明的项也记录范围、保留理由和后续条件。

## 依赖与执行顺序

1. **基础骨架。** 复用 T001 的兼容验收，执行 T002 → T009 → T003 → T004 → T005。用最小占位页验收 US1，明确全站路由、布局和导航可以复用。
2. **内容填充。** US1 通过后，推荐按技能（T011 → T010 → T012）、Spec Kit 和占位页（T013 → T014）、首页（T007 → T006 → T008）推进。先验证技能地址和其他文档页能复用骨架。三个故事可按文件隔离推进并各自验收，Three.js 验证通过是 T008 的前置。
3. **正式集合说明。** 样例技能集合页和真实、已通过发布流程验收的 `dist/docs` 就绪后，执行 T015 → T016。样例站点可先验收。
4. **Figma 转换。** T017–T021 已独立验收。原型及编辑权限支持盘点、实测和试转，代表性批次通过后才运行全量，随后把实际方法写入规格。 [转换验收](analysis/figma-conversion.md)
5. **收尾。** T022 验收已具备前置的范围并记录缺项，T023 在最后执行。

## Notes

- `[P]` 只标记文件隔离且无未完成依赖的任务；任务 checkbox 是唯一工程状态。
- 阶段顺序表达推进建议，Task ID 用于定位原任务和证据。
- 本清单未另列测试框架/TDD任务；规格未要求特定测试框架，故事测试通过浏览器操作作为任务验收内容。
- 每个任务进入实施前须按项目实现准备流程读取其原始方案、实际源码与前置；未满足任务内写明的外部条件时，仅记录缺项与恢复条件，不伪报通过。
