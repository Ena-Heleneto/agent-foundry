# 准备 T013 上传前置验证与 T014 上传任务

<!-- foundry-recording {"session": "01a22bea-935f-7b30-a8a5-3408a88dbb3e", "project": "/home/ena/workspace/ena/agent-foundry/feature/init", "origin": "/home/ena/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "准备 T013 上传前置验证与 T014 上传任务", "parentTurn": "01a22bea-b1b6-75b2-bf46-c3201aeb1e55", "source": "manual"}, "title": "准备 T013 上传前置验证与 T014 上传任务"} -->

会话 `01a22bea-935f-7b30-a8a5-3408a88dbb3e` · 开启 `2026-11-30T10:05:23.183Z` · 目录 `/home/ena/workspace/ena/agent-foundry/feature/init`

## 2026-11-30 <!-- turn-01a22bea-b1b6-75b2-bf46-c3201aeb1e55 -->

<!-- foundry-message 发起 53 aed767330d2f41b999c1963f4c8ec050 -->

### 用户 · 发起

@specs/skills/003-skills-release-pipeline 我们接下来应该做什么了

<!-- foundry-message-end aed767330d2f41b999c1963f4c8ec050 -->

<!-- foundry-message 回复 1140 d90dbd9fc42a4b70b4a30b2ac7ed1c59 -->

### 主代理 · 回复

**下一步先做 T013 上传前置验证，通过后做 T014 上传 job。** 构建 T024 和定版 T010 已有隔离验收记录，相关改动仍在工作区。定版交付 `skills.tar.gz`、`install.sh` 和 `version.json`，上传 job 目前只有占位 step。 [构建验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T024.md:38) · [定版验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/implementation/T010.md:61) · [上传 job](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-job-upload.yml:8)

1. **T013** 在本地用受控 S3 响应验证对象明确缺失、条件写入冲突和请求超时，记录 CLI 的可观察结果。真实 R2 验证等测试桶授权后补齐。 [T013 任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:59)
2. **T014** 从「下载并校验同次定版制品」这个 step 开始。接着读旧 `release.json`，把本次条目置顶并保留历史，再按归档 → 根安装入口 → 条件写版本表的顺序上传和回读。 [发布契约](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:32)

上传验收后，用 **T015** 跑两次隔离发布。等真实测试门禁和最新插件评审就绪，再做 **T017**，把四个 job 串起来验证 GitHub Actions 上的实际制品交接。 [后续任务](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline/tasks.md:64)

<!-- foundry-message-end d90dbd9fc42a4b70b4a30b2ac7ed1c59 -->

[查看经过](details/01a22bea-b1b6-75b2-bf46-c3201aeb1e55.md)
