# 模板中的组件名统一改为大写

<!-- foundry-recording {"session": "01a22eee-6202-7b70-88c2-4f9df917cc44", "project": "/home/ena/workspace/ena/agent-foundry/feature/init", "origin": "/home/ena/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "模板中的组件名统一改为大写", "parentTurn": "01a22ef6-25f2-77b1-9f2e-ca9a0db133ac", "dispatchCall": "6a28c7a2-3d01-4185-b8ca-b9f1b0613833"}, "title": "模板中的组件名统一改为大写"} -->

会话 `01a22eee-6202-7b70-88c2-4f9df917cc44` · 开启 `2026-12-01T00:08:24.345Z` · 目录 `/home/ena/workspace/ena/agent-foundry/feature/init`

## 2026-12-01 <!-- turn-01a22eee-992c-71c0-b66f-1ed2a97d3fdd -->

<!-- foundry-message 发起 44 c4fd8266d2ba4508a575e1cf9d78502a -->

### 用户 · 发起

@specs/docs/001-docs-site-framework 接下来应该做什么

<!-- foundry-message-end c4fd8266d2ba4508a575e1cf9d78502a -->

<!-- foundry-message 回复 996 ad8f98dc6d1748daa11cc19bf3b4c80a -->

### 主代理 · 回复

**下一步做 T009，把 `frontend` 和 `workflow` 两个样例集合接入共享数据。** T001 的 Nuxt UI 集成和 T002 的路由、布局骨架都已验收。当前集合页仍在路由里写死这两个标识。 [T002 验收记录](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/implementation/T002.md:49) · [集合页源码](/home/ena/workspace/ena/agent-foundry/feature/init/apps/docs/app/pages/skills/[collection]/index.vue:10)

1. **T009 共享样例数据。** 在 `apps/docs/app/data/skills.ts` 定义两个集合，每个至少包含一个样例技能。让集合页从这份数据查找，并验证两个集合地址可直达、可刷新，未知集合返回 404。后续顶栏和技能侧栏共用这份数据。 [T009 任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:22)
2. **T003 → T004 → T005 全局导航。** 依次接入桌面和手机菜单，再验收两种视口都能切换模块、点品牌回首页、从技能菜单进入集合。复验旧安装指南的直达与刷新，以及未知文档的 404。 [导航任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:24)

全局导航验收通过后，再填充技能详情、Spec Kit 栏目、MCP 和项目开发文档占位页，以及首页章节。正式集合说明等技能包交付已验收的 `dist/docs`，目前本地该目录为空。 [执行顺序](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:87)

<!-- foundry-message-end ad8f98dc6d1748daa11cc19bf3b4c80a -->

[查看经过](details/01a22eee-992c-71c0-b66f-1ed2a97d3fdd.md)

---

## 2026-12-01 <!-- turn-01a22ef6-25f2-77b1-9f2e-ca9a0db133ac -->

<!-- foundry-message 发起 30 75ad5ba703fe49228a1615964649f7e5 -->

### 用户 · 发起

修改一下代码，template 中的组件使用都是用大写的形式

<!-- foundry-message-end 75ad5ba703fe49228a1615964649f7e5 -->

<!-- foundry-message 回复 117 2bfbcdaf56ae4c63b64497181023f4e2 -->

### 主代理 · 回复

文档站 Vue 模板中的组件标签已统一为 PascalCase，例如 `<DocsLayoutShell>`、`<DocsPlaceholder>` 和 `<UHeader>`。

组件大小写检查、lint、类型检查和生产构建均通过。

<!-- foundry-message-end 2bfbcdaf56ae4c63b64497181023f4e2 -->

[查看经过](details/01a22ef6-25f2-77b1-9f2e-ca9a0db133ac.md)

---

## 2026-12-01 <!-- turn-01a22f1d-349d-7b72-9edf-a16f74f0a1c0 -->

<!-- foundry-message 发起 8 d73a086a7d464019a507c7cc24376640 -->

### 用户 · 发起

接下来应该做什么

<!-- foundry-message-end d73a086a7d464019a507c7cc24376640 -->

<!-- foundry-message 回复 588 9577ec79c7ac4f74acfacc5448124004 -->

### 主代理 · 回复

**下一项开发任务是 T009。** 开工时可以一并把 `spec.md` 和 `plan.md` 的命名约定同步到当前代码：目录和文件名用小写连字符，Vue 模板的组件标签用 PascalCase，例如 `<DocsLayoutShell>`。 [规格](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/spec.md:168) · [方案](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/plan.md:91)

T009 要把目前写死在路由里的 `frontend` 和 `workflow` 提取到 `app/data/skills.ts`。每个集合放至少一个样例技能，验证两个集合页能直达和刷新，未知集合返回 404。完成后按 **T003 → T004 → T005** 接入桌面和手机全局导航并验收。 [任务清单](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:22)

<!-- foundry-message-end 9577ec79c7ac4f74acfacc5448124004 -->

[查看经过](details/01a22f1d-349d-7b72-9edf-a16f74f0a1c0.md)

---

## 2026-12-01 <!-- turn-01a22f1f-11cb-7300-9788-ac2ca811240b -->

<!-- foundry-message 发起 13 eb99ca081f574eeab8ea31d064ba8012 -->

### 用户 · 发起

009是哪个部分，要做什么

<!-- foundry-message-end eb99ca081f574eeab8ea31d064ba8012 -->

<!-- foundry-message 回复 408 161b499343ca4b4491c84b4d1a75c4f2 -->

### 主代理 · 回复

**T009 是文档站 Phase 2 的任务，负责技能文档模块（`/skills`）的集合样例数据。** 这份数据会供集合页、顶部技能子菜单和技能侧栏共用。 [T009 任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:22)

1. 在 `apps/docs/app/data/skills.ts` 定义 `frontend` 和 `workflow` 两个样例集合。每个集合有标识、名称、占位说明和至少一个样例技能。技能记录标识、名称和所属集合。
2. 让集合页按 URL 里的标识查找这份数据，替换当前写死的判断。验收时直接打开并刷新 `/skills/frontend` 和 `/skills/workflow`，确认显示各自的占位页，未知集合返回 404。

<!-- foundry-message-end 161b499343ca4b4491c84b4d1a75c4f2 -->

---

## 2026-12-01 <!-- turn-01a22f20-9355-7520-b1d3-1b30320177a9 -->

<!-- foundry-message 发起 17 18be582f6ace465aaa1abd88950a29f5 -->

### 用户 · 发起

等等，不对吧，当时不是说的动态扫描

<!-- foundry-message-end 18be582f6ace465aaa1abd88950a29f5 -->

<!-- foundry-message 回复 638 862b3f4687144f5c9ce938abaedd12fc -->

### 主代理 · 回复

查到的“动态扫描”约定是在 **技能包构建阶段**，用 `scanCollections` 发现并筛选集合。文档站这边，T009 写的是用两组样例验证集合页和导航共用数据，正式集合说明则从构建产物 `dist/docs` 读取。 [当时的扫描讨论](/home/ena/workspace/ena/agent-foundry/feature/init/.specify/memory/conversation-recording/records/2026-11-26/01a215de-36db-7eb2-940e-537dffb2e5ab.md:23) · [文档站方案](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/research.md:43)

我刚才把“两组样例”说成了“手写两组集合”，把验收数据和实现方式混在了一起。**如果你指的是文档站也要自动发现集合**，T009 应该用 `frontend` 和 `workflow` 作为扫描输入，让集合页和导航共用扫描结果。当前任务还缺一项明确约定，就是文档站具体扫描哪份输入。 [T009](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:22)

<!-- foundry-message-end 862b3f4687144f5c9ce938abaedd12fc -->

<!-- foundry-message 补充 12 0ee70ec302c9450088483f79e8e2a666 -->

### 用户 · 补充

emm，行吧同步spec

<!-- foundry-message-end 0ee70ec302c9450088483f79e8e2a666 -->

[查看经过](details/01a22f20-9355-7520-b1d3-1b30320177a9.md)
