# T012 补齐 install.sh 的归档 URL 与字节数校验

<!-- foundry-recording {"session": "01a23acd-8d34-7513-b61c-13ec7319888e", "project": "/home/ena/workspace/ena/agent-foundry/feature/init", "origin": "/home/ena/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "T012 补齐 install.sh 的归档 URL 与字节数校验", "parentTurn": "01a23ad3-87b8-7823-be03-d3a0f7c5a9fd", "dispatchCall": "e6d2b9fd-e020-4eee-ab34-a825628fc01b"}, "title": "T012 补齐 install.sh 的归档 URL 与字节数校验"} -->

会话 `01a23acd-8d34-7513-b61c-13ec7319888e` · 开启 `2026-12-03T07:27:59.334Z` · 目录 `/home/ena/workspace/ena/agent-foundry/feature/init`

## 2026-12-03 <!-- turn-01a23ace-7bc1-7fc1-82e7-5873635f57b7 -->

<!-- foundry-message 发起 51 f1b08271cab84456956e8ba8c21c2843 -->

### 用户 · 发起

@specs/skills/003-skills-release-pipeline 接下来应该做什么了

<!-- foundry-message-end f1b08271cab84456956e8ba8c21c2843 -->

<!-- foundry-message 回复 764 e0205494ecf5430baa1a97b33d74c0d0 -->

### 主代理 · 回复

**下一步做 T012，补齐安装脚本的固定归档键和字节长度校验。** 下载前确认 URL 对应所选版本的固定归档键，下载后核对实际字节数与 `release.json` 的 `bytes` 一致。保留现有 SHA-256 校验，用隔离测试确认任一校验失败时项目零写入，再跑 `test:release`。[T012 待验项](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md:47)

补完后，用同一次测试发布完成两步验收：

1. **T017 / T025 → T018**：本轮发布改动还在暂存区。获授权推送 `feature/init` 后，核对 GitHub 上的门禁和同一 SHA 的制品交接，再从测试桶回读归档、`install.sh` 和 `release.json`。[发布验收任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:69)
2. **T020**：用同次发布的公网入口在隔离项目验证默认安装。上次试装卡在首条版本的认证 S3 地址，这次要确认新条目使用 Vite 配置的 HTTPS 下载根，且归档能匿名下载并成功安装。[公网安装验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/quickstart.md:143)

<!-- foundry-message-end e0205494ecf5430baa1a97b33d74c0d0 -->

[查看经过](details/01a23ace-7bc1-7fc1-82e7-5873635f57b7.md)

---

## 2026-12-03 <!-- turn-01a23ad3-87b8-7823-be03-d3a0f7c5a9fd -->

<!-- foundry-message 发起 7 8ac81c53ab50448aaa45d4557a4c3a41 -->

### 用户 · 发起

012要做什么

<!-- foundry-message-end 8ac81c53ab50448aaa45d4557a4c3a41 -->

<!-- foundry-message 回复 696 63ae5cb220c946aebb84270a3d3fc4bb -->

### 主代理 · 回复

**T012 要补齐 `install.sh` 的安装前校验。** 现在已经能按默认首条或指定版本选包，也已经校验 SHA-256。还差两项。[当前进度](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md:47)

1. **下载前校验归档 URL。** 确认选中条目的 `url` 指向该 `version` 的固定归档键。即使 HTTPS 地址有效，指向另一版本的归档也要报错。
2. **下载后校验字节数。** 读取同一条目的 `bytes`，与临时目录中归档的实际字节数比较。长度和 SHA-256 都通过后才解包。[安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:11)

验收时分别制造 URL、长度和 SHA-256 不匹配，确认每次都报错、项目零写入、安装引擎零调用。再复验默认首条、显式版本、`--no-mount` 和 `--hidden`，同步 README 的安装说明。[T012 任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:41)

<!-- foundry-message-end 63ae5cb220c946aebb84270a3d3fc4bb -->

---

## 2026-12-03 <!-- turn-01a23ad4-e05b-7c43-a797-3dc6101a8625 -->

<!-- foundry-message 发起 40 59c81982d39b4fa396ea7ae15d923f8d -->

### 用户 · 发起

我们不是校验sha，为什么还要校验 字节数 ，而且为什么要校验 校验归档 URL

<!-- foundry-message-end 59c81982d39b4fa396ea7ae15d923f8d -->

<!-- foundry-message 回复 497 0c81480585054c8db26f72eebebd2069 -->

### 主代理 · 回复

**只校验归档完整性，SHA-256 就够了。** 前提是信任 `release.json` 里的摘要。下载截断或内容损坏，都会导致摘要不匹配。

- **字节数**检查的是 `release.json` 的 `bytes` 字段是否填对。如果文件的 SHA-256 匹配、只有 `bytes` 填错，拒绝安装没有额外的完整性收益。
- **固定归档 URL**检查的是版本表有没有指错对象。比如 A 版本的条目误填了 B 的 URL 和 B 的 SHA-256，下载 B 后摘要照样匹配，但检查归档键能发现版本错配。安装器已有的 HTTPS 检查仍有价值。

按当前测试安装闭环，我倾向于安装器保留 **HTTPS 检查和 SHA-256**，由发布端核对字节数和固定归档键。T012 的现行契约把后两项也写成了安装前置，所以任务表里还有这两项。[安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:11)

<!-- foundry-message-end 0c81480585054c8db26f72eebebd2069 -->

---

## 2026-12-03 <!-- turn-01a23ad6-daf6-70f0-9ef0-245b9f90c89a -->

<!-- foundry-message 发起 179 5789a680ce614312a7da5c9f9074eeb4 -->

### 用户 · 发起

没有参数指定版本或者版本参数是latest，我们直接取release.json的第一位的下载链接就好了，install.sh 里只有 release.json的下载链接，如果有版本参数，从release.json中获取版本，我们哪有 - 固定归档 的URL， A 版本的条目误填了 B 的 URL 和 B 的 SHA-256这种情况在构建的时候不是已经校验过

<!-- foundry-message-end 5789a680ce614312a7da5c9f9074eeb4 -->

<!-- foundry-message 回复 943 0936fb62d5a849dc90e84fd8c989ede6 -->

### 主代理 · 回复

对，`install.sh` 只需要知道 `release.json` 的地址。没传版本或传 `latest` 就取第一条，指定版本就按 `version` 精确匹配。下载用所选条目的 `url`，校验用同一条的 `sha256`。现有脚本就是这样做的。[安装脚本](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-curl/install.source.sh:44)

**版本、URL 和 SHA-256 在发布时已经绑定。** Vite 对当次 `payload.gz` 计算 SHA-256，写入同次 `VERSION.JSON`。定版用其中的时间戳生成版本号和下载 URL，上传再用该版本号把同次归档写到对应的 R2 对象键。固定归档键属于发布侧。[打包](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/build/core/vite-plugin-pack-sha/index.ts:39) · [定版](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/prepare-release/action.yml:23) · [上传](/home/ena/workspace/ena/agent-foundry/feature/init/.github/actions/skill/upload/action.yml:115)

我前面把发布侧的对象键约定算进了安装器职责。按这个口径，T012 应以**从版本表选包、HTTPS 下载、SHA-256 校验**为准，去掉规格里要求安装器校验固定键和字节数的两项。[现行安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:11)

<!-- foundry-message-end 0936fb62d5a849dc90e84fd8c989ede6 -->

[查看经过](details/01a23ad6-daf6-70f0-9ef0-245b9f90c89a.md)

---

## 2026-12-03 <!-- turn-01a23ae1-3802-7012-9540-24b23020114f -->

<!-- foundry-message 发起 13 26fb4bed977049abbf63255891779caf -->

### 用户 · 发起

目前来看，就没有这个问题了

<!-- foundry-message-end 26fb4bed977049abbf63255891779caf -->

<!-- foundry-message 回复 120 7e1d617da5a24eb59872a737ceb02ae4 -->

### 主代理 · 回复

对。按刚确认的口径，现有 `install.sh` 已经实现按版本选包、HTTPS 下载和 SHA-256 校验。T012 剩下的是把规格和任务表对齐这个口径。

更新后的测试发布仍需实跑，回读测试桶后，用新版本条目的公网链接完成一次安装。

<!-- foundry-message-end 7e1d617da5a24eb59872a737ceb02ae4 -->

---

## 2026-12-03 <!-- turn-01a23ae2-c139-7eb0-8eb5-81bcf98e755a -->

<!-- foundry-message 发起 8 ace6691e796e4c2f826f2ff44bc47ed1 -->

### 用户 · 发起

接下来要做什么了

<!-- foundry-message-end ace6691e796e4c2f826f2ff44bc47ed1 -->

<!-- foundry-message 回复 530 45522d59824d4780b43bacb83f713c49 -->

### 主代理 · 回复

**先收尾 T012。** 同步安装契约和任务表，把安装验收口径定为按 `release.json` 选包、HTTPS 下载、SHA-256 校验，移除安装端对固定归档键和字节数的两项要求。核对本地回归已覆盖默认首条、显式版本和摘要不匹配时零项目写入，证据齐全后勾选 T012。[T012 任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:41)

**然后跑一次更新后的测试发布。** 获授权推送 `feature/init` 后，用同一次发布完成 GitHub 流水线验收（T017/T025）、测试桶回读（T018）和公网默认安装（T020）。最后确认 `release.json` 首条指向本次发布的归档，能从公网下载、通过 SHA-256 校验并完成安装。[验收指南](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/quickstart.md:105)

<!-- foundry-message-end 45522d59824d4780b43bacb83f713c49 -->

---

## 2026-12-03 <!-- turn-01a23ae6-acb0-7631-b204-de546b5ab8bb -->

<!-- foundry-message 发起 9 666a780dd4ca4ef6acbec4d3a74bf639 -->

### 用户 · 发起

012还需要做什么

<!-- foundry-message-end 666a780dd4ca4ef6acbec4d3a74bf639 -->

<!-- foundry-message 回复 676 cfe9bf5982744509944c3d8c5c2397d8 -->

### 主代理 · 回复

**T012 只剩文档收尾。** 现有本地回归已覆盖默认首条、指定版本、安装选项，以及 SHA-256 不匹配时项目零写入，并已有通过记录。[本地验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md:41)

1. 同步安装契约、T012 实施记录和任务表，移除安装器校验固定归档键和 `bytes` 的旧要求。[安装契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/install.md:11)
2. 包内 README 目前为空。按任务要求补上 `bash install.sh [version] [--no-mount] [--hidden]` 的选版与参数说明，然后引用已有验收记录勾选 T012。[README](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/README.md) · [任务表](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:41)

<!-- foundry-message-end cfe9bf5982744509944c3d8c5c2397d8 -->

[查看经过](details/01a23ae6-acb0-7631-b204-de546b5ab8bb.md)

---

## 2026-12-03 <!-- turn-01a23aeb-149e-7a32-8ed1-a647b3ae266d -->

<!-- foundry-message 发起 3 b5db213872554984b73f0522bdf1532b -->

### 用户 · 发起

开始吧

<!-- foundry-message-end b5db213872554984b73f0522bdf1532b -->

<!-- foundry-message 回复 527 427f86f71aa341f8a3c1d66f4240ea93 -->

### 主代理 · 回复

**T012 已完成本地验收并勾选。** 安装契约和 README 已同步为按 `release.json` 选包、HTTPS 下载、解包前校验 SHA-256，并补齐版本参数、`--no-mount` 和 `--hidden` 的说明。[任务表](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:41) · [安装说明](/home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/README.md)

构建回归 10 项、安装回归 39 项通过，Markdown 格式和变更链接检查通过。完整发布门禁的隔离上传组因缺少 AWS CLI v2 未执行，临时下载工具时超时。[验收记录](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T012.md:55)

<!-- foundry-message-end 427f86f71aa341f8a3c1d66f4240ea93 -->

[查看经过](details/01a23aeb-149e-7a32-8ed1-a647b3ae266d.md)

---

## 2026-12-03 <!-- turn-01a23b06-18bc-7ae3-8ed0-a89a13b84681 -->

<!-- foundry-message 发起 8 19bf94cc451848d982bef7c0cd41f6e0 -->

### 用户 · 发起

接下来要做什么了

<!-- foundry-message-end 19bf94cc451848d982bef7c0cd41f6e0 -->

<!-- foundry-message 回复 655 bdfeca2a99594ab1967f7431265d746c -->

### 主代理 · 回复

**下一步验收更新后的测试发布（T017/T025）。** 先把本轮流水线、下载根和 T012 文档整理成一个待验提交，确认 `release` 模式使用测试桶的 HTTPS 下载根。获授权后推送 `feature/init`，核对同一提交完成三组门禁、构建、定版和上传。[流水线验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T017.md:17)

上传成功后，用同一次发布完成 **T018 测试桶回读**和 **T020 公网安装**。读回 `install.sh`、`release.json` 和归档，再在隔离项目运行公网入口，确认默认首条能下载本次归档、通过 SHA-256 校验并安装。[验收指南](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/quickstart.md:105)

T003 构建插件复审现在也具备启动条件，需要在正式候选验收前完成。[T003 任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:47)

<!-- foundry-message-end bdfeca2a99594ab1967f7431265d746c -->

---

## 2026-12-03 <!-- turn-01a23b0b-8387-7572-889d-3fba93d17d58 -->

<!-- foundry-message 发起 41 7384b7b50b02429f87a96c500045c9f6 -->

### 用户 · 发起

emm,我来提交代码，你准备一个临时目录，流水线跑好后我告诉你，你来走一遍安装流程

<!-- foundry-message-end 7384b7b50b02429f87a96c500045c9f6 -->

<!-- foundry-message 回复 143 78722ac8103d4da591fb7b265b987c94 -->

### 主代理 · 回复

已准备好[临时 Git 项目](/tmp/foundry-t020-rxqu1fsx/project)，安装所需工具齐全。

等你通知流水线跑完，我会比对公网入口与同次构建产物，按 T020 用 `--no-mount` 试装默认首条版本，核对下载地址、SHA-256 和实际安装文件。

<!-- foundry-message-end 78722ac8103d4da591fb7b265b987c94 -->

[查看经过](details/01a23b0b-8387-7572-889d-3fba93d17d58.md)
