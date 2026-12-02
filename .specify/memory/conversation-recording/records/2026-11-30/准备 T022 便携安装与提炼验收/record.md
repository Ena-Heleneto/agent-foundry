# 准备 T022 便携安装与提炼验收

<!-- foundry-recording {"session": "01a229f5-64d6-7eb1-a8ac-776892eaea59", "project": "/home/ena/workspace/ena/agent-foundry/feature/init", "origin": "/home/ena/workspace/ena/agent-foundry/feature/init", "root": ".specify/memory/conversation-recording", "reason": "Spec Kit 项目资料", "titleCandidate": {"title": "准备 T022 便携安装与提炼验收", "parentTurn": "01a229f5-a1eb-7001-ac4e-84add76c0df9", "source": "manual"}, "title": "准备 T022 便携安装与提炼验收"} -->

会话 `01a229f5-64d6-7eb1-a8ac-776892eaea59` · 开启 `2026-11-30T00:57:57.725Z` · 目录 `/home/ena/workspace/ena/agent-foundry/feature/init`

## 2026-11-30 <!-- turn-01a229f5-a1eb-7001-ac4e-84add76c0df9 -->

<!-- foundry-message 发起 49 b67112289e414305bf2e0707d606f4d2 -->

### 用户 · 发起

@specs/skills/002-conversation-to-skill 接下来应该做什么了

<!-- foundry-message-end b67112289e414305bf2e0707d606f4d2 -->

<!-- foundry-message 回复 1060 efba4c4a08184d55b027ce74543ea55c -->

### 主代理 · 回复

下一步继续 **T022「最终入口与便携消费验收」**。先在隔离项目用正式安装的 `conversation-recording` 跑一轮真实提炼，确认父代理和子代理都从该副本读取了完整的流程正文与资源，并把读取证据关联到父轮次和子线程。11 月 30 日已复验构建、重复安装、五项 Hook、异步命名和提交停写，可以沿用这份基线。 [T022 最新复验证据](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/002-conversation-to-skill/analysis/skill-portability.md:29)

1. 用普通任务验证三种派发结果：都不派发、只派发提炼、只派发分析，同时核对主会话详情。 [提炼与分析验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/002-conversation-to-skill/quickstart.md:74)
2. 让两个真实父会话从同一规则版本并发分析，交换回传顺序，验证迟到候选仍可追查，已采纳的规则、依据和目录保持一致。 [并发采纳验收](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/002-conversation-to-skill/quickstart.md:94)
3. 生成并校验协作 Skill 后，再交给你在另一个隔离项目用兼容代理试用，确认它能发现、读取并应用规则。完成这项试用后，T022 才能勾选。 [T022 实施方案](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/002-conversation-to-skill/implementation/T022.md:3)

「影子协议」继续在当前工作区日常试用，与 T022 并行。T022 完成后接 **T023–T026**，验收规则删除、迟到回传保护和规则重新形成，最后走 **T030–T032** 整体验证与收尾。 [任务推进顺序](/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/002-conversation-to-skill/tasks.md:127)

<!-- foundry-message-end efba4c4a08184d55b027ce74543ea55c -->

[查看经过](details/01a229f5-a1eb-7001-ac4e-84add76c0df9.md)
