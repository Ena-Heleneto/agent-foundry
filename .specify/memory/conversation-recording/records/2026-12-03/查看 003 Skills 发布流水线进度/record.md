# 查看 003 Skills 发布流水线进度

<!-- foundry-recording {"session": "01a23939-375e-7590-a155-0b1c233dc405", "project": "/home/ena/workspace/ena/agent-foundry/feature/init", "origin": "/home/ena/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "查看 003 Skills 发布流水线进度", "parentTurn": "01a23939-468b-7f10-9942-d57d83893d3f", "dispatchCall": "8e89a4c9-f43d-48e3-8430-bf54647034b8"}, "title": "查看 003 Skills 发布流水线进度"} -->

会话 `01a23939-375e-7590-a155-0b1c233dc405` · 开启 `2026-12-03T00:06:20.783Z` · 目录 `/home/ena/workspace/ena/agent-foundry/feature/init`

## 2026-12-03 <!-- turn-01a23939-468b-7f10-9942-d57d83893d3f -->

<!-- foundry-message 发起 50 735ead31dd5440d8bf51b699b4eb5bb9 -->

### 用户 · 发起

@specs/skills/003-skills-release-pipeline 我们进行到哪里了

<!-- foundry-message-end 735ead31dd5440d8bf51b699b4eb5bb9 -->

<!-- foundry-message 回复 934 c19eacf625714839a4d6cfdf9ae17e95 -->

### 主代理 · 回复

**003 已在 GitHub 跑通测试环境发布，当前到 T018 测试桶独立回读。** `feature/init` 两次运行都通过了三组门禁，完成测试 → 构建 → 定版 → R2 上传。12 月 1 日首跑从空版本表发布，12 月 2 日 `10710c8` 读取已有版本表后再次发布成功。 [首跑](https://github.com/Ena-Heleneto/agent-foundry/actions/runs/46678740452) · [最近一次运行](https://github.com/Ena-Heleneto/agent-foundry/actions/runs/46859443821)

- **T025 / T017** 已有 GitHub 实跑证据，确认了锁文件、构建制品和版本 JSON 的交接。任务表目前勾选 **14/25**，「待推送」已过时。同目标排队，以及 T013 的真实 R2 条件冲突和超时，仍待补证。 [任务表](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:61)
- **T018** 尚无独立回读记录。需要从测试桶读回同次归档、`install.sh` 和 `release.json`，核对归档 SHA-256、入口字节和版本表首条。生产入口 T019 和公网安装 T020 都排在这之后。 [回读验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/quickstart.md:103)
- **正式候选**还差 T012 的固定归档键和长度校验，以及 T003 的构建插件复审。 [正式候选前置](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:41)

<!-- foundry-message-end c19eacf625714839a4d6cfdf9ae17e95 -->

[查看经过](details/01a23939-468b-7f10-9942-d57d83893d3f.md)

---

## 2026-12-03 <!-- turn-01a2393e-3197-7553-8138-618f80b956f4 -->

<!-- foundry-message 发起 36 ca7a411518bb487da3397bcdc2b4ed3e -->

### 用户 · 发起

测试环境流水线已经可以了，我们接下来要做的是补全安装脚本形成测试最后闭环

<!-- foundry-message-end ca7a411518bb487da3397bcdc2b4ed3e -->

<!-- foundry-message 补充 7 5c2db7c2aa73493297343f39803b75f1 -->

### 用户 · 补充

我们先不改代码

<!-- foundry-message-end 5c2db7c2aa73493297343f39803b75f1 -->

<!-- foundry-message 回复 675 f3db86d2ed6d41e5890f4b243a2a56c9 -->

### 主代理 · 回复

这轮只做了只读核对。测试环境发布已经跑通，安装闭环可以沿现有 T012 先把验收标准定清楚。

- **正常安装**。从测试下载根读取 `release.json`，默认安装首条，显式指定时安装对应版本。两条路径都要在隔离项目里核对实际落盘的技能。 [安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:3)
- **失败边界**。在解包和项目写入前校验固定归档键、字节长度和 SHA-256。任一项不符，安装失败，项目零写入，后置脚本零调用。当前入口已有 SHA-256 校验。 [安装入口](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:63)
- **测试入口**。现有 `test:release` 已运行安装组，可以沿用隔离 HTTPS 夹具验证完整流程。从真实测试桶下载安装还需要确认安装器可访问的 HTTPS 下载根，目前脚本绑定的是示例地址。 [发布门禁](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/test-release.sh:25)

<!-- foundry-message-end f3db86d2ed6d41e5890f4b243a2a56c9 -->

[查看经过](details/01a2393e-3197-7553-8138-618f80b956f4.md)

---

## 2026-12-03 <!-- turn-01a23942-9d28-7a52-b070-5d2e84d10c2a -->

<!-- foundry-message 发起 11 cceba6ca12534c78af3ff75e2df370fa -->

### 用户 · 发起

距离闭环还缺少哪些东西

<!-- foundry-message-end cceba6ca12534c78af3ff75e2df370fa -->

<!-- foundry-message 回复 1227 d6dea6043b2f4bcc91cf43c112e834df -->

### 主代理 · 回复

按现在的范围，测试发布已经跑通。安装闭环还缺这四项。

1. **安装入口接上测试下载根。** 定版作业已经有下载根配置，构建出来的 `install.sh` 仍指向示例地址。两边需要使用同一个根，让脚本读到测试环境的 `release.json`。 [当前入口](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:16) · [发布契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:23)
2. **补齐项目写入前的校验。** SHA-256 已有。还缺下载地址与 `release/<version>/skills.tar.gz` 的匹配、`bytes` 与实际下载长度的比对，以及正式入口的归档成员检查。成员检查目前由 T011 的测试探针执行。 [安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:9) · [T011 验证](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T011.md:5)
3. **用构建产物跑完安装门禁。** 在现有 `test:release` 中，直接执行生成的 `install.sh`，验证默认首条和显式版本都装对。归档键、长度或摘要不符时，验证项目零写入、引擎零调用。最后复跑挂载和隐匿用例，同步安装说明。 [T012 验收项](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:41)
4. **从真实测试桶验一次下载安装。** 用认证 S3 回读同次发布的三个对象，再通过实际 HTTPS 入口在隔离项目安装。前三项可先用隔离 HTTPS 完成，真实下载安装还需要测试者可访问的下载根。 [测试桶与公网验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:81)

<!-- foundry-message-end d6dea6043b2f4bcc91cf43c112e834df -->

[查看经过](details/01a23942-9d28-7a52-b070-5d2e84d10c2a.md)

---

## 2026-12-03 <!-- turn-01a23946-6dc2-7771-94f3-34c9a1d0c70e -->

<!-- foundry-message 发起 66 e67bac7d74aa472b80afbdc563be0bb6 -->

### 用户 · 发起

我们一个一个处理，1. 安装入口接上测试下载根 这个应该怎么处理，我想生产环境和测试环境共用一个根地址，流水线动态生成，我应该怎么做

<!-- foundry-message-end e67bac7d74aa472b80afbdc563be0bb6 -->

<!-- foundry-message 回复 1192 2881ff692e65490bb88430c63da22e35 -->

### 主代理 · 回复

建议**共用一个 HTTPS 域名，用固定路径区分环境**。流水线按发布目标生成 `downloadBase`，构建和定版都消费同一个值。

| 环境              | 流水线生成的 `downloadBase`       | 下载目标   |
| ----------------- | --------------------------------- | ---------- |
| 测试 `release`    | `https://skills.example.com/test` | 测试 R2 桶 |
| 生产 `production` | `https://skills.example.com/prod` | 生产 R2 桶 |

1. **先接域名路由。** 用 Cloudflare Worker 绑定同一域名和两个 R2 桶。Worker 按 `/test/` 或 `/prod/` 选桶，去掉前缀后读取对象。例如 `/test/release.json` 读取测试桶根的 `release.json`。 [Cloudflare R2 绑定](https://developers.cloudflare.com/r2/api/workers/workers-api-usage/)
2. **流水线只计算一次。** GitHub 仓库变量只配置公共根，例如 `SKILL_DEPLOY_DOWNLOAD_ROOT=https://skills.example.com`。测试流水线在构建前拼出 `/test`，生产流水线接入时拼出 `/prod`。构建插件把完整地址写入生成的 `core/install.sh`。 [当前构建 job](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-job-build.yml:47)
3. **把同一个值交给定版。** 定版 job 已有 `downloadBase` 入参，直接接收构建使用的值来生成归档 URL。这样测试入口读取 `/test/release.json`，新版本条目也指向 `/test/release/<版本>/skills.tar.gz`。 [现有定版入参](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-job-prepare-release.yml:4)

这一步先验测试路径即可。通过共享域名取到的 `install.sh` 应与同次构建产物字节一致，执行时应读取 `/test/release.json`，该次归档 URL 也应落在同一个 `/test` 根下。

<!-- foundry-message-end 2881ff692e65490bb88430c63da22e35 5bu66K6uKirlhbHnlKjkuIDkuKogSFRUUFMg5Z-f5ZCN77yM55So5Zu65a6a6Lev5b6E5Yy65YiG546v5aKDKirjgILmtYHmsLTnur_mjInlj5HluIPnm67moIfnlJ_miJAgYGRvd25sb2FkQmFzZWDvvIzmnoTlu7rlkozlrprniYjpg73mtojotLnlkIzkuIDkuKrlgLzjgIIKCnwg546v5aKDIHwg5rWB5rC057q_55Sf5oiQ55qEIGBkb3dubG9hZEJhc2VgIHwg5LiL6L2955uu5qCHIHwKfCAtLS0gfCAtLS0gfCAtLS0gfAp8IOa1i-ivlSBgcmVsZWFzZWAgfCBgaHR0cHM6Ly9za2lsbHMuZXhhbXBsZS5jb20vdGVzdGAgfCDmtYvor5UgUjIg5qG2IHwKfCDnlJ_kuqcgYHByb2R1Y3Rpb25gIHwgYGh0dHBzOi8vc2tpbGxzLmV4YW1wbGUuY29tL3Byb2RgIHwg55Sf5LqnIFIyIOahtiB8CgoxLiAqKuWFiOaOpeWfn-WQjei3r-eUseOAgioqIOeUqCBDbG91ZGZsYXJlIFdvcmtlciDnu5HlrprlkIzkuIDln5_lkI3lkozkuKTkuKogUjIg5qG244CCV29ya2VyIOaMiSBgL3Rlc3QvYCDmiJYgYC9wcm9kL2Ag6YCJ5qG277yM5Y675o6J5YmN57yA5ZCO6K-75Y-W5a-56LGh44CC5L6L5aaCIGAvdGVzdC9yZWxlYXNlLmpzb25gIOivu-WPlua1i-ivleahtuagueeahCBgcmVsZWFzZS5qc29uYOOAgiBbQ2xvdWRmbGFyZSBSMiDnu5HlrppdKGh0dHBzOi8vZGV2ZWxvcGVycy5jbG91ZGZsYXJlLmNvbS9yMi9hcGkvd29ya2Vycy93b3JrZXJzLWFwaS11c2FnZS8pCjIuICoq5rWB5rC057q_5Y-q6K6h566X5LiA5qyh44CCKiogR2l0SHViIOS7k-W6k-WPmOmHj-WPqumFjee9ruWFrOWFseague-8jOS-i-WmgiBgU0tJTExfREVQTE9ZX0RPV05MT0FEX1JPT1Q9aHR0cHM6Ly9za2lsbHMuZXhhbXBsZS5jb21g44CC5rWL6K-V5rWB5rC057q_5Zyo5p6E5bu65YmN5ou85Ye6IGAvdGVzdGDvvIznlJ_kuqfmtYHmsLTnur_mjqXlhaXml7bmi7zlh7ogYC9wcm9kYOOAguaehOW7uuaPkuS7tuaKiuWujOaVtOWcsOWdgOWGmeWFpeeUn-aIkOeahCBgY29yZS9pbnN0YWxsLnNoYOOAgiBb5b2T5YmN5p6E5bu6IGpvYl0oL2hvbWUvZW5hL3dvcmtzcGFjZS9lbmEvYWdlbnQtZm91bmRyeS9mZWF0dXJlL2luaXQvLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWpvYi1idWlsZC55bWw6NDcpCjMuICoq5oqK5ZCM5LiA5Liq5YC85Lqk57uZ5a6a54mI44CCKiog5a6a54mIIGpvYiDlt7LmnIkgYGRvd25sb2FkQmFzZWAg5YWl5Y-C77yM55u05o6l5o6l5pS25p6E5bu65L2_55So55qE5YC85p2l55Sf5oiQ5b2S5qGjIFVSTOOAgui_meagt-a1i-ivleWFpeWPo-ivu-WPliBgL3Rlc3QvcmVsZWFzZS5qc29uYO-8jOaWsOeJiOacrOadoeebruS5n-aMh-WQkSBgL3Rlc3QvcmVsZWFzZS8854mI5pysPi9za2lsbHMudGFyLmd6YOOAgiBb546w5pyJ5a6a54mI5YWl5Y-CXSgvaG9tZS9lbmEvd29ya3NwYWNlL2VuYS9hZ2VudC1mb3VuZHJ5L2ZlYXR1cmUvaW5pdC8uZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLXByZXBhcmUtcmVsZWFzZS55bWw6NCkKCui_meS4gOatpeWFiOmqjOa1i-ivlei3r-W-hOWNs-WPr-OAgumAmui_h-WFseS6q-Wfn-WQjeWPluWIsOeahCBgaW5zdGFsbC5zaGAg5bqU5LiO5ZCM5qyh5p6E5bu65Lqn54mp5a2X6IqC5LiA6Ie077yM5omn6KGM5pe25bqU6K-75Y-WIGAvdGVzdC9yZWxlYXNlLmpzb25g77yM6K-l5qyh5b2S5qGjIFVSTCDkuZ_lupTokL3lnKjlkIzkuIDkuKogYC90ZXN0YCDmoLnkuIvjgII= -->

[查看经过](details/01a23946-6dc2-7771-94f3-34c9a1d0c70e.md)

---

## 2026-12-03 <!-- turn-01a2394c-1295-77c1-a0ba-aae248423e40 -->

<!-- foundry-message 发起 18 71f00250310440369dd0d8a590771d52 -->

### 用户 · 发起

等会，我们要在流水线中动态生成脚本吗

<!-- foundry-message-end 71f00250310440369dd0d8a590771d52 -->

<!-- foundry-message 回复 346 f785260a88a24ae589387ea56291d545 -->

### 主代理 · 回复

**流水线只传下载地址，`install.sh` 仍由 Vite 生成。** 我前面说的「动态」指的是构建时填入 `downloadBase`。

测试和生产共用一份 `install.source.sh` 模板。测试构建填 `/test` 的下载根，生产构建填 `/prod` 的下载根。Vite 照常产出 `core/install.sh`，上传作业直接使用这份成品。这样用户执行拿到的脚本，就会读取对应环境的 `release.json`。 [现有 Vite 入口插件](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/index.ts:14)

<!-- foundry-message-end f785260a88a24ae589387ea56291d545 -->

---

## 2026-12-03 <!-- turn-01a2394c-ed88-7f71-bd18-aee30448230a -->

<!-- foundry-message 发起 13 33f23fa4153d43b5a6292d1ab16038b6 -->

### 用户 · 发起

我有点没懂，我们要怎样实现

<!-- foundry-message-end 33f23fa4153d43b5a6292d1ab16038b6 -->

<!-- foundry-message 回复 1025 7cc1543c4a28429e80f91ce300a66d69 -->

### 主代理 · 回复

拿一次测试发布举例。GitHub 仓库变量里填 `SKILL_DEPLOY_DOWNLOAD_ROOT=https://skills.example.com`。测试流水线拼上 `/test`，得到 `downloadBase=https://skills.example.com/test`。**这个值同时决定脚本去哪读版本表，以及版本表里的归档地址。**

1. **流水线把地址传给构建。** 给构建 job 增加 `downloadBase` 入参，构建步骤通过环境变量传给 Vite。 [构建 job](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-job-build.yml:4)
2. **Vite 把地址写进脚本。** 现有 `vite-plugin-curl` 读取 `install.source.sh` 后，先填入下载地址，再压缩生成 `core/install.sh`。这次生成的脚本里就会有 `release_url='https://skills.example.com/test'`。 [入口插件](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/index.ts:14)
3. **定版沿用同一个地址。** 构建 job 把 `downloadBase` 输出给定版。定版用已有入参生成 `https://skills.example.com/test/release/<版本>/skills.tar.gz`，上传作业把同次构建的 `install.sh` 写到测试桶。 [定版 job](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-job-prepare-release.yml:30)

运行时，用户从 `/test/install.sh` 拿到脚本，脚本就会去读 `/test/release.json`。域名路由预先配置一次，把 `/test/*` 指到测试桶，把 `/prod/*` 指到生产桶。生产接入时走同一套流程，传入 `/prod` 的地址即可。

<!-- foundry-message-end 7cc1543c4a28429e80f91ce300a66d69 -->

---

## 2026-12-03 <!-- turn-01a2394f-2824-7c62-a51e-61c385d45b96 -->

<!-- foundry-message 发起 47 1d846ccd0d8c4b31b468bd492f45fda2 -->

### 用户 · 发起

但是我们要修改 install.sh 中的下载地址，流水线中文件已经生成了，我们要怎样动态修改

<!-- foundry-message-end 1d846ccd0d8c4b31b468bd492f45fda2 -->

<!-- foundry-message 回复 613 18871906bd0d4baeae063668d39f5070 -->

### 主代理 · 回复

**如果要在文件生成后修改，就在构建 job 的「构建技能包」和「上传 dist」之间加一步。** 这时 `dist/core/install.sh` 已经在磁盘上，后续作业还没拿到制品。 [现有构建步骤](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-job-build.yml:47)

1. 源模板留一个明确的占位符，例如 `release_url='__DOWNLOAD_BASE__'`。
2. 构建后，由流水线用本次的 `downloadBase` 自动替换占位符。测试发布得到 `release_url='https://skills.example.com/test'`，替换后用 `bash -n` 检查语法。
3. 上传替换完成的 `dist/`。定版也用同一个 `downloadBase` 生成归档 URL。

前面说的 **Vite 方案**，是把这一次替换放到更早的地方，在 Vite 写出 `install.sh` 前完成。仓库级下载根在构建前就能拿到，所以我更倾向这条路线，构建出来的文件直接就是成品。

如果某次 `skills-build-dist` **已经上传**，在定版 job 里改的是下载下来的副本，上传 job 仍会取到原制品。那种情况需要一轮新构建来交付带新地址的脚本。

<!-- foundry-message-end 18871906bd0d4baeae063668d39f5070 -->

---

## 2026-12-03 <!-- turn-01a23954-4c9c-78b0-88a7-7577c9c4bba5 -->

<!-- foundry-message 发起 62 7ef203f5add34f3b9f70418f72111c93 -->

### 用户 · 发起

我看到流水线中 uses 使用的是相对变量，我们把job文件移动到 @.github/workflows/skill 目录下

<!-- foundry-message-end 7ef203f5add34f3b9f70418f72111c93 5oiR55yL5Yiw5rWB5rC057q_5LitIHVzZXMg5L2_55So55qE5piv55u45a-55Y-Y6YeP77yM5oiR5Lus5oqKam9i5paH5Lu256e75Yqo5YiwICBALmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGwg55uu5b2V5LiL -->

<!-- foundry-message 回复 517 43a18f9f69b44558936647d2dbf82f67 -->

### 主代理 · 回复

这四个 `skills-job-*.yml` 必须直接放在 `.github/workflows/`。`jobs.<id>.uses` 使用相对路径，仍受 GitHub 的目录规则约束。移到 `.github/workflows/skill/` 会导致发布流水线加载失败，所以这次没有移动。 [GitHub 工作流目录规则](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows#creating-a-reusable-workflow)

如果目的是按技能发布归类，可以把可复用的步骤提取到 `.github/actions/skill/`，由顶层 job 通过 `steps[].uses` 调用。 [GitHub 复合 Actions 文档](https://docs.github.com/en/actions/concepts/workflows-and-actions/reusing-workflow-configurations#reusable-workflows-versus-composite-actions)

<!-- foundry-message-end 43a18f9f69b44558936647d2dbf82f67 -->

[查看经过](details/01a23954-4c9c-78b0-88a7-7577c9c4bba5.md)

---

## 2026-12-03 <!-- turn-01a23970-df05-7893-afee-e33e2d790512 -->

<!-- foundry-message 发起 5 0fc22a313ecf4cc48589515a34b31aa0 -->

### 用户 · 发起

这样也可以

<!-- foundry-message-end 0fc22a313ecf4cc48589515a34b31aa0 -->

<!-- foundry-message 回复 407 2e34e46e45ae4063950b7cac0b6700e1 -->

### 主代理 · 回复

已把测试、构建、定版和上传的步骤提取到 [.github/actions/skill/](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill)。四个 job 入口通过 `$/` 加载同一工作流提交中的 Action，继续交接锁文件、构建制品和 `versionJson`。 [发布契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:22)

本地发布门禁通过，共 44 项 Node 用例和 6 个隔离发布场景。4 项工作流回归、94 项 Python 测试、类型检查和 lint 也已通过。GitHub 实跑待验证。

<!-- foundry-message-end 2e34e46e45ae4063950b7cac0b6700e1 -->

[查看经过](details/01a23970-df05-7893-afee-e33e2d790512.md)

---

## 2026-12-03 <!-- turn-01a2397e-6764-7763-9a2b-4d247cd32b01 -->

<!-- foundry-message 发起 5 8bf0bd93112e4fc2acd8f26bfcd1b8c5 -->

### 用户 · 发起

移除旧文件

<!-- foundry-message-end 8bf0bd93112e4fc2acd8f26bfcd1b8c5 -->

<!-- foundry-message 回复 287 1fcaacee63474db885765b75844f0006 -->

### 主代理 · 回复

已移除四个旧的 `skills-job-*.yml`。测试、构建、定版和上传现在由 [skills-pipeline-release.yml](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:24) 直接编排，各阶段调用 `.github/actions/skill/` 下的复合 Action。规格和测试引用已同步。

本地 4 项工作流回归、44 项 Node 用例和 6 个隔离发布场景全部通过。GitHub 实跑待验证。

<!-- foundry-message-end 1fcaacee63474db885765b75844f0006 -->

[查看经过](details/01a2397e-6764-7763-9a2b-4d247cd32b01.md)

---

## 2026-12-03 <!-- turn-01a2398a-48bc-75d2-95d6-509d3f0567bc -->

<!-- foundry-message 发起 35 0f0f7e88d78f40388945446b490be72e -->

### 用户 · 发起

让我们回到下载链接的问题，我不想在流水线中修改文件，还有没有更好的方法

<!-- foundry-message-end 0f0f7e88d78f40388945446b490be72e -->

<!-- foundry-message 回复 560 7ee5efc0a2c940f3a38dbc3f5dbc7546 -->

### 主代理 · 回复

有。可以让**测试和生产发布同一份 `install.sh`，安装时再选环境**。脚本里只配置一次公共根 `https://skills.example.com`，然后按参数选版本表：

```bash
bash install.sh                 # 读取 /prod/release.json
bash install.sh --channel test  # 读取 /test/release.json
```

`--channel test` 是拟新增的参数。流水线原样上传脚本，定版作业仍负责把各环境的归档 URL 写进对应的 `release.json`。这样，环境差异只体现在安装参数和版本表里。

如果你希望用户下载 `/test/install.sh` 后直接执行就能装测试版，**按 Vite 的 `mode` 在构建时绑定下载根**更合适。流水线照常执行构建并上传成品，脚本生成时就带有正确地址。这也符合现有的「入口绑定环境」契约。 [安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:3)

<!-- foundry-message-end 7ee5efc0a2c940f3a38dbc3f5dbc7546 -->

---

## 2026-12-03 <!-- turn-01a2398c-2b04-78a0-a93c-62ddf3a70206 -->

<!-- foundry-message 发起 23 51de9804d7724f13b7c3fe4760f9113d -->

### 用户 · 发起

脚本里只有根地址吗，完整的r2地址应该是怎样的

<!-- foundry-message-end 51de9804d7724f13b7c3fe4760f9113d -->

<!-- foundry-message 回复 1215 ce8d2b5537d34b43953dc73594b1b58a -->

### 主代理 · 回复

是。就下载配置而言，脚本只需要知道**环境下载根**。它在根后拼上 `/release.json`，选中版本后，直接按该条目的 `url` 下载归档。 [当前安装脚本](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:42)

以共用 `skills.example.com` 的测试环境为例：

| 用途               | 用户访问的完整地址                                             | 测试 R2 桶内的对象键           |
| ------------------ | -------------------------------------------------------------- | ------------------------------ |
| 下载安装脚本       | `https://skills.example.com/test/install.sh`                   | `install.sh`                   |
| 脚本读取版本表     | `https://skills.example.com/test/release.json`                 | `release.json`                 |
| 版本条目里的 `url` | `https://skills.example.com/test/release/<版本>/skills.tar.gz` | `release/<版本>/skills.tar.gz` |

共享域名的路由用 `/test` 选中测试桶，再去掉这个前缀读取对象。生产用 `/prod` 选中生产桶。

**R2 的 S3 对象地址**则是 `https://<ACCOUNT_ID>.r2.cloudflarestorage.com/<BUCKET>/<对象键>`。当前定版在缺少公开下载根时使用这个格式，供认证访问。安装脚本用普通 `curl`，因此下载安装时需要让版本表和归档都能通过对应的 HTTPS 下载地址访问。 [当前定版逻辑](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/prepare-release/action.yml:36) · [Cloudflare R2 公开访问](https://developers.cloudflare.com/r2/buckets/public-buckets/)

<!-- foundry-message-end ce8d2b5537d34b43953dc73594b1b58a 5piv44CC5bCx5LiL6L296YWN572u6ICM6KiA77yM6ISa5pys5Y-q6ZyA6KaB55-l6YGTKirnjq_looPkuIvovb3moLkqKuOAguWug-WcqOagueWQjuaLvOS4iiBgL3JlbGVhc2UuanNvbmDvvIzpgInkuK3niYjmnKzlkI7vvIznm7TmjqXmjInor6XmnaHnm67nmoQgYHVybGAg5LiL6L295b2S5qGj44CCIFvlvZPliY3lronoo4XohJrmnKxdKC9ob21lL2VuYS93b3Jrc3BhY2UvZW5hL2FnZW50LWZvdW5kcnkvZmVhdHVyZS9pbml0L3BhY2thZ2VzL3NraWxscy9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLWN1cmwvaW5zdGFsbC5zb3VyY2Uuc2g6NDIpCgrku6XlhbHnlKggYHNraWxscy5leGFtcGxlLmNvbWAg55qE5rWL6K-V546v5aKD5Li65L6L77yaCgp8IOeUqOmAlCB8IOeUqOaIt-iuv-mXrueahOWujOaVtOWcsOWdgCB8IOa1i-ivlSBSMiDmobblhoXnmoTlr7nosaHplK4gfAp8LS0tfC0tLXwtLS18Cnwg5LiL6L295a6J6KOF6ISa5pysIHwgYGh0dHBzOi8vc2tpbGxzLmV4YW1wbGUuY29tL3Rlc3QvaW5zdGFsbC5zaGAgfCBgaW5zdGFsbC5zaGAgfAp8IOiEmuacrOivu-WPlueJiOacrOihqCB8IGBodHRwczovL3NraWxscy5leGFtcGxlLmNvbS90ZXN0L3JlbGVhc2UuanNvbmAgfCBgcmVsZWFzZS5qc29uYCB8Cnwg54mI5pys5p2h55uu6YeM55qEIGB1cmxgIHwgYGh0dHBzOi8vc2tpbGxzLmV4YW1wbGUuY29tL3Rlc3QvcmVsZWFzZS8854mI5pysPi9za2lsbHMudGFyLmd6YCB8IGByZWxlYXNlLzzniYjmnKw-L3NraWxscy50YXIuZ3pgIHwKCuWFseS6q-Wfn-WQjeeahOi3r-eUseeUqCBgL3Rlc3RgIOmAieS4rea1i-ivleahtu-8jOWGjeWOu-aOiei_meS4quWJjee8gOivu-WPluWvueixoeOAgueUn-S6p-eUqCBgL3Byb2RgIOmAieS4reeUn-S6p-ahtuOAggoKKipSMiDnmoQgUzMg5a-56LGh5Zyw5Z2AKirliJnmmK8gYGh0dHBzOi8vPEFDQ09VTlRfSUQ-LnIyLmNsb3VkZmxhcmVzdG9yYWdlLmNvbS88QlVDS0VUPi885a-56LGh6ZSuPmDjgILlvZPliY3lrprniYjlnKjnvLrlsJHlhazlvIDkuIvovb3moLnml7bkvb_nlKjov5nkuKrmoLzlvI_vvIzkvpvorqTor4Horr_pl67jgILlronoo4XohJrmnKznlKjmma7pgJogYGN1cmxg77yM5Zug5q2k5LiL6L295a6J6KOF5pe26ZyA6KaB6K6p54mI5pys6KGo5ZKM5b2S5qGj6YO96IO96YCa6L-H5a-55bqU55qEIEhUVFBTIOS4i-i9veWcsOWdgOiuv-mXruOAgiBb5b2T5YmN5a6a54mI6YC76L6RXSgvaG9tZS9lbmEvd29ya3NwYWNlL2VuYS9hZ2VudC1mb3VuZHJ5L2ZlYXR1cmUvaW5pdC8uZ2l0aHViL2FjdGlvbnMvc2tpbGwvcHJlcGFyZS1yZWxlYXNlL2FjdGlvbi55bWw6MzYpIMK3IFtDbG91ZGZsYXJlIFIyIOWFrOW8gOiuv-mXrl0oaHR0cHM6Ly9kZXZlbG9wZXJzLmNsb3VkZmxhcmUuY29tL3IyL2J1Y2tldHMvcHVibGljLWJ1Y2tldHMvKQ== -->

[查看经过](details/01a2398c-2b04-78a0-a93c-62ddf3a70206.md)

---

## 2026-12-03 <!-- turn-01a2398f-027f-7070-9f79-3f1809c469d2 -->

<!-- foundry-message 发起 23 4a9a070d821440f19ed1db2b84da4cf2 -->

### 用户 · 发起

这样做的话，涉及到哪些文件吗，代码中会是怎样的

<!-- foundry-message-end 4a9a070d821440f19ed1db2b84da4cf2 -->

<!-- foundry-message 回复 2013 e0d35954f2264b66908479114b8e3224 -->

### 主代理 · 回复

按「同一份脚本，执行时选环境」的方案，代码改动集中在 **安装脚本模板和安装回归测试**。发布侧用现有的下载根配置。

### 安装脚本

在 [install.source.sh](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:4) 里，把写死的 `release_url` 换成公共域名加渠道。下面是参数解析的草案，默认渠道取 `prod`。

```bash
download_origin='https://skills.example.com'
channel='prod'
requested_version='latest'
hidden=false
auto_mount=true

while (($# > 0)); do
  case "$1" in
    --channel)
      case "${2:-}" in
        prod|test) channel="$2" ;;
        *) printf '%s\n' '--channel 需要 prod 或 test' >&2; exit 2 ;;
      esac
      shift
      ;;
    --hidden) hidden=true ;;
    --no-mount) auto_mount=false ;;
    *) requested_version="${1:-latest}" ;;
  esac
  shift
done

release_url="${download_origin%/}/${channel}"
```

现有下载逻辑接着读取 `${release_url}/release.json`，选包后按条目的 `url` 下载。执行 `bash install.sh --channel test` 会读取 `/test/release.json`，直接执行 `bash install.sh` 会读取 `/prod/release.json`。Vite 按现有流程把这份模板压缩成 `core/install.sh`。 [下载逻辑](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:42) · [Vite 入口插件](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/index.ts:14)

### 发布配置和回归

- **发布配置**。在 GitHub `release` 环境把现有的 `SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL` 设为 `https://skills.example.com/test`。定版 Action 会用它生成完整的归档 `url`。域名侧把 `/test/*` 路由到测试桶，把 `/prod/*` 路由到生产桶。 [现有发布接线](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:55)
- **测试**。更新现有 HTTPS 夹具，让同一份脚本读取 `/prod/release.json` 或 `/test/release.json`，用两份不同的包验证实际选对了环境，再覆盖非法渠道提前失败。 [安装回归](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/hidden-contract.test.mjs:498)
- **文档**。同步 `--channel` 的用法和默认值。 [安装说明](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/README.md:5) · [安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:3)

<!-- foundry-message-end e0d35954f2264b66908479114b8e3224 -->

[查看经过](details/01a2398f-027f-7070-9f79-3f1809c469d2.md)

---

## 2026-12-03 <!-- turn-01a23994-71a5-7e12-8893-cda20a4e4173 -->

<!-- foundry-message 发起 9 b844ff7d3dfe4d50a7cbce557cb36965 -->

### 用户 · 发起

我们先改一版试一下

<!-- foundry-message-end b844ff7d3dfe4d50a7cbce557cb36965 -->

<!-- foundry-message 回复 576 451b9b328d194e6d8fe7028023aac6df -->

### 主代理 · 回复

第一版已改好。`install.sh` 默认读取 `/prod/release.json`，加 `--channel test` 就读取 `/test/release.json`。公共域名暂用 `https://skills.example.com`，试跑时可用 `FOUNDRY_SKILLS_DOWNLOAD_ORIGIN` 指定实际 HTTPS 域名。 [安装脚本](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:4)

`release` 和 `production` 构建生成的脚本字节一致。用同一份成品在隔离 HTTPS 环境实装，两条路径各核对了 8 项技能正文。完整发布门禁通过 **49 项 Node 用例和 6 个隔离发布场景**。 [T012 试跑记录](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md#公共下载根与渠道试跑)

真实公网域名和测试桶下载安装仍待联调。

<!-- foundry-message-end 451b9b328d194e6d8fe7028023aac6df -->

[查看经过](details/01a23994-71a5-7e12-8893-cda20a4e4173.md)

---

## 2026-12-03 <!-- turn-01a239a0-434f-7df2-a0e8-c3260c05065f -->

<!-- foundry-message 发起 38 f8653a76d01942c8bab4b0b4a9f2ac88 -->

### 用户 · 发起

emm，不太对，sh 能读取环境变量吗，我们在流水线中使用环境变量透传能行吗

<!-- foundry-message-end f8653a76d01942c8bab4b0b4a9f2ac88 -->

<!-- foundry-message 回复 534 0e370d200fc945e7a39133818d313129 -->

### 主代理 · 回复

能。`sh` 和 Bash 都能读取传给进程的环境变量。当前安装脚本用的是 Bash，已经可以这样运行：

```bash
FOUNDRY_SKILLS_DOWNLOAD_ORIGIN=https://skills.example.com \
  bash install.sh --channel test
```

**如果流水线直接执行安装脚本**，在执行的 step 上设 `env:` 就行。**如果流水线只是构建和上传脚本**，用户下载后执行时，脚本读取的是用户机器上的环境。GitHub runner 的环境变量在那次运行里生效。 [当前脚本](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:28)

所以，如果希望用户下载后直接执行，可以让**流水线把公共域名传给 Vite，Vite 在首次生成 `install.sh` 时写入默认值**。测试和生产传同一个公共域名，生成同一份脚本，执行时仍可用 `--channel test` 选测试环境。上传作业直接使用构建成品。

<!-- foundry-message-end 0e370d200fc945e7a39133818d313129 -->

---

## 2026-12-03 <!-- turn-01a239a5-54ee-7162-91ff-8e65c57d9467 -->

<!-- foundry-message 发起 52 ed5573a80a55484db540568583cf1376 -->

### 用户 · 发起

嗯，也不是不行，我们改为vite的环境变量，不同的流水线执行不同mode的build，然后构建不同的脚本

<!-- foundry-message-end ed5573a80a55484db540568583cf1376 -->

<!-- foundry-message 回复 697 3125783e88804436bf1a66c9964c7a64 -->

### 主代理 · 回复

已改为 **Vite 构建时绑定下载根**。`release` 和 `production` 各自读取 `VITE_SKILLS_DOWNLOAD_BASE_URL`，生成指向对应环境的 `install.sh`。安装时直接运行对应环境的脚本即可。 [入口插件](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/index.ts:29)

测试流水线显式使用 `release`，复用现有的 `SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL`，并把构建使用的同一个下载根交给定版。构建 Action 已支持 `production` 模式。 [流水线接线](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:40)

本地已验证两种模式生成不同的脚本，并从各自的 HTTPS 地址安装成功。48 项 Node 用例和 6 个隔离发布场景通过。GitHub 实跑和生产发布入口接入仍待完成。 [T012 验证记录](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md#按-vite-模式生成入口)

<!-- foundry-message-end 3125783e88804436bf1a66c9964c7a64 -->

[查看经过](details/01a239a5-54ee-7162-91ff-8e65c57d9467.md)

---

## 2026-12-03 <!-- turn-01a239bc-b096-7981-b3ac-2d9f3146728f -->

<!-- foundry-message 发起 157 090aaa829fd74ba4bd9be937478b6b87 -->

### 用户 · 发起

我想想 const downloadBase = env.VITE_SKILLS_DOWNLOAD_BASE_URL || `https://skills.example.com/${examplePaths.get(mode) ?? 'dev'}`
移除兜底 @packages/skills 下新增两个环境变量

<!-- foundry-message-end 090aaa829fd74ba4bd9be937478b6b87 5oiR5oOz5oOzICAgICAgIGNvbnN0IGRvd25sb2FkQmFzZSA9IGVudi5WSVRFX1NLSUxMU19ET1dOTE9BRF9CQVNFX1VSTCB8fCBgaHR0cHM6Ly9za2lsbHMuZXhhbXBsZS5jb20vJHtleGFtcGxlUGF0aHMuZ2V0KG1vZGUpID8_ICdkZXYnfWAKIOenu-mZpOWFnOW6lSBAcGFja2FnZXMvc2tpbGxzIOS4i-aWsOWinuS4pOS4queOr-Wig-WPmOmHjw== -->

<!-- foundry-message 回复 473 95390cb26a454081a04a3272971e65d3 -->

### 主代理 · 回复

已移除示例地址兜底，并在 `packages/skills` 下新增两份配置：

- [`.env.release`](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/.env.release) 供 `release` 构建使用。
- [`.env.production`](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/.env.production) 供 `production` 构建使用。

两份文件都包含 `VITE_SKILLS_DOWNLOAD_BASE_URL`，实际地址暂留空，文件由 Git 忽略。已验证两种模式留空时报错，传入有效 HTTPS 地址后生成对应的安装入口。

发布门禁通过 49 项 Node 用例和 6 个隔离发布场景，另有 26 项构建回归通过。旧 `collections` 夹具的 `#build` 解析错误在本次改动前已复现。

<!-- foundry-message-end 95390cb26a454081a04a3272971e65d3 -->

[查看经过](details/01a239bc-b096-7981-b3ac-2d9f3146728f.md)

---

## 2026-12-03 <!-- turn-01a239c6-35de-7693-9659-000b1f5b68ec -->

<!-- foundry-message 发起 27 325c3f18cfab407a86a5a40670868138 -->

### 用户 · 发起

这种环境变量又不是服务的配置，为什么还要在git中忽略

<!-- foundry-message-end 325c3f18cfab407a86a5a40670868138 -->

<!-- foundry-message 回复 363 f15d593f20c546fa9fd7d460e0ccfab7 -->

### 主代理 · 回复

这两个下载根会写进公开的 `install.sh`，可以作为公开构建配置纳入版本管理。现在被忽略，是因为仓库用 `.env.*` 统一匹配这类文件，`AGENTS.md` 也约定了环境变量值不提交。 [Git 忽略规则](/home/ena/workspace/ena/agent-foundry/feature/init/.gitignore:12) · [仓库约定](/home/ena/workspace/ena/agent-foundry/feature/init/AGENTS.md)

我建议只给 `packages/skills/.env.release` 和 `.env.production` 加精确例外，并在仓库约定里明确允许这两份文件提交公开 HTTPS 下载根。这样测试和生产的构建地址也能随提交追溯。

<!-- foundry-message-end f15d593f20c546fa9fd7d460e0ccfab7 -->

---

## 2026-12-03 <!-- turn-01a239c7-519d-72d1-809f-410883f8989c -->

<!-- foundry-message 发起 8 e544166b6a44460d9608a6dcd4b9224f -->

### 用户 · 发起

修改一下忽略规则

<!-- foundry-message-end e544166b6a44460d9608a6dcd4b9224f -->

<!-- foundry-message 回复 195 87eda2232dff45ad9204d49da353c3c7 -->

### 主代理 · 回复

已在根目录的 `.gitignore` 中为 `packages/skills/.env.release` 和 `packages/skills/.env.production` 添加精确例外。已确认 Git 将两者列为未跟踪文件。 [.gitignore](/home/ena/workspace/ena/agent-foundry/feature/init/.gitignore:14)

<!-- foundry-message-end 87eda2232dff45ad9204d49da353c3c7 -->

[查看经过](details/01a239c7-519d-72d1-809f-410883f8989c.md)

---

## 2026-12-03 <!-- turn-01a239cf-352b-7050-9314-a661e4c6f2d6 -->

<!-- foundry-message 发起 12 ecf5c43f63b3473b97708088ebc79bc1 -->

### 用户 · 发起

可以了，我们还需要做什么

<!-- foundry-message-end ecf5c43f63b3473b97708088ebc79bc1 -->

<!-- foundry-message 回复 780 aee6d43cad51435eb330ef8dee565764 -->

### 主代理 · 回复

测试流水线已经跑通。离安装闭环还有三步，先确认测试桶的公网下载根。

1. **确认测试下载根。** GitHub `release` 环境里的 `SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL` 应指向可匿名访问的 HTTPS 地址。构建安装脚本和生成版本表会共用这个值。本地 `.env.release` 目前为空，本地试跑时可以填同一个地址。 [测试流水线](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:46)
2. **补齐安装器校验（T012）。** SHA-256 已经接上。还需要确认版本表里的 URL 指向该版本的 `release/<版本>/skills.tar.gz`，并核对下载文件的字节数。任一校验失败，安装器都应在写入项目之前退出。 [安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:11)
3. **跑一次真实安装验收（T018、T020）。** 发布新版入口后，回读同次发布的 `install.sh`、`release.json` 和归档。再用公网入口在隔离 Codex 项目里验证默认安装最新版和显式安装指定版本。 [验收指南](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/quickstart.md:103)

<!-- foundry-message-end aee6d43cad51435eb330ef8dee565764 -->

[查看经过](details/01a239cf-352b-7050-9314-a661e4c6f2d6.md)

---

## 2026-12-03 <!-- turn-01a239f6-d90a-7702-abab-b3508178c1a1 -->

<!-- foundry-message 发起 15 4d638e10c43a482daad3099dba8910ec -->

### 用户 · 发起

1. 确认测试下载根 要做什么

<!-- foundry-message-end 4d638e10c43a482daad3099dba8910ec -->

<!-- foundry-message 回复 965 a8be41102f6349df92e20ed74f3beacd -->

### 主代理 · 回复

这一步要确认一个值：**能匿名下载测试桶文件的 HTTPS 根地址**。

1. **找到测试桶的公网地址。** 用 GitHub `release` 环境里的 `SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME` 找到对应的 Cloudflare R2 桶。在桶的 **Settings** 里查看已绑定的自定义域名。临时联调也可以用 **Public Development URL** 提供的 `r2.dev` 地址。 [Cloudflare R2 公网访问](https://developers.cloudflare.com/r2/buckets/public-buckets/)
2. **验证地址。** 用 `curl -fsS 'https://skills-test.example.com/release.json'` 确认无需登录就能读到测试版本表。示例中的下载根就是 `https://skills-test.example.com`。如果测试和生产共用域名，且 `/test` 已路由到测试桶，测试根就填 `https://skills.example.com/test`。
3. **核对 GitHub 配置。** 到 **Settings → Environments → release → Environment variables**，把确认过的根地址填进 `SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL`。下一次构建会把它写入 `install.sh`，定版也会用它生成归档链接。 [GitHub 配置说明](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables#creating-configuration-variables-for-an-environment) · [当前流水线](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:46)

<!-- foundry-message-end a8be41102f6349df92e20ed74f3beacd -->

[查看经过](details/01a239f6-d90a-7702-abab-b3508178c1a1.md)

---

## 2026-12-03 <!-- turn-01a23a06-7ecd-7b33-81b8-bc5ba606fa9a -->

<!-- foundry-message 发起 96 17e59fe5d6024b7ea0340eec37b56a94 -->

### 用户 · 发起

这是测试环境的 api 帮我写入 https://b06e94925a2fbd9c9a74c26f06c13ba7.r2.cloudflarestorage.com/skill-release

<!-- foundry-message-end 17e59fe5d6024b7ea0340eec37b56a94 -->

<!-- foundry-message 回复 234 14b64c68299446788e4c760f23ac9fe0 -->

### 主代理 · 回复

已将地址写入本地 [.env.release](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/.env.release:2) 的 `VITE_SKILLS_DOWNLOAD_BASE_URL`，并确认 Vite 的 `release` 模式能读取。

匿名请求该地址下的 `release.json` 返回 HTTP 400。安装验收还需要测试桶可匿名访问的 HTTPS 下载根。

<!-- foundry-message-end 14b64c68299446788e4c760f23ac9fe0 -->

[查看经过](details/01a23a06-7ecd-7b33-81b8-bc5ba606fa9a.md)

---

## 2026-12-03 <!-- turn-01a23a08-6716-7362-a061-45964c538c1b -->

<!-- foundry-message 发起 90 e63a708cdd7a4cf7bd0740e053ea9e55 -->

### 用户 · 发起

https://catalog.cloudflarestorage.com/b06e94925a2fbd9c9a74c26f06c13ba7/skill-release 好像是这个

<!-- foundry-message-end e63a708cdd7a4cf7bd0740e053ea9e55 -->

<!-- foundry-message 回复 467 9f8acdd9755d4df9b9d8b2c16a0bb3b3 -->

### 主代理 · 回复

这是 Cloudflare 的 Iceberg Catalog API。实测匿名请求这个地址下的 `release.json` 返回 **HTTP 401**。 [Cloudflare Catalog 文档](https://developers.cloudflare.com/basin-catalog/manage-catalogs/#authenticate-your-iceberg-engine)

到 **Cloudflare → R2 → `skill-release` → Settings**，复制 **Public Development URL** 里显示的 `https://pub-….r2.dev`，或者使用 **Custom Domains** 里已启用的 HTTPS 域名。用 `<下载根>/release.json` 验证，能匿名读到测试版本表就对了。 [R2 公网访问文档](https://developers.cloudflare.com/r2/buckets/public-buckets/)

<!-- foundry-message-end 9f8acdd9755d4df9b9d8b2c16a0bb3b3 -->

[查看经过](details/01a23a08-6716-7362-a061-45964c538c1b.md)

---

## 2026-12-03 <!-- turn-01a23a0e-9f7c-7a60-bae1-8346ab174608 -->

<!-- foundry-message 发起 34 ae15f1d1ab654a23bd3e66d4c3d27093 -->

### 用户 · 发起

r2.release.heleneto.online 试一下是这个吗

<!-- foundry-message-end ae15f1d1ab654a23bd3e66d4c3d27093 -->

<!-- foundry-message 回复 410 cb07a9352dae4564b7b8141f9298ea95 -->

### 主代理 · 回复

对，`https://r2.release.heleneto.online` 是测试桶的公网下载根。安装脚本、版本表和最新归档都能匿名下载，归档的字节数和 SHA-256 与版本表一致。 [线上版本表](https://r2.release.heleneto.online/release.json)

已更新本地配置，并确认 Vite `release` 构建生成的安装脚本使用这个地址。 [.env.release](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/.env.release:2)

线上安装脚本还指向示例域名，现有版本记录仍指向 R2 API。下次测试发布时，GitHub `release` 环境的 `SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL` 也需要设为这个公网根。

<!-- foundry-message-end cb07a9352dae4564b7b8141f9298ea95 -->

[查看经过](details/01a23a0e-9f7c-7a60-bae1-8346ab174608.md)

---

## 2026-12-03 <!-- turn-01a23a8b-b1d9-7c10-9b8c-5c9bc5407d0b -->

<!-- foundry-message 发起 4 605e9161f78d40dfb5cdef195538f028 -->

### 用户 · 发起

测试了吗

<!-- foundry-message-end 605e9161f78d40dfb5cdef195538f028 -->

<!-- foundry-message 回复 250 90104b9bbd404a578e078100f56fd5ca -->

### 主代理 · 回复

测了。构建和安装器的 **49 项本地回归全部通过**。

用新生成的脚本在临时项目试装时，公网版本表读取成功。表里的归档链接仍指向需要认证的 R2 S3 API，匿名下载返回 **HTTP 400**，安装器退出，项目内写入 0 个文件。 [线上版本表](https://r2.release.heleneto.online/release.json)

完整公网安装还要等测试流水线用 `https://r2.release.heleneto.online` 生成一条新的版本记录，再跑一次验收。

<!-- foundry-message-end 90104b9bbd404a578e078100f56fd5ca -->

[查看经过](details/01a23a8b-b1d9-7c10-9b8c-5c9bc5407d0b.md)

---

## 2026-12-03 <!-- turn-01a23a95-e425-7d10-bf7e-7f5c8a3e1a32 -->

<!-- foundry-message 发起 11 dcaf28a82d7a4a38ab911df114661aac -->

### 用户 · 发起

接下来是不是要改代码了

<!-- foundry-message-end dcaf28a82d7a4a38ab911df114661aac -->

<!-- foundry-message 回复 478 45b44972c7ff49e0b5b753182a8570d2 -->

### 主代理 · 回复

下载根这一步先配 GitHub。把 `release` 环境的 `SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL` 设为 `https://r2.release.heleneto.online`。现有流水线会用它生成新版 `install.sh` 和新版本的归档链接。 [测试流水线](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:46)

**配置好后，下一步就是改安装器。** 补上两项校验：确认归档 URL 对应所选版本的固定路径，下载后核对字节数与版本表的 `bytes` 一致。补完再跑一次测试发布，验收公网安装。 [安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:11)

<!-- foundry-message-end 45b44972c7ff49e0b5b753182a8570d2 -->

---

## 2026-12-03 <!-- turn-01a23a9d-4427-7b42-b128-f160c7e74faf -->

<!-- foundry-message 发起 14 f55d90b31e044b0c845ff77332a38833 -->

### 用户 · 发起

不是用的vite的环境变量吗

<!-- foundry-message-end f55d90b31e044b0c845ff77332a38833 -->

<!-- foundry-message 回复 417 b6d50cf4d6b2446b98a833b7c4bc4a40 -->

### 主代理 · 回复

对，Vite 读取的是 `VITE_SKILLS_DOWNLOAD_BASE_URL`。本地用 `--mode release` 构建时，它来自 `.env.release`。现在 CI 会先从 GitHub 配置取值，再注入同名的 Vite 变量。这个进程变量优先于 `.env.release`。 [构建 Action](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/build/action.yml:53)

按我们前面定的 **流水线用 mode 选择配置** 的方案，下一步确实要改这段接线：让流水线只传 `--mode release`，由 Vite 读取 `.env.release`，定版再使用同一次构建实际读到的下载根。这样 `install.sh` 和 `release.json` 的新归档链接都取自同一份配置。

<!-- foundry-message-end b6d50cf4d6b2446b98a833b7c4bc4a40 -->

---

## 2026-12-03 <!-- turn-01a23aa5-ecc9-7673-9e4f-32dcd6ec8cf7 -->

<!-- foundry-message 发起 77 d8d466ab857f4ad0a6f075cc6ae9e58a -->

### 用户 · 发起

我们不从github种读取配置，不兑啊，我们不是vite构建的install.sh脚本，流水线除了执行build脚本外，没有别的操作了，跟流水线有什么关系

<!-- foundry-message-end d8d466ab857f4ad0a6f075cc6ae9e58a -->

<!-- foundry-message 回复 728 7be0a0ac354e4443a0c26c148411d65f -->

### 主代理 · 回复

对，`install.sh` 完全由 Vite 生成。执行 `build --mode release` 时，Vite 从 `.env.release` 读取 `VITE_SKILLS_DOWNLOAD_BASE_URL`，直接写进生成的 `core/install.sh`。这条构建路径已经在本地验证过。 [Vite 插件](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/index.ts:29)

我前面把现有的旧接线当成了必要配置。仓库里的 workflow 目前额外从 GitHub 取 `downloadBase`，构建 Action 又把它注入为同名的 Vite 变量，覆盖了 `.env.release`。**这段额外传值才是问题。** [测试流水线](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml:53) · [构建 Action](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/build/action.yml:53)

按你的方案，构建步骤只负责执行 `build --mode release`。后面的定版步骤要生成 `release.json` 里的归档链接，它应从同次 Vite 构建产物取得下载根。这样安装入口和版本表会使用同一个地址。

<!-- foundry-message-end 7be0a0ac354e4443a0c26c148411d65f -->

[查看经过](details/01a23aa5-ecc9-7673-9e4f-32dcd6ec8cf7.md)

---

## 2026-12-03 <!-- turn-01a23aa9-eb58-7da2-83aa-fcf75d19caae -->

<!-- foundry-message 发起 18 9811816dd26d4c55a86dfc41ab7095e4 -->

### 用户 · 发起

我们把流水线中这部分没有用的逻辑移除

<!-- foundry-message-end 9811816dd26d4c55a86dfc41ab7095e4 -->

<!-- foundry-message 回复 613 af934fa319e54b3da8e0d16511a23ca2 -->

### 主代理 · 回复

已移除流水线读取 GitHub 下载根、注入 Vite 变量和使用 S3 地址兜底的逻辑。构建只传 `--mode release`，Vite 从 `.env.release` 读取下载根，同时生成 `install.sh` 和 `core/download-base.txt`。定版用后者生成新版本的归档链接。 [构建 Action](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/build/action.yml:45) · [定版 Action](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/prepare-release/action.yml:19)

49 项发布回归、6 个隔离发布场景及类型检查均通过。实际构建也确认了安装脚本和归档链接使用同一个下载根。扩展回归中的旧构建模块解析错误已在改动前的提交复现。

当前 `.env.release` 仍是本地未跟踪文件。GitHub 实跑时，构建工作区需要有这份配置。 [.env.release](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/.env.release:2)

<!-- foundry-message-end af934fa319e54b3da8e0d16511a23ca2 -->

[查看经过](details/01a23aa9-eb58-7da2-83aa-fcf75d19caae.md)

---

## 2026-12-03 <!-- turn-01a23aba-a3b4-7de0-a601-3f4f9c86be0a -->

<!-- foundry-message 发起 13 2e71bfafa58d4af1a095728653b06aee -->

### 用户 · 发起

旧构建模块解析错误 是什么

<!-- foundry-message-end 2e71bfafa58d4af1a095728653b06aee -->

<!-- foundry-message 回复 438 fd1eb613cd954f0a80b214179dfc7fd5 -->

### 主代理 · 回复

报错是 `Cannot find module '#build/core/vite-plugin-curl/index'`。

旧测试把 `vite.config.ts` 复制到临时项目，再给临时项目生成一份简化的 `package.json`。这份文件漏了真实技能包里的 `imports["#build/*"]` 映射，Vite 加载配置时就找不到安装脚本插件。 [旧测试夹具](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/helpers/build-fixture.mjs:141) · [技能包配置](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/package.json:9)

我用改动前的提交复跑了这组测试，25 个用例失败，并复现了同样的报错。

<!-- foundry-message-end fd1eb613cd954f0a80b214179dfc7fd5 -->

---

## 2026-12-03 <!-- turn-01a23abc-b27f-70a0-be61-3ba20f76a59c -->

<!-- foundry-message 发起 34 e26fddb6a655408c91904c341b54a1f1 -->

### 用户 · 发起

为什么 imports["#build/*"] 这是在哪个文件的代码

<!-- foundry-message-end e26fddb6a655408c91904c341b54a1f1 -->

<!-- foundry-message 回复 621 e2223f46cc9b407988e526d71a9e8fd8 -->

### 主代理 · 回复

定义在 `packages/skills/package.json` 的 `imports` 对象里，第 14 行写的是 `"#build/*": "./build/*.ts"`。 [package.json](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/package.json:14)

`vite.config.ts` 第 2 行引用了 `#build/core/vite-plugin-curl/index`。按这条映射，它会找到 `packages/skills/build/core/vite-plugin-curl/index.ts`。 [vite.config.ts](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/vite.config.ts:2)

旧测试报错的位置在夹具里。它给临时项目生成了自己的 `package.json`，漏掉了这个 `imports` 映射。 [build-fixture.mjs](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/helpers/build-fixture.mjs:141)

<!-- foundry-message-end e2223f46cc9b407988e526d71a9e8fd8 -->

[查看经过](details/01a23abc-b27f-70a0-be61-3ba20f76a59c.md)

---

## 2026-12-03 <!-- turn-01a23abe-6c81-7703-a156-22a3ba71b335 -->

<!-- foundry-message 发起 26 57e427c3a1ca4a30b52f918ecd743b9b -->

### 用户 · 发起

为什么要导出 build ，build 又不是构建包

<!-- foundry-message-end 57e427c3a1ca4a30b52f918ecd743b9b -->

<!-- foundry-message 回复 349 458d580dfdf54538bcde90d5449bb8ff -->

### 主代理 · 回复

`#build/*` 是 `@foundry/skills` 的**包内路径别名**。Vite 构建时用它找到 `build/` 里的插件源码，所以它定义在 `imports` 里。 [Vite 配置](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/vite.config.ts:2)

对外入口由 `exports` 声明，目前只有 `./docs` 和 `./core`，都指向 `dist/` 中的构建产物。 [package.json](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/package.json:9)

<!-- foundry-message-end 458d580dfdf54538bcde90d5449bb8ff -->

---

## 2026-12-03 <!-- turn-01a23abf-c20c-7a73-9f06-4c5b11823019 -->

<!-- foundry-message 发起 41 7f716b30954e49a2831b6da5f56d9f17 -->

### 用户 · 发起

为什么，我没有导出这个#build 不也还是能打包， 导出#build到底有什么用

<!-- foundry-message-end 7f716b30954e49a2831b6da5f56d9f17 -->

<!-- foundry-message 回复 467 7ccfaabd387e4bcdaf335647b39e5a36 -->

### 主代理 · 回复

能。我在临时目录实测过，当前 `exports` 只有 `./docs` 和 `./core`，Vite 构建成功。 [package.json](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/package.json:16)

`#build/*` 的作用是让源码里的 `import` 找到文件。比如 `#build/core/vite-plugin-curl/index` 会解析到 `./build/core/vite-plugin-curl/index.ts`。我只删掉 `imports` 里的这条映射再构建，Vite 加载配置时就报了路径解析错误。 [vite.config.ts](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/vite.config.ts:2)

如果把所有 `#build/...` 引用改成相对路径，这条映射就可以删掉。

<!-- foundry-message-end 7ccfaabd387e4bcdaf335647b39e5a36 -->

[查看经过](details/01a23abf-c20c-7a73-9f06-4c5b11823019.md)

---

## 2026-12-03 <!-- turn-01a23ac1-e140-7481-bd8c-48b5a33fad97 -->

<!-- foundry-message 发起 19 67f3b8911f45485d95aaca406ccfdf81 -->

### 用户 · 发起

? 有病吧 就在当前的工作区都没有报错

<!-- foundry-message-end 67f3b8911f45485d95aaca406ccfdf81 -->

<!-- foundry-message 回复 105 f6257e8c895c43a890cf3f281bb82878 -->

### 主代理 · 回复

你说得对。我直接用当前工作区跑了 `release` 构建，退出码是 `0`，成功生成了 `install.sh`。

刚才的路径解析错误出现在我删了 `imports["#build/*"]` 的临时副本里。

<!-- foundry-message-end f6257e8c895c43a890cf3f281bb82878 -->

[查看经过](details/01a23ac1-e140-7481-bd8c-48b5a33fad97.md)

---

## 2026-12-03 <!-- turn-01a23ac3-2dbe-7533-b34a-56107d2327e7 -->

<!-- foundry-message 发起 6 81b1de9981eb4e19b3e6a1f930d33c92 -->

### 用户 · 发起

同步spec

<!-- foundry-message-end 81b1de9981eb4e19b3e6a1f930d33c92 -->

<!-- foundry-message 回复 397 5b6b19748fe0435485ac17c18eebc8ef -->

### 主代理 · 回复

已同步 003 发布流水线规格。Vite 按 `mode` 加载下载根，安装脚本和定版共用同次构建的下载根。 [规格](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/spec.md:58)

T012 已记录当前工作区构建通过和测试桶试装结果。固定归档键与字节长度校验仍待补齐，更新后的 GitHub 运行、测试桶回读和公网安装仍待验收。 [T012 实测与待验项](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md:35)

Markdown lint 和链接检查均已通过。

<!-- foundry-message-end 5b6b19748fe0435485ac17c18eebc8ef -->

[查看经过](details/01a23ac3-2dbe-7533-b34a-56107d2327e7.md)
