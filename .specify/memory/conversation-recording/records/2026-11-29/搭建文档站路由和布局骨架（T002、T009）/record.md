# 搭建文档站路由和布局骨架（T002、T009）

<!-- foundry-recording {"session": "01a227e1-be9d-78b3-8d34-f9bd47b4432b", "project": "/home/by152/workspace/ena/agent-foundry/feature/init", "origin": "/home/by152/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "搭建文档站路由和布局骨架（T002、T009）", "parentTurn": "01a227e1-e368-7f33-92e2-13a337adbb9e", "source": "manual"}, "title": "搭建文档站路由和布局骨架（T002、T009）"} -->

会话 `01a227e1-be9d-78b3-8d34-f9bd47b4432b` · 开启 `2026-11-29T15:17:15.558Z` · 目录 `/home/by152/workspace/ena/agent-foundry/feature/init`

## 2026-11-29 <!-- turn-01a227e1-e368-7f33-92e2-13a337adbb9e -->

<!-- foundry-message 发起 45 -->

### 用户 · 发起

@specs/docs/001-docs-site-framework 接下来应该做什么了

<!-- foundry-message 回复 906 -->

### 主代理 · 回复

**下一步从 T002 开始，和 T009 一起完成文档站基础阶段。** T001 的 Nuxt UI 集成已验收，Figma 转换线 T017–T021 也已完成，165 个画板全部通过验收。当前 `apps/docs` 仍主要使用通配路由和默认布局，任务表中的五模块路由和四种布局骨架还待落实。 [任务清单](/home/by152/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:17) · [Figma 验收](/home/by152/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/analysis/figma-conversion.md:144)

1. **T002** 建立五个模块和样例集合的最小可达页面，以及四种布局骨架。验收有效地址能直接打开并刷新，未知地址仍返回 404。
2. **T009** 建立 `frontend`、`workflow` 两个样例技能集合，每组至少一个技能，供全局菜单和技能目录共用。
3. **T003–T005** 在这个基础上完成桌面和手机全局导航，独立验收首个可用版本，再推进首页 3D、技能目录和 Spec Kit 栏目。 [MVP 实施顺序](/home/by152/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:140)

正式技能说明接入（T015–T016）等 `packages/skills` 的真实 `dist/docs` 通过发布流程验收后再做，样例站点可以先推进。 [正式产物依赖](/home/by152/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:79)

[查看经过](details/01a227e1-e368-7f33-92e2-13a337adbb9e.md)

---

## 2026-11-29 <!-- turn-01a227e9-2d43-7f21-bee2-785558b2c355 -->

<!-- foundry-message 发起 12 -->

### 用户 · 发起

002是要开始改代码了吗

<!-- foundry-message 回复 245 -->

### 主代理 · 回复

是，T002 是文档站开始改页面代码的任务。它会在 `apps/docs` 里搭建五个模块和样例集合的最小页面，以及四种布局骨架，然后验证有效地址能直接打开和刷新、未知地址返回 404。

这一轮做到页面可达即可。桌面和手机全局菜单属于后续的 T003–T005。 [T002 任务定义](/home/by152/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:21)
