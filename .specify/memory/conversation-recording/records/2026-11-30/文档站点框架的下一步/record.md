# 文档站点框架的下一步

<!-- foundry-recording {"session": "01a22b85-26eb-7861-aa4d-71b80388e675", "project": "/home/ena/workspace/ena/agent-foundry/feature/init", "origin": "/home/ena/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "文档站点框架的下一步", "parentTurn": "01a22b85-496b-7ce2-a29d-88a991253ee8", "dispatchCall": "9e7075b5-f760-4347-a976-dd482de6f983"}, "title": "文档站点框架的下一步"} -->

会话 `01a22b85-26eb-7861-aa4d-71b80388e675` · 开启 `2026-11-30T08:14:36.291Z` · 目录 `/home/ena/workspace/ena/agent-foundry/feature/init`

## 2026-11-30 <!-- turn-01a22b85-496b-7ce2-a29d-88a991253ee8 -->

<!-- foundry-message 发起 47 2a3cd15ef3754a5299dd37f156a5cac5 -->

### 用户 · 发起

@specs/docs/001-docs-site-framework 我们接下来应该做什么了

<!-- foundry-message-end 2a3cd15ef3754a5299dd37f156a5cac5 -->

<!-- foundry-message 回复 1063 8f72e82254494c55bd322e208d0954ad -->

### 主代理 · 回复

**下一步是做 T002 的实现准备，先把文档站的路由和布局骨架跑通。** T001 的 Nuxt UI 与 UnoCSS 共存已验收，Figma 转换也已有 165/165 块画板通过的记录。当前 `apps/docs` 仍由 Nuxt Content 的通配页承接旧文档入口。 [T001 验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/implementation/T001.md:11) · [Figma 验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/analysis/figma-conversion.md:130)

1. **T002** 建好首页、技能、MCP、Spec Kit 协作、项目开发五个模块和四套布局。验证新旧入口都能直达和刷新，尤其是新增的 `/development` 和既有的 `/getting-started/installation`，未知文档返回 404。 [路由契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/contracts/site-navigation.md:5)
2. **T009 → T003–T005** 准备 `frontend`、`workflow` 两个共享样例集合，再接桌面和手机全局菜单。第一个验收点是 **US1**：两种视口都能切换模块、点品牌回首页，并从技能菜单进入样例集合。 [任务清单](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:17)

US1 验收后再推进首页 3D、技能详情和 Spec Kit 栏目。正式技能说明接入等技能包交付并验收 `dist/docs`，样例站点可以先做。 [实施顺序](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:103)

<!-- foundry-message-end 8f72e82254494c55bd322e208d0954ad -->

[查看经过](details/01a22b85-496b-7ce2-a29d-88a991253ee8.md)

---

## 2026-11-30 <!-- turn-01a22b87-52d5-7b21-857e-1b44a23fecf5 -->

<!-- foundry-message 发起 30 0d7f54638ceb46c48ce5c9931b684826 -->

### 用户 · 发起

我们重排下task的顺序和内容，先搭基础骨架，在填充业务内容

<!-- foundry-message-end 0d7f54638ceb46c48ce5c9931b684826 -->

<!-- foundry-message 回复 631 3f88d03088b54108a97bff637e385270 -->

### 主代理 · 回复

已重排任务。**先把全站骨架跑通并验收，再逐模块填充业务内容。** [任务清单](specs/docs/001-docs-site-framework/tasks.md)

1. **基础骨架** `T002 → T009 → T003 → T004 → T005`。先搭五个模块的路由、四套布局和最小占位页，再用样例数据接通桌面和手机菜单。验收模块互访、返回首页、旧链接直达与刷新，以及未知地址的 404。
2. **业务内容** 先补技能集合和详情地址，再接两级目录。接着填充 Spec Kit 栏目、MCP 和项目开发占位页。首页先实现两个可读的静态章节，再验证 Three.js 并接入模型。
3. **正式集合说明** 等技能包交付已验收的 `dist/docs` 后接入。收尾时按已具备前置的范围验收，最后清理过程产物。

已同步方案、业务闭环和功能分析。Markdown、23 个任务编号、6 项既有完成记录及本地引用均已核对。 [方案](specs/docs/001-docs-site-framework/plan.md) · [业务闭环](specs/docs/001-docs-site-framework/mvu.md) · [功能分析](specs/docs/001-docs-site-framework/analysis/spec-analysis/README.md)

**接下来从 T002 开始，先做路由、布局和占位页。**

<!-- foundry-message-end 3f88d03088b54108a97bff637e385270 -->

[查看经过](details/01a22b87-52d5-7b21-857e-1b44a23fecf5.md)

---

## 2026-11-30 <!-- turn-01a22b98-472b-77d3-81f1-9d51ff17ada0 -->

<!-- foundry-message 发起 12 17824c8355524f6bb2a2e8c5485f7c6c -->

### 用户 · 发起

需要重新走spec流程吗

<!-- foundry-message-end 17824c8355524f6bb2a2e8c5485f7c6c -->

<!-- foundry-message 回复 370 68c31c1ab2c943adac6a86a327f9da5b -->

### 主代理 · 回复

不用重新走完整的 Spec Kit 流程。这次调整的是任务顺序和分工，属于**增量规划**。方案、业务闭环和任务清单已经同步，需求和验收继续以现有规格为准。 [规格](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/spec.md) · [任务清单](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:17)

下一步直接进入 **T002 的实现准备**，确认路由、布局和兼容地址的验收方案后开工。以后如果改了功能范围、业务规则或验收标准，再修订现有规格并同步受影响的任务。

<!-- foundry-message-end 68c31c1ab2c943adac6a86a327f9da5b -->

---

## 2026-11-30 <!-- turn-01a22b9a-776f-7cd0-b451-cd07315d75c0 -->

<!-- foundry-message 发起 11 63d87450f695442bb41c404cf5508a49 -->

### 用户 · 发起

002的实现准备是什么

<!-- foundry-message-end 63d87450f695442bb41c404cf5508a49 -->

<!-- foundry-message 回复 1426 b5f773bc26854870924398b473fb5009 -->

### 主代理 · 回复

**T002 的实现准备，是先确认路由、布局和验收标准。** 做完 T002，五个模块和样例集合页就能从地址栏打开并刷新，每个页面都能通过标题辨认。 [T002 原任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:21)

| 布局                | 路由                             | 骨架内容                         |
| ------------------- | -------------------------------- | -------------------------------- |
| `home`              | `/`                              | 首页标题和内容占位               |
| `skill`             | `/skills`、`/skills/:collection` | 技能页和集合页，预留侧栏         |
| `work-with-speckit` | `/workflow`                      | 模块标题和内容占位，预留栏目侧栏 |
| `empty`             | `/mcp`、`/development`           | 共用布局，各自显示模块标题       |

我建议沿用现有应用入口，四套布局都预留共享顶栏。集合页先用约定的 `frontend` 和 `workflow` 验证路由，T009 再接入共享样例数据，桌面和手机菜单由 T003、T004 接入。旧安装地址 `/getting-started/installation` 继续交给现有 Nuxt Content 路由。 [应用入口](/home/ena/workspace/ena/agent-foundry/feature/init/apps/docs/app/app.vue:12) · [路由契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/contracts/site-navigation.md:5)

**验收时**，在桌面和手机逐项打开并刷新上述页面及旧安装地址，确认标题和布局正确，未知文档和未知集合返回 HTTP 404。再运行文档站的 `lint`、`check-types` 和 `build`。 [验收指南](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/quickstart.md:11)

这份方案确认后，保存到 `implementation/T002.md` 并链接回原任务，就可以开工。 [项目实施约定](/home/ena/workspace/ena/agent-foundry/feature/init/.specify/memory/constitution.md:99)

<!-- foundry-message-end b5f773bc26854870924398b473fb5009 KipUMDAyIOeahOWunueOsOWHhuWkh--8jOaYr-WFiOehruiupOi3r-eUseOAgeW4g-WxgOWSjOmqjOaUtuagh-WHhuOAgioqIOWBmuWujCBUMDAy77yM5LqU5Liq5qih5Z2X5ZKM5qC35L6L6ZuG5ZCI6aG15bCx6IO95LuO5Zyw5Z2A5qCP5omT5byA5bm25Yi35paw77yM5q-P5Liq6aG16Z2i6YO96IO96YCa6L-H5qCH6aKY6L6o6K6k44CCIFtUMDAyIOWOn-S7u-WKoV0oL2hvbWUvZW5hL3dvcmtzcGFjZS9lbmEvYWdlbnQtZm91bmRyeS9mZWF0dXJlL2luaXQvc3BlY3MvZG9jcy8wMDEtZG9jcy1zaXRlLWZyYW1ld29yay90YXNrcy5tZDoyMSkKCnwg5biD5bGAIHwg6Lev55SxIHwg6aqo5p625YaF5a65IHwKfCAtLS0gfCAtLS0gfCAtLS0gfAp8IGBob21lYCB8IGAvYCB8IOmmlumhteagh-mimOWSjOWGheWuueWNoOS9jSB8CnwgYHNraWxsYCB8IGAvc2tpbGxzYOOAgWAvc2tpbGxzLzpjb2xsZWN0aW9uYCB8IOaKgOiDvemhteWSjOmbhuWQiOmhte-8jOmihOeVmeS-p-agjyB8CnwgYHdvcmstd2l0aC1zcGVja2l0YCB8IGAvd29ya2Zsb3dgIHwg5qih5Z2X5qCH6aKY5ZKM5YaF5a655Y2g5L2N77yM6aKE55WZ5qCP55uu5L6n5qCPIHwKfCBgZW1wdHlgIHwgYC9tY3Bg44CBYC9kZXZlbG9wbWVudGAgfCDlhbHnlKjluIPlsYDvvIzlkIToh6rmmL7npLrmqKHlnZfmoIfpopggfAoK5oiR5bu66K6u5rK_55So546w5pyJ5bqU55So5YWl5Y-j77yM5Zub5aWX5biD5bGA6YO96aKE55WZ5YWx5Lqr6aG25qCP44CC6ZuG5ZCI6aG15YWI55So57qm5a6a55qEIGBmcm9udGVuZGAg5ZKMIGB3b3JrZmxvd2Ag6aqM6K-B6Lev55Sx77yMVDAwOSDlho3mjqXlhaXlhbHkuqvmoLfkvovmlbDmja7vvIzmoYzpnaLlkozmiYvmnLroj5zljZXnlLEgVDAwM-OAgVQwMDQg5o6l5YWl44CC5pen5a6J6KOF5Zyw5Z2AIGAvZ2V0dGluZy1zdGFydGVkL2luc3RhbGxhdGlvbmAg57un57ut5Lqk57uZ546w5pyJIE51eHQgQ29udGVudCDot6_nlLHjgIIgW-W6lOeUqOWFpeWPo10oL2hvbWUvZW5hL3dvcmtzcGFjZS9lbmEvYWdlbnQtZm91bmRyeS9mZWF0dXJlL2luaXQvYXBwcy9kb2NzL2FwcC9hcHAudnVlOjEyKSDCtyBb6Lev55Sx5aWR57qmXSgvaG9tZS9lbmEvd29ya3NwYWNlL2VuYS9hZ2VudC1mb3VuZHJ5L2ZlYXR1cmUvaW5pdC9zcGVjcy9kb2NzLzAwMS1kb2NzLXNpdGUtZnJhbWV3b3JrL2NvbnRyYWN0cy9zaXRlLW5hdmlnYXRpb24ubWQ6NSkKCioq6aqM5pS25pe2KirvvIzlnKjmoYzpnaLlkozmiYvmnLrpgJDpobnmiZPlvIDlubbliLfmlrDkuIrov7DpobXpnaLlj4rml6flronoo4XlnLDlnYDvvIznoa7orqTmoIfpopjlkozluIPlsYDmraPnoa7vvIzmnKrnn6XmlofmoaPlkozmnKrnn6Xpm4blkIjov5Tlm54gSFRUUCA0MDTjgILlho3ov5DooYzmlofmoaPnq5nnmoQgYGxpbnRg44CBYGNoZWNrLXR5cGVzYCDlkowgYGJ1aWxkYOOAgiBb6aqM5pS25oyH5Y2XXSgvaG9tZS9lbmEvd29ya3NwYWNlL2VuYS9hZ2VudC1mb3VuZHJ5L2ZlYXR1cmUvaW5pdC9zcGVjcy9kb2NzLzAwMS1kb2NzLXNpdGUtZnJhbWV3b3JrL3F1aWNrc3RhcnQubWQ6MTEpCgrov5nku73mlrnmoYjnoa7orqTlkI7vvIzkv53lrZjliLAgYGltcGxlbWVudGF0aW9uL1QwMDIubWRgIOW5tumTvuaOpeWbnuWOn-S7u-WKoe-8jOWwseWPr-S7peW8gOW3peOAgiBb6aG555uu5a6e5pa957qm5a6aXSgvaG9tZS9lbmEvd29ya3NwYWNlL2VuYS9hZ2VudC1mb3VuZHJ5L2ZlYXR1cmUvaW5pdC8uc3BlY2lmeS9tZW1vcnkvY29uc3RpdHV0aW9uLm1kOjk5KQ== -->

[查看经过](details/01a22b9a-776f-7cd0-b451-cd07315d75c0.md)

---

## 2026-11-30 <!-- turn-01a22b9c-b0ec-7b80-88b6-3be582151f39 -->

<!-- foundry-message 发起 3 49ee989b327f47bebf044fdc4b093d24 -->

### 用户 · 发起

开始把

<!-- foundry-message-end 49ee989b327f47bebf044fdc4b093d24 -->

<!-- foundry-agent-message eyJraW5kIjogIua0vuWPkSIsICJhdCI6ICIyMDI2LTExLTMwVDA4OjQ2OjQ0LjgwOFoiLCAiY2hpbGQiOiAiMDFhMjJiYTItOTQyNC03MDkxLWJmZGUtYmI4YTlmZDk0YjllIiwgIm5hbWUiOiAiL3Jvb3QvcmV2aWV3X3QwMDIiLCAiZGlzcGF0Y2hfdHVybiI6ICIwMWEyMmI5Yy1iMGVjLTdiODAtODhiNi0zYmU1ODIxNTFmMzkiLCAiaWRlbnRpdHkiOiAidG9vbDo3MzdkMWMyMGQ1YWUxYjZiNWJkOTRkYWJkMmZlYTUyODAzMjcwMzFkM2MyMmI0Yzk3YjAxNDVhNTI4ZGFkNzAwIn0= 1656 35579b68dba448789ceee2e96cda7e72 -->

### 子代理 /root/review t002 `01a22ba2-9424-7091-bfde-bb8a9fd94b9e` · 派发 · 2026-11-30 16:46:44.808+08:00

gAAAAABrDTf0mOd5ZFKwyxmiHWr7DDz_BjZ2M1W7P2BW8hLEbNu_jt9coTZyDbRRuhoWws1ntPRiVOluGm8vLFaOORoOjrln5tn3stWuVDTWb7iW1YzOnl_jD_ubfYr-YjCnKNPUM6DkAJbZbQaBckYkQnzwpKnQfqby6785bnxX8yE9FYkjlscM0qMGUg6z4VshGgC-IuUSwA4THGI2JI9G3RAF-yNDrWin5bNF_6H0GWkLo3ZMPEtXwyE3EpSmQKb3ZOuU38zUaelQGHx7jlmxgLGxcPXnWNsRhtzDCrEs69pIIcELW4ptiQIwxC3GE-5zOp4qy7ymbIgQRWzUNIey74PQwQNN6vZ1MxHpKz8rP3NujbhLMD1WMvxAZj-BdQnFZbHOUaMiMO5hhN3LB0u8LtXNdip8koUGFAOwyoOww-vwm4herkpv9mAam8XOMActFPO0MGOQ3n4GAqV96-kve6Wfg6pQbgH-a_3Zej4XIhlFzCmj_5-znZ4LWSwUU0jGZlJBIhAL1Hq4cOa6o2pvYGZq1O049WjqCg5Oqm5QurTR2WtN1ZDbeZ_jWAk_m5TYtbqNu5xNfdY-0yVAe5sVzvk1udwtGzzFhoWj6FRwhKPfWmkK1l7EPGq7u_rJKO4PHmTpV_eqwmwM2qpgiUisiq7iPmstkLzz51JTGDyB5sxkRuhuqzBcPmPNEftHd411LfGEsplXfB079pcCjXbjskAarrs8D8LW2ne8Ai9gnfcHG2il9YeX8I0YCDm_aMdqA3YezOjVHHZgOi-SpFZZek2n30pj4dzMtZyfng5vsV4zhGa37uguAJjQhePqRplS5POvdAT3tFEoWGkQzQ8ID0bR48-Lm-2wsfRArZGcK_X_Y92hr96CdBVrv1fyd12dU26Ew_DcMsltnmfrDIouOaGIFUy19kz_hMDOwAYh4i5yq9W-hRqfzABiFR3ti1nHJnB61ZiBmpcACwwb7K7GDBHVSfEsbfG6PEQ7amijbNm7vAIRWjmXsdEMF1TjsCmAZRTT16F17vCRIEJCBBUY6owvkjmtZtBVitDSmkcMSiKRhFdy8PceuNIQLCD3DRrsGo1HTHkG05gV3L3BB4zAL5NmkNMKAyhfWlkbj58x0YiBqMYyk6hHZrivp7gZ7u1FfZEqNdJJgIOo3VST2g_aZ0-oqwfGQXeAOAwyMwCiwjDchHBQnLQgGMV6gKLBadtI2dsKyElQ-iMqYScUSuTumr2jTWBarGaQPyo7jJ5iYNKLjlJq1DQ3ojf--ANhJNsSD0VJDZK15XNReV48i5uCYxa9FHZX4MCk7HLWIJAwk25w5HmqTf_yk8DZecFAE8w8f5fIN-04UwNhK6BE5v3oR1J-TuKY4ltqAkini-jmTsZ9gy4zoPqGxVIXKrJ-b1HiUsS-hmyGrb5bkEqsZ-0TWic-FJZ-O9RMVnHNxRv8xXXGpGv54koNxVCSfP67vhYkCkaPGd45FnohPUMO6eJ9b_6EIoFeb4USyj5VIwe8Z96wOzZEc3rmHdwOvEHzd6cLdNDaVkCRSmK6J95M13cq9vbqWIzQYpb7e56zfU7nT7pfUWQvwWfoCn-mAfm6VM0JQ_1qHW9tQqZIgeN3FCfCh9OFHKsyo2FUW6k4sGC_29SrkmObSaU=

<!-- foundry-message-end 35579b68dba448789ceee2e96cda7e72 -->

<!-- foundry-agent-message eyJraW5kIjogIuWbnuWkjSIsICJhdCI6ICIyMDI2LTExLTMwVDA4OjQ4OjMwLjE5OFoiLCAiY2hpbGQiOiAiMDFhMjJiYTItOTQyNC03MDkxLWJmZGUtYmI4YTlmZDk0YjllIiwgIm5hbWUiOiAiL3Jvb3QvcmV2aWV3X3QwMDIiLCAiZGlzcGF0Y2hfdHVybiI6ICIwMWEyMmI5Yy1iMGVjLTdiODAtODhiNi0zYmU1ODIxNTFmMzkiLCAiaWRlbnRpdHkiOiAicmVwbHk6MDFhMjJiYTItOTQyNC03MDkxLWJmZGUtYmI4YTlmZDk0YjllOjAxYTIyYmEyLTk0NDYtNzhiMS04MWJmLWVkY2MyZGE0NGY1OCJ9 629 0ff8f2858add4819a7c0cd37f5aba924 -->

### 子代理 /root/review t002 `01a22ba2-9424-7091-bfde-bb8a9fd94b9e` · 回复 · 2026-11-30 16:48:30.198+08:00 · 原派发轮次 `01a22b9c-b0ec-7b80-88b6-3be582151f39`

### 实现与问题

五个模块、四个命名布局和两个样例集合均有对应入口。四套布局共用顶栏和跳到正文链接。技能与工作流布局在桌面预留侧栏，在手机端收为单栏。未知集合显式抛出 404，未知文档和既有安装指南继续由 Nuxt Content 通配页处理。

无阻断或重要问题。有一项轻微问题：首页把 `Agent Foundry` 同时用作页面标题和站点后缀，浏览器标签会显示 `Agent Foundry · Agent Foundry`。建议仅在首页覆盖 `titleTemplate`，保留其他页面的站点后缀。[首页](/home/ena/workspace/ena/agent-foundry/feature/init/apps/docs/app/pages/index.vue:9) · [标题设置](/home/ena/workspace/ena/agent-foundry/feature/init/apps/docs/app/components/DocsPlaceholder.vue:7)

### 本轮范围外

- 桌面与手机导航交互由 T003–T005 接入。
- 集合数据、技能详情与目录由 T009–T012 接入。
- 首页章节和模型、工作流栏目及模块占位说明分别由 T006–T008、T013–T014 完成。

### 结论

静态审查通过。构建、直达与刷新、HTTP 状态和双视口浏览器验收由主代理执行，本次审查未独立运行。

<!-- foundry-message-end 0ff8f2858add4819a7c0cd37f5aba924 -->

<!-- foundry-message 回复 438 74b43f20440a45c48d1c38e0cbd28a1c -->

### 主代理 · 回复

**T002 已完成。** 文档站现在有五个模块入口、四套布局和两个样例集合占位页。四套布局共用顶栏，技能和 Spec Kit 页面预留了桌面侧栏。 [任务清单](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/tasks.md:21)

桌面和手机视口均验证了八个有效地址可直达、可刷新，未知文档和集合均返回 HTTP 404。`lint`、类型检查和生产构建全部通过。旧安装地址可正常访问，源 Markdown 目前为空。 [实施与验收记录](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/implementation/T002.md:20)

下一项是 **T009**，把两个样例集合接入供后续导航和目录共用的数据源。

<!-- foundry-message-end 74b43f20440a45c48d1c38e0cbd28a1c -->

[查看经过](details/01a22b9c-b0ec-7b80-88b6-3be582151f39.md)

---

## 2026-11-30 <!-- turn-01a22bb6-428a-7671-9abe-18443afe0d60 -->

<!-- foundry-message 发起 48 5a68e32faa57461ebf44725e9c4eb349 -->

### 用户 · 发起

emm，组件命名使用小写连字符+文件目录拼接的形式，layout使用 nuxt-ui的页面布局，

<!-- foundry-message-end 5a68e32faa57461ebf44725e9c4eb349 -->

<!-- foundry-message 回复 511 362866f57952452d8d652b3d56be8115 -->

### 主代理 · 回复

已改好。文档站组件按目录组织，文件名和模板标签统一用小写连字符。例如 `components/docs/layout-shell.vue` 自动导入为 `<docs-layout-shell>`。后续任务中的组件路径也已同步。 [共享布局组件](/home/ena/workspace/ena/agent-foundry/feature/init/apps/docs/app/components/docs/layout-shell.vue)

四套模块布局改用 Nuxt UI 的 `UHeader`、`UMain`、`UPage` 和 `UPageBody`，技能和 Spec Kit 页面通过 `UPageAside` 预留桌面侧栏。

lint、类型检查和生产构建均通过。桌面和手机上，包括旧安装入口在内的八个有效地址均可直达和刷新，未知文档和集合仍返回 HTTP 404。 [复验记录](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/implementation/T002.md:49)

<!-- foundry-message-end 362866f57952452d8d652b3d56be8115 -->

[查看经过](details/01a22bb6-428a-7671-9abe-18443afe0d60.md)

---

## 2026-11-30 <!-- turn-01a22bd9-a50b-7253-aef4-2156432372f1 -->

<!-- foundry-message 发起 6 922370bb14db43a7b299baee253ff3d2 -->

### 用户 · 发起

同步spec

<!-- foundry-message-end 922370bb14db43a7b299baee253ff3d2 -->

<!-- foundry-message 回复 264 87eef56c618d44818b3e2ebda3cf3ae3 -->

### 主代理 · 回复

已同步到文档站规格的「后续 Plan 的技术验证输入」。四套模块布局采用 Nuxt UI 页面布局组件，业务组件目录和文件名使用小写连字符，模板标签按路径拼接，例如 `docs/layout-shell.vue` 对应 `<docs-layout-shell>`。 [spec.md](/home/ena/workspace/ena/agent-foundry/feature/init/specs/docs/001-docs-site-framework/spec.md:164)

Markdown 格式和新增引用均已核对。

<!-- foundry-message-end 87eef56c618d44818b3e2ebda3cf3ae3 -->

[查看经过](details/01a22bd9-a50b-7253-aef4-2156432372f1.md)
