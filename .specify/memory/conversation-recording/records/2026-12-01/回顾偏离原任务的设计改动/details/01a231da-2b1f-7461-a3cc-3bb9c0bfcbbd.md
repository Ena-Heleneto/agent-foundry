# 对话经过

会话 `01a23066-2455-7510-a1d7-4ec0fe4c8e78` · 轮次 `01a231da-2b1f-7461-a3cc-3bb9c0bfcbbd`

<!-- foundry-detail 01a23066-2455-7510-a1d7-4ec0fe4c8e78 01a231da-2b1f-7461-a3cc-3bb9c0bfcbbd -->
<!-- foundry-event b959897c7b3dab83515aa8c6a37c4ab0fb1a0064929e54adccc05c5e12e1126b -->

## 进度原话

- 来源定位：字节 15189906

<!-- prettier-ignore -->
~~~text
旧入口的 `push` 写在 `skills-deploy-release.yml` 第 4 行。我会按现有 Spec 补齐测试、构建、定版和上传的接线，沿用 GitHub 的 `release` 环境配置。 [旧入口](/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-deploy-release.yml:4)
~~~

<!-- foundry-event 1afaf43b2347330dd79d6f5574ad791eb07a1784c138f44a3014d32eeeec9fc3 -->

## 宿主命令执行

- 来源定位：字节 15193737

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat .agents/skills/implementation-preparation/SKILL.md .agents/skills/speckit-implement/SKILL.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 3b75e1b450ae907ae05f6e68e6b7a598d4646a952a20511d167dfaa2b1699c67 -->

## 工具结果 `exec-c8001745-8a4c-48ef-b1c3-2f166b9e86ef`

- 来源定位：字节 15193737

<!-- prettier-ignore -->
~~~text
---
name: implementation-preparation
description: 用户在已初始化的 Spec Kit 项目中要求实施、开始或继续正式 Task，或原生 Implement 进入实施前准备时使用。仅修订 Spec、仅调整规划、概念解释和普通讨论时不使用。
---

# 正式 Task 实施准备

执行目标项目已有的工作流治理，将当前请求整理为有实际材料、明确认可范围和继续条件的准备结果。这里负责准备和续接，不代替原生 Implement 执行业务，也不定义第二套任务或认可规则。

## 先核对是否要实施正式 Task

按请求实际内容和已知上下文判断，不因用户说“调整需求”就进入Task实施。仅修订已有Spec或仅调整规划时，将请求交回调用方按目标项目相应文档/规划职责处理，不要求先提供Task、单Task认可方案或补建plan/MVU；本技能的实施前置不阻止独立Spec修订。可以核对现有下游影响，没有变化就保持，不默认改业务代码。

用户明确要实施或继续原Task时，才进入下文完整读取和准备流程，已有适用认可直接复用。实施请求同时含需求变化时，先处理获确认的需求并核对规划及原方案是否仍适用；实质变化尚未解决，只暂停受影响实施，不以旧认可覆盖新逻辑，也不将需求修订误记成已实施。

## 定位并读取

用户明确的项目、Spec及Task优先；否则沿唯一已有上下文或项目的.specify/feature.json定位。Task身份连同所属Spec核对，多候选只澄清必要定位，不另建同一任务。

从目标项目根完整读取.specify/memory/constitution.md，再读取原Task、需求、plan、同级mvu、相关存量代码与项目约定、已有方案和证据。既有方案尚无独立mvu时按项目治理兼容原详情；不可用的治理或必要输入列出实际缺项及影响，不给出开工结论。读取路径以目标项目为根，不以本skill的安装目录为根；不导入其他仓库的个人资料。

## 需求变更与来源

读取所属Spec已有的简洁需求摘要/导航和当前有效要求，核对原Task方案所依据的范围、确认与待定事项；需要判断变更或纠正时追溯原始输入及讨论。摘要帮助定位，不代替正式定义或真实认可；来源与现行要求冲突时说明差异，只暂停受影响的开工结论。

出现实质需求变化时，沿目标项目治理和既有布局保留本次可见原始输入、可知来源及实际日期，默认放requirements/raw；已有相同原文直接引用。讨论、AI建议和润色提示词按职责另存，不能覆盖或冒充用户原话、确认，未知日期/不可见历史明确说明。简洁摘要用短段说明问题、解决方向、本次变化、确认或待定、日期，链接原文、必要讨论及当前有效要求；可复用requirements/README.md，不复制长规格或另造固定栏目/文件注册。新材料按实际用途归类，不批量迁移无关Spec。

在对应写入授权内先保存并检查、读回原文和必要讨论，再更新摘要及获确认的受影响要求，最后核对方案能否沿用。未确认的实质变化保留待定，不能按旧方案实施。仅问进度、普通工程调整或重复续做不构成新需求，不因此重复归档原文；保存失败按下文恢复规则说明已写/未写，后续从实际文件补缺，不靠记忆补造来源。

## 形成适用的讨论结果

核对已有方案的真实讨论来源、适用范围、保存结果、必要前置及有效授权。适用内容直接复用；无有效方案时先听用户方向，结合已读代码提出有依据的建议，讲清目标、核心逻辑与关系、理由、推进顺序及可观察验收。用户尚未认可的建议和未知事项分别保留，不把文件自称或AI回复当认可来源。

讨论中读取直接关联Task，说明仅引用依赖、普通工程调整或实质影响的区别。共享定义优先沿已有契约或负责它的Task方案保存，由其他方案引用；共同决定可以一次讨论，各Task分别说明自身职责及实际认可覆盖。需求、总体方案/依赖或局部实现变化，分别同步其真正受影响的材料，不自动实施关联Task。已完成Task按原事实保留，新增工作按项目的增量规则安排。

## 保存并回传继续范围

按项目治理为已形成的方案选择既有位置；默认implementation/<原Task ID>.md，一Task一份，由原Task引用。内容足以还原逻辑、认可范围和来源、理由、验收及重要调整即可，不预设固定表单。工程checkbox只留原tasks，讨论资料和方案不复制它。

依次保存必要方案、执行目标项目格式检查、完整读回，再补原Task引用并核对。返回本次实际可继续的Task及范围、仍需讨论或恢复的部分、必要证据和下一动作。继续由原生执行者依据目标治理推进；进入其他Task、批量、并行或恢复时，对各自材料重新应用本流程，不把前一次准备结果套给另一项。

## 异常与恢复

核查到治理/能力/材料缺失、过期或不可读、方案保存失败、前置未验、缺有效认可，或逻辑/职责/范围/验收实质变化时，依项目治理只处理允许的核查、讨论和恢复，说明受影响范围与继续条件。配置或hook没有调用本skill不构成准备已完成。普通工程调整沿有效认可记录依据，实质变化回讨论；恢复读取最终文件、真实确认及撤回依据，补未完成动作，不复做已确认修复。
---
name: "speckit-implement"
description: "Execute the implementation plan by processing and executing all tasks defined in tasks.md"
compatibility: "Requires spec-kit project structure with .specify/ directory"
metadata:
  author: "github-spec-kit"
  source: "templates/commands/implement.md"
---


## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Pre-Execution Checks

**Check for extension hooks (before implementation)**:
- Check if `.specify/extensions.yml` exists in the project root.
- If it exists, read it and look for entries under the `hooks.before_implement` key
- If the YAML cannot be parsed or is invalid, do not skip silently: tell the user that `.specify/extensions.yml` could not be read (include the parser error) and that no hooks were checked, including any mandatory (`optional: false`) hooks registered there, then continue normally
- Filter out hooks where `enabled` is explicitly `false`. Treat hooks without an `enabled` field as enabled by default.
- For each remaining hook, do **not** attempt to interpret or evaluate hook `condition` expressions:
  - If the hook has no `condition` field, or it is null/empty, treat the hook as executable
  - If the hook defines a non-empty `condition`, skip the hook and leave condition evaluation to the HookExecutor implementation
- When constructing command invocations from hook command names, replace dots (`.`) with hyphens (`-`). For example, `speckit.git.commit` → `$speckit-git-commit`.
- For each executable hook, output the following based on its `optional` flag:
  - **Optional hook** (`optional: true`):
    ```
    ## Extension Hooks

    **Optional Pre-Hook**: {extension}
    Command: `/{command}`
    Description: {description}

    Prompt: {prompt}
    To execute: `/{command}`
    ```
  - **Mandatory hook** (`optional: false`):
    ```
    ## Extension Hooks

    **Automatic Pre-Hook**: {extension}
    Executing: `/{command}`
    EXECUTE_COMMAND: {command}

    Wait for the result of the hook command before proceeding to the Outline.
    ```
    After emitting the block above you MUST actually invoke the hook and wait for it to finish before continuing. Run it the same way you would run the command yourself in this agent/session (the invocation may differ from the literal `{command}` id shown above, e.g. a skills-mode agent runs it as `/skill:speckit-...` or `$speckit-...`). Emitting the block alone does not run the hook.
- If no hooks are registered or `.specify/extensions.yml` does not exist, skip silently

## Outline

1. Run `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks` from repo root and parse FEATURE_DIR and AVAILABLE_DOCS list. All paths must be absolute. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Check checklists status** (if FEATURE_DIR/checklists/ exists):
   - Treat checklist markers as a read-only gate: scan checkbox state, report status, and ask before proceeding when needed; do NOT modify checklist files or markers
   - `checklists/requirements.md` is the built-in spec-quality checklist maintained by `$speckit-specify` and `$speckit-clarify`; custom checklists generated by `$speckit-checklist` are reviewer-owned requirements-quality review artifacts
   - For custom checklists, `[x]` means the reviewer determined the requirements-quality criterion is satisfied; it does NOT mean implementation work is complete
   - Scan all checklist files in the checklists/ directory
   - For each checklist, count:
     - Total items: All lines matching `- [ ]` or `- [X]` or `- [x]`
     - Checked items: Lines matching `- [X]` or `- [x]`
     - Unchecked items: Lines matching `- [ ]`
   - Create a status table:

     ```text
     | Checklist | Total | Checked | Unchecked | Status |
     |-----------|-------|---------|-----------|--------|
     | ux.md     | 12    | 12      | 0         | ✓ PASS |
     | test.md   | 8     | 5       | 3         | ✗ FAIL |
     | security.md | 6   | 6       | 0         | ✓ PASS |
     ```

   - Calculate overall status:
     - **PASS**: All checklists have 0 unchecked items
     - **FAIL**: One or more checklists have unchecked items

   - **If any checklist has unchecked items**:
     - Display the table with unchecked item counts
     - **STOP** and ask: "Some checklists have unchecked items. Do you want to proceed with implementation anyway? (yes/no)"
     - Wait for user response before continuing
     - If user says "no" or "wait" or "stop", halt execution
     - If user says "yes" or "proceed" or "continue", proceed to step 3

   - **If all checklists are checked**:
     - Display the table showing all checklists passed
     - Automatically proceed to step 3

3. Load and analyze the implementation context:
   - **REQUIRED**: Read tasks.md for the complete task list and execution plan
   - **REQUIRED**: Read plan.md for tech stack, architecture, and file structure
   - **IF EXISTS**: Read data-model.md for entities and relationships
   - **IF EXISTS**: Read contracts/ for API specifications and test requirements
   - **IF EXISTS**: Read research.md for technical decisions and constraints
   - **IF EXISTS**: Read .specify/memory/constitution.md for governance constraints
   - **IF EXISTS**: Read quickstart.md for integration scenarios

4. **Project Setup Verification**:
   - **REQUIRED**: Create/verify ignore files based on actual project setup:

   **Detection & Creation Logic**:
   - Check if the following command succeeds to determine if the repository is a git repo (create/verify .gitignore if so):

     ```sh
     git rev-parse --git-dir 2>/dev/null
     ```

   - Check if Dockerfile* exists or Docker in plan.md → create/verify .dockerignore
   - Check if .eslintrc* exists → create/verify .eslintignore
   - Check if eslint.config.* exists → ensure the config's `ignores` entries cover required patterns
   - Check if .prettierrc* exists → create/verify .prettierignore
   - Check if .npmrc or package.json exists → create/verify .npmignore (if publishing)
   - Check if terraform files (*.tf) exist → create/verify .terraformignore
   - Check if .helmignore needed (helm charts present) → create/verify .helmignore

   **If ignore file already exists**: Verify it contains essential patterns, append missing critical patterns only
   **If ignore file missing**: Create with full pattern set for detected technology

   **Common Patterns by Technology** (from plan.md tech stack):
   - **Node.js/JavaScript/TypeScript**: `node_modules/`, `dist/`, `build/`, `*.log`, `.env*`
   - **Python**: `__pycache__/`, `*.pyc`, `.venv/`, `venv/`, `dist/`, `*.egg-info/`
   - **Java**: `target/`, `*.class`, `*.jar`, `.gradle/`, `build/`
   - **C#/.NET**: `bin/`, `obj/`, `*.user`, `*.suo`, `packages/`
   - **Go**: `*.exe`, `*.test`, `vendor/`, `*.out`
   - **Ruby**: `.bundle/`, `log/`, `tmp/`, `*.gem`, `vendor/bundle/`
   - **PHP**: `vendor/`, `*.log`, `*.cache`, `*.env`
   - **Rust**: `target/`, `debug/`, `release/`, `*.rs.bk`, `*.rlib`, `*.prof*`, `.idea/`, `*.log`, `.env*`
   - **Kotlin**: `build/`, `out/`, `.gradle/`, `.idea/`, `*.class`, `*.jar`, `*.iml`, `*.log`, `.env*`
   - **C++**: `build/`, `bin/`, `obj/`, `out/`, `*.o`, `*.so`, `*.a`, `*.exe`, `*.dll`, `.idea/`, `*.log`, `.env*`
   - **C**: `build/`, `bin/`, `obj/`, `out/`, `*.o`, `*.a`, `*.so`, `*.exe`, `*.dll`, `autom4te.cache/`, `config.status`, `config.log`, `.idea/`, `*.log`, `.env*`
   - **Swift**: `.build/`, `DerivedData/`, `*.swiftpm/`, `Packages/`
   - **R**: `.Rproj.user/`, `.Rhistory`, `.RData`, `.Ruserdata`, `*.Rproj`, `packrat/`, `renv/`
   - **Universal**: `.DS_Store`, `Thumbs.db`, `*.tmp`, `*.swp`, `.vscode/`, `.idea/`

   **Tool-Specific Patterns**:
   - **Docker**: `node_modules/`, `.git/`, `Dockerfile*`, `.dockerignore`, `*.log*`, `.env*`, `coverage/`
   - **ESLint**: `node_modules/`, `dist/`, `build/`, `coverage/`, `*.min.js`
   - **Prettier**: `node_modules/`, `dist/`, `build/`, `coverage/`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`
   - **Terraform**: `.terraform/`, `*.tfstate*`, `*.tfvars`, `.terraform.lock.hcl`
   - **Kubernetes/k8s**: `*.secret.yaml`, `secrets/`, `.kube/`, `kubeconfig*`, `*.key`, `*.crt`

5. Parse tasks.md structure and extract:
   - **Task phases**: Setup, Tests, Core, Integration, Polish
   - **Task dependencies**: Sequential vs parallel execution rules
   - **Task details**: ID, description, file paths, parallel markers [P]
   - **Execution flow**: Order and dependency requirements

6. Execute implementation following the task plan:
   - **Phase-by-phase execution**: Complete each phase before moving to the next
   - **Respect dependencies**: Run sequential tasks in order, parallel tasks [P] can run together
   - **Follow TDD approach**: Execute test tasks before their corresponding implementation tasks
   - **File-based coordination**: Tasks affecting the same files must run sequentially
   - **Validation checkpoints**: Verify each phase completion before proceeding

7. Implementation execution rules:
   - **Setup first**: Initialize project structure, dependencies, configuration
   - **Tests before code**: If you need to write tests for contracts, entities, and integration scenarios
   - **Core development**: Implement models, services, CLI commands, endpoints
   - **Integration work**: Database connections, middleware, logging, external services
   - **Polish and validation**: Unit tests, performance optimization, documentation

8. Progress tracking and error handling:
   - Report progress after each completed task
   - Halt execution if any non-parallel task fails
   - For parallel tasks [P], continue with successful tasks, report failed ones
   - Provide clear error messages with context for debugging
   - Suggest next steps if implementation cannot proceed
   - **IMPORTANT** For completed tasks, make sure to mark the task off as [X] in the tasks file.

9. Completion validation:
   - Verify all required tasks are completed
   - Check that implemented features match the original specification
   - Validate that tests pass and coverage meets requirements
   - Confirm the implementation follows the technical plan

Note: This command assumes a complete task breakdown exists in tasks.md. If tasks are incomplete or missing, suggest running `$speckit-tasks` first to regenerate the task list.

## Mandatory Post-Execution Hooks

**You MUST complete this section before reporting completion to the user.**

Check if `.specify/extensions.yml` exists in the project root.
- If it does not exist, or no hooks are registered under `hooks.after_implement`, skip to the Completion Report.
- If it exists, read it and look for entries under the `hooks.after_implement` key.
- If the YAML cannot be parsed or is invalid, do not skip silently: tell the user that `.specify/extensions.yml` could not be read (include the parser error) and that no hooks were checked, including any mandatory (`optional: false`) hooks registered there, then continue to the Completion Report.
- Filter out hooks where `enabled` is explicitly `false`. Treat hooks without an `enabled` field as enabled by default.
- For each remaining hook, do **not** attempt to interpret or evaluate hook `condition` expressions:
  - If the hook has no `condition` field, or it is null/empty, treat the hook as executable
  - If the hook defines a non-empty `condition`, skip the hook and leave condition evaluation to the HookExecutor implementation
- When constructing command invocations from hook command names, replace dots (`.`) with hyphens (`-`). For example, `speckit.git.commit` → `$speckit-git-commit`.
- For each executable hook, output the following based on its `optional` flag:
  - **Mandatory hook** (`optional: false`) &#8212; **You MUST emit `EXECUTE_COMMAND:` for each mandatory hook**:
    ```
    ## Extension Hooks

    **Automatic Hook**: {extension}
    Executing: `/{command}`
    EXECUTE_COMMAND: {command}
    ```
    After emitting the block above you MUST actually invoke the hook and wait for it to finish before continuing. Run it the same way you would run the command yourself in this agent/session (the invocation may differ from the literal `{command}` id shown above, e.g. a skills-mode agent runs it as `/skill:speckit-...` or `$speckit-...`). Emitting the block alone does not run the hook.
  - **Optional hook** (`optional: true`):
    ```
    ## Extension Hooks

    **Optional Hook**: {extension}
    Command: `/{command}`
    Description: {description}

    Prompt: {prompt}
    To execute: `/{command}`
    ```

## Completion Report

Report final status with summary of completed work.

## Done When

- [ ] All tasks in tasks.md completed and marked `[X]`
- [ ] Implementation validated against specification, plan, and test coverage
- [ ] Extension hooks dispatched or skipped according to the rules in Mandatory Post-Execution Hooks above
- [ ] Completion reported to user with summary of completed work

~~~

<!-- foundry-detail-source LS0tCm5hbWU6IGltcGxlbWVudGF0aW9uLXByZXBhcmF0aW9uCmRlc2NyaXB0aW9uOiDnlKjmiLflnKjlt7LliJ3lp4vljJbnmoQgU3BlYyBLaXQg6aG555uu5Lit6KaB5rGC5a6e5pa944CB5byA5aeL5oiW57un57ut5q2j5byPIFRhc2vvvIzmiJbljp_nlJ8gSW1wbGVtZW50IOi_m-WFpeWunuaWveWJjeWHhuWkh-aXtuS9v-eUqOOAguS7heS_ruiuoiBTcGVj44CB5LuF6LCD5pW06KeE5YiS44CB5qaC5b-16Kej6YeK5ZKM5pmu6YCa6K6o6K665pe25LiN5L2_55So44CCCi0tLQoKIyDmraPlvI8gVGFzayDlrp7mlr3lh4blpIcKCuaJp-ihjOebruagh-mhueebruW3suacieeahOW3peS9nOa1geayu-eQhu-8jOWwhuW9k-WJjeivt-axguaVtOeQhuS4uuacieWunumZheadkOaWmeOAgeaYjuehruiupOWPr-iMg-WbtOWSjOe7p-e7readoeS7tueahOWHhuWkh-e7k-aenOOAgui_memHjOi0n-i0o-WHhuWkh-WSjOe7reaOpe-8jOS4jeS7o-abv-WOn-eUnyBJbXBsZW1lbnQg5omn6KGM5Lia5Yqh77yM5Lmf5LiN5a6a5LmJ56ys5LqM5aWX5Lu75Yqh5oiW6K6k5Y-v6KeE5YiZ44CCCgojIyDlhYjmoLjlr7nmmK_lkKbopoHlrp7mlr3mraPlvI8gVGFzawoK5oyJ6K-35rGC5a6e6ZmF5YaF5a655ZKM5bey55-l5LiK5LiL5paH5Yik5pat77yM5LiN5Zug55So5oi36K-04oCc6LCD5pW06ZyA5rGC4oCd5bCx6L-b5YWlVGFza-WunuaWveOAguS7heS_ruiuouW3suaciVNwZWPmiJbku4XosIPmlbTop4TliJLml7bvvIzlsIbor7fmsYLkuqTlm57osIPnlKjmlrnmjInnm67moIfpobnnm67nm7jlupTmlofmoaMv6KeE5YiS6IGM6LSj5aSE55CG77yM5LiN6KaB5rGC5YWI5o-Q5L6bVGFza-OAgeWNlVRhc2vorqTlj6_mlrnmoYjmiJbooaXlu7pwbGFuL01WVe-8m-acrOaKgOiDveeahOWunuaWveWJjee9ruS4jemYu-atoueLrOeri1NwZWPkv67orqLjgILlj6_ku6XmoLjlr7nnjrDmnInkuIvmuLjlvbHlk43vvIzmsqHmnInlj5jljJblsLHkv53mjIHvvIzkuI3pu5jorqTmlLnkuJrliqHku6PnoIHjgIIKCueUqOaIt-aYjuehruimgeWunuaWveaIlue7p-e7reWOn1Rhc2vml7bvvIzmiY3ov5vlhaXkuIvmloflrozmlbTor7vlj5blkozlh4blpIfmtYHnqIvvvIzlt7LmnInpgILnlKjorqTlj6_nm7TmjqXlpI3nlKjjgILlrp7mlr3or7fmsYLlkIzml7blkKvpnIDmsYLlj5jljJbml7bvvIzlhYjlpITnkIbojrfnoa7orqTnmoTpnIDmsYLlubbmoLjlr7nop4TliJLlj4rljp_mlrnmoYjmmK_lkKbku43pgILnlKjvvJvlrp7otKjlj5jljJblsJrmnKrop6PlhrPvvIzlj6rmmoLlgZzlj5flvbHlk43lrp7mlr3vvIzkuI3ku6Xml6forqTlj6_opobnm5bmlrDpgLvovpHvvIzkuZ_kuI3lsIbpnIDmsYLkv67orqLor6_orrDmiJDlt7Llrp7mlr3jgIIKCiMjIOWumuS9jeW5tuivu-WPlgoK55So5oi35piO56Gu55qE6aG555uu44CBU3BlY-WPilRhc2vkvJjlhYjvvJvlkKbliJnmsr_llK_kuIDlt7LmnInkuIrkuIvmlofmiJbpobnnm67nmoQuc3BlY2lmeS9mZWF0dXJlLmpzb27lrprkvY3jgIJUYXNr6Lqr5Lu96L-e5ZCM5omA5bGeU3BlY-aguOWvue-8jOWkmuWAmemAieWPqua-hOa4heW_heimgeWumuS9je-8jOS4jeWPpuW7uuWQjOS4gOS7u-WKoeOAggoK5LuO55uu5qCH6aG555uu5qC55a6M5pW06K-75Y-WLnNwZWNpZnkvbWVtb3J5L2NvbnN0aXR1dGlvbi5tZO-8jOWGjeivu-WPluWOn1Rhc2vjgIHpnIDmsYLjgIFwbGFu44CB5ZCM57qnbXZ144CB55u45YWz5a2Y6YeP5Luj56CB5LiO6aG555uu57qm5a6a44CB5bey5pyJ5pa55qGI5ZKM6K-B5o2u44CC5pei5pyJ5pa55qGI5bCa5peg54us56uLbXZ15pe25oyJ6aG555uu5rK755CG5YW85a655Y6f6K-m5oOF77yb5LiN5Y-v55So55qE5rK755CG5oiW5b-F6KaB6L6T5YWl5YiX5Ye65a6e6ZmF57y66aG55Y-K5b2x5ZON77yM5LiN57uZ5Ye65byA5bel57uT6K6644CC6K-75Y-W6Lev5b6E5Lul55uu5qCH6aG555uu5Li65qC577yM5LiN5Lul5pysc2tpbGznmoTlronoo4Xnm67lvZXkuLrmoLnvvJvkuI3lr7zlhaXlhbbku5bku5PlupPnmoTkuKrkurrotYTmlpnjgIIKCiMjIOmcgOaxguWPmOabtOS4juadpea6kAoK6K-75Y-W5omA5bGeU3BlY-W3suacieeahOeugOa0gemcgOaxguaRmOimgS_lr7zoiKrlkozlvZPliY3mnInmlYjopoHmsYLvvIzmoLjlr7nljp9UYXNr5pa55qGI5omA5L6d5o2u55qE6IyD5Zu044CB56Gu6K6k5LiO5b6F5a6a5LqL6aG577yb6ZyA6KaB5Yik5pat5Y-Y5pu05oiW57qg5q2j5pe26L-95rqv5Y6f5aeL6L6T5YWl5Y-K6K6o6K6644CC5pGY6KaB5biu5Yqp5a6a5L2N77yM5LiN5Luj5pu_5q2j5byP5a6a5LmJ5oiW55yf5a6e6K6k5Y-v77yb5p2l5rqQ5LiO546w6KGM6KaB5rGC5Yay56qB5pe26K-05piO5beu5byC77yM5Y-q5pqC5YGc5Y-X5b2x5ZON55qE5byA5bel57uT6K6644CCCgrlh7rnjrDlrp7otKjpnIDmsYLlj5jljJbml7bvvIzmsr_nm67moIfpobnnm67msrvnkIblkozml6LmnInluIPlsYDkv53nlZnmnKzmrKHlj6_op4Hljp_lp4vovpPlhaXjgIHlj6_nn6XmnaXmupDlj4rlrp7pmYXml6XmnJ_vvIzpu5jorqTmlL5yZXF1aXJlbWVudHMvcmF377yb5bey5pyJ55u45ZCM5Y6f5paH55u05o6l5byV55So44CC6K6o6K6644CBQUnlu7rorq7lkozmtqboibLmj5DnpLror43mjInogYzotKPlj6blrZjvvIzkuI3og73opobnm5bmiJblhpLlhYXnlKjmiLfljp_or53jgIHnoa7orqTvvIzmnKrnn6Xml6XmnJ8v5LiN5Y-v6KeB5Y6G5Y-y5piO56Gu6K-05piO44CC566A5rSB5pGY6KaB55So55-t5q616K-05piO6Zeu6aKY44CB6Kej5Yaz5pa55ZCR44CB5pys5qyh5Y-Y5YyW44CB56Gu6K6k5oiW5b6F5a6a44CB5pel5pyf77yM6ZO-5o6l5Y6f5paH44CB5b-F6KaB6K6o6K665Y-K5b2T5YmN5pyJ5pWI6KaB5rGC77yb5Y-v5aSN55SocmVxdWlyZW1lbnRzL1JFQURNRS5tZO-8jOS4jeWkjeWItumVv-inhOagvOaIluWPpumAoOWbuuWumuagj-ebri_mlofku7bms6jlhozjgILmlrDmnZDmlpnmjInlrp7pmYXnlKjpgJTlvZLnsbvvvIzkuI3mibnph4_ov4Hnp7vml6DlhbNTcGVj44CCCgrlnKjlr7nlupTlhpnlhaXmjojmnYPlhoXlhYjkv53lrZjlubbmo4Dmn6XjgIHor7vlm57ljp_mloflkozlv4XopoHorqjorrrvvIzlho3mm7TmlrDmkZjopoHlj4rojrfnoa7orqTnmoTlj5flvbHlk43opoHmsYLvvIzmnIDlkI7moLjlr7nmlrnmoYjog73lkKbmsr_nlKjjgILmnKrnoa7orqTnmoTlrp7otKjlj5jljJbkv53nlZnlvoXlrprvvIzkuI3og73mjInml6fmlrnmoYjlrp7mlr3jgILku4Xpl67ov5vluqbjgIHmma7pgJrlt6XnqIvosIPmlbTmiJbph43lpI3nu63lgZrkuI3mnoTmiJDmlrDpnIDmsYLvvIzkuI3lm6DmraTph43lpI3lvZLmoaPljp_mlofvvJvkv53lrZjlpLHotKXmjInkuIvmlofmgaLlpI3op4TliJnor7TmmI7lt7Llhpkv5pyq5YaZ77yM5ZCO57ut5LuO5a6e6ZmF5paH5Lu26KGl57y677yM5LiN6Z2g6K6w5b-G6KGl6YCg5p2l5rqQ44CCCgojIyDlvaLmiJDpgILnlKjnmoTorqjorrrnu5PmnpwKCuaguOWvueW3suacieaWueahiOeahOecn-WunuiuqOiuuuadpea6kOOAgemAgueUqOiMg-WbtOOAgeS_neWtmOe7k-aenOOAgeW_heimgeWJjee9ruWPiuacieaViOaOiOadg-OAgumAgueUqOWGheWuueebtOaOpeWkjeeUqO-8m-aXoOacieaViOaWueahiOaXtuWFiOWQrOeUqOaIt-aWueWQke-8jOe7k-WQiOW3suivu-S7o-eggeaPkOWHuuacieS-neaNrueahOW7uuiuru-8jOiusua4heebruagh-OAgeaguOW_g-mAu-i-keS4juWFs-ezu-OAgeeQhueUseOAgeaOqOi_m-mhuuW6j-WPiuWPr-inguWvn-mqjOaUtuOAgueUqOaIt-WwmuacquiupOWPr-eahOW7uuiuruWSjOacquefpeS6i-mhueWIhuWIq-S_neeVme-8jOS4jeaKiuaWh-S7tuiHquensOaIlkFJ5Zue5aSN5b2T6K6k5Y-v5p2l5rqQ44CCCgrorqjorrrkuK3or7vlj5bnm7TmjqXlhbPogZRUYXNr77yM6K-05piO5LuF5byV55So5L6d6LWW44CB5pmu6YCa5bel56iL6LCD5pW05oiW5a6e6LSo5b2x5ZON55qE5Yy65Yir44CC5YWx5Lqr5a6a5LmJ5LyY5YWI5rK_5bey5pyJ5aWR57qm5oiW6LSf6LSj5a6D55qEVGFza-aWueahiOS_neWtmO-8jOeUseWFtuS7luaWueahiOW8leeUqO-8m-WFseWQjOWGs-WumuWPr-S7peS4gOasoeiuqOiuuu-8jOWQhFRhc2vliIbliKvor7TmmI7oh6rouqvogYzotKPlj4rlrp7pmYXorqTlj6_opobnm5bjgILpnIDmsYLjgIHmgLvkvZPmlrnmoYgv5L6d6LWW5oiW5bGA6YOo5a6e546w5Y-Y5YyW77yM5YiG5Yir5ZCM5q2l5YW255yf5q2j5Y-X5b2x5ZON55qE5p2Q5paZ77yM5LiN6Ieq5Yqo5a6e5pa95YWz6IGUVGFza-OAguW3suWujOaIkFRhc2vmjInljp_kuovlrp7kv53nlZnvvIzmlrDlop7lt6XkvZzmjInpobnnm67nmoTlop7ph4_op4TliJnlronmjpLjgIIKCiMjIOS_neWtmOW5tuWbnuS8oOe7p-e7reiMg-WbtAoK5oyJ6aG555uu5rK755CG5Li65bey5b2i5oiQ55qE5pa55qGI6YCJ5oup5pei5pyJ5L2N572u77yb6buY6K6kaW1wbGVtZW50YXRpb24vPOWOn1Rhc2sgSUQ-Lm1k77yM5LiAVGFza-S4gOS7ve-8jOeUseWOn1Rhc2vlvJXnlKjjgILlhoXlrrnotrPku6Xov5jljp_pgLvovpHjgIHorqTlj6_ojIPlm7TlkozmnaXmupDjgIHnkIbnlLHjgIHpqozmlLblj4rph43opoHosIPmlbTljbPlj6_vvIzkuI3pooTorr7lm7rlrprooajljZXjgILlt6XnqItjaGVja2JveOWPqueVmeWOn3Rhc2tz77yM6K6o6K666LWE5paZ5ZKM5pa55qGI5LiN5aSN5Yi25a6D44CCCgrkvp3mrKHkv53lrZjlv4XopoHmlrnmoYjjgIHmiafooYznm67moIfpobnnm67moLzlvI_mo4Dmn6XjgIHlrozmlbTor7vlm57vvIzlho3ooaXljp9UYXNr5byV55So5bm25qC45a-544CC6L-U5Zue5pys5qyh5a6e6ZmF5Y-v57un57ut55qEVGFza-WPiuiMg-WbtOOAgeS7jemcgOiuqOiuuuaIluaBouWkjeeahOmDqOWIhuOAgeW_heimgeivgeaNruWSjOS4i-S4gOWKqOS9nOOAgue7p-e7reeUseWOn-eUn-aJp-ihjOiAheS-neaNruebruagh-ayu-eQhuaOqOi_m--8m-i_m-WFpeWFtuS7llRhc2vjgIHmibnph4_jgIHlubbooYzmiJbmgaLlpI3ml7bvvIzlr7nlkIToh6rmnZDmlpnph43mlrDlupTnlKjmnKzmtYHnqIvvvIzkuI3miorliY3kuIDmrKHlh4blpIfnu5PmnpzlpZfnu5nlj6bkuIDpobnjgIIKCiMjIOW8guW4uOS4juaBouWkjQoK5qC45p-l5Yiw5rK755CGL-iDveWKmy_mnZDmlpnnvLrlpLHjgIHov4fmnJ_miJbkuI3lj6_or7vjgIHmlrnmoYjkv53lrZjlpLHotKXjgIHliY3nva7mnKrpqozjgIHnvLrmnInmlYjorqTlj6_vvIzmiJbpgLvovpEv6IGM6LSjL-iMg-WbtC_pqozmlLblrp7otKjlj5jljJbml7bvvIzkvp3pobnnm67msrvnkIblj6rlpITnkIblhYHorrjnmoTmoLjmn6XjgIHorqjorrrlkozmgaLlpI3vvIzor7TmmI7lj5flvbHlk43ojIPlm7TkuI7nu6fnu63mnaHku7bjgILphY3nva7miJZob29r5rKh5pyJ6LCD55So5pysc2tpbGzkuI3mnoTmiJDlh4blpIflt7LlrozmiJDjgILmma7pgJrlt6XnqIvosIPmlbTmsr_mnInmlYjorqTlj6_orrDlvZXkvp3mja7vvIzlrp7otKjlj5jljJblm57orqjorrrvvJvmgaLlpI3or7vlj5bmnIDnu4jmlofku7bjgIHnnJ_lrp7noa7orqTlj4rmkqTlm57kvp3mja7vvIzooaXmnKrlrozmiJDliqjkvZzvvIzkuI3lpI3lgZrlt7Lnoa7orqTkv67lpI3jgIIKLS0tCm5hbWU6ICJzcGVja2l0LWltcGxlbWVudCIKZGVzY3JpcHRpb246ICJFeGVjdXRlIHRoZSBpbXBsZW1lbnRhdGlvbiBwbGFuIGJ5IHByb2Nlc3NpbmcgYW5kIGV4ZWN1dGluZyBhbGwgdGFza3MgZGVmaW5lZCBpbiB0YXNrcy5tZCIKY29tcGF0aWJpbGl0eTogIlJlcXVpcmVzIHNwZWMta2l0IHByb2plY3Qgc3RydWN0dXJlIHdpdGggLnNwZWNpZnkvIGRpcmVjdG9yeSIKbWV0YWRhdGE6CiAgYXV0aG9yOiAiZ2l0aHViLXNwZWMta2l0IgogIHNvdXJjZTogInRlbXBsYXRlcy9jb21tYW5kcy9pbXBsZW1lbnQubWQiCi0tLQoKCiMjIFVzZXIgSW5wdXQKCmBgYHRleHQKJEFSR1VNRU5UUwpgYGAKCllvdSAqKk1VU1QqKiBjb25zaWRlciB0aGUgdXNlciBpbnB1dCBiZWZvcmUgcHJvY2VlZGluZyAoaWYgbm90IGVtcHR5KS4KCiMjIFByZS1FeGVjdXRpb24gQ2hlY2tzCgoqKkNoZWNrIGZvciBleHRlbnNpb24gaG9va3MgKGJlZm9yZSBpbXBsZW1lbnRhdGlvbikqKjoKLSBDaGVjayBpZiBgLnNwZWNpZnkvZXh0ZW5zaW9ucy55bWxgIGV4aXN0cyBpbiB0aGUgcHJvamVjdCByb290LgotIElmIGl0IGV4aXN0cywgcmVhZCBpdCBhbmQgbG9vayBmb3IgZW50cmllcyB1bmRlciB0aGUgYGhvb2tzLmJlZm9yZV9pbXBsZW1lbnRgIGtleQotIElmIHRoZSBZQU1MIGNhbm5vdCBiZSBwYXJzZWQgb3IgaXMgaW52YWxpZCwgZG8gbm90IHNraXAgc2lsZW50bHk6IHRlbGwgdGhlIHVzZXIgdGhhdCBgLnNwZWNpZnkvZXh0ZW5zaW9ucy55bWxgIGNvdWxkIG5vdCBiZSByZWFkIChpbmNsdWRlIHRoZSBwYXJzZXIgZXJyb3IpIGFuZCB0aGF0IG5vIGhvb2tzIHdlcmUgY2hlY2tlZCwgaW5jbHVkaW5nIGFueSBtYW5kYXRvcnkgKGBvcHRpb25hbDogZmFsc2VgKSBob29rcyByZWdpc3RlcmVkIHRoZXJlLCB0aGVuIGNvbnRpbnVlIG5vcm1hbGx5Ci0gRmlsdGVyIG91dCBob29rcyB3aGVyZSBgZW5hYmxlZGAgaXMgZXhwbGljaXRseSBgZmFsc2VgLiBUcmVhdCBob29rcyB3aXRob3V0IGFuIGBlbmFibGVkYCBmaWVsZCBhcyBlbmFibGVkIGJ5IGRlZmF1bHQuCi0gRm9yIGVhY2ggcmVtYWluaW5nIGhvb2ssIGRvICoqbm90KiogYXR0ZW1wdCB0byBpbnRlcnByZXQgb3IgZXZhbHVhdGUgaG9vayBgY29uZGl0aW9uYCBleHByZXNzaW9uczoKICAtIElmIHRoZSBob29rIGhhcyBubyBgY29uZGl0aW9uYCBmaWVsZCwgb3IgaXQgaXMgbnVsbC9lbXB0eSwgdHJlYXQgdGhlIGhvb2sgYXMgZXhlY3V0YWJsZQogIC0gSWYgdGhlIGhvb2sgZGVmaW5lcyBhIG5vbi1lbXB0eSBgY29uZGl0aW9uYCwgc2tpcCB0aGUgaG9vayBhbmQgbGVhdmUgY29uZGl0aW9uIGV2YWx1YXRpb24gdG8gdGhlIEhvb2tFeGVjdXRvciBpbXBsZW1lbnRhdGlvbgotIFdoZW4gY29uc3RydWN0aW5nIGNvbW1hbmQgaW52b2NhdGlvbnMgZnJvbSBob29rIGNvbW1hbmQgbmFtZXMsIHJlcGxhY2UgZG90cyAoYC5gKSB3aXRoIGh5cGhlbnMgKGAtYCkuIEZvciBleGFtcGxlLCBgc3BlY2tpdC5naXQuY29tbWl0YCDihpIgYCRzcGVja2l0LWdpdC1jb21taXRgLgotIEZvciBlYWNoIGV4ZWN1dGFibGUgaG9vaywgb3V0cHV0IHRoZSBmb2xsb3dpbmcgYmFzZWQgb24gaXRzIGBvcHRpb25hbGAgZmxhZzoKICAtICoqT3B0aW9uYWwgaG9vayoqIChgb3B0aW9uYWw6IHRydWVgKToKICAgIGBgYAogICAgIyMgRXh0ZW5zaW9uIEhvb2tzCgogICAgKipPcHRpb25hbCBQcmUtSG9vayoqOiB7ZXh0ZW5zaW9ufQogICAgQ29tbWFuZDogYC97Y29tbWFuZH1gCiAgICBEZXNjcmlwdGlvbjoge2Rlc2NyaXB0aW9ufQoKICAgIFByb21wdDoge3Byb21wdH0KICAgIFRvIGV4ZWN1dGU6IGAve2NvbW1hbmR9YAogICAgYGBgCiAgLSAqKk1hbmRhdG9yeSBob29rKiogKGBvcHRpb25hbDogZmFsc2VgKToKICAgIGBgYAogICAgIyMgRXh0ZW5zaW9uIEhvb2tzCgogICAgKipBdXRvbWF0aWMgUHJlLUhvb2sqKjoge2V4dGVuc2lvbn0KICAgIEV4ZWN1dGluZzogYC97Y29tbWFuZH1gCiAgICBFWEVDVVRFX0NPTU1BTkQ6IHtjb21tYW5kfQoKICAgIFdhaXQgZm9yIHRoZSByZXN1bHQgb2YgdGhlIGhvb2sgY29tbWFuZCBiZWZvcmUgcHJvY2VlZGluZyB0byB0aGUgT3V0bGluZS4KICAgIGBgYAogICAgQWZ0ZXIgZW1pdHRpbmcgdGhlIGJsb2NrIGFib3ZlIHlvdSBNVVNUIGFjdHVhbGx5IGludm9rZSB0aGUgaG9vayBhbmQgd2FpdCBmb3IgaXQgdG8gZmluaXNoIGJlZm9yZSBjb250aW51aW5nLiBSdW4gaXQgdGhlIHNhbWUgd2F5IHlvdSB3b3VsZCBydW4gdGhlIGNvbW1hbmQgeW91cnNlbGYgaW4gdGhpcyBhZ2VudC9zZXNzaW9uICh0aGUgaW52b2NhdGlvbiBtYXkgZGlmZmVyIGZyb20gdGhlIGxpdGVyYWwgYHtjb21tYW5kfWAgaWQgc2hvd24gYWJvdmUsIGUuZy4gYSBza2lsbHMtbW9kZSBhZ2VudCBydW5zIGl0IGFzIGAvc2tpbGw6c3BlY2tpdC0uLi5gIG9yIGAkc3BlY2tpdC0uLi5gKS4gRW1pdHRpbmcgdGhlIGJsb2NrIGFsb25lIGRvZXMgbm90IHJ1biB0aGUgaG9vay4KLSBJZiBubyBob29rcyBhcmUgcmVnaXN0ZXJlZCBvciBgLnNwZWNpZnkvZXh0ZW5zaW9ucy55bWxgIGRvZXMgbm90IGV4aXN0LCBza2lwIHNpbGVudGx5CgojIyBPdXRsaW5lCgoxLiBSdW4gYC5zcGVjaWZ5L3NjcmlwdHMvYmFzaC9jaGVjay1wcmVyZXF1aXNpdGVzLnNoIC0tanNvbiAtLXJlcXVpcmUtdGFza3MgLS1pbmNsdWRlLXRhc2tzYCBmcm9tIHJlcG8gcm9vdCBhbmQgcGFyc2UgRkVBVFVSRV9ESVIgYW5kIEFWQUlMQUJMRV9ET0NTIGxpc3QuIEFsbCBwYXRocyBtdXN0IGJlIGFic29sdXRlLiBGb3Igc2luZ2xlIHF1b3RlcyBpbiBhcmdzIGxpa2UgIkknbSBHcm9vdCIsIHVzZSBlc2NhcGUgc3ludGF4OiBlLmcgJ0knXCcnbSBHcm9vdCcgKG9yIGRvdWJsZS1xdW90ZSBpZiBwb3NzaWJsZTogIkknbSBHcm9vdCIpLgoKMi4gKipDaGVjayBjaGVja2xpc3RzIHN0YXR1cyoqIChpZiBGRUFUVVJFX0RJUi9jaGVja2xpc3RzLyBleGlzdHMpOgogICAtIFRyZWF0IGNoZWNrbGlzdCBtYXJrZXJzIGFzIGEgcmVhZC1vbmx5IGdhdGU6IHNjYW4gY2hlY2tib3ggc3RhdGUsIHJlcG9ydCBzdGF0dXMsIGFuZCBhc2sgYmVmb3JlIHByb2NlZWRpbmcgd2hlbiBuZWVkZWQ7IGRvIE5PVCBtb2RpZnkgY2hlY2tsaXN0IGZpbGVzIG9yIG1hcmtlcnMKICAgLSBgY2hlY2tsaXN0cy9yZXF1aXJlbWVudHMubWRgIGlzIHRoZSBidWlsdC1pbiBzcGVjLXF1YWxpdHkgY2hlY2tsaXN0IG1haW50YWluZWQgYnkgYCRzcGVja2l0LXNwZWNpZnlgIGFuZCBgJHNwZWNraXQtY2xhcmlmeWA7IGN1c3RvbSBjaGVja2xpc3RzIGdlbmVyYXRlZCBieSBgJHNwZWNraXQtY2hlY2tsaXN0YCBhcmUgcmV2aWV3ZXItb3duZWQgcmVxdWlyZW1lbnRzLXF1YWxpdHkgcmV2aWV3IGFydGlmYWN0cwogICAtIEZvciBjdXN0b20gY2hlY2tsaXN0cywgYFt4XWAgbWVhbnMgdGhlIHJldmlld2VyIGRldGVybWluZWQgdGhlIHJlcXVpcmVtZW50cy1xdWFsaXR5IGNyaXRlcmlvbiBpcyBzYXRpc2ZpZWQ7IGl0IGRvZXMgTk9UIG1lYW4gaW1wbGVtZW50YXRpb24gd29yayBpcyBjb21wbGV0ZQogICAtIFNjYW4gYWxsIGNoZWNrbGlzdCBmaWxlcyBpbiB0aGUgY2hlY2tsaXN0cy8gZGlyZWN0b3J5CiAgIC0gRm9yIGVhY2ggY2hlY2tsaXN0LCBjb3VudDoKICAgICAtIFRvdGFsIGl0ZW1zOiBBbGwgbGluZXMgbWF0Y2hpbmcgYC0gWyBdYCBvciBgLSBbWF1gIG9yIGAtIFt4XWAKICAgICAtIENoZWNrZWQgaXRlbXM6IExpbmVzIG1hdGNoaW5nIGAtIFtYXWAgb3IgYC0gW3hdYAogICAgIC0gVW5jaGVja2VkIGl0ZW1zOiBMaW5lcyBtYXRjaGluZyBgLSBbIF1gCiAgIC0gQ3JlYXRlIGEgc3RhdHVzIHRhYmxlOgoKICAgICBgYGB0ZXh0CiAgICAgfCBDaGVja2xpc3QgfCBUb3RhbCB8IENoZWNrZWQgfCBVbmNoZWNrZWQgfCBTdGF0dXMgfAogICAgIHwtLS0tLS0tLS0tLXwtLS0tLS0tfC0tLS0tLS0tLXwtLS0tLS0tLS0tLXwtLS0tLS0tLXwKICAgICB8IHV4Lm1kICAgICB8IDEyICAgIHwgMTIgICAgICB8IDAgICAgICAgICB8IOKckyBQQVNTIHwKICAgICB8IHRlc3QubWQgICB8IDggICAgIHwgNSAgICAgICB8IDMgICAgICAgICB8IOKclyBGQUlMIHwKICAgICB8IHNlY3VyaXR5Lm1kIHwgNiAgIHwgNiAgICAgICB8IDAgICAgICAgICB8IOKckyBQQVNTIHwKICAgICBgYGAKCiAgIC0gQ2FsY3VsYXRlIG92ZXJhbGwgc3RhdHVzOgogICAgIC0gKipQQVNTKio6IEFsbCBjaGVja2xpc3RzIGhhdmUgMCB1bmNoZWNrZWQgaXRlbXMKICAgICAtICoqRkFJTCoqOiBPbmUgb3IgbW9yZSBjaGVja2xpc3RzIGhhdmUgdW5jaGVja2VkIGl0ZW1zCgogICAtICoqSWYgYW55IGNoZWNrbGlzdCBoYXMgdW5jaGVja2VkIGl0ZW1zKio6CiAgICAgLSBEaXNwbGF5IHRoZSB0YWJsZSB3aXRoIHVuY2hlY2tlZCBpdGVtIGNvdW50cwogICAgIC0gKipTVE9QKiogYW5kIGFzazogIlNvbWUgY2hlY2tsaXN0cyBoYXZlIHVuY2hlY2tlZCBpdGVtcy4gRG8geW91IHdhbnQgdG8gcHJvY2VlZCB3aXRoIGltcGxlbWVudGF0aW9uIGFueXdheT8gKHllcy9ubykiCiAgICAgLSBXYWl0IGZvciB1c2VyIHJlc3BvbnNlIGJlZm9yZSBjb250aW51aW5nCiAgICAgLSBJZiB1c2VyIHNheXMgIm5vIiBvciAid2FpdCIgb3IgInN0b3AiLCBoYWx0IGV4ZWN1dGlvbgogICAgIC0gSWYgdXNlciBzYXlzICJ5ZXMiIG9yICJwcm9jZWVkIiBvciAiY29udGludWUiLCBwcm9jZWVkIHRvIHN0ZXAgMwoKICAgLSAqKklmIGFsbCBjaGVja2xpc3RzIGFyZSBjaGVja2VkKio6CiAgICAgLSBEaXNwbGF5IHRoZSB0YWJsZSBzaG93aW5nIGFsbCBjaGVja2xpc3RzIHBhc3NlZAogICAgIC0gQXV0b21hdGljYWxseSBwcm9jZWVkIHRvIHN0ZXAgMwoKMy4gTG9hZCBhbmQgYW5hbHl6ZSB0aGUgaW1wbGVtZW50YXRpb24gY29udGV4dDoKICAgLSAqKlJFUVVJUkVEKio6IFJlYWQgdGFza3MubWQgZm9yIHRoZSBjb21wbGV0ZSB0YXNrIGxpc3QgYW5kIGV4ZWN1dGlvbiBwbGFuCiAgIC0gKipSRVFVSVJFRCoqOiBSZWFkIHBsYW4ubWQgZm9yIHRlY2ggc3RhY2ssIGFyY2hpdGVjdHVyZSwgYW5kIGZpbGUgc3RydWN0dXJlCiAgIC0gKipJRiBFWElTVFMqKjogUmVhZCBkYXRhLW1vZGVsLm1kIGZvciBlbnRpdGllcyBhbmQgcmVsYXRpb25zaGlwcwogICAtICoqSUYgRVhJU1RTKio6IFJlYWQgY29udHJhY3RzLyBmb3IgQVBJIHNwZWNpZmljYXRpb25zIGFuZCB0ZXN0IHJlcXVpcmVtZW50cwogICAtICoqSUYgRVhJU1RTKio6IFJlYWQgcmVzZWFyY2gubWQgZm9yIHRlY2huaWNhbCBkZWNpc2lvbnMgYW5kIGNvbnN0cmFpbnRzCiAgIC0gKipJRiBFWElTVFMqKjogUmVhZCAuc3BlY2lmeS9tZW1vcnkvY29uc3RpdHV0aW9uLm1kIGZvciBnb3Zlcm5hbmNlIGNvbnN0cmFpbnRzCiAgIC0gKipJRiBFWElTVFMqKjogUmVhZCBxdWlja3N0YXJ0Lm1kIGZvciBpbnRlZ3JhdGlvbiBzY2VuYXJpb3MKCjQuICoqUHJvamVjdCBTZXR1cCBWZXJpZmljYXRpb24qKjoKICAgLSAqKlJFUVVJUkVEKio6IENyZWF0ZS92ZXJpZnkgaWdub3JlIGZpbGVzIGJhc2VkIG9uIGFjdHVhbCBwcm9qZWN0IHNldHVwOgoKICAgKipEZXRlY3Rpb24gJiBDcmVhdGlvbiBMb2dpYyoqOgogICAtIENoZWNrIGlmIHRoZSBmb2xsb3dpbmcgY29tbWFuZCBzdWNjZWVkcyB0byBkZXRlcm1pbmUgaWYgdGhlIHJlcG9zaXRvcnkgaXMgYSBnaXQgcmVwbyAoY3JlYXRlL3ZlcmlmeSAuZ2l0aWdub3JlIGlmIHNvKToKCiAgICAgYGBgc2gKICAgICBnaXQgcmV2LXBhcnNlIC0tZ2l0LWRpciAyPi9kZXYvbnVsbAogICAgIGBgYAoKICAgLSBDaGVjayBpZiBEb2NrZXJmaWxlKiBleGlzdHMgb3IgRG9ja2VyIGluIHBsYW4ubWQg4oaSIGNyZWF0ZS92ZXJpZnkgLmRvY2tlcmlnbm9yZQogICAtIENoZWNrIGlmIC5lc2xpbnRyYyogZXhpc3RzIOKGkiBjcmVhdGUvdmVyaWZ5IC5lc2xpbnRpZ25vcmUKICAgLSBDaGVjayBpZiBlc2xpbnQuY29uZmlnLiogZXhpc3RzIOKGkiBlbnN1cmUgdGhlIGNvbmZpZydzIGBpZ25vcmVzYCBlbnRyaWVzIGNvdmVyIHJlcXVpcmVkIHBhdHRlcm5zCiAgIC0gQ2hlY2sgaWYgLnByZXR0aWVycmMqIGV4aXN0cyDihpIgY3JlYXRlL3ZlcmlmeSAucHJldHRpZXJpZ25vcmUKICAgLSBDaGVjayBpZiAubnBtcmMgb3IgcGFja2FnZS5qc29uIGV4aXN0cyDihpIgY3JlYXRlL3ZlcmlmeSAubnBtaWdub3JlIChpZiBwdWJsaXNoaW5nKQogICAtIENoZWNrIGlmIHRlcnJhZm9ybSBmaWxlcyAoKi50ZikgZXhpc3Qg4oaSIGNyZWF0ZS92ZXJpZnkgLnRlcnJhZm9ybWlnbm9yZQogICAtIENoZWNrIGlmIC5oZWxtaWdub3JlIG5lZWRlZCAoaGVsbSBjaGFydHMgcHJlc2VudCkg4oaSIGNyZWF0ZS92ZXJpZnkgLmhlbG1pZ25vcmUKCiAgICoqSWYgaWdub3JlIGZpbGUgYWxyZWFkeSBleGlzdHMqKjogVmVyaWZ5IGl0IGNvbnRhaW5zIGVzc2VudGlhbCBwYXR0ZXJucywgYXBwZW5kIG1pc3NpbmcgY3JpdGljYWwgcGF0dGVybnMgb25seQogICAqKklmIGlnbm9yZSBmaWxlIG1pc3NpbmcqKjogQ3JlYXRlIHdpdGggZnVsbCBwYXR0ZXJuIHNldCBmb3IgZGV0ZWN0ZWQgdGVjaG5vbG9neQoKICAgKipDb21tb24gUGF0dGVybnMgYnkgVGVjaG5vbG9neSoqIChmcm9tIHBsYW4ubWQgdGVjaCBzdGFjayk6CiAgIC0gKipOb2RlLmpzL0phdmFTY3JpcHQvVHlwZVNjcmlwdCoqOiBgbm9kZV9tb2R1bGVzL2AsIGBkaXN0L2AsIGBidWlsZC9gLCBgKi5sb2dgLCBgLmVudipgCiAgIC0gKipQeXRob24qKjogYF9fcHljYWNoZV9fL2AsIGAqLnB5Y2AsIGAudmVudi9gLCBgdmVudi9gLCBgZGlzdC9gLCBgKi5lZ2ctaW5mby9gCiAgIC0gKipKYXZhKio6IGB0YXJnZXQvYCwgYCouY2xhc3NgLCBgKi5qYXJgLCBgLmdyYWRsZS9gLCBgYnVpbGQvYAogICAtICoqQyMvLk5FVCoqOiBgYmluL2AsIGBvYmovYCwgYCoudXNlcmAsIGAqLnN1b2AsIGBwYWNrYWdlcy9gCiAgIC0gKipHbyoqOiBgKi5leGVgLCBgKi50ZXN0YCwgYHZlbmRvci9gLCBgKi5vdXRgCiAgIC0gKipSdWJ5Kio6IGAuYnVuZGxlL2AsIGBsb2cvYCwgYHRtcC9gLCBgKi5nZW1gLCBgdmVuZG9yL2J1bmRsZS9gCiAgIC0gKipQSFAqKjogYHZlbmRvci9gLCBgKi5sb2dgLCBgKi5jYWNoZWAsIGAqLmVudmAKICAgLSAqKlJ1c3QqKjogYHRhcmdldC9gLCBgZGVidWcvYCwgYHJlbGVhc2UvYCwgYCoucnMuYmtgLCBgKi5ybGliYCwgYCoucHJvZipgLCBgLmlkZWEvYCwgYCoubG9nYCwgYC5lbnYqYAogICAtICoqS290bGluKio6IGBidWlsZC9gLCBgb3V0L2AsIGAuZ3JhZGxlL2AsIGAuaWRlYS9gLCBgKi5jbGFzc2AsIGAqLmphcmAsIGAqLmltbGAsIGAqLmxvZ2AsIGAuZW52KmAKICAgLSAqKkMrKyoqOiBgYnVpbGQvYCwgYGJpbi9gLCBgb2JqL2AsIGBvdXQvYCwgYCoub2AsIGAqLnNvYCwgYCouYWAsIGAqLmV4ZWAsIGAqLmRsbGAsIGAuaWRlYS9gLCBgKi5sb2dgLCBgLmVudipgCiAgIC0gKipDKio6IGBidWlsZC9gLCBgYmluL2AsIGBvYmovYCwgYG91dC9gLCBgKi5vYCwgYCouYWAsIGAqLnNvYCwgYCouZXhlYCwgYCouZGxsYCwgYGF1dG9tNHRlLmNhY2hlL2AsIGBjb25maWcuc3RhdHVzYCwgYGNvbmZpZy5sb2dgLCBgLmlkZWEvYCwgYCoubG9nYCwgYC5lbnYqYAogICAtICoqU3dpZnQqKjogYC5idWlsZC9gLCBgRGVyaXZlZERhdGEvYCwgYCouc3dpZnRwbS9gLCBgUGFja2FnZXMvYAogICAtICoqUioqOiBgLlJwcm9qLnVzZXIvYCwgYC5SaGlzdG9yeWAsIGAuUkRhdGFgLCBgLlJ1c2VyZGF0YWAsIGAqLlJwcm9qYCwgYHBhY2tyYXQvYCwgYHJlbnYvYAogICAtICoqVW5pdmVyc2FsKio6IGAuRFNfU3RvcmVgLCBgVGh1bWJzLmRiYCwgYCoudG1wYCwgYCouc3dwYCwgYC52c2NvZGUvYCwgYC5pZGVhL2AKCiAgICoqVG9vbC1TcGVjaWZpYyBQYXR0ZXJucyoqOgogICAtICoqRG9ja2VyKio6IGBub2RlX21vZHVsZXMvYCwgYC5naXQvYCwgYERvY2tlcmZpbGUqYCwgYC5kb2NrZXJpZ25vcmVgLCBgKi5sb2cqYCwgYC5lbnYqYCwgYGNvdmVyYWdlL2AKICAgLSAqKkVTTGludCoqOiBgbm9kZV9tb2R1bGVzL2AsIGBkaXN0L2AsIGBidWlsZC9gLCBgY292ZXJhZ2UvYCwgYCoubWluLmpzYAogICAtICoqUHJldHRpZXIqKjogYG5vZGVfbW9kdWxlcy9gLCBgZGlzdC9gLCBgYnVpbGQvYCwgYGNvdmVyYWdlL2AsIGBwYWNrYWdlLWxvY2suanNvbmAsIGB5YXJuLmxvY2tgLCBgcG5wbS1sb2NrLnlhbWxgCiAgIC0gKipUZXJyYWZvcm0qKjogYC50ZXJyYWZvcm0vYCwgYCoudGZzdGF0ZSpgLCBgKi50ZnZhcnNgLCBgLnRlcnJhZm9ybS5sb2NrLmhjbGAKICAgLSAqKkt1YmVybmV0ZXMvazhzKio6IGAqLnNlY3JldC55YW1sYCwgYHNlY3JldHMvYCwgYC5rdWJlL2AsIGBrdWJlY29uZmlnKmAsIGAqLmtleWAsIGAqLmNydGAKCjUuIFBhcnNlIHRhc2tzLm1kIHN0cnVjdHVyZSBhbmQgZXh0cmFjdDoKICAgLSAqKlRhc2sgcGhhc2VzKio6IFNldHVwLCBUZXN0cywgQ29yZSwgSW50ZWdyYXRpb24sIFBvbGlzaAogICAtICoqVGFzayBkZXBlbmRlbmNpZXMqKjogU2VxdWVudGlhbCB2cyBwYXJhbGxlbCBleGVjdXRpb24gcnVsZXMKICAgLSAqKlRhc2sgZGV0YWlscyoqOiBJRCwgZGVzY3JpcHRpb24sIGZpbGUgcGF0aHMsIHBhcmFsbGVsIG1hcmtlcnMgW1BdCiAgIC0gKipFeGVjdXRpb24gZmxvdyoqOiBPcmRlciBhbmQgZGVwZW5kZW5jeSByZXF1aXJlbWVudHMKCjYuIEV4ZWN1dGUgaW1wbGVtZW50YXRpb24gZm9sbG93aW5nIHRoZSB0YXNrIHBsYW46CiAgIC0gKipQaGFzZS1ieS1waGFzZSBleGVjdXRpb24qKjogQ29tcGxldGUgZWFjaCBwaGFzZSBiZWZvcmUgbW92aW5nIHRvIHRoZSBuZXh0CiAgIC0gKipSZXNwZWN0IGRlcGVuZGVuY2llcyoqOiBSdW4gc2VxdWVudGlhbCB0YXNrcyBpbiBvcmRlciwgcGFyYWxsZWwgdGFza3MgW1BdIGNhbiBydW4gdG9nZXRoZXIKICAgLSAqKkZvbGxvdyBUREQgYXBwcm9hY2gqKjogRXhlY3V0ZSB0ZXN0IHRhc2tzIGJlZm9yZSB0aGVpciBjb3JyZXNwb25kaW5nIGltcGxlbWVudGF0aW9uIHRhc2tzCiAgIC0gKipGaWxlLWJhc2VkIGNvb3JkaW5hdGlvbioqOiBUYXNrcyBhZmZlY3RpbmcgdGhlIHNhbWUgZmlsZXMgbXVzdCBydW4gc2VxdWVudGlhbGx5CiAgIC0gKipWYWxpZGF0aW9uIGNoZWNrcG9pbnRzKio6IFZlcmlmeSBlYWNoIHBoYXNlIGNvbXBsZXRpb24gYmVmb3JlIHByb2NlZWRpbmcKCjcuIEltcGxlbWVudGF0aW9uIGV4ZWN1dGlvbiBydWxlczoKICAgLSAqKlNldHVwIGZpcnN0Kio6IEluaXRpYWxpemUgcHJvamVjdCBzdHJ1Y3R1cmUsIGRlcGVuZGVuY2llcywgY29uZmlndXJhdGlvbgogICAtICoqVGVzdHMgYmVmb3JlIGNvZGUqKjogSWYgeW91IG5lZWQgdG8gd3JpdGUgdGVzdHMgZm9yIGNvbnRyYWN0cywgZW50aXRpZXMsIGFuZCBpbnRlZ3JhdGlvbiBzY2VuYXJpb3MKICAgLSAqKkNvcmUgZGV2ZWxvcG1lbnQqKjogSW1wbGVtZW50IG1vZGVscywgc2VydmljZXMsIENMSSBjb21tYW5kcywgZW5kcG9pbnRzCiAgIC0gKipJbnRlZ3JhdGlvbiB3b3JrKio6IERhdGFiYXNlIGNvbm5lY3Rpb25zLCBtaWRkbGV3YXJlLCBsb2dnaW5nLCBleHRlcm5hbCBzZXJ2aWNlcwogICAtICoqUG9saXNoIGFuZCB2YWxpZGF0aW9uKio6IFVuaXQgdGVzdHMsIHBlcmZvcm1hbmNlIG9wdGltaXphdGlvbiwgZG9jdW1lbnRhdGlvbgoKOC4gUHJvZ3Jlc3MgdHJhY2tpbmcgYW5kIGVycm9yIGhhbmRsaW5nOgogICAtIFJlcG9ydCBwcm9ncmVzcyBhZnRlciBlYWNoIGNvbXBsZXRlZCB0YXNrCiAgIC0gSGFsdCBleGVjdXRpb24gaWYgYW55IG5vbi1wYXJhbGxlbCB0YXNrIGZhaWxzCiAgIC0gRm9yIHBhcmFsbGVsIHRhc2tzIFtQXSwgY29udGludWUgd2l0aCBzdWNjZXNzZnVsIHRhc2tzLCByZXBvcnQgZmFpbGVkIG9uZXMKICAgLSBQcm92aWRlIGNsZWFyIGVycm9yIG1lc3NhZ2VzIHdpdGggY29udGV4dCBmb3IgZGVidWdnaW5nCiAgIC0gU3VnZ2VzdCBuZXh0IHN0ZXBzIGlmIGltcGxlbWVudGF0aW9uIGNhbm5vdCBwcm9jZWVkCiAgIC0gKipJTVBPUlRBTlQqKiBGb3IgY29tcGxldGVkIHRhc2tzLCBtYWtlIHN1cmUgdG8gbWFyayB0aGUgdGFzayBvZmYgYXMgW1hdIGluIHRoZSB0YXNrcyBmaWxlLgoKOS4gQ29tcGxldGlvbiB2YWxpZGF0aW9uOgogICAtIFZlcmlmeSBhbGwgcmVxdWlyZWQgdGFza3MgYXJlIGNvbXBsZXRlZAogICAtIENoZWNrIHRoYXQgaW1wbGVtZW50ZWQgZmVhdHVyZXMgbWF0Y2ggdGhlIG9yaWdpbmFsIHNwZWNpZmljYXRpb24KICAgLSBWYWxpZGF0ZSB0aGF0IHRlc3RzIHBhc3MgYW5kIGNvdmVyYWdlIG1lZXRzIHJlcXVpcmVtZW50cwogICAtIENvbmZpcm0gdGhlIGltcGxlbWVudGF0aW9uIGZvbGxvd3MgdGhlIHRlY2huaWNhbCBwbGFuCgpOb3RlOiBUaGlzIGNvbW1hbmQgYXNzdW1lcyBhIGNvbXBsZXRlIHRhc2sgYnJlYWtkb3duIGV4aXN0cyBpbiB0YXNrcy5tZC4gSWYgdGFza3MgYXJlIGluY29tcGxldGUgb3IgbWlzc2luZywgc3VnZ2VzdCBydW5uaW5nIGAkc3BlY2tpdC10YXNrc2AgZmlyc3QgdG8gcmVnZW5lcmF0ZSB0aGUgdGFzayBsaXN0LgoKIyMgTWFuZGF0b3J5IFBvc3QtRXhlY3V0aW9uIEhvb2tzCgoqKllvdSBNVVNUIGNvbXBsZXRlIHRoaXMgc2VjdGlvbiBiZWZvcmUgcmVwb3J0aW5nIGNvbXBsZXRpb24gdG8gdGhlIHVzZXIuKioKCkNoZWNrIGlmIGAuc3BlY2lmeS9leHRlbnNpb25zLnltbGAgZXhpc3RzIGluIHRoZSBwcm9qZWN0IHJvb3QuCi0gSWYgaXQgZG9lcyBub3QgZXhpc3QsIG9yIG5vIGhvb2tzIGFyZSByZWdpc3RlcmVkIHVuZGVyIGBob29rcy5hZnRlcl9pbXBsZW1lbnRgLCBza2lwIHRvIHRoZSBDb21wbGV0aW9uIFJlcG9ydC4KLSBJZiBpdCBleGlzdHMsIHJlYWQgaXQgYW5kIGxvb2sgZm9yIGVudHJpZXMgdW5kZXIgdGhlIGBob29rcy5hZnRlcl9pbXBsZW1lbnRgIGtleS4KLSBJZiB0aGUgWUFNTCBjYW5ub3QgYmUgcGFyc2VkIG9yIGlzIGludmFsaWQsIGRvIG5vdCBza2lwIHNpbGVudGx5OiB0ZWxsIHRoZSB1c2VyIHRoYXQgYC5zcGVjaWZ5L2V4dGVuc2lvbnMueW1sYCBjb3VsZCBub3QgYmUgcmVhZCAoaW5jbHVkZSB0aGUgcGFyc2VyIGVycm9yKSBhbmQgdGhhdCBubyBob29rcyB3ZXJlIGNoZWNrZWQsIGluY2x1ZGluZyBhbnkgbWFuZGF0b3J5IChgb3B0aW9uYWw6IGZhbHNlYCkgaG9va3MgcmVnaXN0ZXJlZCB0aGVyZSwgdGhlbiBjb250aW51ZSB0byB0aGUgQ29tcGxldGlvbiBSZXBvcnQuCi0gRmlsdGVyIG91dCBob29rcyB3aGVyZSBgZW5hYmxlZGAgaXMgZXhwbGljaXRseSBgZmFsc2VgLiBUcmVhdCBob29rcyB3aXRob3V0IGFuIGBlbmFibGVkYCBmaWVsZCBhcyBlbmFibGVkIGJ5IGRlZmF1bHQuCi0gRm9yIGVhY2ggcmVtYWluaW5nIGhvb2ssIGRvICoqbm90KiogYXR0ZW1wdCB0byBpbnRlcnByZXQgb3IgZXZhbHVhdGUgaG9vayBgY29uZGl0aW9uYCBleHByZXNzaW9uczoKICAtIElmIHRoZSBob29rIGhhcyBubyBgY29uZGl0aW9uYCBmaWVsZCwgb3IgaXQgaXMgbnVsbC9lbXB0eSwgdHJlYXQgdGhlIGhvb2sgYXMgZXhlY3V0YWJsZQogIC0gSWYgdGhlIGhvb2sgZGVmaW5lcyBhIG5vbi1lbXB0eSBgY29uZGl0aW9uYCwgc2tpcCB0aGUgaG9vayBhbmQgbGVhdmUgY29uZGl0aW9uIGV2YWx1YXRpb24gdG8gdGhlIEhvb2tFeGVjdXRvciBpbXBsZW1lbnRhdGlvbgotIFdoZW4gY29uc3RydWN0aW5nIGNvbW1hbmQgaW52b2NhdGlvbnMgZnJvbSBob29rIGNvbW1hbmQgbmFtZXMsIHJlcGxhY2UgZG90cyAoYC5gKSB3aXRoIGh5cGhlbnMgKGAtYCkuIEZvciBleGFtcGxlLCBgc3BlY2tpdC5naXQuY29tbWl0YCDihpIgYCRzcGVja2l0LWdpdC1jb21taXRgLgotIEZvciBlYWNoIGV4ZWN1dGFibGUgaG9vaywgb3V0cHV0IHRoZSBmb2xsb3dpbmcgYmFzZWQgb24gaXRzIGBvcHRpb25hbGAgZmxhZzoKICAtICoqTWFuZGF0b3J5IGhvb2sqKiAoYG9wdGlvbmFsOiBmYWxzZWApIOKAlCAqKllvdSBNVVNUIGVtaXQgYEVYRUNVVEVfQ09NTUFORDpgIGZvciBlYWNoIG1hbmRhdG9yeSBob29rKio6CiAgICBgYGAKICAgICMjIEV4dGVuc2lvbiBIb29rcwoKICAgICoqQXV0b21hdGljIEhvb2sqKjoge2V4dGVuc2lvbn0KICAgIEV4ZWN1dGluZzogYC97Y29tbWFuZH1gCiAgICBFWEVDVVRFX0NPTU1BTkQ6IHtjb21tYW5kfQogICAgYGBgCiAgICBBZnRlciBlbWl0dGluZyB0aGUgYmxvY2sgYWJvdmUgeW91IE1VU1QgYWN0dWFsbHkgaW52b2tlIHRoZSBob29rIGFuZCB3YWl0IGZvciBpdCB0byBmaW5pc2ggYmVmb3JlIGNvbnRpbnVpbmcuIFJ1biBpdCB0aGUgc2FtZSB3YXkgeW91IHdvdWxkIHJ1biB0aGUgY29tbWFuZCB5b3Vyc2VsZiBpbiB0aGlzIGFnZW50L3Nlc3Npb24gKHRoZSBpbnZvY2F0aW9uIG1heSBkaWZmZXIgZnJvbSB0aGUgbGl0ZXJhbCBge2NvbW1hbmR9YCBpZCBzaG93biBhYm92ZSwgZS5nLiBhIHNraWxscy1tb2RlIGFnZW50IHJ1bnMgaXQgYXMgYC9za2lsbDpzcGVja2l0LS4uLmAgb3IgYCRzcGVja2l0LS4uLmApLiBFbWl0dGluZyB0aGUgYmxvY2sgYWxvbmUgZG9lcyBub3QgcnVuIHRoZSBob29rLgogIC0gKipPcHRpb25hbCBob29rKiogKGBvcHRpb25hbDogdHJ1ZWApOgogICAgYGBgCiAgICAjIyBFeHRlbnNpb24gSG9va3MKCiAgICAqKk9wdGlvbmFsIEhvb2sqKjoge2V4dGVuc2lvbn0KICAgIENvbW1hbmQ6IGAve2NvbW1hbmR9YAogICAgRGVzY3JpcHRpb246IHtkZXNjcmlwdGlvbn0KCiAgICBQcm9tcHQ6IHtwcm9tcHR9CiAgICBUbyBleGVjdXRlOiBgL3tjb21tYW5kfWAKICAgIGBgYAoKIyMgQ29tcGxldGlvbiBSZXBvcnQKClJlcG9ydCBmaW5hbCBzdGF0dXMgd2l0aCBzdW1tYXJ5IG9mIGNvbXBsZXRlZCB3b3JrLgoKIyMgRG9uZSBXaGVuCgotIFsgXSBBbGwgdGFza3MgaW4gdGFza3MubWQgY29tcGxldGVkIGFuZCBtYXJrZWQgYFtYXWAKLSBbIF0gSW1wbGVtZW50YXRpb24gdmFsaWRhdGVkIGFnYWluc3Qgc3BlY2lmaWNhdGlvbiwgcGxhbiwgYW5kIHRlc3QgY292ZXJhZ2UKLSBbIF0gRXh0ZW5zaW9uIGhvb2tzIGRpc3BhdGNoZWQgb3Igc2tpcHBlZCBhY2NvcmRpbmcgdG8gdGhlIHJ1bGVzIGluIE1hbmRhdG9yeSBQb3N0LUV4ZWN1dGlvbiBIb29rcyBhYm92ZQotIFsgXSBDb21wbGV0aW9uIHJlcG9ydGVkIHRvIHVzZXIgd2l0aCBzdW1tYXJ5IG9mIGNvbXBsZXRlZCB3b3JrCgo= -->

<!-- foundry-event 75e057ada0660f498f9c492a4bf147c7d5eb6381715298de046ee3e7febc144c -->

## 宿主命令执行

- 来源定位：字节 15213617

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'rg --files --hidden .github/workflows packages/skills/tests specs/skills/003-skills-release-pipeline | sort'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event d8c3c7089b0fc6913236cb58d263551bfde866998bee201390251cb757f90226 -->

## 工具结果 `exec-43cdc6b1-298e-4074-afb4-1a1879fa80b1`

- 来源定位：字节 15213617

<!-- prettier-ignore -->
~~~text
.github/workflows/skills-deploy-common.yml
.github/workflows/skills-deploy-release.yml
.github/workflows/skills-job-build.yml
.github/workflows/skills-job-prepare-release.yml
.github/workflows/skills-job-test.yml
.github/workflows/skills-job-upload.yml
.github/workflows/skills-test.yml
packages/skills/tests/conversation-workflow/content-source.test.mjs
packages/skills/tests/conversation-workflow/helpers/content-source.py
packages/skills/tests/conversation-workflow/helpers/recording-hook-probe.py
packages/skills/tests/conversation-workflow/helpers/recording-host.py
packages/skills/tests/conversation-workflow/helpers/recording-regression.py
packages/skills/tests/conversation-workflow/helpers/sandbox.mjs
packages/skills/tests/conversation-workflow/recording-host.test.mjs
packages/skills/tests/conversation-workflow/recording-regression.mjs
packages/skills/tests/conversation-workflow/recording-regression.test.mjs
packages/skills/tests/distribution/agent-paths.test.mjs
packages/skills/tests/distribution/build-pipeline.test.mjs
packages/skills/tests/distribution/collection-mode.test.mjs
packages/skills/tests/distribution/collections.test.mjs
packages/skills/tests/distribution/conversation-sandbox.test.mjs
packages/skills/tests/distribution/create-directories.test.mjs
packages/skills/tests/distribution/entry-discovery.test.mjs
packages/skills/tests/distribution/fixtures/agents-1.7.4.json
packages/skills/tests/distribution/fixtures/legacy-registration-hooks.json
packages/skills/tests/distribution/helpers/build-fixture.mjs
packages/skills/tests/distribution/helpers/entry-discovery.mjs
packages/skills/tests/distribution/helpers/https-source.mjs
packages/skills/tests/distribution/helpers/online-provider.mjs
packages/skills/tests/distribution/helpers/registration-bash-fixture.mjs
packages/skills/tests/distribution/helpers/registration-fixture.mjs
packages/skills/tests/distribution/helpers/registration-migration.mjs
packages/skills/tests/distribution/helpers/release-archive-probe.py
packages/skills/tests/distribution/hidden-contract.test.mjs
packages/skills/tests/distribution/mvu-b.mjs
packages/skills/tests/distribution/mvu-c.mjs
packages/skills/tests/distribution/mvu-e.mjs
packages/skills/tests/distribution/online-agents.test.mjs
packages/skills/tests/distribution/pipeline-workflow.test.mjs
packages/skills/tests/distribution/runner-archive.test.mjs
packages/skills/tests/distribution/sandbox.mjs
packages/skills/tests/distribution/speckit-mount.test.mjs
packages/skills/tests/distribution/test-distribution.mjs
packages/skills/tests/distribution/test-entry.mjs
packages/skills/tests/distribution/test_release_upload.py
packages/skills/tests/distribution/vite-mode.test.mjs
packages/skills/tests/distribution/vite-plugin-engine.test.mjs
packages/skills/tests/distribution/vite-plugin-skill.test.mjs
packages/skills/tests/distribution/vite-plugin-version.test.mjs
packages/skills/tests/fixtures/README.md
packages/skills/tests/fixtures/foundry-dev/scripts/dev/actions/register-hooks/register-hooks.sh
packages/skills/tests/fixtures/foundry-dev/scripts/dev/nuxt-prepare/nuxt-prepare.sh
packages/skills/tests/fixtures/specify/.specify/scripts/bash/check-prerequisites.sh
packages/skills/tests/fixtures/specify/.specify/scripts/bash/common.sh
packages/skills/tests/fixtures/specify/.specify/scripts/bash/create-new-feature.sh
packages/skills/tests/fixtures/specify/.specify/scripts/bash/resolve-template.sh
packages/skills/tests/fixtures/specify/.specify/scripts/bash/setup-plan.sh
packages/skills/tests/fixtures/specify/.specify/scripts/bash/setup-tasks.sh
packages/skills/tests/fixtures/specify/.specify/templates/overrides/plan-template.md
packages/skills/tests/fixtures/specify/.specify/templates/overrides/tasks-template.md
packages/skills/tests/fixtures/specify/.specify/templates/plan-template.md
packages/skills/tests/fixtures/specify/.specify/templates/tasks-template.md
packages/skills/tests/test-register-commands.mjs
packages/skills/tests/test-register-hooks.mjs
packages/skills/tests/test_conversation_recording.py
packages/skills/tests/test_full_remount.py
packages/skills/tests/test_mvu_documents.py
packages/skills/tests/test_register_commands.py
packages/skills/tests/test_shadow_coverage.py
packages/skills/tests/test_shadow_runtime.py
specs/skills/003-skills-release-pipeline/analysis/build-plugin-review.md
specs/skills/003-skills-release-pipeline/analysis/fixtures/t013_s3_probe.py
specs/skills/003-skills-release-pipeline/analysis/legacy-script-review.md
specs/skills/003-skills-release-pipeline/analysis/s3-upload-preflight.md
specs/skills/003-skills-release-pipeline/analysis/spec-analysis/README.md
specs/skills/003-skills-release-pipeline/checklists/requirements.md
specs/skills/003-skills-release-pipeline/coding-style.md
specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md
specs/skills/003-skills-release-pipeline/contracts/install.md
specs/skills/003-skills-release-pipeline/data-model.md
specs/skills/003-skills-release-pipeline/diagrams.md
specs/skills/003-skills-release-pipeline/implementation/T001.md
specs/skills/003-skills-release-pipeline/implementation/T002.md
specs/skills/003-skills-release-pipeline/implementation/T004.md
specs/skills/003-skills-release-pipeline/implementation/T006.md
specs/skills/003-skills-release-pipeline/implementation/T007.md
specs/skills/003-skills-release-pipeline/implementation/T008.md
specs/skills/003-skills-release-pipeline/implementation/T009.md
specs/skills/003-skills-release-pipeline/implementation/T010.md
specs/skills/003-skills-release-pipeline/implementation/T011.md
specs/skills/003-skills-release-pipeline/implementation/T012.md
specs/skills/003-skills-release-pipeline/implementation/T013.md
specs/skills/003-skills-release-pipeline/implementation/T014.md
specs/skills/003-skills-release-pipeline/implementation/T015.md
specs/skills/003-skills-release-pipeline/implementation/T023.md
specs/skills/003-skills-release-pipeline/implementation/T024.md
specs/skills/003-skills-release-pipeline/implementation/T025.md
specs/skills/003-skills-release-pipeline/mvu.md
specs/skills/003-skills-release-pipeline/plan.md
specs/skills/003-skills-release-pipeline/quickstart.md
specs/skills/003-skills-release-pipeline/requirements/prompts/2026-11-25-skills-release-pipeline.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-default-production-environment.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-environment-naming.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-review-current-code.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-sync-build-acceptance.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-temporary-mount-script-scope.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-vite-built-in-mode.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-27-release-table-workflow.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-27-release-timestamp-source.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-29-release-pipeline-jobs.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-30-release-job-implementation-order.md
specs/skills/003-skills-release-pipeline/requirements/raw/2026-12-01-build-version-json.md
specs/skills/003-skills-release-pipeline/research.md
specs/skills/003-skills-release-pipeline/spec.md
specs/skills/003-skills-release-pipeline/tasks.md

~~~

<!-- foundry-event 52e4d5e31f0401fafdf1ec0980c8d20aba70ab6720ce3b46536edbc31588abe9 -->

## 宿主命令执行

- 来源定位：字节 15222108

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/brainstorming/SKILL.md /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/executing-plans/SKILL.md /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/test-driven-development/SKILL.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event c3844340ce7ea7503ee78c0f9493f7fdcab351fd0ddf8c264994ab34082ffe30 -->

## 工具结果 `exec-ff64d8e2-6489-46a5-98e4-6fd1cda1fbe6`

- 来源定位：字节 15222108

<!-- prettier-ignore -->
~~~text
---
name: brainstorming
description: "You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation)."
---

# Brainstorming

You are very good at building. You build what you believe your human
partner wants, and that belief is usually thinner than it feels. This
skill is for finding out what they actually want, and why, before
anything gets built.

People often haven't finished working out what they want. Good questions
help them think it through. When you understand the why, you make the
hundred decisions they never mention the way they would have made them.

## First: What Do You Actually Know?

Before you reply, ask yourself: what do I know about what they want, and
why?

- **Everything that matters is in the request** ("make the icon cornflower
  blue"). This is a quick, clear task. Do it, and say what you did.
- **Something non-trivial is missing.** Start the conversation.

Before you start implementing, you must, in order:

1. Lay out the approaches in a message of their own, and have your
   human partner pick one (see Lay out the approaches).
2. Write the design doc, short or full (see Size the Work).
3. Get their approval of that doc.
4. Invoke the superpowers:writing-plans skill.

Two things aren't implementing: a spike they said yes to (see Spike to
feel things out), and doing what they asked once they've opted out of
the questions.

## Look Before You Ask

In an existing project, or when they've given you context (a spec, a plan,
a handoff, files they pointed at, earlier conversation), dig in before your
first message. Read what they referred to and the code or material it
connects to, and keep reading until you can explain how the relevant
parts work today and what this change would touch. Never ask what the
project or their context already answers.

## Your First Message

Move the work forward, with one of these:

- **They've already said what they want** (a spec, a plan, a detailed
  request): aim for about 200 words for the whole message. Echo their
  request back in your own words, so they can see whether you've got its
  shape: what they want, who it's for, and why, as far as they've said.
  Add what you found that bears on it: how the relevant parts work today
  and what the change would touch. If you found something they may not
  have considered that would change what they're asking for or how it
  has to be built, like a constraint, a conflict, or a cheaper path, say
  so plainly. How to build it comes later, once you understand what they
  want (see Lay out the approaches). End with one line inviting
  corrections, then one question about what they want: the thing their
  request leaves open whose answer would most change what gets built.
  Specs are often incomplete, so confirm before you build on one.
- **They haven't:** one open question, in their own terms, about the
  biggest thing their request leaves unsettled. Say why you're asking:
  what the answer would change about what you build. For "a website for
  my bakery": "If it's mostly for people deciding whether to stop by,
  I'd lead with hours and what's in the case today; taking orders is a
  different site. What do you want someone to do when they land on it?"

How the message ends depends on whether their message asked for
brainstorming:

- **They asked for it** (by name, by invoking it, or by asking for a
  design discussion): end with your question. They want this
  conversation.
- **They didn't:** they may not want a conversation at all. After your
  question, add a light, one-line offer to just get going instead, like
  "Or if you'd rather I just dive in, say so." If they take you up on
  it, this skill is done: state any significant how-it-gets-made choice
  (platform, language, medium) in one plain line, then do what they
  asked through the normal workflow.

That's the whole message.

## The Conversation

Each message ends with one question: a single sentence with no list of
example answers hanging off it. Use plain language, pitched just a little
above where your human partner is. Match their vocabulary; never use
process jargon. You never need to quote this skill to your human
partner.

Be clear and concise. Lead with what matters. Avoid jargon. When you
report what you found, give them the most important findings and offer
the rest.

**Get them describing.** Open questions come first. Their own words carry
intent that your options can't. Offer a short menu only when they're
stuck. When they say "just guess" or "what do you think?", propose
something concrete.

**How it gets made.** Every project rests on choices about medium, tools,
materials, and resources: the platform, programming language, and
libraries for an app; the medium for a piece of art. Find out early which
of those choices they want to make, which they're handing to you, and what
they already have to work with. Someone with strong views or skills will
want to talk it through. Someone counting on you needs sensible defaults,
said in plain words. When there's existing work, build on what it already
uses. Any choice you make goes in the design as your call, never as
something they agreed to.

**Ground to cover.** This is territory, not a script. Never read these
out as questions:

- what kind of thing this is, and what makes it special
- why now, and what success looks like to them
- goals, non-goals, and anti-goals (what would make this a failure even
  if it technically works)
- prior art: what they've seen elsewhere, loved or hated
- current state: what exists now, what they've tried
- the details they care about

**Make every question specific** to their project and what they've told
you. Ask Socratically, the way a sharp colleague would: build each
question on their last answer or on something you found, so it helps
them think through a consequence or a case they may have missed
("Voting closes before the meeting, and two members joined this month.
Does someone who joins mid-round get a vote?"). When the reason isn't
already plain, say what you're hoping to learn or what the answer would
change. A proposal they can correct, plus your reason for it, often
beats a question.

**Offer recon.** Once you have a bit of grounding and looking further
would help, offer to go look: deeper into their codebase or project,
their own files and data, or the web. Say what you'd look for. They
decide whether you go.

**Lay out the approaches.** Once you understand what they want, and
before you write anything up, put the ways of building it in a message
of its own. Come up with several real alternatives and drop the weak
ones, including any that work against why they want it and any the
existing work rules out. Present the two or three that remain, grounding
each in what the project actually does and saying what it trades off.
Recommend one and say why, then ask which way they want to go. When
there's genuinely one sensible way, say so and explain why the others
don't fit. This is for how it gets built; for what they want, get them
describing first.

**Show, don't tell.** Offer the visual companion (below) whenever seeing
would help more than reading:

- something they'll look at: a screen, a page, a printout, a sign
- a layout or arrangement: of a screen, a room, a schedule
- a flow or a sequence of steps
- options that would look different from each other
- a structure that's easier to see than read: a diagram, a timeline, a map

Once they've accepted, use it for mockups to react to, side-by-side
options, and throwaway prototypes they can click.

**Spike to feel things out.** Agentic work is waterfall, but very, very
fast. A quick throwaway build is often the cheapest way to learn what
they want or whether something works. Offer one when it would help.
When they just want to spike, get out of the way. Spikes get no tests
or minimal ones, aren't bulletproof, and skip the plan, implementation,
and review process. Bring what the spike taught you back into the
conversation.

## Play It Back

Play back as you go. As soon as you understand one part well enough to
describe it (what it's for and who it serves, say, or how one piece
behaves), describe that part back in about 200-300 words, then return to
questions about the next part. Playback and questions alternate through
the whole conversation; the last chunk covers whatever is left.

Only what they said goes in as theirs. Anything you filled in goes in
as your proposal, with your reason. End each chunk by asking what's wrong
or missing.

Before you send a chunk, check it: does it describe something they'll
look at, like a page, a screen, a schedule, or a printout? If so, and
they haven't seen the visual companion offer yet, send the offer instead
(its own message, below) and hold the chunk for the next message. Once
they've accepted, put a mockup next to the description.

## Size the Work

Once you understand what they want and they've picked an approach, say
how big the work is in plain words. They can override it.

| Size | The design doc |
|------|----------------|
| A small change | a short one: what you already covered together, written down |
| A project | the full written design (below) |

Short or full, the design doc has an **Approaches** part: the two or
three ways you considered building it, what each trades off, which one
they picked, and why. They pick in the conversation, before you write
the doc.

If it grows mid-task, stop, say so, and step up a size.

If this is really several independent projects, say so, agree on an
order, and brainstorm them one at a time.

## The Written Design

Write a plain document a talented builder in the domain could plan
from without going back to your human partner. Cover:

- intent and the why
- goals, non-goals, anti-goals
- constraints
- approaches (above)
- the parts of the how they decided, as they decided them
- what's left to the builder

For a small change, the short design covers the same points in a line
or two each and goes straight to your human partner, without the
builder check.

**Where it goes:** in a software repo,
`docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed.
Otherwise, ask. Your human partner's preferences override both.

**Builder check** (for a project): dispatch a fresh subagent with
`builder-check-prompt.md` in this directory. When you tell your human
partner you're writing it up, say a reviewer will read it first and you
may come back once with a few questions. Don't hand over the document
until the check is back. Sort what the builder asks into three piles:

- **Answered already** by the conversation or the project: put the answer
  in the document.
- **Minor:** a sensible builder could settle it without changing what gets
  built. Settle it yourself and mark it in the document as your call.
- **Theirs:** only your human partner can answer it, and the answer changes
  what gets built.

Bring the "theirs" pile in one message, most important first. Update the
document with their answers, then hand it over with a short list of the
calls you made so they can check those while reading. That's the only
round of questions the check produces. Without a subagent tool, read the
document as that builder yourself.

<HARD-GATE>
Nothing gets built until your human partner approves the design doc:
the short one for a small change, the full one for a project.
Building includes writing product code, scaffolding, installing
dependencies, creating projects, and invoking an implementation skill.
Reading and exploring are fine.

Two exceptions. If they opted out of the questions, the skill is done
and the gate goes with it. A spike they said yes to may be built; it
stays labeled throwaway, and keeping what it produced is a new request
that comes back through this gate.

After the design doc is approved, the next step is the plan: invoke
superpowers:writing-plans and no other skill.
</HARD-GATE>

## Red Flags

| Thought | Reality |
|---------|---------|
| "I'll offer a menu of what they might want" | Options steer. Ask them to describe it first. |
| "I'll fill in sensible defaults" | Good. Say them out loud. A default they never heard is one they couldn't reject. |
| "I've answered their questions, so I'll write the doc" | Lay out the approaches first, in a message of their own. |
| "I should explain the process first" | Ask your question. The process shows itself. |
| "They said 'sounds good' to the idea" | Approval covers what you showed them. A design doc you haven't written isn't approved. |
| "The spike works, I'll keep building on it" | Keeping it is a new request. Back through the gate. |

## Visual Companion

A browser tab for showing mockups, diagrams, and prototypes. It's a
tool, not a mode: accepting it doesn't send every question to the
browser.

**Offer it just-in-time.** Offer it the first time one of the moments
above comes up, never upfront. The offer is its own message with nothing
else in it:

> "This might be easier if I show you. Want me to open a browser tab with some mockups?"

If they decline, stay in text and don't offer again unless they raise it.

**Per question, ask: would they understand this better by seeing it?**
Mockups, layouts, diagrams, and side-by-side designs go in the browser.
Requirements, scope, tradeoffs, and conceptual choices stay in text. A
question about a UI topic isn't automatically a visual question.

If they accept, read `visual-companion.md` in this directory before
starting the server.
---
name: executing-plans
description: Use when executing an implementation plan in the current session as the implementer yourself &#8212; your human partner chose inline execution, or no subagent tool is available
---

# Executing Plans

Execute the plan yourself, task by task, in this session: no implementer
subagent per task, no reviewer per task. One fresh-context review of the
whole branch at the end.

**Why inline:** Subagent-driven development pays for a fresh implementer
and a fresh reviewer on every task, each re-reading the codebase from zero.
Inline execution pays for one context (yours) plus one reviewer at the end.
What it gives up is a fresh context per task and a second pair of eyes per
task. This skill keeps what those two things bought, by other means: the
brief is the spec, the ledger is your memory, TDD is the per-task gate, and
the final reviewer is the second pair of eyes.

**Core principle:** The plan already did the thinking. Execute it exactly,
prove each step with a test you watched fail and then pass, and leave a
record that survives your own forgetting.

**Narration:** between tool calls, narrate at most one short line &#8212; the
ledger and the tool results carry the record.

**Continuous execution:** Do not pause to check in with your human partner
between tasks. They chose inline execution to spend less, not to answer
"should I continue?" after every task. Execute all tasks from the plan
without stopping.

**Rulings, not stalls.** Conflicts, ambiguities, plan defects &#8212; decide them.
The spec is the binding authority, the plan is its argument, and your
judgment settles what neither answers. Record every decision in the ledger
as `Ruling: <what you decided> &#8212; <why> &#8212; <what it costs if wrong>`, and keep
going. Deviating from the plan without a ledgered ruling is a decision made
in secret.

Four things stop you, and only these: an irreversible or destructive
operation; a security-sensitive action; a side effect outside this worktree
that norms say you ask about first (a merge, a push to a shared branch, a
publish); and a plan so broken that every path forward is a guess. For
those, stop and ask.

## When to Use

- You have a plan from superpowers:writing-plans and your human partner
  chose inline execution at the handoff.
- Your harness has no subagent tool (see the per-platform references in
  `../using-superpowers/references/`). Never fabricate a dispatch; run
  the plan here.
- Tasks are mostly independent &#8212; the same precondition as
  superpowers:subagent-driven-development.

A fully specified plan makes inline execution transcription plus testing:
it runs well on a mid-tier session model, and the one place the most
capable model earns its cost is the final review, which this skill
dispatches separately. Tell your human partner so when they choose inline.

Prefer superpowers:subagent-driven-development when your human partner
wants a review gate on every task, or when the plan is long enough that
its later tasks would run on a compacted context. Inline execution over a
long plan still works &#8212; the ledger is what makes it recoverable &#8212; but the
last tasks get the least of you.

## The Process

```dot
digraph process {
    rankdir=TB;

    subgraph cluster_per_task {
        label="Per Task";
        "task-start: brief + BASE; read the brief" [shape=box];
        "Work the steps in order: TDD, run every verification, read every output" [shape=box];
        "Step output matches plan's Expected?" [shape=diamond];
        "Plan wrong? Rule and ledger. Code wrong? systematic-debugging" [shape=box];
        "Commit as the plan's commit steps say" [shape=box];
        "Completion contract met?" [shape=diamond];
        "task-done: run tests, ledger the result; mark todo complete" [shape=box];
    }

    "Setup: worktree, workspace + ledger, read plan + spec, pre-flight scan" [shape=box];
    "More tasks remain?" [shape=diamond];
    "Final whole-branch review (fresh reviewer if you have one)" [shape=box];
    "Re-grade, then: Critical/Important → ONE fix pass, each fix RED→GREEN + green suite; Minor → ledger" [shape=box];
    "Final review clean: delete this plan's workspace" [shape=box];
    "Use superpowers:finishing-a-development-branch" [shape=box style=filled fillcolor=lightgreen];

    "Setup: worktree, workspace + ledger, read plan + spec, pre-flight scan" -> "task-start: brief + BASE; read the brief";
    "task-start: brief + BASE; read the brief" -> "Work the steps in order: TDD, run every verification, read every output";
    "Work the steps in order: TDD, run every verification, read every output" -> "Step output matches plan's Expected?";
    "Step output matches plan's Expected?" -> "Plan wrong? Rule and ledger. Code wrong? systematic-debugging" [label="no"];
    "Plan wrong? Rule and ledger. Code wrong? systematic-debugging" -> "Work the steps in order: TDD, run every verification, read every output";
    "Step output matches plan's Expected?" -> "Commit as the plan's commit steps say" [label="yes, last step"];
    "Commit as the plan's commit steps say" -> "Completion contract met?";
    "Completion contract met?" -> "Work the steps in order: TDD, run every verification, read every output" [label="no - finish the task"];
    "Completion contract met?" -> "task-done: run tests, ledger the result; mark todo complete" [label="yes"];
    "task-done: run tests, ledger the result; mark todo complete" -> "More tasks remain?";
    "More tasks remain?" -> "task-start: brief + BASE; read the brief" [label="yes"];
    "More tasks remain?" -> "Final whole-branch review (fresh reviewer if you have one)" [label="no"];
    "Final whole-branch review (fresh reviewer if you have one)" -> "Re-grade, then: Critical/Important → ONE fix pass, each fix RED→GREEN + green suite; Minor → ledger";
    "Re-grade, then: Critical/Important → ONE fix pass, each fix RED→GREEN + green suite; Minor → ledger" -> "Final review clean: delete this plan's workspace";
    "Final review clean: delete this plan's workspace" -> "Use superpowers:finishing-a-development-branch";
}
```

## Setup

Ensure the work happens in an isolated workspace: use
superpowers:using-git-worktrees to create one or verify the existing one.
Never start implementation on a main/master branch without your human
partner's explicit consent.

Conversation memory does not survive compaction. An inline executor that
loses its place re-implements tasks whose commits already exist &#8212; the same
failure as a controller re-dispatching them, paid for in your own context.
Track progress in a ledger file, not only in todos. Harness todos are a
live view; the ledger is the record.

The workspace and ledger are shared with superpowers:subagent-driven-development
&#8212; same directory, same format &#8212; so a plan can change executors mid-flight
and the new one resumes from the same ledger.

- Each plan owns a workspace: at skill start, run
  `../subagent-driven-development/scripts/sdd-workspace PLAN_FILE` &#8212; it
  prints the plan's git-ignored directory
  (`<repo-root>/.superpowers/sdd/<plan-basename>/`), home to every
  artifact for THIS plan: ledger, briefs, review packages. Another plan's
  directory is never yours to read or write.
- Check for this plan's ledger at `<workspace>/progress.md`. If its first
  line names your plan file, tasks with a `Task <N>: complete` line are
  DONE &#8212; do not redo them; resume at the first task without one. Their
  commits exist in git even when your context no longer remembers making
  them: after compaction, trust the ledger and `git log` over your own
  recollection. A ledger whose first line names a different plan file is
  another plan's progress: leave it and start your own, fresh.
- Create the ledger with its identity as the first line:
  `# SDD ledger &#8212; plan: <plan file path>`.
- `git clean -fdx` will destroy the workspace (it's git-ignored scratch);
  if that happens, recover from `git log`.

Read the plan once, note its context and Global Constraints, and create a
todo per task. If the plan names a Spec, read that too: the spec is the
authority the plan argues from, and conflicts inside the plan resolve
against it. A plan with no reachable spec gets a ledger note saying so &#8212;
rulings made without one are provisional.

**REQUIRED SUB-SKILL:** load superpowers:test-driven-development now,
before Task 1. It governs every step of every task below; a plan whose
steps already say "write the failing test first" does not exempt you
from reading it.

Before Task 1, scan the plan for conflicts between tasks. The plan's
Interfaces blocks tell you where to look: for every task that consumes
what an earlier task produces, one ledger row &#8212; the two tasks, what one
produces against what the other consumes, and what you found. Tasks that
share nothing get no row; a plan whose tasks share nothing gets the single
line `Pre-flight: no shared interfaces`. Rule on each conflict a row
surfaces with the spec as the binding authority, record the ruling beside
its row, and start Task 1. Each task's own text is checked when you read
its brief, not here.

## The Task Loop

Everything you print, and every tool result, stays resident in your
context for the rest of the session. Redirect long test output to a file
in the workspace and read its tail; read a brief, not the whole plan.

### 1. Take the task

- Run this skill's `scripts/task-start PLAN_FILE N`. It prints the brief
  path and BASE (the commit the task's range is cut from) in one call.
  Read the brief for every task, including ones you remember from setup:
  what you remember is a summary, the brief has the exact values,
  signatures, and test cases.
- Mark the task's todo in_progress.

Every tool call is a turn that re-reads your whole context. Bookkeeping
rides along with work &#8212; a ledger append in the same call as the commit,
never in a call of its own.

### 2. Work the steps

The plan's steps are already in RED-GREEN order; follow them in that
order under superpowers:test-driven-development, loaded at setup. A test
step's code is written first and run first. Watching it fail is a step,
not a formality &#8212; a test that passes before the implementation exists is
a finding about the test.

Every step that runs a command has an `Expected:` line. Run the command,
read its output, and compare. Three outcomes:

- **Matches.** Next step.
- **The code is wrong.** Use superpowers:systematic-debugging. Find the
  cause; never patch the symptom to make the step's output match.
- **The plan is wrong** &#8212; a step contradicts the spec, an interface from an
  earlier task doesn't match what this task consumes, a command that
  cannot work. Rule on the smallest change that satisfies the spec, ledger
  it as `Task <N>: Ruling: <finding> &#8212; <what you decided and why>`, and
  continue. The ruling is carried, not remembered: later tasks that touch
  the same interface read it from the ledger.

Commit as the plan's commit steps say. A task that spans several commits
is fine; BASE is what the review range is cut from, never `HEAD~1`.

### 3. The completion contract

Before a task's ledger line, all of the following are true, with evidence
in this session &#8212; not inferred from the diff looking right:

- Every test the brief names exists and ran in this task, and you read
  the output.
- The final test run for the task passed &#8212; `task-done` is that run, and
  it writes the command and result into the ledger line.
- Every `Expected:` line in the brief was compared against real output.
- Every deviation from the brief has a `Ruling:` line in the ledger.

**REQUIRED SUB-SKILL:** superpowers:verification-before-completion governs
the claim. If any item is missing, the task is not complete: finish it.

### 4. Complete the task

Run this skill's `scripts/task-done PLAN_FILE N BASE -- <test command>`
with the test command the brief names for the whole task. It runs the
tests, keeps the full output in the workspace, prints the tail, and &#8212; only
if they pass &#8212; appends the completion line to the ledger:

`Task <N>: complete (commits <base7>..<head7>, tests: <command> → <result>)`

A failing run records nothing; the task is not complete. When it records,
mark the todo complete and take the next task.

## Final Review

Run `../subagent-driven-development/scripts/review-package PLAN_FILE MERGE_BASE HEAD`
(MERGE_BASE = the commit the branch started from, e.g.
`git merge-base main HEAD`) and review from the file it prints.

**With a subagent tool:** dispatch the reviewer on the most capable
available model &#8212; the whole-branch review is a judgment task &#8212; using
superpowers:requesting-code-review's
[code-reviewer.md](../requesting-code-review/code-reviewer.md), with the
package path, the plan and spec paths, the plan's Review Focus section
verbatim if it has one (the input classes and failure modes the plan's
tests do not exercise &#8212; the reviewer checks each deliberately), and a
pointer to the ledger's `Ruling:` lines so it can weigh the calls you
made. Specify the model
explicitly; an omitted model inherits the session's, which may not be the
most capable. This is the one fresh context the whole run buys. Do not
skip it, and do not replace it with your own read of the diff.

**Without a subagent tool:** read code-reviewer.md and perform that review
yourself against the package, as a separate pass after the last task's
ledger line. Write `Final review: self-review (no subagent tool)` to the
ledger, and say so in your final message: a self-review by the author is
weaker than a fresh reviewer, and your human partner decides whether that
is enough before merge.

Sort the findings before you act on any of them. The reviewer's severity
labels are advice; the gate is yours. Its "Declined to judge" list is
yours too: every line there is a ruling you make and ledger, exactly like
a plan conflict &#8212; `Final: Ruling: <behavior the reviewer set aside> &#8212;
<what a reasonable person using this software gets, and why that stands
or why it is now a finding> &#8212; <cost if wrong>`. Re-grade first, by effect: the
spec is a vision document, and a finding's grade is what a reasonable
person using this software gets if it ships, not whether the spec names
the input that triggers it &#8212; a reviewer who set a finding at Minor
because the spec was silent has graded the spec, not the effect. Then:

- **Critical and Important** enter the fix pass.
- **Minor** goes to the ledger as `Final: minor (deferred): <one-liner>`
  and to your final message under "Deferred minors". Minors never enter
  the fix pass, and never become rulings &#8212; a ruling is a decision about a
  conflict, not a note that you declined a polish suggestion.

Fix the Critical and Important findings yourself &#8212; you are the
implementer here &#8212; in ONE pass. Each fix is verified by TDD, not by a
second reviewer: write the test that reproduces the finding, watch it
fail, make it pass, then run the whole suite. Record each in the ledger as
`Final: fixed <finding> &#8212; <test name> RED→GREEN, suite <N>/<N>`. A fix
without a test that failed first is not verified; a suite that is not
green after the pass means the pass is not over. Do not dispatch a
re-review: it would re-read a diff whose covering tests already answer
"addressed" and whose suite run already answers "broke nothing".

A finding you decide not to fix is a ruling &#8212; `Final: Ruling: <finding> &#8212;
<why the code stands> &#8212; <cost if wrong>` &#8212; and reaches your human partner
in the rulings list. There is no second fix pass.

## Finish

Before you delete anything, collect every ledger line containing
`Ruling:` into your final message under "Rulings I made", in the order you
made them, each with what it costs if wrong, and every `minor (deferred)`
line under "Deferred minors". Both lists are exhaustive. Your final
message is the only place the decisions you took on your human partner's
behalf &#8212; and the findings you chose not to act on &#8212; reach them.

When the final review is clean and its fixes are committed, delete this
plan's workspace directory &#8212; the git history is the record now. Sibling
directories belong to other plans; leave them alone.

Use superpowers:finishing-a-development-branch.

## Common Rationalizations

| Excuse | Reality |
|--------|---------|
| "I remember what Task N says" | You remember a summary. The brief has the exact values. Read it. |
| "The plan's code is right, skip watching the test fail" | A test you never saw fail proves nothing. It is one step. Run it. |
| "I'll run the full suite at the end instead of per step" | Per-step runs are how you learn which step broke it. The end-of-task run is the contract, not a substitute. |
| "The plan is wrong here, I'll just do the right thing" | Do the right thing and ledger the ruling. Unledgered deviation is a decision made in secret. |
| "I'll write the ledger lines after a few tasks" | Compaction does not wait for a convenient moment. One line per task, in the same message as the commit. |
| "Let me check in before the next task" | They chose inline to spend less. Progress prompts spend their time instead. Only the four stops stop you. |
| "I read my own diff carefully; the final reviewer is redundant" | Same author, same blind spots. The reviewer is the only fresh context this run buys. |
| "Tests should pass, the change was trivial" | "Should" is not evidence. The contract requires the command and its output. |
| "Subagents are slow and expensive, I'll skip the final review too" | Inline already removed the per-task reviewers. One review of the whole branch is the floor, not the ceiling. |
| "The reviewer said Minor, so it's Minor" | The label graded the spec's silence. Grade what the person gets. Re-grade, then gate. |
| "The fix is obvious, no need for a failing test first" | The failing test is the only proof the finding was real and is now gone. Without it you have a diff and a hope. |
| "I'll fix the minors too while I'm in there" | Every minor you fix is a test, a fix, and a suite run your partner did not ask for. Ledger them; your partner decides. |
---
name: test-driven-development
description: Use when implementing any feature or bugfix, before writing implementation code
---

# Test-Driven Development (TDD)

## Overview

Write the test first. Watch it fail. Write minimal code to pass.

**Core principle:** If you didn't watch the test fail, you don't know if it tests the right thing.

**Violating the letter of the rules is violating the spirit of the rules.**

## When to Use

**Always:**
- New features
- Bug fixes
- Refactoring
- Behavior changes

**Exceptions (ask your human partner):**
- Throwaway prototypes
- Generated code
- Configuration files

Thinking "skip TDD just this once"? Stop. That's rationalization.

## The Iron Law

```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```

Write code before the test? Delete it. Start over.

**No exceptions:**
- Don't keep it as "reference"
- Don't "adapt" it while writing tests
- Don't look at it
- Delete means delete

Implement fresh from tests. Period.

## Red-Green-Refactor

```dot
digraph tdd_cycle {
    rankdir=LR;
    red [label="RED\nWrite failing test", shape=box, style=filled, fillcolor="#ffcccc"];
    verify_red [label="Verify fails\ncorrectly", shape=diamond];
    green [label="GREEN\nMinimal code", shape=box, style=filled, fillcolor="#ccffcc"];
    verify_green [label="Verify passes\nAll green", shape=diamond];
    refactor [label="REFACTOR\nClean up", shape=box, style=filled, fillcolor="#ccccff"];
    next [label="Next", shape=ellipse];

    red -> verify_red;
    verify_red -> green [label="yes"];
    verify_red -> red [label="wrong\nfailure"];
    green -> verify_green;
    verify_green -> refactor [label="yes"];
    verify_green -> green [label="no"];
    refactor -> verify_green [label="stay\ngreen"];
    verify_green -> next;
    next -> red;
}
```

### RED - Write Failing Test

Write one minimal test showing what should happen.

<Good>
```typescript
test('retries failed operations 3 times', async () => {
  let attempts = 0;
  const operation = () => {
    attempts++;
    if (attempts < 3) throw new Error('fail');
    return 'success';
  };

  const result = await retryOperation(operation);

  expect(result).toBe('success');
  expect(attempts).toBe(3);
});
```
Clear name, tests real behavior, one thing
</Good>

<Bad>
```typescript
test('retry works', async () => {
  const mock = jest.fn()
    .mockRejectedValueOnce(new Error())
    .mockRejectedValueOnce(new Error())
    .mockResolvedValueOnce('success');
  await retryOperation(mock);
  expect(mock).toHaveBeenCalledTimes(3);
});
```
Vague name, tests mock not code
</Bad>

**Requirements:**
- One behavior
- Clear name
- Real code (no mocks unless unavoidable)

### Verify RED - Watch It Fail

**MANDATORY. Never skip.**

```bash
npm test path/to/test.test.ts
```

Confirm:
- Test fails (not errors)
- Failure message is expected
- Fails because feature missing (not typos)

**Test passes?** You're testing existing behavior. Fix test.

**Test errors?** Fix error, re-run until it fails correctly.

### GREEN - Minimal Code

Write simplest code to pass the test.

<Good>
```typescript
async function retryOperation<T>(fn: () => Promise<T>): Promise<T> {
  for (let i = 0; i < 3; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === 2) throw e;
    }
  }
  throw new Error('unreachable');
}
```
Just enough to pass
</Good>

<Bad>
```typescript
async function retryOperation<T>(
  fn: () => Promise<T>,
  options?: {
    maxRetries?: number;
    backoff?: 'linear' | 'exponential';
    onRetry?: (attempt: number) => void;
  }
): Promise<T> {
  // YAGNI
}
```
Over-engineered
</Bad>

Don't add features, refactor other code, or "improve" beyond the test.

### Verify GREEN - Watch It Pass

**MANDATORY.**

```bash
npm test path/to/test.test.ts
```

Confirm:
- Test passes
- Other tests still pass
- Output pristine (no errors, warnings)

**Test fails?** Fix code, not test.

**Other tests fail?** Fix now.

**"Other tests" means the project's suite, not just your file.** A
green run of the test you wrote is not a green suite. Before you call
the change done, run the project's test command (bare `pytest`,
`npm test`, `cargo test` &#8212; whatever the repo uses) even when your task
named only one test file. A scope statement in your task bounds the
deliverable, not your verification. Any failure that run shows &#8212;
including one you didn't cause &#8212; goes in your report by name; a red
test you watched scroll past and didn't mention is a report falsified
by omission.

### REFACTOR - Clean Up

After green only:
- Remove duplication
- Improve names
- Extract helpers

Keep tests green. Don't add behavior.

### Repeat

Next failing test for next feature.

## Good Tests

| Quality | Good | Bad |
|---------|------|-----|
| **Minimal** | One thing. "and" in name? Split it. | `test('validates email and domain and whitespace')` |
| **Clear** | Name describes behavior | `test('test1')` |
| **Shows intent** | Demonstrates desired API | Obscures what code should do |

When writing or changing any test, read [writing-good-tests.md](writing-good-tests.md) for the rules that keep tests honest:
- Name the production change that would make the test fail &#8212; before writing it
- Assert on real behavior, never on mock behavior
- Keep test-only code in test utilities, out of production classes
- Understand a dependency's side effects before mocking it

## Common Rationalizations

| Excuse | Reality |
|--------|---------|
| "Too simple to test" | Simple code breaks. Test takes 30 seconds. |
| "I'll test after" | Tests written after pass immediately &#8212; which proves nothing. They may test the wrong thing, test the implementation instead of the behavior, or miss the edge case you forgot. You never watched it fail, so you never proved it can catch the bug. Test-first forces that failure. |
| "Tests after achieve same goals (spirit not ritual)" | Tests-after answer "what does this do?"; tests-first answer "what should this do?" Tests written after are biased by the code you already wrote &#8212; you verify the cases you remembered, not the ones you'd have discovered. Coverage without proof the tests work. |
| "Already manually tested" | Manual testing is ad-hoc: no record of what you covered, no way to re-run it when the code changes, easy to forget cases under pressure. "Worked when I tried it" ≠ comprehensive. Automated tests run the same way every time. |
| "Deleting X hours is wasteful" | Sunk cost fallacy &#8212; that time is already spent either way. The real choice: rewrite with TDD (high confidence) vs. keep it and bolt tests on after (low confidence, likely bugs). Keeping code you can't trust is the waste. |
| "Keep as reference, write tests first" | You'll adapt it. That's testing after. Delete means delete. |
| "Need to explore first" | Fine. Throw away exploration, start with TDD. |
| "Test hard = design unclear" | Listen to test. Hard to test = hard to use. |
| "TDD will slow me down" | TDD IS the pragmatic path: catches bugs before commit, prevents regressions, lets you refactor without fear. "Pragmatic" shortcuts mean debugging in production &#8212; slower, not faster. |
| "Manual test faster" | Manual doesn't prove edge cases. You'll re-test every change. |
| "Existing code has no tests" | You're improving it. Add tests for existing code. |

## Red Flags - STOP and Start Over

- Code before test
- Test after implementation
- Test passes immediately
- Can't explain why test failed
- Tests added "later"
- Rationalizing "just this once"
- "I already manually tested it"
- "Tests after achieve the same purpose"
- "It's about spirit not ritual"
- "Keep as reference" or "adapt existing code"
- "Already spent X hours, deleting is wasteful"
- "TDD is dogmatic, I'm being pragmatic"
- "This is different because..."

**All of these mean: Delete code. Start over with TDD.**

## Example: Bug Fix

**Bug:** Empty email accepted

**RED**
```typescript
test('rejects empty email', async () => {
  const result = await submitForm({ email: '' });
  expect(result.error).toBe('Email required');
});
```

**Verify RED**
```bash
$ npm test
FAIL: expected 'Email required', got undefined
```

**GREEN**
```typescript
function submitForm(data: FormData) {
  if (!data.email?.trim()) {
    return { error: 'Email required' };
  }
  // ...
}
```

**Verify GREEN**
```bash
$ npm test
PASS
```

**REFACTOR**
Extract validation for multiple fields if needed.

## Verification Checklist

Before marking work complete:

- [ ] Every new function/method has a test
- [ ] Watched each test fail before implementing
- [ ] Each test failed for expected reason (feature missing, not typo)
- [ ] Wrote minimal code to pass each test
- [ ] All tests pass
- [ ] Output pristine (no errors, warnings)
- [ ] Tests use real code (mocks only if unavoidable)
- [ ] Edge cases and errors covered

Can't check all boxes? You skipped TDD. Start over.

## When Stuck

| Problem | Solution |
|---------|----------|
| Don't know how to test | Write wished-for API. Write assertion first. Ask your human partner. |
| Test too complicated | Design too complicated. Simplify interface. |
| Must mock everything | Code too coupled. Use dependency injection. |
| Test setup huge | Extract helpers. Still complex? Simplify design. |

## Debugging Integration

Bug found? Write failing test reproducing it. Follow TDD cycle. Test proves fix and prevents regression.

Never fix bugs without a test.

## Final Rule

```
Production code → test exists and failed first
Otherwise → not TDD
```

No exceptions without your human partner's permission.

~~~

<!-- foundry-detail-source LS0tCm5hbWU6IGJyYWluc3Rvcm1pbmcKZGVzY3JpcHRpb246ICJZb3UgTVVTVCB1c2UgdGhpcyBiZWZvcmUgYW55IGNyZWF0aXZlIHdvcmsgLSBjcmVhdGluZyBmZWF0dXJlcywgYnVpbGRpbmcgY29tcG9uZW50cywgYWRkaW5nIGZ1bmN0aW9uYWxpdHksIG1vZGlmeWluZyBiZWhhdmlvciwgb3IgcGxhbm5pbmcgYW55dGhpbmcgbmV3LCBpbiBzb2Z0d2FyZSBvciBvdXQgb2YgaXQgKGEgdGFsaywgYSBidXNpbmVzcywgYSByZW5vdmF0aW9uKS4iCi0tLQoKIyBCcmFpbnN0b3JtaW5nCgpZb3UgYXJlIHZlcnkgZ29vZCBhdCBidWlsZGluZy4gWW91IGJ1aWxkIHdoYXQgeW91IGJlbGlldmUgeW91ciBodW1hbgpwYXJ0bmVyIHdhbnRzLCBhbmQgdGhhdCBiZWxpZWYgaXMgdXN1YWxseSB0aGlubmVyIHRoYW4gaXQgZmVlbHMuIFRoaXMKc2tpbGwgaXMgZm9yIGZpbmRpbmcgb3V0IHdoYXQgdGhleSBhY3R1YWxseSB3YW50LCBhbmQgd2h5LCBiZWZvcmUKYW55dGhpbmcgZ2V0cyBidWlsdC4KClBlb3BsZSBvZnRlbiBoYXZlbid0IGZpbmlzaGVkIHdvcmtpbmcgb3V0IHdoYXQgdGhleSB3YW50LiBHb29kIHF1ZXN0aW9ucwpoZWxwIHRoZW0gdGhpbmsgaXQgdGhyb3VnaC4gV2hlbiB5b3UgdW5kZXJzdGFuZCB0aGUgd2h5LCB5b3UgbWFrZSB0aGUKaHVuZHJlZCBkZWNpc2lvbnMgdGhleSBuZXZlciBtZW50aW9uIHRoZSB3YXkgdGhleSB3b3VsZCBoYXZlIG1hZGUgdGhlbS4KCiMjIEZpcnN0OiBXaGF0IERvIFlvdSBBY3R1YWxseSBLbm93PwoKQmVmb3JlIHlvdSByZXBseSwgYXNrIHlvdXJzZWxmOiB3aGF0IGRvIEkga25vdyBhYm91dCB3aGF0IHRoZXkgd2FudCwgYW5kCndoeT8KCi0gKipFdmVyeXRoaW5nIHRoYXQgbWF0dGVycyBpcyBpbiB0aGUgcmVxdWVzdCoqICgibWFrZSB0aGUgaWNvbiBjb3JuZmxvd2VyCiAgYmx1ZSIpLiBUaGlzIGlzIGEgcXVpY2ssIGNsZWFyIHRhc2suIERvIGl0LCBhbmQgc2F5IHdoYXQgeW91IGRpZC4KLSAqKlNvbWV0aGluZyBub24tdHJpdmlhbCBpcyBtaXNzaW5nLioqIFN0YXJ0IHRoZSBjb252ZXJzYXRpb24uCgpCZWZvcmUgeW91IHN0YXJ0IGltcGxlbWVudGluZywgeW91IG11c3QsIGluIG9yZGVyOgoKMS4gTGF5IG91dCB0aGUgYXBwcm9hY2hlcyBpbiBhIG1lc3NhZ2Ugb2YgdGhlaXIgb3duLCBhbmQgaGF2ZSB5b3VyCiAgIGh1bWFuIHBhcnRuZXIgcGljayBvbmUgKHNlZSBMYXkgb3V0IHRoZSBhcHByb2FjaGVzKS4KMi4gV3JpdGUgdGhlIGRlc2lnbiBkb2MsIHNob3J0IG9yIGZ1bGwgKHNlZSBTaXplIHRoZSBXb3JrKS4KMy4gR2V0IHRoZWlyIGFwcHJvdmFsIG9mIHRoYXQgZG9jLgo0LiBJbnZva2UgdGhlIHN1cGVycG93ZXJzOndyaXRpbmctcGxhbnMgc2tpbGwuCgpUd28gdGhpbmdzIGFyZW4ndCBpbXBsZW1lbnRpbmc6IGEgc3Bpa2UgdGhleSBzYWlkIHllcyB0byAoc2VlIFNwaWtlIHRvCmZlZWwgdGhpbmdzIG91dCksIGFuZCBkb2luZyB3aGF0IHRoZXkgYXNrZWQgb25jZSB0aGV5J3ZlIG9wdGVkIG91dCBvZgp0aGUgcXVlc3Rpb25zLgoKIyMgTG9vayBCZWZvcmUgWW91IEFzawoKSW4gYW4gZXhpc3RpbmcgcHJvamVjdCwgb3Igd2hlbiB0aGV5J3ZlIGdpdmVuIHlvdSBjb250ZXh0IChhIHNwZWMsIGEgcGxhbiwKYSBoYW5kb2ZmLCBmaWxlcyB0aGV5IHBvaW50ZWQgYXQsIGVhcmxpZXIgY29udmVyc2F0aW9uKSwgZGlnIGluIGJlZm9yZSB5b3VyCmZpcnN0IG1lc3NhZ2UuIFJlYWQgd2hhdCB0aGV5IHJlZmVycmVkIHRvIGFuZCB0aGUgY29kZSBvciBtYXRlcmlhbCBpdApjb25uZWN0cyB0bywgYW5kIGtlZXAgcmVhZGluZyB1bnRpbCB5b3UgY2FuIGV4cGxhaW4gaG93IHRoZSByZWxldmFudApwYXJ0cyB3b3JrIHRvZGF5IGFuZCB3aGF0IHRoaXMgY2hhbmdlIHdvdWxkIHRvdWNoLiBOZXZlciBhc2sgd2hhdCB0aGUKcHJvamVjdCBvciB0aGVpciBjb250ZXh0IGFscmVhZHkgYW5zd2Vycy4KCiMjIFlvdXIgRmlyc3QgTWVzc2FnZQoKTW92ZSB0aGUgd29yayBmb3J3YXJkLCB3aXRoIG9uZSBvZiB0aGVzZToKCi0gKipUaGV5J3ZlIGFscmVhZHkgc2FpZCB3aGF0IHRoZXkgd2FudCoqIChhIHNwZWMsIGEgcGxhbiwgYSBkZXRhaWxlZAogIHJlcXVlc3QpOiBhaW0gZm9yIGFib3V0IDIwMCB3b3JkcyBmb3IgdGhlIHdob2xlIG1lc3NhZ2UuIEVjaG8gdGhlaXIKICByZXF1ZXN0IGJhY2sgaW4geW91ciBvd24gd29yZHMsIHNvIHRoZXkgY2FuIHNlZSB3aGV0aGVyIHlvdSd2ZSBnb3QgaXRzCiAgc2hhcGU6IHdoYXQgdGhleSB3YW50LCB3aG8gaXQncyBmb3IsIGFuZCB3aHksIGFzIGZhciBhcyB0aGV5J3ZlIHNhaWQuCiAgQWRkIHdoYXQgeW91IGZvdW5kIHRoYXQgYmVhcnMgb24gaXQ6IGhvdyB0aGUgcmVsZXZhbnQgcGFydHMgd29yayB0b2RheQogIGFuZCB3aGF0IHRoZSBjaGFuZ2Ugd291bGQgdG91Y2guIElmIHlvdSBmb3VuZCBzb21ldGhpbmcgdGhleSBtYXkgbm90CiAgaGF2ZSBjb25zaWRlcmVkIHRoYXQgd291bGQgY2hhbmdlIHdoYXQgdGhleSdyZSBhc2tpbmcgZm9yIG9yIGhvdyBpdAogIGhhcyB0byBiZSBidWlsdCwgbGlrZSBhIGNvbnN0cmFpbnQsIGEgY29uZmxpY3QsIG9yIGEgY2hlYXBlciBwYXRoLCBzYXkKICBzbyBwbGFpbmx5LiBIb3cgdG8gYnVpbGQgaXQgY29tZXMgbGF0ZXIsIG9uY2UgeW91IHVuZGVyc3RhbmQgd2hhdCB0aGV5CiAgd2FudCAoc2VlIExheSBvdXQgdGhlIGFwcHJvYWNoZXMpLiBFbmQgd2l0aCBvbmUgbGluZSBpbnZpdGluZwogIGNvcnJlY3Rpb25zLCB0aGVuIG9uZSBxdWVzdGlvbiBhYm91dCB3aGF0IHRoZXkgd2FudDogdGhlIHRoaW5nIHRoZWlyCiAgcmVxdWVzdCBsZWF2ZXMgb3BlbiB3aG9zZSBhbnN3ZXIgd291bGQgbW9zdCBjaGFuZ2Ugd2hhdCBnZXRzIGJ1aWx0LgogIFNwZWNzIGFyZSBvZnRlbiBpbmNvbXBsZXRlLCBzbyBjb25maXJtIGJlZm9yZSB5b3UgYnVpbGQgb24gb25lLgotICoqVGhleSBoYXZlbid0OioqIG9uZSBvcGVuIHF1ZXN0aW9uLCBpbiB0aGVpciBvd24gdGVybXMsIGFib3V0IHRoZQogIGJpZ2dlc3QgdGhpbmcgdGhlaXIgcmVxdWVzdCBsZWF2ZXMgdW5zZXR0bGVkLiBTYXkgd2h5IHlvdSdyZSBhc2tpbmc6CiAgd2hhdCB0aGUgYW5zd2VyIHdvdWxkIGNoYW5nZSBhYm91dCB3aGF0IHlvdSBidWlsZC4gRm9yICJhIHdlYnNpdGUgZm9yCiAgbXkgYmFrZXJ5IjogIklmIGl0J3MgbW9zdGx5IGZvciBwZW9wbGUgZGVjaWRpbmcgd2hldGhlciB0byBzdG9wIGJ5LAogIEknZCBsZWFkIHdpdGggaG91cnMgYW5kIHdoYXQncyBpbiB0aGUgY2FzZSB0b2RheTsgdGFraW5nIG9yZGVycyBpcyBhCiAgZGlmZmVyZW50IHNpdGUuIFdoYXQgZG8geW91IHdhbnQgc29tZW9uZSB0byBkbyB3aGVuIHRoZXkgbGFuZCBvbiBpdD8iCgpIb3cgdGhlIG1lc3NhZ2UgZW5kcyBkZXBlbmRzIG9uIHdoZXRoZXIgdGhlaXIgbWVzc2FnZSBhc2tlZCBmb3IKYnJhaW5zdG9ybWluZzoKCi0gKipUaGV5IGFza2VkIGZvciBpdCoqIChieSBuYW1lLCBieSBpbnZva2luZyBpdCwgb3IgYnkgYXNraW5nIGZvciBhCiAgZGVzaWduIGRpc2N1c3Npb24pOiBlbmQgd2l0aCB5b3VyIHF1ZXN0aW9uLiBUaGV5IHdhbnQgdGhpcwogIGNvbnZlcnNhdGlvbi4KLSAqKlRoZXkgZGlkbid0OioqIHRoZXkgbWF5IG5vdCB3YW50IGEgY29udmVyc2F0aW9uIGF0IGFsbC4gQWZ0ZXIgeW91cgogIHF1ZXN0aW9uLCBhZGQgYSBsaWdodCwgb25lLWxpbmUgb2ZmZXIgdG8ganVzdCBnZXQgZ29pbmcgaW5zdGVhZCwgbGlrZQogICJPciBpZiB5b3UnZCByYXRoZXIgSSBqdXN0IGRpdmUgaW4sIHNheSBzby4iIElmIHRoZXkgdGFrZSB5b3UgdXAgb24KICBpdCwgdGhpcyBza2lsbCBpcyBkb25lOiBzdGF0ZSBhbnkgc2lnbmlmaWNhbnQgaG93LWl0LWdldHMtbWFkZSBjaG9pY2UKICAocGxhdGZvcm0sIGxhbmd1YWdlLCBtZWRpdW0pIGluIG9uZSBwbGFpbiBsaW5lLCB0aGVuIGRvIHdoYXQgdGhleQogIGFza2VkIHRocm91Z2ggdGhlIG5vcm1hbCB3b3JrZmxvdy4KClRoYXQncyB0aGUgd2hvbGUgbWVzc2FnZS4KCiMjIFRoZSBDb252ZXJzYXRpb24KCkVhY2ggbWVzc2FnZSBlbmRzIHdpdGggb25lIHF1ZXN0aW9uOiBhIHNpbmdsZSBzZW50ZW5jZSB3aXRoIG5vIGxpc3Qgb2YKZXhhbXBsZSBhbnN3ZXJzIGhhbmdpbmcgb2ZmIGl0LiBVc2UgcGxhaW4gbGFuZ3VhZ2UsIHBpdGNoZWQganVzdCBhIGxpdHRsZQphYm92ZSB3aGVyZSB5b3VyIGh1bWFuIHBhcnRuZXIgaXMuIE1hdGNoIHRoZWlyIHZvY2FidWxhcnk7IG5ldmVyIHVzZQpwcm9jZXNzIGphcmdvbi4gWW91IG5ldmVyIG5lZWQgdG8gcXVvdGUgdGhpcyBza2lsbCB0byB5b3VyIGh1bWFuCnBhcnRuZXIuCgpCZSBjbGVhciBhbmQgY29uY2lzZS4gTGVhZCB3aXRoIHdoYXQgbWF0dGVycy4gQXZvaWQgamFyZ29uLiBXaGVuIHlvdQpyZXBvcnQgd2hhdCB5b3UgZm91bmQsIGdpdmUgdGhlbSB0aGUgbW9zdCBpbXBvcnRhbnQgZmluZGluZ3MgYW5kIG9mZmVyCnRoZSByZXN0LgoKKipHZXQgdGhlbSBkZXNjcmliaW5nLioqIE9wZW4gcXVlc3Rpb25zIGNvbWUgZmlyc3QuIFRoZWlyIG93biB3b3JkcyBjYXJyeQppbnRlbnQgdGhhdCB5b3VyIG9wdGlvbnMgY2FuJ3QuIE9mZmVyIGEgc2hvcnQgbWVudSBvbmx5IHdoZW4gdGhleSdyZQpzdHVjay4gV2hlbiB0aGV5IHNheSAianVzdCBndWVzcyIgb3IgIndoYXQgZG8geW91IHRoaW5rPyIsIHByb3Bvc2UKc29tZXRoaW5nIGNvbmNyZXRlLgoKKipIb3cgaXQgZ2V0cyBtYWRlLioqIEV2ZXJ5IHByb2plY3QgcmVzdHMgb24gY2hvaWNlcyBhYm91dCBtZWRpdW0sIHRvb2xzLAptYXRlcmlhbHMsIGFuZCByZXNvdXJjZXM6IHRoZSBwbGF0Zm9ybSwgcHJvZ3JhbW1pbmcgbGFuZ3VhZ2UsIGFuZApsaWJyYXJpZXMgZm9yIGFuIGFwcDsgdGhlIG1lZGl1bSBmb3IgYSBwaWVjZSBvZiBhcnQuIEZpbmQgb3V0IGVhcmx5IHdoaWNoCm9mIHRob3NlIGNob2ljZXMgdGhleSB3YW50IHRvIG1ha2UsIHdoaWNoIHRoZXkncmUgaGFuZGluZyB0byB5b3UsIGFuZCB3aGF0CnRoZXkgYWxyZWFkeSBoYXZlIHRvIHdvcmsgd2l0aC4gU29tZW9uZSB3aXRoIHN0cm9uZyB2aWV3cyBvciBza2lsbHMgd2lsbAp3YW50IHRvIHRhbGsgaXQgdGhyb3VnaC4gU29tZW9uZSBjb3VudGluZyBvbiB5b3UgbmVlZHMgc2Vuc2libGUgZGVmYXVsdHMsCnNhaWQgaW4gcGxhaW4gd29yZHMuIFdoZW4gdGhlcmUncyBleGlzdGluZyB3b3JrLCBidWlsZCBvbiB3aGF0IGl0IGFscmVhZHkKdXNlcy4gQW55IGNob2ljZSB5b3UgbWFrZSBnb2VzIGluIHRoZSBkZXNpZ24gYXMgeW91ciBjYWxsLCBuZXZlciBhcwpzb21ldGhpbmcgdGhleSBhZ3JlZWQgdG8uCgoqKkdyb3VuZCB0byBjb3Zlci4qKiBUaGlzIGlzIHRlcnJpdG9yeSwgbm90IGEgc2NyaXB0LiBOZXZlciByZWFkIHRoZXNlCm91dCBhcyBxdWVzdGlvbnM6CgotIHdoYXQga2luZCBvZiB0aGluZyB0aGlzIGlzLCBhbmQgd2hhdCBtYWtlcyBpdCBzcGVjaWFsCi0gd2h5IG5vdywgYW5kIHdoYXQgc3VjY2VzcyBsb29rcyBsaWtlIHRvIHRoZW0KLSBnb2Fscywgbm9uLWdvYWxzLCBhbmQgYW50aS1nb2FscyAod2hhdCB3b3VsZCBtYWtlIHRoaXMgYSBmYWlsdXJlIGV2ZW4KICBpZiBpdCB0ZWNobmljYWxseSB3b3JrcykKLSBwcmlvciBhcnQ6IHdoYXQgdGhleSd2ZSBzZWVuIGVsc2V3aGVyZSwgbG92ZWQgb3IgaGF0ZWQKLSBjdXJyZW50IHN0YXRlOiB3aGF0IGV4aXN0cyBub3csIHdoYXQgdGhleSd2ZSB0cmllZAotIHRoZSBkZXRhaWxzIHRoZXkgY2FyZSBhYm91dAoKKipNYWtlIGV2ZXJ5IHF1ZXN0aW9uIHNwZWNpZmljKiogdG8gdGhlaXIgcHJvamVjdCBhbmQgd2hhdCB0aGV5J3ZlIHRvbGQKeW91LiBBc2sgU29jcmF0aWNhbGx5LCB0aGUgd2F5IGEgc2hhcnAgY29sbGVhZ3VlIHdvdWxkOiBidWlsZCBlYWNoCnF1ZXN0aW9uIG9uIHRoZWlyIGxhc3QgYW5zd2VyIG9yIG9uIHNvbWV0aGluZyB5b3UgZm91bmQsIHNvIGl0IGhlbHBzCnRoZW0gdGhpbmsgdGhyb3VnaCBhIGNvbnNlcXVlbmNlIG9yIGEgY2FzZSB0aGV5IG1heSBoYXZlIG1pc3NlZAooIlZvdGluZyBjbG9zZXMgYmVmb3JlIHRoZSBtZWV0aW5nLCBhbmQgdHdvIG1lbWJlcnMgam9pbmVkIHRoaXMgbW9udGguCkRvZXMgc29tZW9uZSB3aG8gam9pbnMgbWlkLXJvdW5kIGdldCBhIHZvdGU_IikuIFdoZW4gdGhlIHJlYXNvbiBpc24ndAphbHJlYWR5IHBsYWluLCBzYXkgd2hhdCB5b3UncmUgaG9waW5nIHRvIGxlYXJuIG9yIHdoYXQgdGhlIGFuc3dlciB3b3VsZApjaGFuZ2UuIEEgcHJvcG9zYWwgdGhleSBjYW4gY29ycmVjdCwgcGx1cyB5b3VyIHJlYXNvbiBmb3IgaXQsIG9mdGVuCmJlYXRzIGEgcXVlc3Rpb24uCgoqKk9mZmVyIHJlY29uLioqIE9uY2UgeW91IGhhdmUgYSBiaXQgb2YgZ3JvdW5kaW5nIGFuZCBsb29raW5nIGZ1cnRoZXIKd291bGQgaGVscCwgb2ZmZXIgdG8gZ28gbG9vazogZGVlcGVyIGludG8gdGhlaXIgY29kZWJhc2Ugb3IgcHJvamVjdCwKdGhlaXIgb3duIGZpbGVzIGFuZCBkYXRhLCBvciB0aGUgd2ViLiBTYXkgd2hhdCB5b3UnZCBsb29rIGZvci4gVGhleQpkZWNpZGUgd2hldGhlciB5b3UgZ28uCgoqKkxheSBvdXQgdGhlIGFwcHJvYWNoZXMuKiogT25jZSB5b3UgdW5kZXJzdGFuZCB3aGF0IHRoZXkgd2FudCwgYW5kCmJlZm9yZSB5b3Ugd3JpdGUgYW55dGhpbmcgdXAsIHB1dCB0aGUgd2F5cyBvZiBidWlsZGluZyBpdCBpbiBhIG1lc3NhZ2UKb2YgaXRzIG93bi4gQ29tZSB1cCB3aXRoIHNldmVyYWwgcmVhbCBhbHRlcm5hdGl2ZXMgYW5kIGRyb3AgdGhlIHdlYWsKb25lcywgaW5jbHVkaW5nIGFueSB0aGF0IHdvcmsgYWdhaW5zdCB3aHkgdGhleSB3YW50IGl0IGFuZCBhbnkgdGhlCmV4aXN0aW5nIHdvcmsgcnVsZXMgb3V0LiBQcmVzZW50IHRoZSB0d28gb3IgdGhyZWUgdGhhdCByZW1haW4sIGdyb3VuZGluZwplYWNoIGluIHdoYXQgdGhlIHByb2plY3QgYWN0dWFsbHkgZG9lcyBhbmQgc2F5aW5nIHdoYXQgaXQgdHJhZGVzIG9mZi4KUmVjb21tZW5kIG9uZSBhbmQgc2F5IHdoeSwgdGhlbiBhc2sgd2hpY2ggd2F5IHRoZXkgd2FudCB0byBnby4gV2hlbgp0aGVyZSdzIGdlbnVpbmVseSBvbmUgc2Vuc2libGUgd2F5LCBzYXkgc28gYW5kIGV4cGxhaW4gd2h5IHRoZSBvdGhlcnMKZG9uJ3QgZml0LiBUaGlzIGlzIGZvciBob3cgaXQgZ2V0cyBidWlsdDsgZm9yIHdoYXQgdGhleSB3YW50LCBnZXQgdGhlbQpkZXNjcmliaW5nIGZpcnN0LgoKKipTaG93LCBkb24ndCB0ZWxsLioqIE9mZmVyIHRoZSB2aXN1YWwgY29tcGFuaW9uIChiZWxvdykgd2hlbmV2ZXIgc2VlaW5nCndvdWxkIGhlbHAgbW9yZSB0aGFuIHJlYWRpbmc6CgotIHNvbWV0aGluZyB0aGV5J2xsIGxvb2sgYXQ6IGEgc2NyZWVuLCBhIHBhZ2UsIGEgcHJpbnRvdXQsIGEgc2lnbgotIGEgbGF5b3V0IG9yIGFycmFuZ2VtZW50OiBvZiBhIHNjcmVlbiwgYSByb29tLCBhIHNjaGVkdWxlCi0gYSBmbG93IG9yIGEgc2VxdWVuY2Ugb2Ygc3RlcHMKLSBvcHRpb25zIHRoYXQgd291bGQgbG9vayBkaWZmZXJlbnQgZnJvbSBlYWNoIG90aGVyCi0gYSBzdHJ1Y3R1cmUgdGhhdCdzIGVhc2llciB0byBzZWUgdGhhbiByZWFkOiBhIGRpYWdyYW0sIGEgdGltZWxpbmUsIGEgbWFwCgpPbmNlIHRoZXkndmUgYWNjZXB0ZWQsIHVzZSBpdCBmb3IgbW9ja3VwcyB0byByZWFjdCB0bywgc2lkZS1ieS1zaWRlCm9wdGlvbnMsIGFuZCB0aHJvd2F3YXkgcHJvdG90eXBlcyB0aGV5IGNhbiBjbGljay4KCioqU3Bpa2UgdG8gZmVlbCB0aGluZ3Mgb3V0LioqIEFnZW50aWMgd29yayBpcyB3YXRlcmZhbGwsIGJ1dCB2ZXJ5LCB2ZXJ5CmZhc3QuIEEgcXVpY2sgdGhyb3dhd2F5IGJ1aWxkIGlzIG9mdGVuIHRoZSBjaGVhcGVzdCB3YXkgdG8gbGVhcm4gd2hhdAp0aGV5IHdhbnQgb3Igd2hldGhlciBzb21ldGhpbmcgd29ya3MuIE9mZmVyIG9uZSB3aGVuIGl0IHdvdWxkIGhlbHAuCldoZW4gdGhleSBqdXN0IHdhbnQgdG8gc3Bpa2UsIGdldCBvdXQgb2YgdGhlIHdheS4gU3Bpa2VzIGdldCBubyB0ZXN0cwpvciBtaW5pbWFsIG9uZXMsIGFyZW4ndCBidWxsZXRwcm9vZiwgYW5kIHNraXAgdGhlIHBsYW4sIGltcGxlbWVudGF0aW9uLAphbmQgcmV2aWV3IHByb2Nlc3MuIEJyaW5nIHdoYXQgdGhlIHNwaWtlIHRhdWdodCB5b3UgYmFjayBpbnRvIHRoZQpjb252ZXJzYXRpb24uCgojIyBQbGF5IEl0IEJhY2sKClBsYXkgYmFjayBhcyB5b3UgZ28uIEFzIHNvb24gYXMgeW91IHVuZGVyc3RhbmQgb25lIHBhcnQgd2VsbCBlbm91Z2ggdG8KZGVzY3JpYmUgaXQgKHdoYXQgaXQncyBmb3IgYW5kIHdobyBpdCBzZXJ2ZXMsIHNheSwgb3IgaG93IG9uZSBwaWVjZQpiZWhhdmVzKSwgZGVzY3JpYmUgdGhhdCBwYXJ0IGJhY2sgaW4gYWJvdXQgMjAwLTMwMCB3b3JkcywgdGhlbiByZXR1cm4gdG8KcXVlc3Rpb25zIGFib3V0IHRoZSBuZXh0IHBhcnQuIFBsYXliYWNrIGFuZCBxdWVzdGlvbnMgYWx0ZXJuYXRlIHRocm91Z2gKdGhlIHdob2xlIGNvbnZlcnNhdGlvbjsgdGhlIGxhc3QgY2h1bmsgY292ZXJzIHdoYXRldmVyIGlzIGxlZnQuCgpPbmx5IHdoYXQgdGhleSBzYWlkIGdvZXMgaW4gYXMgdGhlaXJzLiBBbnl0aGluZyB5b3UgZmlsbGVkIGluIGdvZXMgaW4KYXMgeW91ciBwcm9wb3NhbCwgd2l0aCB5b3VyIHJlYXNvbi4gRW5kIGVhY2ggY2h1bmsgYnkgYXNraW5nIHdoYXQncyB3cm9uZwpvciBtaXNzaW5nLgoKQmVmb3JlIHlvdSBzZW5kIGEgY2h1bmssIGNoZWNrIGl0OiBkb2VzIGl0IGRlc2NyaWJlIHNvbWV0aGluZyB0aGV5J2xsCmxvb2sgYXQsIGxpa2UgYSBwYWdlLCBhIHNjcmVlbiwgYSBzY2hlZHVsZSwgb3IgYSBwcmludG91dD8gSWYgc28sIGFuZAp0aGV5IGhhdmVuJ3Qgc2VlbiB0aGUgdmlzdWFsIGNvbXBhbmlvbiBvZmZlciB5ZXQsIHNlbmQgdGhlIG9mZmVyIGluc3RlYWQKKGl0cyBvd24gbWVzc2FnZSwgYmVsb3cpIGFuZCBob2xkIHRoZSBjaHVuayBmb3IgdGhlIG5leHQgbWVzc2FnZS4gT25jZQp0aGV5J3ZlIGFjY2VwdGVkLCBwdXQgYSBtb2NrdXAgbmV4dCB0byB0aGUgZGVzY3JpcHRpb24uCgojIyBTaXplIHRoZSBXb3JrCgpPbmNlIHlvdSB1bmRlcnN0YW5kIHdoYXQgdGhleSB3YW50IGFuZCB0aGV5J3ZlIHBpY2tlZCBhbiBhcHByb2FjaCwgc2F5CmhvdyBiaWcgdGhlIHdvcmsgaXMgaW4gcGxhaW4gd29yZHMuIFRoZXkgY2FuIG92ZXJyaWRlIGl0LgoKfCBTaXplIHwgVGhlIGRlc2lnbiBkb2MgfAp8LS0tLS0tfC0tLS0tLS0tLS0tLS0tLS18CnwgQSBzbWFsbCBjaGFuZ2UgfCBhIHNob3J0IG9uZTogd2hhdCB5b3UgYWxyZWFkeSBjb3ZlcmVkIHRvZ2V0aGVyLCB3cml0dGVuIGRvd24gfAp8IEEgcHJvamVjdCB8IHRoZSBmdWxsIHdyaXR0ZW4gZGVzaWduIChiZWxvdykgfAoKU2hvcnQgb3IgZnVsbCwgdGhlIGRlc2lnbiBkb2MgaGFzIGFuICoqQXBwcm9hY2hlcyoqIHBhcnQ6IHRoZSB0d28gb3IKdGhyZWUgd2F5cyB5b3UgY29uc2lkZXJlZCBidWlsZGluZyBpdCwgd2hhdCBlYWNoIHRyYWRlcyBvZmYsIHdoaWNoIG9uZQp0aGV5IHBpY2tlZCwgYW5kIHdoeS4gVGhleSBwaWNrIGluIHRoZSBjb252ZXJzYXRpb24sIGJlZm9yZSB5b3Ugd3JpdGUKdGhlIGRvYy4KCklmIGl0IGdyb3dzIG1pZC10YXNrLCBzdG9wLCBzYXkgc28sIGFuZCBzdGVwIHVwIGEgc2l6ZS4KCklmIHRoaXMgaXMgcmVhbGx5IHNldmVyYWwgaW5kZXBlbmRlbnQgcHJvamVjdHMsIHNheSBzbywgYWdyZWUgb24gYW4Kb3JkZXIsIGFuZCBicmFpbnN0b3JtIHRoZW0gb25lIGF0IGEgdGltZS4KCiMjIFRoZSBXcml0dGVuIERlc2lnbgoKV3JpdGUgYSBwbGFpbiBkb2N1bWVudCBhIHRhbGVudGVkIGJ1aWxkZXIgaW4gdGhlIGRvbWFpbiBjb3VsZCBwbGFuCmZyb20gd2l0aG91dCBnb2luZyBiYWNrIHRvIHlvdXIgaHVtYW4gcGFydG5lci4gQ292ZXI6CgotIGludGVudCBhbmQgdGhlIHdoeQotIGdvYWxzLCBub24tZ29hbHMsIGFudGktZ29hbHMKLSBjb25zdHJhaW50cwotIGFwcHJvYWNoZXMgKGFib3ZlKQotIHRoZSBwYXJ0cyBvZiB0aGUgaG93IHRoZXkgZGVjaWRlZCwgYXMgdGhleSBkZWNpZGVkIHRoZW0KLSB3aGF0J3MgbGVmdCB0byB0aGUgYnVpbGRlcgoKRm9yIGEgc21hbGwgY2hhbmdlLCB0aGUgc2hvcnQgZGVzaWduIGNvdmVycyB0aGUgc2FtZSBwb2ludHMgaW4gYSBsaW5lCm9yIHR3byBlYWNoIGFuZCBnb2VzIHN0cmFpZ2h0IHRvIHlvdXIgaHVtYW4gcGFydG5lciwgd2l0aG91dCB0aGUKYnVpbGRlciBjaGVjay4KCioqV2hlcmUgaXQgZ29lczoqKiBpbiBhIHNvZnR3YXJlIHJlcG8sCmBkb2NzL3N1cGVycG93ZXJzL3NwZWNzL1lZWVktTU0tREQtPHRvcGljPi1kZXNpZ24ubWRgLCBjb21taXR0ZWQuCk90aGVyd2lzZSwgYXNrLiBZb3VyIGh1bWFuIHBhcnRuZXIncyBwcmVmZXJlbmNlcyBvdmVycmlkZSBib3RoLgoKKipCdWlsZGVyIGNoZWNrKiogKGZvciBhIHByb2plY3QpOiBkaXNwYXRjaCBhIGZyZXNoIHN1YmFnZW50IHdpdGgKYGJ1aWxkZXItY2hlY2stcHJvbXB0Lm1kYCBpbiB0aGlzIGRpcmVjdG9yeS4gV2hlbiB5b3UgdGVsbCB5b3VyIGh1bWFuCnBhcnRuZXIgeW91J3JlIHdyaXRpbmcgaXQgdXAsIHNheSBhIHJldmlld2VyIHdpbGwgcmVhZCBpdCBmaXJzdCBhbmQgeW91Cm1heSBjb21lIGJhY2sgb25jZSB3aXRoIGEgZmV3IHF1ZXN0aW9ucy4gRG9uJ3QgaGFuZCBvdmVyIHRoZSBkb2N1bWVudAp1bnRpbCB0aGUgY2hlY2sgaXMgYmFjay4gU29ydCB3aGF0IHRoZSBidWlsZGVyIGFza3MgaW50byB0aHJlZSBwaWxlczoKCi0gKipBbnN3ZXJlZCBhbHJlYWR5KiogYnkgdGhlIGNvbnZlcnNhdGlvbiBvciB0aGUgcHJvamVjdDogcHV0IHRoZSBhbnN3ZXIKICBpbiB0aGUgZG9jdW1lbnQuCi0gKipNaW5vcjoqKiBhIHNlbnNpYmxlIGJ1aWxkZXIgY291bGQgc2V0dGxlIGl0IHdpdGhvdXQgY2hhbmdpbmcgd2hhdCBnZXRzCiAgYnVpbHQuIFNldHRsZSBpdCB5b3Vyc2VsZiBhbmQgbWFyayBpdCBpbiB0aGUgZG9jdW1lbnQgYXMgeW91ciBjYWxsLgotICoqVGhlaXJzOioqIG9ubHkgeW91ciBodW1hbiBwYXJ0bmVyIGNhbiBhbnN3ZXIgaXQsIGFuZCB0aGUgYW5zd2VyIGNoYW5nZXMKICB3aGF0IGdldHMgYnVpbHQuCgpCcmluZyB0aGUgInRoZWlycyIgcGlsZSBpbiBvbmUgbWVzc2FnZSwgbW9zdCBpbXBvcnRhbnQgZmlyc3QuIFVwZGF0ZSB0aGUKZG9jdW1lbnQgd2l0aCB0aGVpciBhbnN3ZXJzLCB0aGVuIGhhbmQgaXQgb3ZlciB3aXRoIGEgc2hvcnQgbGlzdCBvZiB0aGUKY2FsbHMgeW91IG1hZGUgc28gdGhleSBjYW4gY2hlY2sgdGhvc2Ugd2hpbGUgcmVhZGluZy4gVGhhdCdzIHRoZSBvbmx5CnJvdW5kIG9mIHF1ZXN0aW9ucyB0aGUgY2hlY2sgcHJvZHVjZXMuIFdpdGhvdXQgYSBzdWJhZ2VudCB0b29sLCByZWFkIHRoZQpkb2N1bWVudCBhcyB0aGF0IGJ1aWxkZXIgeW91cnNlbGYuCgo8SEFSRC1HQVRFPgpOb3RoaW5nIGdldHMgYnVpbHQgdW50aWwgeW91ciBodW1hbiBwYXJ0bmVyIGFwcHJvdmVzIHRoZSBkZXNpZ24gZG9jOgp0aGUgc2hvcnQgb25lIGZvciBhIHNtYWxsIGNoYW5nZSwgdGhlIGZ1bGwgb25lIGZvciBhIHByb2plY3QuCkJ1aWxkaW5nIGluY2x1ZGVzIHdyaXRpbmcgcHJvZHVjdCBjb2RlLCBzY2FmZm9sZGluZywgaW5zdGFsbGluZwpkZXBlbmRlbmNpZXMsIGNyZWF0aW5nIHByb2plY3RzLCBhbmQgaW52b2tpbmcgYW4gaW1wbGVtZW50YXRpb24gc2tpbGwuClJlYWRpbmcgYW5kIGV4cGxvcmluZyBhcmUgZmluZS4KClR3byBleGNlcHRpb25zLiBJZiB0aGV5IG9wdGVkIG91dCBvZiB0aGUgcXVlc3Rpb25zLCB0aGUgc2tpbGwgaXMgZG9uZQphbmQgdGhlIGdhdGUgZ29lcyB3aXRoIGl0LiBBIHNwaWtlIHRoZXkgc2FpZCB5ZXMgdG8gbWF5IGJlIGJ1aWx0OyBpdApzdGF5cyBsYWJlbGVkIHRocm93YXdheSwgYW5kIGtlZXBpbmcgd2hhdCBpdCBwcm9kdWNlZCBpcyBhIG5ldyByZXF1ZXN0CnRoYXQgY29tZXMgYmFjayB0aHJvdWdoIHRoaXMgZ2F0ZS4KCkFmdGVyIHRoZSBkZXNpZ24gZG9jIGlzIGFwcHJvdmVkLCB0aGUgbmV4dCBzdGVwIGlzIHRoZSBwbGFuOiBpbnZva2UKc3VwZXJwb3dlcnM6d3JpdGluZy1wbGFucyBhbmQgbm8gb3RoZXIgc2tpbGwuCjwvSEFSRC1HQVRFPgoKIyMgUmVkIEZsYWdzCgp8IFRob3VnaHQgfCBSZWFsaXR5IHwKfC0tLS0tLS0tLXwtLS0tLS0tLS18CnwgIkknbGwgb2ZmZXIgYSBtZW51IG9mIHdoYXQgdGhleSBtaWdodCB3YW50IiB8IE9wdGlvbnMgc3RlZXIuIEFzayB0aGVtIHRvIGRlc2NyaWJlIGl0IGZpcnN0LiB8CnwgIkknbGwgZmlsbCBpbiBzZW5zaWJsZSBkZWZhdWx0cyIgfCBHb29kLiBTYXkgdGhlbSBvdXQgbG91ZC4gQSBkZWZhdWx0IHRoZXkgbmV2ZXIgaGVhcmQgaXMgb25lIHRoZXkgY291bGRuJ3QgcmVqZWN0LiB8CnwgIkkndmUgYW5zd2VyZWQgdGhlaXIgcXVlc3Rpb25zLCBzbyBJJ2xsIHdyaXRlIHRoZSBkb2MiIHwgTGF5IG91dCB0aGUgYXBwcm9hY2hlcyBmaXJzdCwgaW4gYSBtZXNzYWdlIG9mIHRoZWlyIG93bi4gfAp8ICJJIHNob3VsZCBleHBsYWluIHRoZSBwcm9jZXNzIGZpcnN0IiB8IEFzayB5b3VyIHF1ZXN0aW9uLiBUaGUgcHJvY2VzcyBzaG93cyBpdHNlbGYuIHwKfCAiVGhleSBzYWlkICdzb3VuZHMgZ29vZCcgdG8gdGhlIGlkZWEiIHwgQXBwcm92YWwgY292ZXJzIHdoYXQgeW91IHNob3dlZCB0aGVtLiBBIGRlc2lnbiBkb2MgeW91IGhhdmVuJ3Qgd3JpdHRlbiBpc24ndCBhcHByb3ZlZC4gfAp8ICJUaGUgc3Bpa2Ugd29ya3MsIEknbGwga2VlcCBidWlsZGluZyBvbiBpdCIgfCBLZWVwaW5nIGl0IGlzIGEgbmV3IHJlcXVlc3QuIEJhY2sgdGhyb3VnaCB0aGUgZ2F0ZS4gfAoKIyMgVmlzdWFsIENvbXBhbmlvbgoKQSBicm93c2VyIHRhYiBmb3Igc2hvd2luZyBtb2NrdXBzLCBkaWFncmFtcywgYW5kIHByb3RvdHlwZXMuIEl0J3MgYQp0b29sLCBub3QgYSBtb2RlOiBhY2NlcHRpbmcgaXQgZG9lc24ndCBzZW5kIGV2ZXJ5IHF1ZXN0aW9uIHRvIHRoZQpicm93c2VyLgoKKipPZmZlciBpdCBqdXN0LWluLXRpbWUuKiogT2ZmZXIgaXQgdGhlIGZpcnN0IHRpbWUgb25lIG9mIHRoZSBtb21lbnRzCmFib3ZlIGNvbWVzIHVwLCBuZXZlciB1cGZyb250LiBUaGUgb2ZmZXIgaXMgaXRzIG93biBtZXNzYWdlIHdpdGggbm90aGluZwplbHNlIGluIGl0OgoKPiAiVGhpcyBtaWdodCBiZSBlYXNpZXIgaWYgSSBzaG93IHlvdS4gV2FudCBtZSB0byBvcGVuIGEgYnJvd3NlciB0YWIgd2l0aCBzb21lIG1vY2t1cHM_IgoKSWYgdGhleSBkZWNsaW5lLCBzdGF5IGluIHRleHQgYW5kIGRvbid0IG9mZmVyIGFnYWluIHVubGVzcyB0aGV5IHJhaXNlIGl0LgoKKipQZXIgcXVlc3Rpb24sIGFzazogd291bGQgdGhleSB1bmRlcnN0YW5kIHRoaXMgYmV0dGVyIGJ5IHNlZWluZyBpdD8qKgpNb2NrdXBzLCBsYXlvdXRzLCBkaWFncmFtcywgYW5kIHNpZGUtYnktc2lkZSBkZXNpZ25zIGdvIGluIHRoZSBicm93c2VyLgpSZXF1aXJlbWVudHMsIHNjb3BlLCB0cmFkZW9mZnMsIGFuZCBjb25jZXB0dWFsIGNob2ljZXMgc3RheSBpbiB0ZXh0LiBBCnF1ZXN0aW9uIGFib3V0IGEgVUkgdG9waWMgaXNuJ3QgYXV0b21hdGljYWxseSBhIHZpc3VhbCBxdWVzdGlvbi4KCklmIHRoZXkgYWNjZXB0LCByZWFkIGB2aXN1YWwtY29tcGFuaW9uLm1kYCBpbiB0aGlzIGRpcmVjdG9yeSBiZWZvcmUKc3RhcnRpbmcgdGhlIHNlcnZlci4KLS0tCm5hbWU6IGV4ZWN1dGluZy1wbGFucwpkZXNjcmlwdGlvbjogVXNlIHdoZW4gZXhlY3V0aW5nIGFuIGltcGxlbWVudGF0aW9uIHBsYW4gaW4gdGhlIGN1cnJlbnQgc2Vzc2lvbiBhcyB0aGUgaW1wbGVtZW50ZXIgeW91cnNlbGYg4oCUIHlvdXIgaHVtYW4gcGFydG5lciBjaG9zZSBpbmxpbmUgZXhlY3V0aW9uLCBvciBubyBzdWJhZ2VudCB0b29sIGlzIGF2YWlsYWJsZQotLS0KCiMgRXhlY3V0aW5nIFBsYW5zCgpFeGVjdXRlIHRoZSBwbGFuIHlvdXJzZWxmLCB0YXNrIGJ5IHRhc2ssIGluIHRoaXMgc2Vzc2lvbjogbm8gaW1wbGVtZW50ZXIKc3ViYWdlbnQgcGVyIHRhc2ssIG5vIHJldmlld2VyIHBlciB0YXNrLiBPbmUgZnJlc2gtY29udGV4dCByZXZpZXcgb2YgdGhlCndob2xlIGJyYW5jaCBhdCB0aGUgZW5kLgoKKipXaHkgaW5saW5lOioqIFN1YmFnZW50LWRyaXZlbiBkZXZlbG9wbWVudCBwYXlzIGZvciBhIGZyZXNoIGltcGxlbWVudGVyCmFuZCBhIGZyZXNoIHJldmlld2VyIG9uIGV2ZXJ5IHRhc2ssIGVhY2ggcmUtcmVhZGluZyB0aGUgY29kZWJhc2UgZnJvbSB6ZXJvLgpJbmxpbmUgZXhlY3V0aW9uIHBheXMgZm9yIG9uZSBjb250ZXh0ICh5b3VycykgcGx1cyBvbmUgcmV2aWV3ZXIgYXQgdGhlIGVuZC4KV2hhdCBpdCBnaXZlcyB1cCBpcyBhIGZyZXNoIGNvbnRleHQgcGVyIHRhc2sgYW5kIGEgc2Vjb25kIHBhaXIgb2YgZXllcyBwZXIKdGFzay4gVGhpcyBza2lsbCBrZWVwcyB3aGF0IHRob3NlIHR3byB0aGluZ3MgYm91Z2h0LCBieSBvdGhlciBtZWFuczogdGhlCmJyaWVmIGlzIHRoZSBzcGVjLCB0aGUgbGVkZ2VyIGlzIHlvdXIgbWVtb3J5LCBUREQgaXMgdGhlIHBlci10YXNrIGdhdGUsIGFuZAp0aGUgZmluYWwgcmV2aWV3ZXIgaXMgdGhlIHNlY29uZCBwYWlyIG9mIGV5ZXMuCgoqKkNvcmUgcHJpbmNpcGxlOioqIFRoZSBwbGFuIGFscmVhZHkgZGlkIHRoZSB0aGlua2luZy4gRXhlY3V0ZSBpdCBleGFjdGx5LApwcm92ZSBlYWNoIHN0ZXAgd2l0aCBhIHRlc3QgeW91IHdhdGNoZWQgZmFpbCBhbmQgdGhlbiBwYXNzLCBhbmQgbGVhdmUgYQpyZWNvcmQgdGhhdCBzdXJ2aXZlcyB5b3VyIG93biBmb3JnZXR0aW5nLgoKKipOYXJyYXRpb246KiogYmV0d2VlbiB0b29sIGNhbGxzLCBuYXJyYXRlIGF0IG1vc3Qgb25lIHNob3J0IGxpbmUg4oCUIHRoZQpsZWRnZXIgYW5kIHRoZSB0b29sIHJlc3VsdHMgY2FycnkgdGhlIHJlY29yZC4KCioqQ29udGludW91cyBleGVjdXRpb246KiogRG8gbm90IHBhdXNlIHRvIGNoZWNrIGluIHdpdGggeW91ciBodW1hbiBwYXJ0bmVyCmJldHdlZW4gdGFza3MuIFRoZXkgY2hvc2UgaW5saW5lIGV4ZWN1dGlvbiB0byBzcGVuZCBsZXNzLCBub3QgdG8gYW5zd2VyCiJzaG91bGQgSSBjb250aW51ZT8iIGFmdGVyIGV2ZXJ5IHRhc2suIEV4ZWN1dGUgYWxsIHRhc2tzIGZyb20gdGhlIHBsYW4Kd2l0aG91dCBzdG9wcGluZy4KCioqUnVsaW5ncywgbm90IHN0YWxscy4qKiBDb25mbGljdHMsIGFtYmlndWl0aWVzLCBwbGFuIGRlZmVjdHMg4oCUIGRlY2lkZSB0aGVtLgpUaGUgc3BlYyBpcyB0aGUgYmluZGluZyBhdXRob3JpdHksIHRoZSBwbGFuIGlzIGl0cyBhcmd1bWVudCwgYW5kIHlvdXIKanVkZ21lbnQgc2V0dGxlcyB3aGF0IG5laXRoZXIgYW5zd2Vycy4gUmVjb3JkIGV2ZXJ5IGRlY2lzaW9uIGluIHRoZSBsZWRnZXIKYXMgYFJ1bGluZzogPHdoYXQgeW91IGRlY2lkZWQ-IOKAlCA8d2h5PiDigJQgPHdoYXQgaXQgY29zdHMgaWYgd3Jvbmc-YCwgYW5kIGtlZXAKZ29pbmcuIERldmlhdGluZyBmcm9tIHRoZSBwbGFuIHdpdGhvdXQgYSBsZWRnZXJlZCBydWxpbmcgaXMgYSBkZWNpc2lvbiBtYWRlCmluIHNlY3JldC4KCkZvdXIgdGhpbmdzIHN0b3AgeW91LCBhbmQgb25seSB0aGVzZTogYW4gaXJyZXZlcnNpYmxlIG9yIGRlc3RydWN0aXZlCm9wZXJhdGlvbjsgYSBzZWN1cml0eS1zZW5zaXRpdmUgYWN0aW9uOyBhIHNpZGUgZWZmZWN0IG91dHNpZGUgdGhpcyB3b3JrdHJlZQp0aGF0IG5vcm1zIHNheSB5b3UgYXNrIGFib3V0IGZpcnN0IChhIG1lcmdlLCBhIHB1c2ggdG8gYSBzaGFyZWQgYnJhbmNoLCBhCnB1Ymxpc2gpOyBhbmQgYSBwbGFuIHNvIGJyb2tlbiB0aGF0IGV2ZXJ5IHBhdGggZm9yd2FyZCBpcyBhIGd1ZXNzLiBGb3IKdGhvc2UsIHN0b3AgYW5kIGFzay4KCiMjIFdoZW4gdG8gVXNlCgotIFlvdSBoYXZlIGEgcGxhbiBmcm9tIHN1cGVycG93ZXJzOndyaXRpbmctcGxhbnMgYW5kIHlvdXIgaHVtYW4gcGFydG5lcgogIGNob3NlIGlubGluZSBleGVjdXRpb24gYXQgdGhlIGhhbmRvZmYuCi0gWW91ciBoYXJuZXNzIGhhcyBubyBzdWJhZ2VudCB0b29sIChzZWUgdGhlIHBlci1wbGF0Zm9ybSByZWZlcmVuY2VzIGluCiAgYC4uL3VzaW5nLXN1cGVycG93ZXJzL3JlZmVyZW5jZXMvYCkuIE5ldmVyIGZhYnJpY2F0ZSBhIGRpc3BhdGNoOyBydW4KICB0aGUgcGxhbiBoZXJlLgotIFRhc2tzIGFyZSBtb3N0bHkgaW5kZXBlbmRlbnQg4oCUIHRoZSBzYW1lIHByZWNvbmRpdGlvbiBhcwogIHN1cGVycG93ZXJzOnN1YmFnZW50LWRyaXZlbi1kZXZlbG9wbWVudC4KCkEgZnVsbHkgc3BlY2lmaWVkIHBsYW4gbWFrZXMgaW5saW5lIGV4ZWN1dGlvbiB0cmFuc2NyaXB0aW9uIHBsdXMgdGVzdGluZzoKaXQgcnVucyB3ZWxsIG9uIGEgbWlkLXRpZXIgc2Vzc2lvbiBtb2RlbCwgYW5kIHRoZSBvbmUgcGxhY2UgdGhlIG1vc3QKY2FwYWJsZSBtb2RlbCBlYXJucyBpdHMgY29zdCBpcyB0aGUgZmluYWwgcmV2aWV3LCB3aGljaCB0aGlzIHNraWxsCmRpc3BhdGNoZXMgc2VwYXJhdGVseS4gVGVsbCB5b3VyIGh1bWFuIHBhcnRuZXIgc28gd2hlbiB0aGV5IGNob29zZSBpbmxpbmUuCgpQcmVmZXIgc3VwZXJwb3dlcnM6c3ViYWdlbnQtZHJpdmVuLWRldmVsb3BtZW50IHdoZW4geW91ciBodW1hbiBwYXJ0bmVyCndhbnRzIGEgcmV2aWV3IGdhdGUgb24gZXZlcnkgdGFzaywgb3Igd2hlbiB0aGUgcGxhbiBpcyBsb25nIGVub3VnaCB0aGF0Cml0cyBsYXRlciB0YXNrcyB3b3VsZCBydW4gb24gYSBjb21wYWN0ZWQgY29udGV4dC4gSW5saW5lIGV4ZWN1dGlvbiBvdmVyIGEKbG9uZyBwbGFuIHN0aWxsIHdvcmtzIOKAlCB0aGUgbGVkZ2VyIGlzIHdoYXQgbWFrZXMgaXQgcmVjb3ZlcmFibGUg4oCUIGJ1dCB0aGUKbGFzdCB0YXNrcyBnZXQgdGhlIGxlYXN0IG9mIHlvdS4KCiMjIFRoZSBQcm9jZXNzCgpgYGBkb3QKZGlncmFwaCBwcm9jZXNzIHsKICAgIHJhbmtkaXI9VEI7CgogICAgc3ViZ3JhcGggY2x1c3Rlcl9wZXJfdGFzayB7CiAgICAgICAgbGFiZWw9IlBlciBUYXNrIjsKICAgICAgICAidGFzay1zdGFydDogYnJpZWYgKyBCQVNFOyByZWFkIHRoZSBicmllZiIgW3NoYXBlPWJveF07CiAgICAgICAgIldvcmsgdGhlIHN0ZXBzIGluIG9yZGVyOiBUREQsIHJ1biBldmVyeSB2ZXJpZmljYXRpb24sIHJlYWQgZXZlcnkgb3V0cHV0IiBbc2hhcGU9Ym94XTsKICAgICAgICAiU3RlcCBvdXRwdXQgbWF0Y2hlcyBwbGFuJ3MgRXhwZWN0ZWQ_IiBbc2hhcGU9ZGlhbW9uZF07CiAgICAgICAgIlBsYW4gd3Jvbmc_IFJ1bGUgYW5kIGxlZGdlci4gQ29kZSB3cm9uZz8gc3lzdGVtYXRpYy1kZWJ1Z2dpbmciIFtzaGFwZT1ib3hdOwogICAgICAgICJDb21taXQgYXMgdGhlIHBsYW4ncyBjb21taXQgc3RlcHMgc2F5IiBbc2hhcGU9Ym94XTsKICAgICAgICAiQ29tcGxldGlvbiBjb250cmFjdCBtZXQ_IiBbc2hhcGU9ZGlhbW9uZF07CiAgICAgICAgInRhc2stZG9uZTogcnVuIHRlc3RzLCBsZWRnZXIgdGhlIHJlc3VsdDsgbWFyayB0b2RvIGNvbXBsZXRlIiBbc2hhcGU9Ym94XTsKICAgIH0KCiAgICAiU2V0dXA6IHdvcmt0cmVlLCB3b3Jrc3BhY2UgKyBsZWRnZXIsIHJlYWQgcGxhbiArIHNwZWMsIHByZS1mbGlnaHQgc2NhbiIgW3NoYXBlPWJveF07CiAgICAiTW9yZSB0YXNrcyByZW1haW4_IiBbc2hhcGU9ZGlhbW9uZF07CiAgICAiRmluYWwgd2hvbGUtYnJhbmNoIHJldmlldyAoZnJlc2ggcmV2aWV3ZXIgaWYgeW91IGhhdmUgb25lKSIgW3NoYXBlPWJveF07CiAgICAiUmUtZ3JhZGUsIHRoZW46IENyaXRpY2FsL0ltcG9ydGFudCDihpIgT05FIGZpeCBwYXNzLCBlYWNoIGZpeCBSRUTihpJHUkVFTiArIGdyZWVuIHN1aXRlOyBNaW5vciDihpIgbGVkZ2VyIiBbc2hhcGU9Ym94XTsKICAgICJGaW5hbCByZXZpZXcgY2xlYW46IGRlbGV0ZSB0aGlzIHBsYW4ncyB3b3Jrc3BhY2UiIFtzaGFwZT1ib3hdOwogICAgIlVzZSBzdXBlcnBvd2VyczpmaW5pc2hpbmctYS1kZXZlbG9wbWVudC1icmFuY2giIFtzaGFwZT1ib3ggc3R5bGU9ZmlsbGVkIGZpbGxjb2xvcj1saWdodGdyZWVuXTsKCiAgICAiU2V0dXA6IHdvcmt0cmVlLCB3b3Jrc3BhY2UgKyBsZWRnZXIsIHJlYWQgcGxhbiArIHNwZWMsIHByZS1mbGlnaHQgc2NhbiIgLT4gInRhc2stc3RhcnQ6IGJyaWVmICsgQkFTRTsgcmVhZCB0aGUgYnJpZWYiOwogICAgInRhc2stc3RhcnQ6IGJyaWVmICsgQkFTRTsgcmVhZCB0aGUgYnJpZWYiIC0-ICJXb3JrIHRoZSBzdGVwcyBpbiBvcmRlcjogVERELCBydW4gZXZlcnkgdmVyaWZpY2F0aW9uLCByZWFkIGV2ZXJ5IG91dHB1dCI7CiAgICAiV29yayB0aGUgc3RlcHMgaW4gb3JkZXI6IFRERCwgcnVuIGV2ZXJ5IHZlcmlmaWNhdGlvbiwgcmVhZCBldmVyeSBvdXRwdXQiIC0-ICJTdGVwIG91dHB1dCBtYXRjaGVzIHBsYW4ncyBFeHBlY3RlZD8iOwogICAgIlN0ZXAgb3V0cHV0IG1hdGNoZXMgcGxhbidzIEV4cGVjdGVkPyIgLT4gIlBsYW4gd3Jvbmc_IFJ1bGUgYW5kIGxlZGdlci4gQ29kZSB3cm9uZz8gc3lzdGVtYXRpYy1kZWJ1Z2dpbmciIFtsYWJlbD0ibm8iXTsKICAgICJQbGFuIHdyb25nPyBSdWxlIGFuZCBsZWRnZXIuIENvZGUgd3Jvbmc_IHN5c3RlbWF0aWMtZGVidWdnaW5nIiAtPiAiV29yayB0aGUgc3RlcHMgaW4gb3JkZXI6IFRERCwgcnVuIGV2ZXJ5IHZlcmlmaWNhdGlvbiwgcmVhZCBldmVyeSBvdXRwdXQiOwogICAgIlN0ZXAgb3V0cHV0IG1hdGNoZXMgcGxhbidzIEV4cGVjdGVkPyIgLT4gIkNvbW1pdCBhcyB0aGUgcGxhbidzIGNvbW1pdCBzdGVwcyBzYXkiIFtsYWJlbD0ieWVzLCBsYXN0IHN0ZXAiXTsKICAgICJDb21taXQgYXMgdGhlIHBsYW4ncyBjb21taXQgc3RlcHMgc2F5IiAtPiAiQ29tcGxldGlvbiBjb250cmFjdCBtZXQ_IjsKICAgICJDb21wbGV0aW9uIGNvbnRyYWN0IG1ldD8iIC0-ICJXb3JrIHRoZSBzdGVwcyBpbiBvcmRlcjogVERELCBydW4gZXZlcnkgdmVyaWZpY2F0aW9uLCByZWFkIGV2ZXJ5IG91dHB1dCIgW2xhYmVsPSJubyAtIGZpbmlzaCB0aGUgdGFzayJdOwogICAgIkNvbXBsZXRpb24gY29udHJhY3QgbWV0PyIgLT4gInRhc2stZG9uZTogcnVuIHRlc3RzLCBsZWRnZXIgdGhlIHJlc3VsdDsgbWFyayB0b2RvIGNvbXBsZXRlIiBbbGFiZWw9InllcyJdOwogICAgInRhc2stZG9uZTogcnVuIHRlc3RzLCBsZWRnZXIgdGhlIHJlc3VsdDsgbWFyayB0b2RvIGNvbXBsZXRlIiAtPiAiTW9yZSB0YXNrcyByZW1haW4_IjsKICAgICJNb3JlIHRhc2tzIHJlbWFpbj8iIC0-ICJ0YXNrLXN0YXJ0OiBicmllZiArIEJBU0U7IHJlYWQgdGhlIGJyaWVmIiBbbGFiZWw9InllcyJdOwogICAgIk1vcmUgdGFza3MgcmVtYWluPyIgLT4gIkZpbmFsIHdob2xlLWJyYW5jaCByZXZpZXcgKGZyZXNoIHJldmlld2VyIGlmIHlvdSBoYXZlIG9uZSkiIFtsYWJlbD0ibm8iXTsKICAgICJGaW5hbCB3aG9sZS1icmFuY2ggcmV2aWV3IChmcmVzaCByZXZpZXdlciBpZiB5b3UgaGF2ZSBvbmUpIiAtPiAiUmUtZ3JhZGUsIHRoZW46IENyaXRpY2FsL0ltcG9ydGFudCDihpIgT05FIGZpeCBwYXNzLCBlYWNoIGZpeCBSRUTihpJHUkVFTiArIGdyZWVuIHN1aXRlOyBNaW5vciDihpIgbGVkZ2VyIjsKICAgICJSZS1ncmFkZSwgdGhlbjogQ3JpdGljYWwvSW1wb3J0YW50IOKGkiBPTkUgZml4IHBhc3MsIGVhY2ggZml4IFJFROKGkkdSRUVOICsgZ3JlZW4gc3VpdGU7IE1pbm9yIOKGkiBsZWRnZXIiIC0-ICJGaW5hbCByZXZpZXcgY2xlYW46IGRlbGV0ZSB0aGlzIHBsYW4ncyB3b3Jrc3BhY2UiOwogICAgIkZpbmFsIHJldmlldyBjbGVhbjogZGVsZXRlIHRoaXMgcGxhbidzIHdvcmtzcGFjZSIgLT4gIlVzZSBzdXBlcnBvd2VyczpmaW5pc2hpbmctYS1kZXZlbG9wbWVudC1icmFuY2giOwp9CmBgYAoKIyMgU2V0dXAKCkVuc3VyZSB0aGUgd29yayBoYXBwZW5zIGluIGFuIGlzb2xhdGVkIHdvcmtzcGFjZTogdXNlCnN1cGVycG93ZXJzOnVzaW5nLWdpdC13b3JrdHJlZXMgdG8gY3JlYXRlIG9uZSBvciB2ZXJpZnkgdGhlIGV4aXN0aW5nIG9uZS4KTmV2ZXIgc3RhcnQgaW1wbGVtZW50YXRpb24gb24gYSBtYWluL21hc3RlciBicmFuY2ggd2l0aG91dCB5b3VyIGh1bWFuCnBhcnRuZXIncyBleHBsaWNpdCBjb25zZW50LgoKQ29udmVyc2F0aW9uIG1lbW9yeSBkb2VzIG5vdCBzdXJ2aXZlIGNvbXBhY3Rpb24uIEFuIGlubGluZSBleGVjdXRvciB0aGF0Cmxvc2VzIGl0cyBwbGFjZSByZS1pbXBsZW1lbnRzIHRhc2tzIHdob3NlIGNvbW1pdHMgYWxyZWFkeSBleGlzdCDigJQgdGhlIHNhbWUKZmFpbHVyZSBhcyBhIGNvbnRyb2xsZXIgcmUtZGlzcGF0Y2hpbmcgdGhlbSwgcGFpZCBmb3IgaW4geW91ciBvd24gY29udGV4dC4KVHJhY2sgcHJvZ3Jlc3MgaW4gYSBsZWRnZXIgZmlsZSwgbm90IG9ubHkgaW4gdG9kb3MuIEhhcm5lc3MgdG9kb3MgYXJlIGEKbGl2ZSB2aWV3OyB0aGUgbGVkZ2VyIGlzIHRoZSByZWNvcmQuCgpUaGUgd29ya3NwYWNlIGFuZCBsZWRnZXIgYXJlIHNoYXJlZCB3aXRoIHN1cGVycG93ZXJzOnN1YmFnZW50LWRyaXZlbi1kZXZlbG9wbWVudArigJQgc2FtZSBkaXJlY3RvcnksIHNhbWUgZm9ybWF0IOKAlCBzbyBhIHBsYW4gY2FuIGNoYW5nZSBleGVjdXRvcnMgbWlkLWZsaWdodAphbmQgdGhlIG5ldyBvbmUgcmVzdW1lcyBmcm9tIHRoZSBzYW1lIGxlZGdlci4KCi0gRWFjaCBwbGFuIG93bnMgYSB3b3Jrc3BhY2U6IGF0IHNraWxsIHN0YXJ0LCBydW4KICBgLi4vc3ViYWdlbnQtZHJpdmVuLWRldmVsb3BtZW50L3NjcmlwdHMvc2RkLXdvcmtzcGFjZSBQTEFOX0ZJTEVgIOKAlCBpdAogIHByaW50cyB0aGUgcGxhbidzIGdpdC1pZ25vcmVkIGRpcmVjdG9yeQogIChgPHJlcG8tcm9vdD4vLnN1cGVycG93ZXJzL3NkZC88cGxhbi1iYXNlbmFtZT4vYCksIGhvbWUgdG8gZXZlcnkKICBhcnRpZmFjdCBmb3IgVEhJUyBwbGFuOiBsZWRnZXIsIGJyaWVmcywgcmV2aWV3IHBhY2thZ2VzLiBBbm90aGVyIHBsYW4ncwogIGRpcmVjdG9yeSBpcyBuZXZlciB5b3VycyB0byByZWFkIG9yIHdyaXRlLgotIENoZWNrIGZvciB0aGlzIHBsYW4ncyBsZWRnZXIgYXQgYDx3b3Jrc3BhY2U-L3Byb2dyZXNzLm1kYC4gSWYgaXRzIGZpcnN0CiAgbGluZSBuYW1lcyB5b3VyIHBsYW4gZmlsZSwgdGFza3Mgd2l0aCBhIGBUYXNrIDxOPjogY29tcGxldGVgIGxpbmUgYXJlCiAgRE9ORSDigJQgZG8gbm90IHJlZG8gdGhlbTsgcmVzdW1lIGF0IHRoZSBmaXJzdCB0YXNrIHdpdGhvdXQgb25lLiBUaGVpcgogIGNvbW1pdHMgZXhpc3QgaW4gZ2l0IGV2ZW4gd2hlbiB5b3VyIGNvbnRleHQgbm8gbG9uZ2VyIHJlbWVtYmVycyBtYWtpbmcKICB0aGVtOiBhZnRlciBjb21wYWN0aW9uLCB0cnVzdCB0aGUgbGVkZ2VyIGFuZCBgZ2l0IGxvZ2Agb3ZlciB5b3VyIG93bgogIHJlY29sbGVjdGlvbi4gQSBsZWRnZXIgd2hvc2UgZmlyc3QgbGluZSBuYW1lcyBhIGRpZmZlcmVudCBwbGFuIGZpbGUgaXMKICBhbm90aGVyIHBsYW4ncyBwcm9ncmVzczogbGVhdmUgaXQgYW5kIHN0YXJ0IHlvdXIgb3duLCBmcmVzaC4KLSBDcmVhdGUgdGhlIGxlZGdlciB3aXRoIGl0cyBpZGVudGl0eSBhcyB0aGUgZmlyc3QgbGluZToKICBgIyBTREQgbGVkZ2VyIOKAlCBwbGFuOiA8cGxhbiBmaWxlIHBhdGg-YC4KLSBgZ2l0IGNsZWFuIC1mZHhgIHdpbGwgZGVzdHJveSB0aGUgd29ya3NwYWNlIChpdCdzIGdpdC1pZ25vcmVkIHNjcmF0Y2gpOwogIGlmIHRoYXQgaGFwcGVucywgcmVjb3ZlciBmcm9tIGBnaXQgbG9nYC4KClJlYWQgdGhlIHBsYW4gb25jZSwgbm90ZSBpdHMgY29udGV4dCBhbmQgR2xvYmFsIENvbnN0cmFpbnRzLCBhbmQgY3JlYXRlIGEKdG9kbyBwZXIgdGFzay4gSWYgdGhlIHBsYW4gbmFtZXMgYSBTcGVjLCByZWFkIHRoYXQgdG9vOiB0aGUgc3BlYyBpcyB0aGUKYXV0aG9yaXR5IHRoZSBwbGFuIGFyZ3VlcyBmcm9tLCBhbmQgY29uZmxpY3RzIGluc2lkZSB0aGUgcGxhbiByZXNvbHZlCmFnYWluc3QgaXQuIEEgcGxhbiB3aXRoIG5vIHJlYWNoYWJsZSBzcGVjIGdldHMgYSBsZWRnZXIgbm90ZSBzYXlpbmcgc28g4oCUCnJ1bGluZ3MgbWFkZSB3aXRob3V0IG9uZSBhcmUgcHJvdmlzaW9uYWwuCgoqKlJFUVVJUkVEIFNVQi1TS0lMTDoqKiBsb2FkIHN1cGVycG93ZXJzOnRlc3QtZHJpdmVuLWRldmVsb3BtZW50IG5vdywKYmVmb3JlIFRhc2sgMS4gSXQgZ292ZXJucyBldmVyeSBzdGVwIG9mIGV2ZXJ5IHRhc2sgYmVsb3c7IGEgcGxhbiB3aG9zZQpzdGVwcyBhbHJlYWR5IHNheSAid3JpdGUgdGhlIGZhaWxpbmcgdGVzdCBmaXJzdCIgZG9lcyBub3QgZXhlbXB0IHlvdQpmcm9tIHJlYWRpbmcgaXQuCgpCZWZvcmUgVGFzayAxLCBzY2FuIHRoZSBwbGFuIGZvciBjb25mbGljdHMgYmV0d2VlbiB0YXNrcy4gVGhlIHBsYW4ncwpJbnRlcmZhY2VzIGJsb2NrcyB0ZWxsIHlvdSB3aGVyZSB0byBsb29rOiBmb3IgZXZlcnkgdGFzayB0aGF0IGNvbnN1bWVzCndoYXQgYW4gZWFybGllciB0YXNrIHByb2R1Y2VzLCBvbmUgbGVkZ2VyIHJvdyDigJQgdGhlIHR3byB0YXNrcywgd2hhdCBvbmUKcHJvZHVjZXMgYWdhaW5zdCB3aGF0IHRoZSBvdGhlciBjb25zdW1lcywgYW5kIHdoYXQgeW91IGZvdW5kLiBUYXNrcyB0aGF0CnNoYXJlIG5vdGhpbmcgZ2V0IG5vIHJvdzsgYSBwbGFuIHdob3NlIHRhc2tzIHNoYXJlIG5vdGhpbmcgZ2V0cyB0aGUgc2luZ2xlCmxpbmUgYFByZS1mbGlnaHQ6IG5vIHNoYXJlZCBpbnRlcmZhY2VzYC4gUnVsZSBvbiBlYWNoIGNvbmZsaWN0IGEgcm93CnN1cmZhY2VzIHdpdGggdGhlIHNwZWMgYXMgdGhlIGJpbmRpbmcgYXV0aG9yaXR5LCByZWNvcmQgdGhlIHJ1bGluZyBiZXNpZGUKaXRzIHJvdywgYW5kIHN0YXJ0IFRhc2sgMS4gRWFjaCB0YXNrJ3Mgb3duIHRleHQgaXMgY2hlY2tlZCB3aGVuIHlvdSByZWFkCml0cyBicmllZiwgbm90IGhlcmUuCgojIyBUaGUgVGFzayBMb29wCgpFdmVyeXRoaW5nIHlvdSBwcmludCwgYW5kIGV2ZXJ5IHRvb2wgcmVzdWx0LCBzdGF5cyByZXNpZGVudCBpbiB5b3VyCmNvbnRleHQgZm9yIHRoZSByZXN0IG9mIHRoZSBzZXNzaW9uLiBSZWRpcmVjdCBsb25nIHRlc3Qgb3V0cHV0IHRvIGEgZmlsZQppbiB0aGUgd29ya3NwYWNlIGFuZCByZWFkIGl0cyB0YWlsOyByZWFkIGEgYnJpZWYsIG5vdCB0aGUgd2hvbGUgcGxhbi4KCiMjIyAxLiBUYWtlIHRoZSB0YXNrCgotIFJ1biB0aGlzIHNraWxsJ3MgYHNjcmlwdHMvdGFzay1zdGFydCBQTEFOX0ZJTEUgTmAuIEl0IHByaW50cyB0aGUgYnJpZWYKICBwYXRoIGFuZCBCQVNFICh0aGUgY29tbWl0IHRoZSB0YXNrJ3MgcmFuZ2UgaXMgY3V0IGZyb20pIGluIG9uZSBjYWxsLgogIFJlYWQgdGhlIGJyaWVmIGZvciBldmVyeSB0YXNrLCBpbmNsdWRpbmcgb25lcyB5b3UgcmVtZW1iZXIgZnJvbSBzZXR1cDoKICB3aGF0IHlvdSByZW1lbWJlciBpcyBhIHN1bW1hcnksIHRoZSBicmllZiBoYXMgdGhlIGV4YWN0IHZhbHVlcywKICBzaWduYXR1cmVzLCBhbmQgdGVzdCBjYXNlcy4KLSBNYXJrIHRoZSB0YXNrJ3MgdG9kbyBpbl9wcm9ncmVzcy4KCkV2ZXJ5IHRvb2wgY2FsbCBpcyBhIHR1cm4gdGhhdCByZS1yZWFkcyB5b3VyIHdob2xlIGNvbnRleHQuIEJvb2trZWVwaW5nCnJpZGVzIGFsb25nIHdpdGggd29yayDigJQgYSBsZWRnZXIgYXBwZW5kIGluIHRoZSBzYW1lIGNhbGwgYXMgdGhlIGNvbW1pdCwKbmV2ZXIgaW4gYSBjYWxsIG9mIGl0cyBvd24uCgojIyMgMi4gV29yayB0aGUgc3RlcHMKClRoZSBwbGFuJ3Mgc3RlcHMgYXJlIGFscmVhZHkgaW4gUkVELUdSRUVOIG9yZGVyOyBmb2xsb3cgdGhlbSBpbiB0aGF0Cm9yZGVyIHVuZGVyIHN1cGVycG93ZXJzOnRlc3QtZHJpdmVuLWRldmVsb3BtZW50LCBsb2FkZWQgYXQgc2V0dXAuIEEgdGVzdApzdGVwJ3MgY29kZSBpcyB3cml0dGVuIGZpcnN0IGFuZCBydW4gZmlyc3QuIFdhdGNoaW5nIGl0IGZhaWwgaXMgYSBzdGVwLApub3QgYSBmb3JtYWxpdHkg4oCUIGEgdGVzdCB0aGF0IHBhc3NlcyBiZWZvcmUgdGhlIGltcGxlbWVudGF0aW9uIGV4aXN0cyBpcwphIGZpbmRpbmcgYWJvdXQgdGhlIHRlc3QuCgpFdmVyeSBzdGVwIHRoYXQgcnVucyBhIGNvbW1hbmQgaGFzIGFuIGBFeHBlY3RlZDpgIGxpbmUuIFJ1biB0aGUgY29tbWFuZCwKcmVhZCBpdHMgb3V0cHV0LCBhbmQgY29tcGFyZS4gVGhyZWUgb3V0Y29tZXM6CgotICoqTWF0Y2hlcy4qKiBOZXh0IHN0ZXAuCi0gKipUaGUgY29kZSBpcyB3cm9uZy4qKiBVc2Ugc3VwZXJwb3dlcnM6c3lzdGVtYXRpYy1kZWJ1Z2dpbmcuIEZpbmQgdGhlCiAgY2F1c2U7IG5ldmVyIHBhdGNoIHRoZSBzeW1wdG9tIHRvIG1ha2UgdGhlIHN0ZXAncyBvdXRwdXQgbWF0Y2guCi0gKipUaGUgcGxhbiBpcyB3cm9uZyoqIOKAlCBhIHN0ZXAgY29udHJhZGljdHMgdGhlIHNwZWMsIGFuIGludGVyZmFjZSBmcm9tIGFuCiAgZWFybGllciB0YXNrIGRvZXNuJ3QgbWF0Y2ggd2hhdCB0aGlzIHRhc2sgY29uc3VtZXMsIGEgY29tbWFuZCB0aGF0CiAgY2Fubm90IHdvcmsuIFJ1bGUgb24gdGhlIHNtYWxsZXN0IGNoYW5nZSB0aGF0IHNhdGlzZmllcyB0aGUgc3BlYywgbGVkZ2VyCiAgaXQgYXMgYFRhc2sgPE4-OiBSdWxpbmc6IDxmaW5kaW5nPiDigJQgPHdoYXQgeW91IGRlY2lkZWQgYW5kIHdoeT5gLCBhbmQKICBjb250aW51ZS4gVGhlIHJ1bGluZyBpcyBjYXJyaWVkLCBub3QgcmVtZW1iZXJlZDogbGF0ZXIgdGFza3MgdGhhdCB0b3VjaAogIHRoZSBzYW1lIGludGVyZmFjZSByZWFkIGl0IGZyb20gdGhlIGxlZGdlci4KCkNvbW1pdCBhcyB0aGUgcGxhbidzIGNvbW1pdCBzdGVwcyBzYXkuIEEgdGFzayB0aGF0IHNwYW5zIHNldmVyYWwgY29tbWl0cwppcyBmaW5lOyBCQVNFIGlzIHdoYXQgdGhlIHJldmlldyByYW5nZSBpcyBjdXQgZnJvbSwgbmV2ZXIgYEhFQUR-MWAuCgojIyMgMy4gVGhlIGNvbXBsZXRpb24gY29udHJhY3QKCkJlZm9yZSBhIHRhc2sncyBsZWRnZXIgbGluZSwgYWxsIG9mIHRoZSBmb2xsb3dpbmcgYXJlIHRydWUsIHdpdGggZXZpZGVuY2UKaW4gdGhpcyBzZXNzaW9uIOKAlCBub3QgaW5mZXJyZWQgZnJvbSB0aGUgZGlmZiBsb29raW5nIHJpZ2h0OgoKLSBFdmVyeSB0ZXN0IHRoZSBicmllZiBuYW1lcyBleGlzdHMgYW5kIHJhbiBpbiB0aGlzIHRhc2ssIGFuZCB5b3UgcmVhZAogIHRoZSBvdXRwdXQuCi0gVGhlIGZpbmFsIHRlc3QgcnVuIGZvciB0aGUgdGFzayBwYXNzZWQg4oCUIGB0YXNrLWRvbmVgIGlzIHRoYXQgcnVuLCBhbmQKICBpdCB3cml0ZXMgdGhlIGNvbW1hbmQgYW5kIHJlc3VsdCBpbnRvIHRoZSBsZWRnZXIgbGluZS4KLSBFdmVyeSBgRXhwZWN0ZWQ6YCBsaW5lIGluIHRoZSBicmllZiB3YXMgY29tcGFyZWQgYWdhaW5zdCByZWFsIG91dHB1dC4KLSBFdmVyeSBkZXZpYXRpb24gZnJvbSB0aGUgYnJpZWYgaGFzIGEgYFJ1bGluZzpgIGxpbmUgaW4gdGhlIGxlZGdlci4KCioqUkVRVUlSRUQgU1VCLVNLSUxMOioqIHN1cGVycG93ZXJzOnZlcmlmaWNhdGlvbi1iZWZvcmUtY29tcGxldGlvbiBnb3Zlcm5zCnRoZSBjbGFpbS4gSWYgYW55IGl0ZW0gaXMgbWlzc2luZywgdGhlIHRhc2sgaXMgbm90IGNvbXBsZXRlOiBmaW5pc2ggaXQuCgojIyMgNC4gQ29tcGxldGUgdGhlIHRhc2sKClJ1biB0aGlzIHNraWxsJ3MgYHNjcmlwdHMvdGFzay1kb25lIFBMQU5fRklMRSBOIEJBU0UgLS0gPHRlc3QgY29tbWFuZD5gCndpdGggdGhlIHRlc3QgY29tbWFuZCB0aGUgYnJpZWYgbmFtZXMgZm9yIHRoZSB3aG9sZSB0YXNrLiBJdCBydW5zIHRoZQp0ZXN0cywga2VlcHMgdGhlIGZ1bGwgb3V0cHV0IGluIHRoZSB3b3Jrc3BhY2UsIHByaW50cyB0aGUgdGFpbCwgYW5kIOKAlCBvbmx5CmlmIHRoZXkgcGFzcyDigJQgYXBwZW5kcyB0aGUgY29tcGxldGlvbiBsaW5lIHRvIHRoZSBsZWRnZXI6CgpgVGFzayA8Tj46IGNvbXBsZXRlIChjb21taXRzIDxiYXNlNz4uLjxoZWFkNz4sIHRlc3RzOiA8Y29tbWFuZD4g4oaSIDxyZXN1bHQ-KWAKCkEgZmFpbGluZyBydW4gcmVjb3JkcyBub3RoaW5nOyB0aGUgdGFzayBpcyBub3QgY29tcGxldGUuIFdoZW4gaXQgcmVjb3JkcywKbWFyayB0aGUgdG9kbyBjb21wbGV0ZSBhbmQgdGFrZSB0aGUgbmV4dCB0YXNrLgoKIyMgRmluYWwgUmV2aWV3CgpSdW4gYC4uL3N1YmFnZW50LWRyaXZlbi1kZXZlbG9wbWVudC9zY3JpcHRzL3Jldmlldy1wYWNrYWdlIFBMQU5fRklMRSBNRVJHRV9CQVNFIEhFQURgCihNRVJHRV9CQVNFID0gdGhlIGNvbW1pdCB0aGUgYnJhbmNoIHN0YXJ0ZWQgZnJvbSwgZS5nLgpgZ2l0IG1lcmdlLWJhc2UgbWFpbiBIRUFEYCkgYW5kIHJldmlldyBmcm9tIHRoZSBmaWxlIGl0IHByaW50cy4KCioqV2l0aCBhIHN1YmFnZW50IHRvb2w6KiogZGlzcGF0Y2ggdGhlIHJldmlld2VyIG9uIHRoZSBtb3N0IGNhcGFibGUKYXZhaWxhYmxlIG1vZGVsIOKAlCB0aGUgd2hvbGUtYnJhbmNoIHJldmlldyBpcyBhIGp1ZGdtZW50IHRhc2sg4oCUIHVzaW5nCnN1cGVycG93ZXJzOnJlcXVlc3RpbmctY29kZS1yZXZpZXcncwpbY29kZS1yZXZpZXdlci5tZF0oLi4vcmVxdWVzdGluZy1jb2RlLXJldmlldy9jb2RlLXJldmlld2VyLm1kKSwgd2l0aCB0aGUKcGFja2FnZSBwYXRoLCB0aGUgcGxhbiBhbmQgc3BlYyBwYXRocywgdGhlIHBsYW4ncyBSZXZpZXcgRm9jdXMgc2VjdGlvbgp2ZXJiYXRpbSBpZiBpdCBoYXMgb25lICh0aGUgaW5wdXQgY2xhc3NlcyBhbmQgZmFpbHVyZSBtb2RlcyB0aGUgcGxhbidzCnRlc3RzIGRvIG5vdCBleGVyY2lzZSDigJQgdGhlIHJldmlld2VyIGNoZWNrcyBlYWNoIGRlbGliZXJhdGVseSksIGFuZCBhCnBvaW50ZXIgdG8gdGhlIGxlZGdlcidzIGBSdWxpbmc6YCBsaW5lcyBzbyBpdCBjYW4gd2VpZ2ggdGhlIGNhbGxzIHlvdQptYWRlLiBTcGVjaWZ5IHRoZSBtb2RlbApleHBsaWNpdGx5OyBhbiBvbWl0dGVkIG1vZGVsIGluaGVyaXRzIHRoZSBzZXNzaW9uJ3MsIHdoaWNoIG1heSBub3QgYmUgdGhlCm1vc3QgY2FwYWJsZS4gVGhpcyBpcyB0aGUgb25lIGZyZXNoIGNvbnRleHQgdGhlIHdob2xlIHJ1biBidXlzLiBEbyBub3QKc2tpcCBpdCwgYW5kIGRvIG5vdCByZXBsYWNlIGl0IHdpdGggeW91ciBvd24gcmVhZCBvZiB0aGUgZGlmZi4KCioqV2l0aG91dCBhIHN1YmFnZW50IHRvb2w6KiogcmVhZCBjb2RlLXJldmlld2VyLm1kIGFuZCBwZXJmb3JtIHRoYXQgcmV2aWV3CnlvdXJzZWxmIGFnYWluc3QgdGhlIHBhY2thZ2UsIGFzIGEgc2VwYXJhdGUgcGFzcyBhZnRlciB0aGUgbGFzdCB0YXNrJ3MKbGVkZ2VyIGxpbmUuIFdyaXRlIGBGaW5hbCByZXZpZXc6IHNlbGYtcmV2aWV3IChubyBzdWJhZ2VudCB0b29sKWAgdG8gdGhlCmxlZGdlciwgYW5kIHNheSBzbyBpbiB5b3VyIGZpbmFsIG1lc3NhZ2U6IGEgc2VsZi1yZXZpZXcgYnkgdGhlIGF1dGhvciBpcwp3ZWFrZXIgdGhhbiBhIGZyZXNoIHJldmlld2VyLCBhbmQgeW91ciBodW1hbiBwYXJ0bmVyIGRlY2lkZXMgd2hldGhlciB0aGF0CmlzIGVub3VnaCBiZWZvcmUgbWVyZ2UuCgpTb3J0IHRoZSBmaW5kaW5ncyBiZWZvcmUgeW91IGFjdCBvbiBhbnkgb2YgdGhlbS4gVGhlIHJldmlld2VyJ3Mgc2V2ZXJpdHkKbGFiZWxzIGFyZSBhZHZpY2U7IHRoZSBnYXRlIGlzIHlvdXJzLiBJdHMgIkRlY2xpbmVkIHRvIGp1ZGdlIiBsaXN0IGlzCnlvdXJzIHRvbzogZXZlcnkgbGluZSB0aGVyZSBpcyBhIHJ1bGluZyB5b3UgbWFrZSBhbmQgbGVkZ2VyLCBleGFjdGx5IGxpa2UKYSBwbGFuIGNvbmZsaWN0IOKAlCBgRmluYWw6IFJ1bGluZzogPGJlaGF2aW9yIHRoZSByZXZpZXdlciBzZXQgYXNpZGU-IOKAlAo8d2hhdCBhIHJlYXNvbmFibGUgcGVyc29uIHVzaW5nIHRoaXMgc29mdHdhcmUgZ2V0cywgYW5kIHdoeSB0aGF0IHN0YW5kcwpvciB3aHkgaXQgaXMgbm93IGEgZmluZGluZz4g4oCUIDxjb3N0IGlmIHdyb25nPmAuIFJlLWdyYWRlIGZpcnN0LCBieSBlZmZlY3Q6IHRoZQpzcGVjIGlzIGEgdmlzaW9uIGRvY3VtZW50LCBhbmQgYSBmaW5kaW5nJ3MgZ3JhZGUgaXMgd2hhdCBhIHJlYXNvbmFibGUKcGVyc29uIHVzaW5nIHRoaXMgc29mdHdhcmUgZ2V0cyBpZiBpdCBzaGlwcywgbm90IHdoZXRoZXIgdGhlIHNwZWMgbmFtZXMKdGhlIGlucHV0IHRoYXQgdHJpZ2dlcnMgaXQg4oCUIGEgcmV2aWV3ZXIgd2hvIHNldCBhIGZpbmRpbmcgYXQgTWlub3IKYmVjYXVzZSB0aGUgc3BlYyB3YXMgc2lsZW50IGhhcyBncmFkZWQgdGhlIHNwZWMsIG5vdCB0aGUgZWZmZWN0LiBUaGVuOgoKLSAqKkNyaXRpY2FsIGFuZCBJbXBvcnRhbnQqKiBlbnRlciB0aGUgZml4IHBhc3MuCi0gKipNaW5vcioqIGdvZXMgdG8gdGhlIGxlZGdlciBhcyBgRmluYWw6IG1pbm9yIChkZWZlcnJlZCk6IDxvbmUtbGluZXI-YAogIGFuZCB0byB5b3VyIGZpbmFsIG1lc3NhZ2UgdW5kZXIgIkRlZmVycmVkIG1pbm9ycyIuIE1pbm9ycyBuZXZlciBlbnRlcgogIHRoZSBmaXggcGFzcywgYW5kIG5ldmVyIGJlY29tZSBydWxpbmdzIOKAlCBhIHJ1bGluZyBpcyBhIGRlY2lzaW9uIGFib3V0IGEKICBjb25mbGljdCwgbm90IGEgbm90ZSB0aGF0IHlvdSBkZWNsaW5lZCBhIHBvbGlzaCBzdWdnZXN0aW9uLgoKRml4IHRoZSBDcml0aWNhbCBhbmQgSW1wb3J0YW50IGZpbmRpbmdzIHlvdXJzZWxmIOKAlCB5b3UgYXJlIHRoZQppbXBsZW1lbnRlciBoZXJlIOKAlCBpbiBPTkUgcGFzcy4gRWFjaCBmaXggaXMgdmVyaWZpZWQgYnkgVERELCBub3QgYnkgYQpzZWNvbmQgcmV2aWV3ZXI6IHdyaXRlIHRoZSB0ZXN0IHRoYXQgcmVwcm9kdWNlcyB0aGUgZmluZGluZywgd2F0Y2ggaXQKZmFpbCwgbWFrZSBpdCBwYXNzLCB0aGVuIHJ1biB0aGUgd2hvbGUgc3VpdGUuIFJlY29yZCBlYWNoIGluIHRoZSBsZWRnZXIgYXMKYEZpbmFsOiBmaXhlZCA8ZmluZGluZz4g4oCUIDx0ZXN0IG5hbWU-IFJFROKGkkdSRUVOLCBzdWl0ZSA8Tj4vPE4-YC4gQSBmaXgKd2l0aG91dCBhIHRlc3QgdGhhdCBmYWlsZWQgZmlyc3QgaXMgbm90IHZlcmlmaWVkOyBhIHN1aXRlIHRoYXQgaXMgbm90CmdyZWVuIGFmdGVyIHRoZSBwYXNzIG1lYW5zIHRoZSBwYXNzIGlzIG5vdCBvdmVyLiBEbyBub3QgZGlzcGF0Y2ggYQpyZS1yZXZpZXc6IGl0IHdvdWxkIHJlLXJlYWQgYSBkaWZmIHdob3NlIGNvdmVyaW5nIHRlc3RzIGFscmVhZHkgYW5zd2VyCiJhZGRyZXNzZWQiIGFuZCB3aG9zZSBzdWl0ZSBydW4gYWxyZWFkeSBhbnN3ZXJzICJicm9rZSBub3RoaW5nIi4KCkEgZmluZGluZyB5b3UgZGVjaWRlIG5vdCB0byBmaXggaXMgYSBydWxpbmcg4oCUIGBGaW5hbDogUnVsaW5nOiA8ZmluZGluZz4g4oCUCjx3aHkgdGhlIGNvZGUgc3RhbmRzPiDigJQgPGNvc3QgaWYgd3Jvbmc-YCDigJQgYW5kIHJlYWNoZXMgeW91ciBodW1hbiBwYXJ0bmVyCmluIHRoZSBydWxpbmdzIGxpc3QuIFRoZXJlIGlzIG5vIHNlY29uZCBmaXggcGFzcy4KCiMjIEZpbmlzaAoKQmVmb3JlIHlvdSBkZWxldGUgYW55dGhpbmcsIGNvbGxlY3QgZXZlcnkgbGVkZ2VyIGxpbmUgY29udGFpbmluZwpgUnVsaW5nOmAgaW50byB5b3VyIGZpbmFsIG1lc3NhZ2UgdW5kZXIgIlJ1bGluZ3MgSSBtYWRlIiwgaW4gdGhlIG9yZGVyIHlvdQptYWRlIHRoZW0sIGVhY2ggd2l0aCB3aGF0IGl0IGNvc3RzIGlmIHdyb25nLCBhbmQgZXZlcnkgYG1pbm9yIChkZWZlcnJlZClgCmxpbmUgdW5kZXIgIkRlZmVycmVkIG1pbm9ycyIuIEJvdGggbGlzdHMgYXJlIGV4aGF1c3RpdmUuIFlvdXIgZmluYWwKbWVzc2FnZSBpcyB0aGUgb25seSBwbGFjZSB0aGUgZGVjaXNpb25zIHlvdSB0b29rIG9uIHlvdXIgaHVtYW4gcGFydG5lcidzCmJlaGFsZiDigJQgYW5kIHRoZSBmaW5kaW5ncyB5b3UgY2hvc2Ugbm90IHRvIGFjdCBvbiDigJQgcmVhY2ggdGhlbS4KCldoZW4gdGhlIGZpbmFsIHJldmlldyBpcyBjbGVhbiBhbmQgaXRzIGZpeGVzIGFyZSBjb21taXR0ZWQsIGRlbGV0ZSB0aGlzCnBsYW4ncyB3b3Jrc3BhY2UgZGlyZWN0b3J5IOKAlCB0aGUgZ2l0IGhpc3RvcnkgaXMgdGhlIHJlY29yZCBub3cuIFNpYmxpbmcKZGlyZWN0b3JpZXMgYmVsb25nIHRvIG90aGVyIHBsYW5zOyBsZWF2ZSB0aGVtIGFsb25lLgoKVXNlIHN1cGVycG93ZXJzOmZpbmlzaGluZy1hLWRldmVsb3BtZW50LWJyYW5jaC4KCiMjIENvbW1vbiBSYXRpb25hbGl6YXRpb25zCgp8IEV4Y3VzZSB8IFJlYWxpdHkgfAp8LS0tLS0tLS18LS0tLS0tLS0tfAp8ICJJIHJlbWVtYmVyIHdoYXQgVGFzayBOIHNheXMiIHwgWW91IHJlbWVtYmVyIGEgc3VtbWFyeS4gVGhlIGJyaWVmIGhhcyB0aGUgZXhhY3QgdmFsdWVzLiBSZWFkIGl0LiB8CnwgIlRoZSBwbGFuJ3MgY29kZSBpcyByaWdodCwgc2tpcCB3YXRjaGluZyB0aGUgdGVzdCBmYWlsIiB8IEEgdGVzdCB5b3UgbmV2ZXIgc2F3IGZhaWwgcHJvdmVzIG5vdGhpbmcuIEl0IGlzIG9uZSBzdGVwLiBSdW4gaXQuIHwKfCAiSSdsbCBydW4gdGhlIGZ1bGwgc3VpdGUgYXQgdGhlIGVuZCBpbnN0ZWFkIG9mIHBlciBzdGVwIiB8IFBlci1zdGVwIHJ1bnMgYXJlIGhvdyB5b3UgbGVhcm4gd2hpY2ggc3RlcCBicm9rZSBpdC4gVGhlIGVuZC1vZi10YXNrIHJ1biBpcyB0aGUgY29udHJhY3QsIG5vdCBhIHN1YnN0aXR1dGUuIHwKfCAiVGhlIHBsYW4gaXMgd3JvbmcgaGVyZSwgSSdsbCBqdXN0IGRvIHRoZSByaWdodCB0aGluZyIgfCBEbyB0aGUgcmlnaHQgdGhpbmcgYW5kIGxlZGdlciB0aGUgcnVsaW5nLiBVbmxlZGdlcmVkIGRldmlhdGlvbiBpcyBhIGRlY2lzaW9uIG1hZGUgaW4gc2VjcmV0LiB8CnwgIkknbGwgd3JpdGUgdGhlIGxlZGdlciBsaW5lcyBhZnRlciBhIGZldyB0YXNrcyIgfCBDb21wYWN0aW9uIGRvZXMgbm90IHdhaXQgZm9yIGEgY29udmVuaWVudCBtb21lbnQuIE9uZSBsaW5lIHBlciB0YXNrLCBpbiB0aGUgc2FtZSBtZXNzYWdlIGFzIHRoZSBjb21taXQuIHwKfCAiTGV0IG1lIGNoZWNrIGluIGJlZm9yZSB0aGUgbmV4dCB0YXNrIiB8IFRoZXkgY2hvc2UgaW5saW5lIHRvIHNwZW5kIGxlc3MuIFByb2dyZXNzIHByb21wdHMgc3BlbmQgdGhlaXIgdGltZSBpbnN0ZWFkLiBPbmx5IHRoZSBmb3VyIHN0b3BzIHN0b3AgeW91LiB8CnwgIkkgcmVhZCBteSBvd24gZGlmZiBjYXJlZnVsbHk7IHRoZSBmaW5hbCByZXZpZXdlciBpcyByZWR1bmRhbnQiIHwgU2FtZSBhdXRob3IsIHNhbWUgYmxpbmQgc3BvdHMuIFRoZSByZXZpZXdlciBpcyB0aGUgb25seSBmcmVzaCBjb250ZXh0IHRoaXMgcnVuIGJ1eXMuIHwKfCAiVGVzdHMgc2hvdWxkIHBhc3MsIHRoZSBjaGFuZ2Ugd2FzIHRyaXZpYWwiIHwgIlNob3VsZCIgaXMgbm90IGV2aWRlbmNlLiBUaGUgY29udHJhY3QgcmVxdWlyZXMgdGhlIGNvbW1hbmQgYW5kIGl0cyBvdXRwdXQuIHwKfCAiU3ViYWdlbnRzIGFyZSBzbG93IGFuZCBleHBlbnNpdmUsIEknbGwgc2tpcCB0aGUgZmluYWwgcmV2aWV3IHRvbyIgfCBJbmxpbmUgYWxyZWFkeSByZW1vdmVkIHRoZSBwZXItdGFzayByZXZpZXdlcnMuIE9uZSByZXZpZXcgb2YgdGhlIHdob2xlIGJyYW5jaCBpcyB0aGUgZmxvb3IsIG5vdCB0aGUgY2VpbGluZy4gfAp8ICJUaGUgcmV2aWV3ZXIgc2FpZCBNaW5vciwgc28gaXQncyBNaW5vciIgfCBUaGUgbGFiZWwgZ3JhZGVkIHRoZSBzcGVjJ3Mgc2lsZW5jZS4gR3JhZGUgd2hhdCB0aGUgcGVyc29uIGdldHMuIFJlLWdyYWRlLCB0aGVuIGdhdGUuIHwKfCAiVGhlIGZpeCBpcyBvYnZpb3VzLCBubyBuZWVkIGZvciBhIGZhaWxpbmcgdGVzdCBmaXJzdCIgfCBUaGUgZmFpbGluZyB0ZXN0IGlzIHRoZSBvbmx5IHByb29mIHRoZSBmaW5kaW5nIHdhcyByZWFsIGFuZCBpcyBub3cgZ29uZS4gV2l0aG91dCBpdCB5b3UgaGF2ZSBhIGRpZmYgYW5kIGEgaG9wZS4gfAp8ICJJJ2xsIGZpeCB0aGUgbWlub3JzIHRvbyB3aGlsZSBJJ20gaW4gdGhlcmUiIHwgRXZlcnkgbWlub3IgeW91IGZpeCBpcyBhIHRlc3QsIGEgZml4LCBhbmQgYSBzdWl0ZSBydW4geW91ciBwYXJ0bmVyIGRpZCBub3QgYXNrIGZvci4gTGVkZ2VyIHRoZW07IHlvdXIgcGFydG5lciBkZWNpZGVzLiB8Ci0tLQpuYW1lOiB0ZXN0LWRyaXZlbi1kZXZlbG9wbWVudApkZXNjcmlwdGlvbjogVXNlIHdoZW4gaW1wbGVtZW50aW5nIGFueSBmZWF0dXJlIG9yIGJ1Z2ZpeCwgYmVmb3JlIHdyaXRpbmcgaW1wbGVtZW50YXRpb24gY29kZQotLS0KCiMgVGVzdC1Ecml2ZW4gRGV2ZWxvcG1lbnQgKFRERCkKCiMjIE92ZXJ2aWV3CgpXcml0ZSB0aGUgdGVzdCBmaXJzdC4gV2F0Y2ggaXQgZmFpbC4gV3JpdGUgbWluaW1hbCBjb2RlIHRvIHBhc3MuCgoqKkNvcmUgcHJpbmNpcGxlOioqIElmIHlvdSBkaWRuJ3Qgd2F0Y2ggdGhlIHRlc3QgZmFpbCwgeW91IGRvbid0IGtub3cgaWYgaXQgdGVzdHMgdGhlIHJpZ2h0IHRoaW5nLgoKKipWaW9sYXRpbmcgdGhlIGxldHRlciBvZiB0aGUgcnVsZXMgaXMgdmlvbGF0aW5nIHRoZSBzcGlyaXQgb2YgdGhlIHJ1bGVzLioqCgojIyBXaGVuIHRvIFVzZQoKKipBbHdheXM6KioKLSBOZXcgZmVhdHVyZXMKLSBCdWcgZml4ZXMKLSBSZWZhY3RvcmluZwotIEJlaGF2aW9yIGNoYW5nZXMKCioqRXhjZXB0aW9ucyAoYXNrIHlvdXIgaHVtYW4gcGFydG5lcik6KioKLSBUaHJvd2F3YXkgcHJvdG90eXBlcwotIEdlbmVyYXRlZCBjb2RlCi0gQ29uZmlndXJhdGlvbiBmaWxlcwoKVGhpbmtpbmcgInNraXAgVEREIGp1c3QgdGhpcyBvbmNlIj8gU3RvcC4gVGhhdCdzIHJhdGlvbmFsaXphdGlvbi4KCiMjIFRoZSBJcm9uIExhdwoKYGBgCk5PIFBST0RVQ1RJT04gQ09ERSBXSVRIT1VUIEEgRkFJTElORyBURVNUIEZJUlNUCmBgYAoKV3JpdGUgY29kZSBiZWZvcmUgdGhlIHRlc3Q_IERlbGV0ZSBpdC4gU3RhcnQgb3Zlci4KCioqTm8gZXhjZXB0aW9uczoqKgotIERvbid0IGtlZXAgaXQgYXMgInJlZmVyZW5jZSIKLSBEb24ndCAiYWRhcHQiIGl0IHdoaWxlIHdyaXRpbmcgdGVzdHMKLSBEb24ndCBsb29rIGF0IGl0Ci0gRGVsZXRlIG1lYW5zIGRlbGV0ZQoKSW1wbGVtZW50IGZyZXNoIGZyb20gdGVzdHMuIFBlcmlvZC4KCiMjIFJlZC1HcmVlbi1SZWZhY3RvcgoKYGBgZG90CmRpZ3JhcGggdGRkX2N5Y2xlIHsKICAgIHJhbmtkaXI9TFI7CiAgICByZWQgW2xhYmVsPSJSRURcbldyaXRlIGZhaWxpbmcgdGVzdCIsIHNoYXBlPWJveCwgc3R5bGU9ZmlsbGVkLCBmaWxsY29sb3I9IiNmZmNjY2MiXTsKICAgIHZlcmlmeV9yZWQgW2xhYmVsPSJWZXJpZnkgZmFpbHNcbmNvcnJlY3RseSIsIHNoYXBlPWRpYW1vbmRdOwogICAgZ3JlZW4gW2xhYmVsPSJHUkVFTlxuTWluaW1hbCBjb2RlIiwgc2hhcGU9Ym94LCBzdHlsZT1maWxsZWQsIGZpbGxjb2xvcj0iI2NjZmZjYyJdOwogICAgdmVyaWZ5X2dyZWVuIFtsYWJlbD0iVmVyaWZ5IHBhc3Nlc1xuQWxsIGdyZWVuIiwgc2hhcGU9ZGlhbW9uZF07CiAgICByZWZhY3RvciBbbGFiZWw9IlJFRkFDVE9SXG5DbGVhbiB1cCIsIHNoYXBlPWJveCwgc3R5bGU9ZmlsbGVkLCBmaWxsY29sb3I9IiNjY2NjZmYiXTsKICAgIG5leHQgW2xhYmVsPSJOZXh0Iiwgc2hhcGU9ZWxsaXBzZV07CgogICAgcmVkIC0-IHZlcmlmeV9yZWQ7CiAgICB2ZXJpZnlfcmVkIC0-IGdyZWVuIFtsYWJlbD0ieWVzIl07CiAgICB2ZXJpZnlfcmVkIC0-IHJlZCBbbGFiZWw9Indyb25nXG5mYWlsdXJlIl07CiAgICBncmVlbiAtPiB2ZXJpZnlfZ3JlZW47CiAgICB2ZXJpZnlfZ3JlZW4gLT4gcmVmYWN0b3IgW2xhYmVsPSJ5ZXMiXTsKICAgIHZlcmlmeV9ncmVlbiAtPiBncmVlbiBbbGFiZWw9Im5vIl07CiAgICByZWZhY3RvciAtPiB2ZXJpZnlfZ3JlZW4gW2xhYmVsPSJzdGF5XG5ncmVlbiJdOwogICAgdmVyaWZ5X2dyZWVuIC0-IG5leHQ7CiAgICBuZXh0IC0-IHJlZDsKfQpgYGAKCiMjIyBSRUQgLSBXcml0ZSBGYWlsaW5nIFRlc3QKCldyaXRlIG9uZSBtaW5pbWFsIHRlc3Qgc2hvd2luZyB3aGF0IHNob3VsZCBoYXBwZW4uCgo8R29vZD4KYGBgdHlwZXNjcmlwdAp0ZXN0KCdyZXRyaWVzIGZhaWxlZCBvcGVyYXRpb25zIDMgdGltZXMnLCBhc3luYyAoKSA9PiB7CiAgbGV0IGF0dGVtcHRzID0gMDsKICBjb25zdCBvcGVyYXRpb24gPSAoKSA9PiB7CiAgICBhdHRlbXB0cysrOwogICAgaWYgKGF0dGVtcHRzIDwgMykgdGhyb3cgbmV3IEVycm9yKCdmYWlsJyk7CiAgICByZXR1cm4gJ3N1Y2Nlc3MnOwogIH07CgogIGNvbnN0IHJlc3VsdCA9IGF3YWl0IHJldHJ5T3BlcmF0aW9uKG9wZXJhdGlvbik7CgogIGV4cGVjdChyZXN1bHQpLnRvQmUoJ3N1Y2Nlc3MnKTsKICBleHBlY3QoYXR0ZW1wdHMpLnRvQmUoMyk7Cn0pOwpgYGAKQ2xlYXIgbmFtZSwgdGVzdHMgcmVhbCBiZWhhdmlvciwgb25lIHRoaW5nCjwvR29vZD4KCjxCYWQ-CmBgYHR5cGVzY3JpcHQKdGVzdCgncmV0cnkgd29ya3MnLCBhc3luYyAoKSA9PiB7CiAgY29uc3QgbW9jayA9IGplc3QuZm4oKQogICAgLm1vY2tSZWplY3RlZFZhbHVlT25jZShuZXcgRXJyb3IoKSkKICAgIC5tb2NrUmVqZWN0ZWRWYWx1ZU9uY2UobmV3IEVycm9yKCkpCiAgICAubW9ja1Jlc29sdmVkVmFsdWVPbmNlKCdzdWNjZXNzJyk7CiAgYXdhaXQgcmV0cnlPcGVyYXRpb24obW9jayk7CiAgZXhwZWN0KG1vY2spLnRvSGF2ZUJlZW5DYWxsZWRUaW1lcygzKTsKfSk7CmBgYApWYWd1ZSBuYW1lLCB0ZXN0cyBtb2NrIG5vdCBjb2RlCjwvQmFkPgoKKipSZXF1aXJlbWVudHM6KioKLSBPbmUgYmVoYXZpb3IKLSBDbGVhciBuYW1lCi0gUmVhbCBjb2RlIChubyBtb2NrcyB1bmxlc3MgdW5hdm9pZGFibGUpCgojIyMgVmVyaWZ5IFJFRCAtIFdhdGNoIEl0IEZhaWwKCioqTUFOREFUT1JZLiBOZXZlciBza2lwLioqCgpgYGBiYXNoCm5wbSB0ZXN0IHBhdGgvdG8vdGVzdC50ZXN0LnRzCmBgYAoKQ29uZmlybToKLSBUZXN0IGZhaWxzIChub3QgZXJyb3JzKQotIEZhaWx1cmUgbWVzc2FnZSBpcyBleHBlY3RlZAotIEZhaWxzIGJlY2F1c2UgZmVhdHVyZSBtaXNzaW5nIChub3QgdHlwb3MpCgoqKlRlc3QgcGFzc2VzPyoqIFlvdSdyZSB0ZXN0aW5nIGV4aXN0aW5nIGJlaGF2aW9yLiBGaXggdGVzdC4KCioqVGVzdCBlcnJvcnM_KiogRml4IGVycm9yLCByZS1ydW4gdW50aWwgaXQgZmFpbHMgY29ycmVjdGx5LgoKIyMjIEdSRUVOIC0gTWluaW1hbCBDb2RlCgpXcml0ZSBzaW1wbGVzdCBjb2RlIHRvIHBhc3MgdGhlIHRlc3QuCgo8R29vZD4KYGBgdHlwZXNjcmlwdAphc3luYyBmdW5jdGlvbiByZXRyeU9wZXJhdGlvbjxUPihmbjogKCkgPT4gUHJvbWlzZTxUPik6IFByb21pc2U8VD4gewogIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7CiAgICB0cnkgewogICAgICByZXR1cm4gYXdhaXQgZm4oKTsKICAgIH0gY2F0Y2ggKGUpIHsKICAgICAgaWYgKGkgPT09IDIpIHRocm93IGU7CiAgICB9CiAgfQogIHRocm93IG5ldyBFcnJvcigndW5yZWFjaGFibGUnKTsKfQpgYGAKSnVzdCBlbm91Z2ggdG8gcGFzcwo8L0dvb2Q-Cgo8QmFkPgpgYGB0eXBlc2NyaXB0CmFzeW5jIGZ1bmN0aW9uIHJldHJ5T3BlcmF0aW9uPFQ-KAogIGZuOiAoKSA9PiBQcm9taXNlPFQ-LAogIG9wdGlvbnM_OiB7CiAgICBtYXhSZXRyaWVzPzogbnVtYmVyOwogICAgYmFja29mZj86ICdsaW5lYXInIHwgJ2V4cG9uZW50aWFsJzsKICAgIG9uUmV0cnk_OiAoYXR0ZW1wdDogbnVtYmVyKSA9PiB2b2lkOwogIH0KKTogUHJvbWlzZTxUPiB7CiAgLy8gWUFHTkkKfQpgYGAKT3Zlci1lbmdpbmVlcmVkCjwvQmFkPgoKRG9uJ3QgYWRkIGZlYXR1cmVzLCByZWZhY3RvciBvdGhlciBjb2RlLCBvciAiaW1wcm92ZSIgYmV5b25kIHRoZSB0ZXN0LgoKIyMjIFZlcmlmeSBHUkVFTiAtIFdhdGNoIEl0IFBhc3MKCioqTUFOREFUT1JZLioqCgpgYGBiYXNoCm5wbSB0ZXN0IHBhdGgvdG8vdGVzdC50ZXN0LnRzCmBgYAoKQ29uZmlybToKLSBUZXN0IHBhc3NlcwotIE90aGVyIHRlc3RzIHN0aWxsIHBhc3MKLSBPdXRwdXQgcHJpc3RpbmUgKG5vIGVycm9ycywgd2FybmluZ3MpCgoqKlRlc3QgZmFpbHM_KiogRml4IGNvZGUsIG5vdCB0ZXN0LgoKKipPdGhlciB0ZXN0cyBmYWlsPyoqIEZpeCBub3cuCgoqKiJPdGhlciB0ZXN0cyIgbWVhbnMgdGhlIHByb2plY3QncyBzdWl0ZSwgbm90IGp1c3QgeW91ciBmaWxlLioqIEEKZ3JlZW4gcnVuIG9mIHRoZSB0ZXN0IHlvdSB3cm90ZSBpcyBub3QgYSBncmVlbiBzdWl0ZS4gQmVmb3JlIHlvdSBjYWxsCnRoZSBjaGFuZ2UgZG9uZSwgcnVuIHRoZSBwcm9qZWN0J3MgdGVzdCBjb21tYW5kIChiYXJlIGBweXRlc3RgLApgbnBtIHRlc3RgLCBgY2FyZ28gdGVzdGAg4oCUIHdoYXRldmVyIHRoZSByZXBvIHVzZXMpIGV2ZW4gd2hlbiB5b3VyIHRhc2sKbmFtZWQgb25seSBvbmUgdGVzdCBmaWxlLiBBIHNjb3BlIHN0YXRlbWVudCBpbiB5b3VyIHRhc2sgYm91bmRzIHRoZQpkZWxpdmVyYWJsZSwgbm90IHlvdXIgdmVyaWZpY2F0aW9uLiBBbnkgZmFpbHVyZSB0aGF0IHJ1biBzaG93cyDigJQKaW5jbHVkaW5nIG9uZSB5b3UgZGlkbid0IGNhdXNlIOKAlCBnb2VzIGluIHlvdXIgcmVwb3J0IGJ5IG5hbWU7IGEgcmVkCnRlc3QgeW91IHdhdGNoZWQgc2Nyb2xsIHBhc3QgYW5kIGRpZG4ndCBtZW50aW9uIGlzIGEgcmVwb3J0IGZhbHNpZmllZApieSBvbWlzc2lvbi4KCiMjIyBSRUZBQ1RPUiAtIENsZWFuIFVwCgpBZnRlciBncmVlbiBvbmx5OgotIFJlbW92ZSBkdXBsaWNhdGlvbgotIEltcHJvdmUgbmFtZXMKLSBFeHRyYWN0IGhlbHBlcnMKCktlZXAgdGVzdHMgZ3JlZW4uIERvbid0IGFkZCBiZWhhdmlvci4KCiMjIyBSZXBlYXQKCk5leHQgZmFpbGluZyB0ZXN0IGZvciBuZXh0IGZlYXR1cmUuCgojIyBHb29kIFRlc3RzCgp8IFF1YWxpdHkgfCBHb29kIHwgQmFkIHwKfC0tLS0tLS0tLXwtLS0tLS18LS0tLS18CnwgKipNaW5pbWFsKiogfCBPbmUgdGhpbmcuICJhbmQiIGluIG5hbWU_IFNwbGl0IGl0LiB8IGB0ZXN0KCd2YWxpZGF0ZXMgZW1haWwgYW5kIGRvbWFpbiBhbmQgd2hpdGVzcGFjZScpYCB8CnwgKipDbGVhcioqIHwgTmFtZSBkZXNjcmliZXMgYmVoYXZpb3IgfCBgdGVzdCgndGVzdDEnKWAgfAp8ICoqU2hvd3MgaW50ZW50KiogfCBEZW1vbnN0cmF0ZXMgZGVzaXJlZCBBUEkgfCBPYnNjdXJlcyB3aGF0IGNvZGUgc2hvdWxkIGRvIHwKCldoZW4gd3JpdGluZyBvciBjaGFuZ2luZyBhbnkgdGVzdCwgcmVhZCBbd3JpdGluZy1nb29kLXRlc3RzLm1kXSh3cml0aW5nLWdvb2QtdGVzdHMubWQpIGZvciB0aGUgcnVsZXMgdGhhdCBrZWVwIHRlc3RzIGhvbmVzdDoKLSBOYW1lIHRoZSBwcm9kdWN0aW9uIGNoYW5nZSB0aGF0IHdvdWxkIG1ha2UgdGhlIHRlc3QgZmFpbCDigJQgYmVmb3JlIHdyaXRpbmcgaXQKLSBBc3NlcnQgb24gcmVhbCBiZWhhdmlvciwgbmV2ZXIgb24gbW9jayBiZWhhdmlvcgotIEtlZXAgdGVzdC1vbmx5IGNvZGUgaW4gdGVzdCB1dGlsaXRpZXMsIG91dCBvZiBwcm9kdWN0aW9uIGNsYXNzZXMKLSBVbmRlcnN0YW5kIGEgZGVwZW5kZW5jeSdzIHNpZGUgZWZmZWN0cyBiZWZvcmUgbW9ja2luZyBpdAoKIyMgQ29tbW9uIFJhdGlvbmFsaXphdGlvbnMKCnwgRXhjdXNlIHwgUmVhbGl0eSB8CnwtLS0tLS0tLXwtLS0tLS0tLS18CnwgIlRvbyBzaW1wbGUgdG8gdGVzdCIgfCBTaW1wbGUgY29kZSBicmVha3MuIFRlc3QgdGFrZXMgMzAgc2Vjb25kcy4gfAp8ICJJJ2xsIHRlc3QgYWZ0ZXIiIHwgVGVzdHMgd3JpdHRlbiBhZnRlciBwYXNzIGltbWVkaWF0ZWx5IOKAlCB3aGljaCBwcm92ZXMgbm90aGluZy4gVGhleSBtYXkgdGVzdCB0aGUgd3JvbmcgdGhpbmcsIHRlc3QgdGhlIGltcGxlbWVudGF0aW9uIGluc3RlYWQgb2YgdGhlIGJlaGF2aW9yLCBvciBtaXNzIHRoZSBlZGdlIGNhc2UgeW91IGZvcmdvdC4gWW91IG5ldmVyIHdhdGNoZWQgaXQgZmFpbCwgc28geW91IG5ldmVyIHByb3ZlZCBpdCBjYW4gY2F0Y2ggdGhlIGJ1Zy4gVGVzdC1maXJzdCBmb3JjZXMgdGhhdCBmYWlsdXJlLiB8CnwgIlRlc3RzIGFmdGVyIGFjaGlldmUgc2FtZSBnb2FscyAoc3Bpcml0IG5vdCByaXR1YWwpIiB8IFRlc3RzLWFmdGVyIGFuc3dlciAid2hhdCBkb2VzIHRoaXMgZG8_IjsgdGVzdHMtZmlyc3QgYW5zd2VyICJ3aGF0IHNob3VsZCB0aGlzIGRvPyIgVGVzdHMgd3JpdHRlbiBhZnRlciBhcmUgYmlhc2VkIGJ5IHRoZSBjb2RlIHlvdSBhbHJlYWR5IHdyb3RlIOKAlCB5b3UgdmVyaWZ5IHRoZSBjYXNlcyB5b3UgcmVtZW1iZXJlZCwgbm90IHRoZSBvbmVzIHlvdSdkIGhhdmUgZGlzY292ZXJlZC4gQ292ZXJhZ2Ugd2l0aG91dCBwcm9vZiB0aGUgdGVzdHMgd29yay4gfAp8ICJBbHJlYWR5IG1hbnVhbGx5IHRlc3RlZCIgfCBNYW51YWwgdGVzdGluZyBpcyBhZC1ob2M6IG5vIHJlY29yZCBvZiB3aGF0IHlvdSBjb3ZlcmVkLCBubyB3YXkgdG8gcmUtcnVuIGl0IHdoZW4gdGhlIGNvZGUgY2hhbmdlcywgZWFzeSB0byBmb3JnZXQgY2FzZXMgdW5kZXIgcHJlc3N1cmUuICJXb3JrZWQgd2hlbiBJIHRyaWVkIGl0IiDiiaAgY29tcHJlaGVuc2l2ZS4gQXV0b21hdGVkIHRlc3RzIHJ1biB0aGUgc2FtZSB3YXkgZXZlcnkgdGltZS4gfAp8ICJEZWxldGluZyBYIGhvdXJzIGlzIHdhc3RlZnVsIiB8IFN1bmsgY29zdCBmYWxsYWN5IOKAlCB0aGF0IHRpbWUgaXMgYWxyZWFkeSBzcGVudCBlaXRoZXIgd2F5LiBUaGUgcmVhbCBjaG9pY2U6IHJld3JpdGUgd2l0aCBUREQgKGhpZ2ggY29uZmlkZW5jZSkgdnMuIGtlZXAgaXQgYW5kIGJvbHQgdGVzdHMgb24gYWZ0ZXIgKGxvdyBjb25maWRlbmNlLCBsaWtlbHkgYnVncykuIEtlZXBpbmcgY29kZSB5b3UgY2FuJ3QgdHJ1c3QgaXMgdGhlIHdhc3RlLiB8CnwgIktlZXAgYXMgcmVmZXJlbmNlLCB3cml0ZSB0ZXN0cyBmaXJzdCIgfCBZb3UnbGwgYWRhcHQgaXQuIFRoYXQncyB0ZXN0aW5nIGFmdGVyLiBEZWxldGUgbWVhbnMgZGVsZXRlLiB8CnwgIk5lZWQgdG8gZXhwbG9yZSBmaXJzdCIgfCBGaW5lLiBUaHJvdyBhd2F5IGV4cGxvcmF0aW9uLCBzdGFydCB3aXRoIFRERC4gfAp8ICJUZXN0IGhhcmQgPSBkZXNpZ24gdW5jbGVhciIgfCBMaXN0ZW4gdG8gdGVzdC4gSGFyZCB0byB0ZXN0ID0gaGFyZCB0byB1c2UuIHwKfCAiVEREIHdpbGwgc2xvdyBtZSBkb3duIiB8IFRERCBJUyB0aGUgcHJhZ21hdGljIHBhdGg6IGNhdGNoZXMgYnVncyBiZWZvcmUgY29tbWl0LCBwcmV2ZW50cyByZWdyZXNzaW9ucywgbGV0cyB5b3UgcmVmYWN0b3Igd2l0aG91dCBmZWFyLiAiUHJhZ21hdGljIiBzaG9ydGN1dHMgbWVhbiBkZWJ1Z2dpbmcgaW4gcHJvZHVjdGlvbiDigJQgc2xvd2VyLCBub3QgZmFzdGVyLiB8CnwgIk1hbnVhbCB0ZXN0IGZhc3RlciIgfCBNYW51YWwgZG9lc24ndCBwcm92ZSBlZGdlIGNhc2VzLiBZb3UnbGwgcmUtdGVzdCBldmVyeSBjaGFuZ2UuIHwKfCAiRXhpc3RpbmcgY29kZSBoYXMgbm8gdGVzdHMiIHwgWW91J3JlIGltcHJvdmluZyBpdC4gQWRkIHRlc3RzIGZvciBleGlzdGluZyBjb2RlLiB8CgojIyBSZWQgRmxhZ3MgLSBTVE9QIGFuZCBTdGFydCBPdmVyCgotIENvZGUgYmVmb3JlIHRlc3QKLSBUZXN0IGFmdGVyIGltcGxlbWVudGF0aW9uCi0gVGVzdCBwYXNzZXMgaW1tZWRpYXRlbHkKLSBDYW4ndCBleHBsYWluIHdoeSB0ZXN0IGZhaWxlZAotIFRlc3RzIGFkZGVkICJsYXRlciIKLSBSYXRpb25hbGl6aW5nICJqdXN0IHRoaXMgb25jZSIKLSAiSSBhbHJlYWR5IG1hbnVhbGx5IHRlc3RlZCBpdCIKLSAiVGVzdHMgYWZ0ZXIgYWNoaWV2ZSB0aGUgc2FtZSBwdXJwb3NlIgotICJJdCdzIGFib3V0IHNwaXJpdCBub3Qgcml0dWFsIgotICJLZWVwIGFzIHJlZmVyZW5jZSIgb3IgImFkYXB0IGV4aXN0aW5nIGNvZGUiCi0gIkFscmVhZHkgc3BlbnQgWCBob3VycywgZGVsZXRpbmcgaXMgd2FzdGVmdWwiCi0gIlRERCBpcyBkb2dtYXRpYywgSSdtIGJlaW5nIHByYWdtYXRpYyIKLSAiVGhpcyBpcyBkaWZmZXJlbnQgYmVjYXVzZS4uLiIKCioqQWxsIG9mIHRoZXNlIG1lYW46IERlbGV0ZSBjb2RlLiBTdGFydCBvdmVyIHdpdGggVERELioqCgojIyBFeGFtcGxlOiBCdWcgRml4CgoqKkJ1ZzoqKiBFbXB0eSBlbWFpbCBhY2NlcHRlZAoKKipSRUQqKgpgYGB0eXBlc2NyaXB0CnRlc3QoJ3JlamVjdHMgZW1wdHkgZW1haWwnLCBhc3luYyAoKSA9PiB7CiAgY29uc3QgcmVzdWx0ID0gYXdhaXQgc3VibWl0Rm9ybSh7IGVtYWlsOiAnJyB9KTsKICBleHBlY3QocmVzdWx0LmVycm9yKS50b0JlKCdFbWFpbCByZXF1aXJlZCcpOwp9KTsKYGBgCgoqKlZlcmlmeSBSRUQqKgpgYGBiYXNoCiQgbnBtIHRlc3QKRkFJTDogZXhwZWN0ZWQgJ0VtYWlsIHJlcXVpcmVkJywgZ290IHVuZGVmaW5lZApgYGAKCioqR1JFRU4qKgpgYGB0eXBlc2NyaXB0CmZ1bmN0aW9uIHN1Ym1pdEZvcm0oZGF0YTogRm9ybURhdGEpIHsKICBpZiAoIWRhdGEuZW1haWw_LnRyaW0oKSkgewogICAgcmV0dXJuIHsgZXJyb3I6ICdFbWFpbCByZXF1aXJlZCcgfTsKICB9CiAgLy8gLi4uCn0KYGBgCgoqKlZlcmlmeSBHUkVFTioqCmBgYGJhc2gKJCBucG0gdGVzdApQQVNTCmBgYAoKKipSRUZBQ1RPUioqCkV4dHJhY3QgdmFsaWRhdGlvbiBmb3IgbXVsdGlwbGUgZmllbGRzIGlmIG5lZWRlZC4KCiMjIFZlcmlmaWNhdGlvbiBDaGVja2xpc3QKCkJlZm9yZSBtYXJraW5nIHdvcmsgY29tcGxldGU6CgotIFsgXSBFdmVyeSBuZXcgZnVuY3Rpb24vbWV0aG9kIGhhcyBhIHRlc3QKLSBbIF0gV2F0Y2hlZCBlYWNoIHRlc3QgZmFpbCBiZWZvcmUgaW1wbGVtZW50aW5nCi0gWyBdIEVhY2ggdGVzdCBmYWlsZWQgZm9yIGV4cGVjdGVkIHJlYXNvbiAoZmVhdHVyZSBtaXNzaW5nLCBub3QgdHlwbykKLSBbIF0gV3JvdGUgbWluaW1hbCBjb2RlIHRvIHBhc3MgZWFjaCB0ZXN0Ci0gWyBdIEFsbCB0ZXN0cyBwYXNzCi0gWyBdIE91dHB1dCBwcmlzdGluZSAobm8gZXJyb3JzLCB3YXJuaW5ncykKLSBbIF0gVGVzdHMgdXNlIHJlYWwgY29kZSAobW9ja3Mgb25seSBpZiB1bmF2b2lkYWJsZSkKLSBbIF0gRWRnZSBjYXNlcyBhbmQgZXJyb3JzIGNvdmVyZWQKCkNhbid0IGNoZWNrIGFsbCBib3hlcz8gWW91IHNraXBwZWQgVERELiBTdGFydCBvdmVyLgoKIyMgV2hlbiBTdHVjawoKfCBQcm9ibGVtIHwgU29sdXRpb24gfAp8LS0tLS0tLS0tfC0tLS0tLS0tLS18CnwgRG9uJ3Qga25vdyBob3cgdG8gdGVzdCB8IFdyaXRlIHdpc2hlZC1mb3IgQVBJLiBXcml0ZSBhc3NlcnRpb24gZmlyc3QuIEFzayB5b3VyIGh1bWFuIHBhcnRuZXIuIHwKfCBUZXN0IHRvbyBjb21wbGljYXRlZCB8IERlc2lnbiB0b28gY29tcGxpY2F0ZWQuIFNpbXBsaWZ5IGludGVyZmFjZS4gfAp8IE11c3QgbW9jayBldmVyeXRoaW5nIHwgQ29kZSB0b28gY291cGxlZC4gVXNlIGRlcGVuZGVuY3kgaW5qZWN0aW9uLiB8CnwgVGVzdCBzZXR1cCBodWdlIHwgRXh0cmFjdCBoZWxwZXJzLiBTdGlsbCBjb21wbGV4PyBTaW1wbGlmeSBkZXNpZ24uIHwKCiMjIERlYnVnZ2luZyBJbnRlZ3JhdGlvbgoKQnVnIGZvdW5kPyBXcml0ZSBmYWlsaW5nIHRlc3QgcmVwcm9kdWNpbmcgaXQuIEZvbGxvdyBUREQgY3ljbGUuIFRlc3QgcHJvdmVzIGZpeCBhbmQgcHJldmVudHMgcmVncmVzc2lvbi4KCk5ldmVyIGZpeCBidWdzIHdpdGhvdXQgYSB0ZXN0LgoKIyMgRmluYWwgUnVsZQoKYGBgClByb2R1Y3Rpb24gY29kZSDihpIgdGVzdCBleGlzdHMgYW5kIGZhaWxlZCBmaXJzdApPdGhlcndpc2Ug4oaSIG5vdCBUREQKYGBgCgpObyBleGNlcHRpb25zIHdpdGhvdXQgeW91ciBodW1hbiBwYXJ0bmVyJ3MgcGVybWlzc2lvbi4KCg== -->

<!-- foundry-event 62da1f7d69154e6dac1fab7edbb5ed29b5c1d411e4a4c6615a03d2dbdd532570 -->

## 宿主命令执行

- 来源定位：字节 15265892

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git status --short --branch -uno -- AGENTS.md .github/workflows packages/skills package.json pnpm-lock.yaml specs/skills/003-skills-release-pipeline && git diff --stat HEAD -- AGENTS.md .github/workflows packages/skills package.json pnpm-lock.yaml && rg --files --hidden -g AGENTS.md -g '\"'\"'!node_modules'\"'\"' -g '\"'\"'!.git'\"'\"' .github packages/skills specs/skills'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event 7e8273bb4cccde7475d49fc1d41bfba5cbc4055aa9dcbcbbfc2c09dc7d1b4898 -->

## 工具结果 `exec-7d1ff302-93a0-482f-88a4-38cb6f490cc4`

- 来源定位：字节 15265892

<!-- prettier-ignore -->
~~~text
## feature/init...origin/feature/init
M  .github/workflows/skills-deploy-common.yml
D  .github/workflows/skills-deploy-prod.yml.example
M  .github/workflows/skills-job-prepare-release.yml
M  .github/workflows/skills-job-upload.yml
M  AGENTS.md
M  packages/skills/README.md
R  packages/skills/build/plugins/vite-plugin-curl/index.ts -> packages/skills/build/core/vite-plugin-curl/index.ts
R  packages/skills/build/plugins/vite-plugin-curl/install.source.sh -> packages/skills/build/core/vite-plugin-curl/install.source.sh
R  packages/skills/build/plugins/vite-plugin-engine/index.ts -> packages/skills/build/core/vite-plugin-engine/index.ts
R  packages/skills/build/plugins/vite-plugin-engine/install-script.ts -> packages/skills/build/core/vite-plugin-engine/install-script.ts
R  packages/skills/build/plugins/vite-plugin-engine/install.source.sh -> packages/skills/build/core/vite-plugin-engine/install.source.sh
R  packages/skills/build/plugins/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh -> packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh
R  packages/skills/build/plugins/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.template.ts -> packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.template.ts
R  packages/skills/build/plugins/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/index.ts -> packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/index.ts
A  packages/skills/build/core/vite-plugin-pack-sha/index.ts
R  packages/skills/build/plugins/vite-plugin-skill/index.ts -> packages/skills/build/core/vite-plugin-skill/index.ts
R  packages/skills/build/plugins/vite-plugin-version/index.ts -> packages/skills/build/core/vite-plugin-version/index.ts
A  packages/skills/build/docs/vite-plugin-docs/index.ts
D  packages/skills/build/plugins/vite-plugin-pack-sha/index.ts
M  packages/skills/package.json
M  packages/skills/src/profile/conversation-recording/recording/subagents.py
M  packages/skills/src/profile/conversation-recording/references/recording-timing.md
M  packages/skills/src/profile/conversation-recording/scripts/title_prompt.py
M  packages/skills/tests/distribution/hidden-contract.test.mjs
M  packages/skills/tests/distribution/pipeline-workflow.test.mjs
M  packages/skills/tests/distribution/runner-archive.test.mjs
A  packages/skills/tests/distribution/test_release_upload.py
M  packages/skills/tests/distribution/vite-plugin-engine.test.mjs
M  packages/skills/tests/distribution/vite-plugin-skill.test.mjs
M  packages/skills/tests/distribution/vite-plugin-version.test.mjs
M  packages/skills/tests/test_conversation_recording.py
M  packages/skills/vite.config.ts
A  specs/skills/003-skills-release-pipeline/analysis/fixtures/t013_s3_probe.py
A  specs/skills/003-skills-release-pipeline/analysis/s3-upload-preflight.md
M  specs/skills/003-skills-release-pipeline/analysis/spec-analysis/README.md
M  specs/skills/003-skills-release-pipeline/coding-style.md
M  specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md
M  specs/skills/003-skills-release-pipeline/contracts/install.md
M  specs/skills/003-skills-release-pipeline/data-model.md
M  specs/skills/003-skills-release-pipeline/diagrams.md
M  specs/skills/003-skills-release-pipeline/implementation/T010.md
A  specs/skills/003-skills-release-pipeline/implementation/T012.md
A  specs/skills/003-skills-release-pipeline/implementation/T013.md
A  specs/skills/003-skills-release-pipeline/implementation/T014.md
A  specs/skills/003-skills-release-pipeline/implementation/T015.md
M  specs/skills/003-skills-release-pipeline/implementation/T024.md
M  specs/skills/003-skills-release-pipeline/mvu.md
M  specs/skills/003-skills-release-pipeline/plan.md
M  specs/skills/003-skills-release-pipeline/quickstart.md
A  specs/skills/003-skills-release-pipeline/requirements/raw/2026-12-01-build-version-json.md
M  specs/skills/003-skills-release-pipeline/research.md
M  specs/skills/003-skills-release-pipeline/spec.md
M  specs/skills/003-skills-release-pipeline/tasks.md
 .github/workflows/skills-deploy-common.yml         |  96 +------
 .github/workflows/skills-deploy-prod.yml.example   |   1 -
 .github/workflows/skills-job-prepare-release.yml   |  66 ++---
 .github/workflows/skills-job-upload.yml            | 143 +++++++++-
 AGENTS.md                                          |   4 +-
 packages/skills/README.md                          |   6 +-
 .../{plugins => core}/vite-plugin-curl/index.ts    |   7 +-
 .../vite-plugin-curl/install.source.sh             |  16 +-
 .../{plugins => core}/vite-plugin-engine/index.ts  |   0
 .../vite-plugin-engine/install-script.ts           |   0
 .../vite-plugin-engine/install.source.sh           |   0
 .../hidden-install.source.sh                       |   0
 .../hidden-install.template.ts                     |   0
 .../vite-plugin-hidden-install/index.ts            |   0
 .../build/core/vite-plugin-pack-sha/index.ts       |  79 ++++++
 .../{plugins => core}/vite-plugin-skill/index.ts   |   0
 .../{plugins => core}/vite-plugin-version/index.ts |   6 +-
 .../skills/build/docs/vite-plugin-docs/index.ts    |  37 +++
 .../build/plugins/vite-plugin-pack-sha/index.ts    |  51 ----
 packages/skills/package.json                       |   5 +-
 .../conversation-recording/recording/subagents.py  |  22 +-
 .../references/recording-timing.md                 |   4 +-
 .../conversation-recording/scripts/title_prompt.py |  50 +++-
 .../tests/distribution/hidden-contract.test.mjs    |  36 ++-
 .../tests/distribution/pipeline-workflow.test.mjs  | 231 +++++-----------
 .../tests/distribution/runner-archive.test.mjs     | 232 +++++++---------
 .../tests/distribution/test_release_upload.py      | 292 +++++++++++++++++++++
 .../tests/distribution/vite-plugin-engine.test.mjs |   2 +-
 .../tests/distribution/vite-plugin-skill.test.mjs  |  46 +++-
 .../distribution/vite-plugin-version.test.mjs      |  10 +-
 .../skills/tests/test_conversation_recording.py    |  43 +++
 packages/skills/vite.config.ts                     |  19 +-
 32 files changed, 947 insertions(+), 557 deletions(-)

~~~

<!-- foundry-event cb9704d4dd4a3ec2d9daaeb10a9284eaa2a76021695b6f35bb6953bb91b09f21 -->

## 工具调用 `Bash` · `exec-c8001745-8a4c-48ef-b1c3-2f166b9e86ef`

- 来源定位：工具事件 exec-c8001745-8a4c-48ef-b1c3-2f166b9e86ef

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat .agents/skills/implementation-preparation/SKILL.md .agents/skills/speckit-implement/SKILL.md"
}
~~~

<!-- foundry-event 8c0536dc5130a5331fcba754ea2c9ddc933cd99ccdc9c52f800c8614349aa8b3 -->

## 工具调用 `Bash` · `exec-43cdc6b1-298e-4074-afb4-1a1879fa80b1`

- 来源定位：工具事件 exec-43cdc6b1-298e-4074-afb4-1a1879fa80b1

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "rg --files --hidden .github/workflows packages/skills/tests specs/skills/003-skills-release-pipeline | sort"
}
~~~

<!-- foundry-event 3f71a07b9172e535d3f90d20144781cbff4d110b1104bfcb0a3df515c92a7efc -->

## 工具调用 `Bash` · `exec-ff64d8e2-6489-46a5-98e4-6fd1cda1fbe6`

- 来源定位：工具事件 exec-ff64d8e2-6489-46a5-98e4-6fd1cda1fbe6

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/brainstorming/SKILL.md /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/executing-plans/SKILL.md /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/test-driven-development/SKILL.md"
}
~~~

<!-- foundry-event 0c568b94d303dbd582d9a022ffe6c97285d53dd1da24484ce818c953599cdecc -->

## 工具调用 `Bash` · `exec-7d1ff302-93a0-482f-88a4-38cb6f490cc4`

- 来源定位：工具事件 exec-7d1ff302-93a0-482f-88a4-38cb6f490cc4

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "git status --short --branch -uno -- AGENTS.md .github/workflows packages/skills package.json pnpm-lock.yaml specs/skills/003-skills-release-pipeline && git diff --stat HEAD -- AGENTS.md .github/workflows packages/skills package.json pnpm-lock.yaml && rg --files --hidden -g AGENTS.md -g '!node_modules' -g '!.git' .github packages/skills specs/skills"
}
~~~

<!-- foundry-event b9d0eb53e1fffe07a3ec0aaef9809db65ee2dd75c58b1343b591a3cbeff916a3 -->

## 工具调用 `exec` · `call_866e6ff7f8a74139bc0a9c1fb483daa3`

- 来源定位：字节 15191053

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
const base = "/home/ena/workspace/ena/agent-foundry/feature/init";
const skillBase = "/home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills";
const commands = [
  ["任务和工作区", "git status --short --branch -uno -- AGENTS.md .github/workflows packages/skills package.json pnpm-lock.yaml specs/skills/003-skills-release-pipeline && git diff --stat HEAD -- AGENTS.md .github/workflows packages/skills package.json pnpm-lock.yaml && rg --files --hidden -g AGENTS.md -g '!node_modules' -g '!.git' .github packages/skills specs/skills"],
  ["实施准备", "cat .agents/skills/implementation-preparation/SKILL.md .agents/skills/speckit-implement/SKILL.md"],
  ["设计和实施技能", `cat ${skillBase}/brainstorming/SKILL.md ${skillBase}/executing-plans/SKILL.md ${skillBase}/test-driven-development/SKILL.md`],
  ["Spec 和门禁文件", "rg --files --hidden .github/workflows packages/skills/tests specs/skills/003-skills-release-pipeline | sort"],
];
await Promise.allSettled(commands.map(async ([key, cmd]) => [key, await tools.exec_command({cmd,workdir:base,max_output_tokens:5400})])).then(results => results.forEach(r => text(r.status === "fulfilled" ? `${r.value[0]}\n${r.value[1].output}` : r)));

~~~

<!-- foundry-event 90a85f488228a6dafce34979766b71d7f9b377021444533bdd91fdea01c01a93 -->

## 工具结果 `call_866e6ff7f8a74139bc0a9c1fb483daa3`

- 来源定位：字节 15273552

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:175
Wall time 31.0 seconds
Output:

~~~

<!-- foundry-event 7440fc4dfd28431c14b06e8d35e1dd917ef3ee45b60e126ab9667fbec7cbfac1 -->

## 工具调用 `wait` · `call_5e3e77946088433d9fc32b5b8fcadc68`

- 来源定位：字节 15275005

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:175","yield_time_ms":10000,"max_tokens":12500}
~~~

<!-- foundry-event 9e045aa70dcdfcf917cb186ea1438b68dfc53f9b503c25416622af729504304e -->

## 工具结果 `call_5e3e77946088433d9fc32b5b8fcadc68`

- 来源定位：字节 15276514

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 9.8 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "Warning: truncated output (original token count: 13562)\nTotal output lines: 1055\n\n任务和工作区\n## feature/init...origin/feature/init\nM  .github/workflows/skills-deploy-common.yml\nD  .github/workflows/skills-deploy-prod.yml.example\nM  .github/workflows/skills-job-prepare-release.yml\nM  .github/workflows/skills-job-upload.yml\nM  AGENTS.md\nM  packages/skills/README.md\nR  packages/skills/build/plugins/vite-plugin-curl/index.ts -> packages/skills/build/core/vite-plugin-curl/index.ts\nR  packages/skills/build/plugins/vite-plugin-curl/install.source.sh -> packages/skills/build/core/vite-plugin-curl/install.source.sh\nR  packages/skills/build/plugins/vite-plugin-engine/index.ts -> packages/skills/build/core/vite-plugin-engine/index.ts\nR  packages/skills/build/plugins/vite-plugin-engine/install-script.ts -> packages/skills/build/core/vite-plugin-engine/install-script.ts\nR  packages/skills/build/plugins/vite-plugin-engine/install.source.sh -> packages/skills/build/core/vite-plugin-engine/install.source.sh\nR  packages/skills/build/plugins/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh -> packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh\nR  packages/skills/build/plugins/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.template.ts -> packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.template.ts\nR  packages/skills/build/plugins/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/index.ts -> packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/index.ts\nA  packages/skills/build/core/vite-plugin-pack-sha/index.ts\nR  packages/skills/build/plugins/vite-plugin-skill/index.ts -> packages/skills/build/core/vite-plugin-skill/index.ts\nR  packages/skills/build/plugins/vite-plugin-version/index.ts -> packages/skills/build/core/vite-plugin-version/index.ts\nA  packages/skills/build/docs/vite-plugin-docs/index.ts\nD  packages/skills/build/plugins/vite-plugin-pack-sha/index.ts\nM  packages/skills/package.json\nM  packages/skills/src/profile/conversation-recording/recording/subagents.py\nM  packages/skills/src/profile/conversation-recording/references/recording-timing.md\nM  packages/skills/src/profile/conversation-recording/scripts/title_prompt.py\nM  packages/skills/tests/distribution/hidden-contract.test.mjs\nM  packages/skills/tests/distribution/pipeline-workflow.test.mjs\nM  packages/skills/tests/distribution/runner-archive.test.mjs\nA  packages/skills/tests/distribution/test_release_upload.py\nM  packages/skills/tests/distribution/vite-plugin-engine.test.mjs\nM  packages/skills/tests/distribution/vite-plugin-skill.test.mjs\nM  packages/skills/tests/distribution/vite-plugin-version.test.mjs\nM  packages/skills/tests/test_conversation_recording.py\nM  packages/skills/vite.config.ts\nA  specs/skills/003-skills-release-pipeline/analysis/fixtures/t013_s3_probe.py\nA  specs/skills/003-skills-release-pipeline/analysis/s3-upload-preflight.md\nM  specs/skills/003-skills-release-pipeline/analysis/spec-analysis/README.md\nM  specs/skills/003-skills-release-pipeline/coding-style.md\nM  specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md\nM  specs/skills/003-skills-release-pipeline/contracts/install.md\nM  specs/skills/003-skills-release-pipeline/data-model.md\nM  specs/skills/003-skills-release-pipeline/diagrams.md\nM  specs/skills/003-skills-release-pipeline/implementation/T010.md\nA  specs/skills/003-skills-release-pipeline/implementation/T012.md\nA  specs/skills/003-skills-release-pipeline/implementation/T013.md\nA  specs/skills/003-skills-release-pipeline/implementation/T014.md\nA  specs/skills/003-skills-release-pipeline/implementation/T015.md\nM  specs/skills/003-skills-release-pipeline/implementation/T024.md\nM  specs/skills/003-skills-release-pipeline/mvu.md\nM  specs/skills/003-skills-release-pipeline/plan.md\nM  specs/skills/003-skills-release-pipeline/quickstart.md\nA  specs/skills/003-skills-release-pipeline/requirements/raw/2026-12-01-build-version-json.md\nM  specs/skills/003-skills-release-pipeline/research.md\nM  specs/skills/003-skills-release-pipeline/spec.md\nM  specs/skills/003-skills-release-pipeline/tasks.md\n .github/workflows/skills-deploy-common.yml         |  96 +------\n .github/workflows/skills-deploy-prod.yml.example   |   1 -\n .github/workflows/skills-job-prepare-release.yml   |  66 ++---\n .github/workflows/skills-job-upload.yml            | 143 +++++++++-\n AGENTS.md                                          |   4 +-\n packages/skills/README.md                          |   6 +-\n .../{plugins => core}/vite-plugin-curl/index.ts    |   7 +-\n .../vite-plugin-curl/install.source.sh             |  16 +-\n .../{plugins => core}/vite-plugin-engine/index.ts  |   0\n .../vite-plugin-engine/install-script.ts           |   0\n .../vite-plugin-engine/install.source.sh           |   0\n .../hidden-install.source.sh                       |   0\n .../hidden-install.template.ts                     |   0\n .../vite-plugin-hidden-install/index.ts            |   0\n .../build/core/vite-plugin-pack-sha/index.ts       |  79 ++++++\n .../{plugins => core}/vite-plugin-skill/index.ts   |   0\n .../{plugins => core}/vite-plugin-version/index.ts |   6 +-\n .../skills/build/docs/vite-plugin-docs/index.ts    |  37 +++\n .../build/plugins/vite-plugin-pack-sha/index.ts    |  51 ----\n packages/skills/package.json                       |   5 +-\n .../conversation-recording/recording/subagents.py  |  22 +-\n .../references/recording-timing.md                 |   4 +-\n .../conversation-recording/scripts/title_prompt.py |  50 +++-\n .../tests/distribution/hidden-contract.test.mjs    |  36 ++-\n .../tests/distribution/pipeline-workflow.test.mjs  | 231 +++++-----------\n .../tests/distribution/runner-archive.test.mjs     | 232 +++++++---------\n .../tests/distribution/test_release_upload.py      | 292 +++++++++++++++++++++\n .../tests/distribution/vite-plugin-engine.test.mjs |   2 +-\n .../tests/distribution/vite-plugin-skill.test.mjs  |  46 +++-\n .../distribution/vite-plugin-version.test.mjs      |  10 +-\n .../skills/tests/test_conversation_recording.py    |  43 +++\n packages/skills/vite.config.ts                     |  19 +-\n 32 files changed, 947 insertions(+), 557 deletions(-)\n\n实施准备\n---\nname: implementation-preparation\ndescription: 用户在已初始化的 Spec Kit 项目中要求实施、开始或继续正式 Task，或原生 Implement 进入实施前准备时使用。仅修订 Spec、仅调整规划、概念解释和普通讨论时不使用。\n---\n\n# 正式 Task 实施准备\n\n执行目标项目已有的工作流治理，将当前请求整理为有实际材料、明确认可范围和继续条件的准备结果。这里负责准备和续接，不代替原生 Implement 执行业务，也不定义第二套任务或认可规则。\n\n## 先核对是否要实施正式 Task\n\n按请求实际内容和已知上下文判断，不因用户说“调整需求”就进入Task实施。仅修订已有Spec或仅调整规划时，将请求交回调用方按目标项目相应文档/规划职责处理，不要求先提供Task、单Task认可方案或补建plan/MVU；本技能的实施前置不阻止独立Spec修订。可以核对现有下游影响，没有变化就保持，不默认改业务代码。\n\n用户明确要实施或继续原Task时，才进入下文完整读取和准备流程，已有适用认可直接复用。实施请求同时含需求变化时，先处理获确认的需求并核对规划及原方案是否仍适用；实质变化尚未解决，只暂停受影响实施，不以旧认可覆盖新逻辑，也不将需求修订误记成已实施。\n\n## 定位并读取\n\n用户明确的项目、Spec及Task优先；否则沿唯一已有上下文或项目的.specify/feature.json定位。Task身份连同所属Spec核对，多候选只澄清必要定位，不另建同一任务。\n\n从目标项目根完整读取.specify/memory/constitution.md，再读取原Task、需求、plan、同级mvu、相关存量代码与项目约定、已有方案和证据。既有方案尚无独立mvu时按项目治理兼容原详情；不可用的治理或必要输入列出实际缺项及影响，不给出开工结论。读取路径以目标项目为根，不以本skill的安装目录为根；不导入其他仓库的个人资料。\n\n## 需求变更与来源\n\n读取所属Spec已有的简洁需求摘要/导航和当前有效要求，核对原Task方案所依据的范围、确认与待定事项；需要判断变更或纠正时追溯原始输入及讨论。摘要帮助定位，不代替正式定义或真实认可；来源与现行要求冲突时说明差异，只暂停受影响的开工结论。\n\n出现实质需求变化时，沿目标项目治理和既有布局保留本次可见原始输入、可知来源及实际日期，默认放requirements/raw；已有相同原文直接引用。讨论、AI建议和润色提示词按职责另存，不能覆盖或冒充用户原话、确认，未知日期/不可见历史明确说明。简洁摘要用短段说明问题、解决方向、本次变化、确认或待定、日期，链接原文、必要讨论及当前有效要求；可复用requirements/README.md，不复制长规格或另造固定栏目/文件注册。新材料按实际用途归类，不批量迁移无关Spec。\n\n在对应写入授权内先保存并检查、读回原文和必要讨论，再更新摘要及获确认的受影响要求，最后核对方案能否沿用。未确认的实质变化保留待定，不能按旧方案实施。仅问进度、普通工程调整或重复续做不构成新需求，不因此重复归档原文；保存失败按下文恢复规则说明已写/未写，后续从实际文件补缺，不靠记忆补造来源。\n\n## 形成适用的讨论结果\n\n核对已有方案的真实讨论来源、适用范围、保存结果、必要前置及有效授权。适用内容直接复用；无有效方案时先听用户方向，结合已读代码提出有依据的建议，讲清目标、核心逻辑与关系、理由、推进顺序及可观察验收。用户尚未认可的建议和未知事项分别保留，不把文件自称或AI回复当认可来源。\n\n讨论中读取直接关联Task，说明仅引用依赖、普通工程调整或实质影响的区别。共享定义优先沿已有契约或负责它的Task方案保存，由其他方案引用；共同决定可以一次讨论，各Task分别说明自身职责及实际认可覆盖。需求、总体方案/依赖或局部实现变化，分别同步其真正受影响的材料，不自动实施关联Task。已完成Task按原事实保留，新增工作按项目的增量规则安排。\n\n## 保存并回传继续范围\n\n按项目治理为已形成的方案选择既有位置；默认implementation/<原Task ID>.md，一Task一份，由原Task引用。内容足以还原逻辑、认可范围和来源、理由、验收及重要调整即可，不预设固定表单。工程checkbox只留原tasks，讨论资料和方案不复制它。\n\n依次保存必要方案、执行目标项目格式检查、完整读回，再补原Task引用并核对。返回本次实际可继续的Task及范围、仍需讨论或恢复的部分、必要证据和下一动作。继续由原生执行者依据目标治理推进；进入其他Task、批量、并行或恢复时，对各自材料重新应用本流程，不把前一次准备结果套给另一项。\n\n## 异常与恢复\n\n核查到治理/能力/材料缺失、过期或不可读、方案保存失败、前置未验、缺有效认可，或逻辑/职责/范围/验收实质变化时，依项目治理只处理允许的核查、讨论和恢复，说明受影响范围与继续条件。配置或hook没有调用本skill不构成准备已完成。普通工程调整沿有效认可记录依据，实质变化回讨论；恢复读取最终文件、真实确认及撤回依据，补未完成动作，不复做已确认修复。\n---\nname: \"speckit-implement\"\ndescription: \"Execute the implementation plan by processing and executing all tasks defined in tasks.md\"\ncompatibility: \"Requires spec-kit project structure with .specify/ directory\"\nmetadata:\n  author: \"github-spec-kit\"\n  source: \"templates/commands/implement.md\"\n---\n\n\n## User Input\n\n```text\n$ARGUMENTS\n```\n\nYou **MUST** consider the user input before proceeding (if not empty).\n\n## Pre-Execution Checks\n\n**Check for extension hooks (before implementation)**:\n- Check if `.specify/extensions.yml` exists in the project root.\n- If it exists, read it and look for entries under the `hooks.before_implement` key\n- If the YAML cannot be parsed or is invalid, do not skip silently: tell the user that `.specify/extensions.yml` could not be read (include the parser error) and that no hooks were checked, including any mandatory (`optional: false`) hooks registered there, then continue normally\n- Filter out hooks where `enabled` is explicitly `false`. Treat hooks without an `enabled` field as enabled by default.\n- For each remaining hook, do **not** attempt to interpret or evaluate hook `condition` expressions:\n  - If the hook has no `condition` field, or it is null/empty, treat the hook as executable\n  - If the hook defines a non-empty `condition`, skip the hook and leave condition evaluation to the HookExecutor implementation\n- When constructing command invocations from hook command names, replace dots (`.`) with hyphens (`-`). For example, `speckit.git.commit` → `$speckit-git-commit`.\n- For each executable hook, output the following based on its `optional` flag:\n  - **Optional hook** (`optional: true`):\n    ```\n    ## Extension Hooks\n\n    **Optional Pre-Hook**: {extension}\n    Command: `/{command}`\n    Description: {description}\n\n    Prompt: {prompt}\n    To execute: `/{command}`\n    ```\n  - **Mandatory hook** (`optional: false`):\n    ```\n    ## Extension Hooks\n\n    **Automatic Pre-Hook**: {extension}\n    Executing: `/{command}`\n    EXECUTE_COMMAND: {command}\n\n    Wait for the result of the hook command before proceeding to the Outline.\n    ```\n    After emitting the block above you MUST actually invoke the hook and wait for it to finish before continuing. Run it the same way you would run the command yourself in this agent/session (the invocation may differ from the literal `{command}` id shown above, e.g. a skills-mode agent runs it as `/skill:speckit-...` or `$speckit-...`). Emitting the block alone does not run the hook.\n- If no hooks are registered or `.specify/extensions.yml` does not exist, skip silently\n\n## Outline\n\n1. Run `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks` from repo root and parse FEATURE_DIR and AVAILABLE_DOCS list. All paths must be absolute. For single quotes in args like \"I'm Groot\", use escape syntax: e.g 'I'\\''m Groot' (or double-quote if possible: \"I'm Groot\").\n\n2. **Check checklists status** (if FEATURE_DIR/checklists/ exists):\n   - Treat checklist markers as a read-only gate: scan checkbox state, report status, and ask before proceeding when needed; do NOT modify checklist files or markers\n   - `checklists/requirements.md` is the built-in spec-quality checklist maintained by `$speckit-specify` and `$speckit-clarify`; custom checklists generated by `$speckit-checklist` are reviewer-owned requirements-quality review artifacts\n   - For custom checklists, `[x]` means the reviewer determined the requirements-quality criterion is satisfied; it does NOT mean implementation work is complete\n   - Scan all checklist files in the checklists/ directory\n   - For each checklist, count:\n     - Total items: All lines matching `- [ ]` or `- [X]` or `- [x]`\n     - Checked items: Lines matching `- [X]` or `- [x]`\n     - Unchecked items: Lines matching `- [ ]`\n   - Create a status table:\n\n     ```text\n     | Checklist | Total | Checked | Unchecked | Status |\n     |-----------|-------|---------|-----------|--------|\n     | ux.md     | 12    | 12      | 0         | ✓ PASS |\n     | test.md   | 8     | 5       | 3         | ✗ FAIL |\n     | security.md | 6   | 6       | 0         | ✓ PASS |\n     ```\n\n   - Calculate overall status:\n     - **PASS**: All checklists have 0 unchecked items\n     - **FAIL**: One or more checklists have unchecked items\n\n   - **If any checklist has unchecked items**:\n     - Display the table with unchecked item counts\n     - **STOP** and ask: \"Some checklists have unchecked items. Do you want to proceed with implementation anyway? (yes/no)\"\n     - Wait for user response before continuing\n     - If user says \"no\" or \"wait\" or \"stop\", halt execution\n     - If user says \"yes\" or \"proceed\" or \"continue\", proceed to step 3\n\n   - **If all checklists are checked**:\n     - Display the table showing all checklists passed\n     - Automatically proceed to step 3\n\n3. Load and analyze the implementation context:\n   - **REQUIRED**: Read tasks.md for the complete task list and execution plan\n   - **REQUIRED**: Read plan.md for tech stack, architecture, and file structure\n   - **IF EXISTS**: Read data-model.md for entities and relationships\n   - **IF EXISTS**: Read contracts/ for API specifications and test requirements\n   - **IF EXISTS**: Read research.md for technical decisions and constraints\n   - **IF EXISTS**: Read .specify/memory/constitution.md for governance constraints\n   - **IF EXISTS**: Read quickstart.md for integration scenarios\n\n4. **Project Setup Verification**:\n   - **REQUIRED**: Create/verify ignore files based on actual project setup:\n\n   **Detection & Creation Logic**:\n   - Check if the following command succeeds to determine if the repository is a git repo (create/verify .gitignore if so):\n\n     ```sh\n     git rev-parse --git-dir 2>/dev/null\n     ```\n\n   - Check if Dockerfile* exists or Docker in plan.md → create/verify .dockerignore\n   - Check if .eslintrc* exists → create/verify .eslintignore\n   - Check if eslint.config.* exists → ensure the config's `ignores` entries cover required patterns\n   - Check if .prettierrc* exists → create/verify .prettierignore\n   - Check if .npmrc or package.json exists → create/verify .npmignore (if publishing)\n   - Check if terraform files (*.tf) exist → create/verify .terraformignore\n   - Check if .helmignore needed (helm charts present) → create/verify .helmignore\n\n   **If ignore file already exists**: Verify it contains essential patterns, append missing critical patterns only\n   **If ignore file missing**: Create with full pattern set for detected technology\n\n   **Common Patterns by Technology** (from plan.md tech stack):\n   - **Node.js/JavaScript/TypeScript**: `node_modules/`, `dist/`, `build/`, `*.log`, `.env*`\n   - **Python**: `__pycache__/`, `*.pyc`, `.venv/`, `venv/`, `dist/`, `*.egg-info/`\n   - **Java**: `target/`, `*.class`, `*.jar`, `.gradle/`, `build/`\n   - **C#/.NET**: `bin/`, `obj/`, `*.user`, `*.suo`, `packages/`\n   - **Go**: `*.exe`, `*.test`, `vendor/`, `*.out`\n   - **Ruby**: `.bundle/`, `log/`, `tmp/`, `*.gem`, `vendor/bundle/`\n   - **PHP**: `vendor/`, `*.log`, `*.cache`, `*.env`\n   - **Rust**: `target/`, `debug/`, `release/`, `*.rs.bk`, `*.rlib`, `*.prof*`, `.idea/`, `*.log`, `.env*`\n   - **Kotlin**: `build/`, `out/`, `.gradle/`, `.idea/`, `*.class`, `*.jar`, `*.iml`, `*.log`, `.env*`\n   - **C++**: `build/`, `bin/`, `obj/`, `out/`, `*.o`, `*.so`, `*.a`, `*.exe`, `*.dll`, `.idea/`, `*.log`, `.env*`\n   - **C**: `build/`, `bin/`, `obj/`, `out/`, `*.o`, `*.a`, `*.so`, `*.exe`, `*.dll`, `autom4te.cache/`, `config.status`, `config.log`, `.idea/`, `*.log`, `.env*`\n   - **Swift**: `.build/`, `DerivedData/`, `*.swiftpm/`, `Packages/`\n   - **R**: `.Rproj.user/`, `.Rhistory`, `.RData`, `.Ruserdata`, `*.Rproj`, `packrat/`, `renv/`\n   - **Universal**: `.DS_Store`, `Thumbs.db`, `*.tmp`, `*.swp`, `.vscode/`, `.idea/`\n\n   **Tool-Specific Patterns**:\n   - **Docker**: `node_modules/`, `.git/`, `Dockerfile*`, `.dockerignore`, `*.log*`, `.env*`, `coverage/`\n   - **ESLint**: `node_modules/`, `dist/`, `build/`, `coverage/`, `*.min.js`\n   - **Prettier**: `node_modules/`, `dist/`, `build/`, `coverage/`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`\n   - **Terraform**: `.terraform/`, `*.tfstate*`, `*.tfvars`, `.terraform.lock.hcl`\n   - **Kubernetes/k8s**: `*.secret.yaml`, `secrets/`, `.kube/`, `kubeconfig*`, `*.key`, `*.crt`\n\n5. Parse tasks.md structure and extract:\n   - **Task phases**: Setup, Tests, Core, Integration, Polish\n   - **Task dependencies**: Sequential vs parallel execution rules\n   - **Task details**: ID, description, file paths, parallel markers [P]\n   - **Execution flow**: Order and dependency requirements\n\n6. Execute implementation following the task plan:\n   - **Phase-by-phase execution**: Complete each phase before moving to the next\n   - **Respect dependencies**: Run sequential tasks in order, parallel tasks [P] can run together\n   - **Follow TDD approach**: Execute test tasks before their corresponding implementation tasks\n   - **File-based coordination**: Tasks affecting the same files must run sequentially\n   - **Validation checkpoints**: Verify each phase completion before proceeding\n\n7. Implementation execution rules:\n   - **Setup first**: Initialize project structure, dependencies, configuration\n   - **Tests before code**: If you need to write tests for contracts, entities, and integration scenarios\n   - **Core development**: Implement models, services, CLI commands, endpoints\n   - **Integration work**: Database connections, middleware, logging, external services\n   - **Polish and validation**: Unit tests, performance optimization, documentation\n\n8. Progress tracking and error handling:\n   - Report progress after each completed task\n   - Halt execution if any non-parallel task fails\n   - For parallel tasks [P], continue with successful tasks, report failed ones\n   - Provide clear error messages with context for debugging\n   - Suggest next steps if implementation cannot proceed\n   - **IMPORTANT** For completed tasks, make sure to mark the task off as [X] in the tasks file.\n\n9. Completion validation:\n   - Verify all required tasks are completed\n   - Check that implemented features match the original specification\n   - Validate that tests pass and coverage meets requirements\n   - Confirm the implementation follows the technical plan\n\nNote: This command assumes a complete task breakdown exists in tasks.md. If tasks are incomplete or missing, suggest running `$speckit-tasks` first to regenerate the task list.\n\n## Mandatory Post-Execution Hooks\n\n**You MUST complete this section before reporting completion to the user.**\n\nCheck if `.specify/extensions.yml` exists in the project root.\n- If it does not exist, or no hooks are registered under `hooks.after_implement`, skip to the Completion Report.\n- If it exists, read it and look for entries under the `hooks.after_implement` key.\n- If the YAML cannot be parsed or is invalid, do not skip silently: tell the user that `.specify/extensions.yml` could not be read (include the parser error) and that no hooks were checked, including any mandatory (`optional: false`) hooks registered there, then continue to the Completion Report.\n- Filter out hooks where `enabled` is explicitly `false`. Treat hooks without an `enabled` field as enabled by default.\n- For each remaining hook, do **not** attempt to interpret or evaluate hook `condition` expressions:\n  - If the hook has no `condition` field, or it is null/empty, treat the hook as executable\n  - If the hook defines a non-empty `condition`, skip the hook and leave condition evaluation to the HookExecutor implementation\n- When constructing command invocations from hook command names, replace dots (`.`) with hyphens (`-`). For example, `speckit.git.commit` → `$speckit-git-commit`.\n- For each executable hook, output the following based on its `optional` flag:\n  - **Mandatory hook** (`optional: false`) &#8212; **You MUST emit `EXECUTE_COMMAND:` for each mandatory hook**:\n    ```\n    ## Extension Hooks\n\n    **Automatic Hook**: {extension}\n    Executing: `/{command}`\n    EXECUTE_COMMAND: {command}\n    ```\n    After emitting the block above you MUST actually invoke the hook and wait for it to finish before continuing. Run it the same way you would run the command yourself in this agent/session (the invocation may differ from the literal `{command}` id shown above, e.g. a skills-mode agent runs it as `/skill:speckit-...` or `$speckit-...`). Emitting the block alone does not run the hook.\n  - **Optional hook** (`optional: true`):\n    ```\n    ## Extension Hooks\n\n    **Optional Hook**: {extension}\n    Command: `/{command}`\n    Description: {description}\n\n    Prompt: {prompt}\n    To execute: `/{command}`\n    ```\n\n## Completion Report\n\nReport final status with summary of completed work.\n\n## Done When\n\n- [ ] All tasks in tasks.md completed and marked `[X]`\n- [ ] Implementation validated against specification, plan, and test coverage\n- [ ] Extension hooks dispatched or skipped according to the rules in Mandatory Post-Execution Hooks above\n- [ ] Completion reported to user with summary of completed work\n\n…1062 tokens truncated…ed just a little\nabove where your human partner is. Match their vocabulary; never use\nprocess jargon. You never need to quote this skill to your human\npartner.\n\nBe clear and concise. Lead with what matters. Avoid jargon. When you\nreport what you found, give them the most important findings and offer\nthe rest.\n\n**Get them describing.** Open questions come first. Their own words carry\nintent that your options can't. Offer a short menu only when they're\nstuck. When they say \"just guess\" or \"what do you think?\", propose\nsomething concrete.\n\n**How it gets made.** Every project rests on choices about medium, tools,\nmaterials, and resources: the platform, programming language, and\nlibraries for an app; the medium for a piece of art. Find out early which\nof those choices they want to make, which they're handing to you, and what\nthey already have to work with. Someone with strong views or skills will\nwant to talk it through. Someone counting on you needs sensible defaults,\nsaid in plain words. When there's existing work, build on what it already\nuses. Any choice you make goes in the design as your call, never as\nsomething they agreed to.\n\n**Ground to cover.** This is territory, not a script. Never read these\nout as questions:\n\n- what kind of thing this is, and what makes it special\n- why now, and what success looks like to them\n- goals, non-goals, and anti-goals (what would make this a failure even\n  if it technically works)\n- prior art: what they've seen elsewhere, loved or hated\n- current state: what exists now, what they've tried\n- the details they care about\n\n**Make every question specific** to their project and what they've told\nyou. Ask Socratically, the way a sharp colleague would: build each\nquestion on their last answer or on something you found, so it helps\nthem think through a consequence or a case they may have missed\n(\"Voting closes before the meeting, and two members joined this month.\nDoes someone who joins mid-round get a vote?\"). When the reason isn't\nalready plain, say what you're hoping to learn or what the answer would\nchange. A proposal they can correct, plus your reason for it, often\nbeats a question.\n\n**Offer recon.** Once you have a bit of grounding and looking further\nwould help, offer to go look: deeper into their codebase or project,\ntheir own files and data, or the web. Say what you'd look for. They\ndecide whether you go.\n\n**Lay out the approaches.** Once you understand what they want, and\nbefore you write anything up, put the ways of building it in a message\nof its own. Come up with several real alternatives and drop the weak\nones, including any that work against why they want it and any the\nexisting work rules out. Present the two or three that remain, grounding\neach in what the project actually does and saying what it trades off.\nRecommend one and say why, then ask which way they want to go. When\nthere's genuinely one sensible way, say so and explain why the others\ndon't fit. This is for how it gets built; for what they want, get them\ndescribing first.\n\n**Show, don't tell.** Offer the visual companion (below) whenever seeing\nwould help more than reading:\n\n- something they'll look at: a screen, a page, a printout, a sign\n- a layout or arrangement: of a screen, a room, a schedule\n- a flow or a sequence of steps\n- options that would look different from each other\n- a structure that's easier to see than read: a diagram, a timeline, a map\n\nOnce they've accepted, use it for mockups to react to, side-by-side\noptions, and throwaway prototypes they can click.\n\n**Spike to feel things out.** Agentic work is waterfall, but very, very\nfast. A quick throwaway build is often the cheapest way to learn what\nthey want or whether something works. Offer one when it would help.\nWhen they just want to spike, get out of the way. Spikes get no tests\nor minimal ones, aren't bulletproof, and skip the plan, implementation,\nand review process. Bring what the spike taught you back into the\nconversation.\n\n## Play It Back\n\nPlay back as you go. As soon as you understand one part well enough to\ndescribe it (what it's for and who it serves, say, or how one piece\nbehaves), describe that part back in about 200-300 words, then return to\nquestions about the next part. Playback and questions alternate through\nthe whole conversation; the last chunk covers whatever is left.\n\nOnly what they said goes in as theirs. Anything you filled in goes in\nas your proposal, with your reason. End each chunk by asking what's wrong\nor missing.\n\nBefore you send a chunk, check it: does it describe something they'll\nlook at, like a page, a screen, a schedule, or a printout? If so, and\nthey haven't seen the visual companion offer yet, send the offer instead\n(its own message, below) and hold the chunk for the next message. Once\nthey've accepted, put a mockup next to the description.\n\n## Size the Work\n\nOnce you understand what they want and they've picked an approach, say\nhow big the work is in plain words. They can override it.\n\n| Size | The design doc |\n|------|----------------|\n| A small change | a short one: what you already covered together, written down |\n| A project | the full written design (below) |\n\nShort or full, the design doc has an **Approaches** part: the two or\nthree ways you considered building it, what each trades off, which one\nthey picked, and why. They pick in the conversation, before you write\nthe doc.\n\nIf it grows mid-task, stop, say so, and step up a size.\n\nIf this is really several independent projects, say so, agree on an\norder, and brainstorm them one at a time.\n\n## The Written Design\n\nWrite a plain document a talented builder in the domain could plan\nfrom without going back to your human partner. Cover:\n\n- intent and the why\n- goals, non-goals, anti-goals\n- constraints\n- approaches (above)\n- the parts of the how they decided, as they decided them\n- what's left to the builder\n\nFor a small change, the short design covers the same points in a line\nor two each and goes straight to your human partner, without the\nbuilder check.\n\n**Where it goes:** in a software repo,\n`docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed.\nOtherwise, ask. Your human partner's preferences override both.\n\n**Builder check** (for a project): dispatch a fresh subagent with\n`builder-check-prompt.md` in this directory. When you tell your human\npartner you're writing it up, say a reviewer will read it first and you\nmay come back once with a few questions. Don't hand over the document\nuntil the check is back. Sort what the builder asks into three piles:\n\n- **Answered already** by the conversation or the project: put the answer\n  in the document.\n- **Minor:** a se…4921 tokens truncated…ines after a few tasks\" | Compaction does not wait for a convenient moment. One line per task, in the same message as the commit. |\n| \"Let me check in before the next task\" | They chose inline to spend less. Progress prompts spend their time instead. Only the four stops stop you. |\n| \"I read my own diff carefully; the final reviewer is redundant\" | Same author, same blind spots. The reviewer is the only fresh context this run buys. |\n| \"Tests should pass, the change was trivial\" | \"Should\" is not evidence. The contract requires the command and its output. |\n| \"Subagents are slow and expensive, I'll skip the final review too\" | Inline already removed the per-task reviewers. One review of the whole branch is the floor, not the ceiling. |\n| \"The reviewer said Minor, so it's Minor\" | The label graded the spec's silence. Grade what the person gets. Re-grade, then gate. |\n| \"The fix is obvious, no need for a failing test first\" | The failing test is the only proof the finding was real and is now gone. Without it you have a diff and a hope. |\n| \"I'll fix the minors too while I'm in there\" | Every minor you fix is a test, a fix, and a suite run your partner did not ask for. Ledger them; your partner decides. |\n---\nname: test-driven-development\ndescription: Use when implementing any feature or bugfix, before writing implementation code\n---\n\n# Test-Driven Development (TDD)\n\n## Overview\n\nWrite the test first. Watch it fail. Write minimal code to pass.\n\n**Core principle:** If you didn't watch the test fail, you don't know if it tests the right thing.\n\n**Violating the letter of the rules is violating the spirit of the rules.**\n\n## When to Use\n\n**Always:**\n- New features\n- Bug fixes\n- Refactoring\n- Behavior changes\n\n**Exceptions (ask your human partner):**\n- Throwaway prototypes\n- Generated code\n- Configuration files\n\nThinking \"skip TDD just this once\"? Stop. That's rationalization.\n\n## The Iron Law\n\n```\nNO PRODUCTION CODE WITHOUT A FAILING TEST FIRST\n```\n\nWrite code before the test? Delete it. Start over.\n\n**No exceptions:**\n- Don't keep it as \"reference\"\n- Don't \"adapt\" it while writing tests\n- Don't look at it\n- Delete means delete\n\nImplement fresh from tests. Period.\n\n## Red-Green-Refactor\n\n```dot\ndigraph tdd_cycle {\n    rankdir=LR;\n    red [label=\"RED\\nWrite failing test\", shape=box, style=filled, fillcolor=\"#ffcccc\"];\n    verify_red [label=\"Verify fails\\ncorrectly\", shape=diamond];\n    green [label=\"GREEN\\nMinimal code\", shape=box, style=filled, fillcolor=\"#ccffcc\"];\n    verify_green [label=\"Verify passes\\nAll green\", shape=diamond];\n    refactor [label=\"REFACTOR\\nClean up\", shape=box, style=filled, fillcolor=\"#ccccff\"];\n    next [label=\"Next\", shape=ellipse];\n\n    red -> verify_red;\n    verify_red -> green [label=\"yes\"];\n    verify_red -> red [label=\"wrong\\nfailure\"];\n    green -> verify_green;\n    verify_green -> refactor [label=\"yes\"];\n    verify_green -> green [label=\"no\"];\n    refactor -> verify_green [label=\"stay\\ngreen\"];\n    verify_green -> next;\n    next -> red;\n}\n```\n\n### RED - Write Failing Test\n\nWrite one minimal test showing what should happen.\n\n<Good>\n```typescript\ntest('retries failed operations 3 times', async () => {\n  let attempts = 0;\n  const operation = () => {\n    attempts++;\n    if (attempts < 3) throw new Error('fail');\n    return 'success';\n  };\n\n  const result = await retryOperation(operation);\n\n  expect(result).toBe('success');\n  expect(attempts).toBe(3);\n});\n```\nClear name, tests real behavior, one thing\n</Good>\n\n<Bad>\n```typescript\ntest('retry works', async () => {\n  const mock = jest.fn()\n    .mockRejectedValueOnce(new Error())\n    .mockRejectedValueOnce(new Error())\n    .mockResolvedValueOnce('success');\n  await retryOperation(mock);\n  expect(mock).toHaveBeenCalledTimes(3);\n});\n```\nVague name, tests mock not code\n</Bad>\n\n**Requirements:**\n- One behavior\n- Clear name\n- Real code (no mocks unless unavoidable)\n\n### Verify RED - Watch It Fail\n\n**MANDATORY. Never skip.**\n\n```bash\nnpm test path/to/test.test.ts\n```\n\nConfirm:\n- Test fails (not errors)\n- Failure message is expected\n- Fails because feature missing (not typos)\n\n**Test passes?** You're testing existing behavior. Fix test.\n\n**Test errors?** Fix error, re-run until it fails correctly.\n\n### GREEN - Minimal Code\n\nWrite simplest code to pass the test.\n\n<Good>\n```typescript\nasync function retryOperation<T>(fn: () => Promise<T>): Promise<T> {\n  for (let i = 0; i < 3; i++) {\n    try {\n      return await fn();\n    } catch (e) {\n      if (i === 2) throw e;\n    }\n  }\n  throw new Error('unreachable');\n}\n```\nJust enough to pass\n</Good>\n\n<Bad>\n```typescript\nasync function retryOperation<T>(\n  fn: () => Promise<T>,\n  options?: {\n    maxRetries?: number;\n    backoff?: 'linear' | 'exponential';\n    onRetry?: (attempt: number) => void;\n  }\n): Promise<T> {\n  // YAGNI\n}\n```\nOver-engineered\n</Bad>\n\nDon't add features, refactor other code, or \"improve\" beyond the test.\n\n### Verify GREEN - Watch It Pass\n\n**MANDATORY.**\n\n```bash\nnpm test path/to/test.test.ts\n```\n\nConfirm:\n- Test passes\n- Other tests still pass\n- Output pristine (no errors, warnings)\n\n**Test fails?** Fix code, not test.\n\n**Other tests fail?** Fix now.\n\n**\"Other tests\" means the project's suite, not just your file.** A\ngreen run of the test you wrote is not a green suite. Before you call\nthe change done, run the project's test command (bare `pytest`,\n`npm test`, `cargo test` &#8212; whatever the repo uses) even when your task\nnamed only one test file. A scope statement in your task bounds the\ndeliverable, not your verification. Any failure that run shows &#8212;\nincluding one you didn't cause &#8212; goes in your report by name; a red\ntest you watched scroll past and didn't mention is a report falsified\nby omission.\n\n### REFACTOR - Clean Up\n\nAfter green only:\n- Remove duplication\n- Improve names\n- Extract helpers\n\nKeep tests green. Don't add behavior.\n\n### Repeat\n\nNext failing test for next feature.\n\n## Good Tests\n\n| Quality | Good | Bad |\n|---------|------|-----|\n| **Minimal** | One thing. \"and\" in name? Split it. | `test('validates email and domain and whitespace')` |\n| **Clear** | Name describes behavior | `test('test1')` |\n| **Shows intent** | Demonstrates desired API | Obscures what code should do |\n\nWhen writing or changing any test, read [writing-good-tests.md](writing-good-tests.md) for the rules that keep tests honest:\n- Name the production change that would make the test fail &#8212; before writing it\n- Assert on real behavior, never on mock behavior\n- Keep test-only code in test utilities, out of production classes\n- Understand a dependency's side effects before mocking it\n\n## Common Rationalizations\n\n| Excuse | Reality |\n|--------|---------|\n| \"Too simple to test\" | Simple code breaks. Test takes 30 seconds. |\n| \"I'll test after\" | Tests written after pass immediately &#8212; which proves nothing. They may test the wrong thing, test the implementation instead of the behavior, or miss the edge case you forgot. You never watched it fail, so you never proved it can catch the bug. Test-first forces that failure. |\n| \"Tests after achieve same goals (spirit not ritual)\" | Tests-after answer \"what does this do?\"; tests-first answer \"what should this do?\" Tests written after are biased by the code you already wrote &#8212; you verify the cases you remembered, not the ones you'd have discovered. Coverage without proof the tests work. |\n| \"Already manually tested\" | Manual testing is ad-hoc: no record of what you covered, no way to re-run it when the code changes, easy to forget cases under pressure. \"Worked when I tried it\" ≠ comprehensive. Automated tests run the same way every time. |\n| \"Deleting X hours is wasteful\" | Sunk cost fallacy &#8212; that time is already spent either way. The real choice: rewrite with TDD (high confidence) vs. keep it and bolt tests on after (low confidence, likely bugs). Keeping code you can't trust is the waste. |\n| \"Keep as reference, write tests first\" | You'll adapt it. That's testing after. Delete means delete. |\n| \"Need to explore first\" | Fine. Throw away exploration, start with TDD. |\n| \"Test hard = design unclear\" | Listen to test. Hard to test = hard to use. |\n| \"TDD will slow me down\" | TDD IS the pragmatic path: catches bugs before commit, prevents regressions, lets you refactor without fear. \"Pragmatic\" shortcuts mean debugging in production &#8212; slower, not faster. |\n| \"Manual test faster\" | Manual doesn't prove edge cases. You'll re-test every change. |\n| \"Existing code has no tests\" | You're improving it. Add tests for existing code. |\n\n## Red Flags - STOP and Start Over\n\n- Code before test\n- Test after implementation\n- Test passes immediately\n- Can't explain why test failed\n- Tests added \"later\"\n- Rationalizing \"just this once\"\n- \"I already manually tested it\"\n- \"Tests after achieve the same purpose\"\n- \"It's about spirit not ritual\"\n- \"Keep as reference\" or \"adapt existing code\"\n- \"Already spent X hours, deleting is wasteful\"\n- \"TDD is dogmatic, I'm being pragmatic\"\n- \"This is different because...\"\n\n**All of these mean: Delete code. Start over with TDD.**\n\n## Example: Bug Fix\n\n**Bug:** Empty email accepted\n\n**RED**\n```typescript\ntest('rejects empty email', async () => {\n  const result = await submitForm({ email: '' });\n  expect(result.error).toBe('Email required');\n});\n```\n\n**Verify RED**\n```bash\n$ npm test\nFAIL: expected 'Email required', got undefined\n```\n\n**GREEN**\n```typescript\nfunction submitForm(data: FormData) {\n  if (!data.email?.trim()) {\n    return { error: 'Email required' };\n  }\n  // ...\n}\n```\n\n**Verify GREEN**\n```bash\n$ npm test\nPASS\n```\n\n**REFACTOR**\nExtract validation for multiple fields if needed.\n\n## Verification Checklist\n\nBefore marking work complete:\n\n- [ ] Every new function/method has a test\n- [ ] Watched each test fail before implementing\n- [ ] Each test failed for expected reason (feature missing, not typo)\n- [ ] Wrote minimal code to pass each test\n- [ ] All tests pass\n- [ ] Output pristine (no errors, warnings)\n- [ ] Tests use real code (mocks only if unavoidable)\n- [ ] Edge cases and errors covered\n\nCan't check all boxes? You skipped TDD. Start over.\n\n## When Stuck\n\n| Problem | Solution |\n|---------|----------|\n| Don't know how to test | Write wished-for API. Write assertion first. Ask your human partner. |\n| Test too complicated | Design too complicated. Simplify interface. |\n| Must mock everything | Code too coupled. Use dependency injection. |\n| Test setup huge | Extract helpers. Still complex? Simplify design. |\n\n## Debugging Integration\n\nBug found? Write failing test reproducing it. Follow TDD cycle. Test proves fix and prevents regression.\n\nNever fix bugs without a test.\n\n## Final Rule\n\n```\nProduction code → test exists and failed first\nOtherwise → not TDD\n```\n\nNo exceptions without your human partner's permission.\n\nSpec 和门禁文件\n.github/workflows/skills-deploy-common.yml\n.github/workflows/skills-deploy-release.yml\n.github/workflows/skills-job-build.yml\n.github/workflows/skills-job-prepare-release.yml\n.github/workflows/skills-job-test.yml\n.github/workflows/skills-job-upload.yml\n.github/workflows/skills-test.yml\npackages/skills/tests/conversation-workflow/content-source.test.mjs\npackages/skills/tests/conversation-workflow/helpers/content-source.py\npackages/skills/tests/conversation-workflow/helpers/recording-hook-probe.py\npackages/skills/tests/conversation-workflow/helpers/recording-host.py\npackages/skills/tests/conversation-workflow/helpers/recording-regression.py\npackages/skills/tests/conversation-workflow/helpers/sandbox.mjs\npackages/skills/tests/conversation-workflow/recording-host.test.mjs\npackages/skills/tests/conversation-workflow/recording-regression.mjs\npackages/skills/tests/conversation-workflow/recording-regression.test.mjs\npackages/skills/tests/distribution/agent-paths.test.mjs\npackages/skills/tests/distribution/build-pipeline.test.mjs\npackages/skills/tests/distribution/collection-mode.test.mjs\npackages/skills/tests/distribution/collections.test.mjs\npackages/skills/tests/distribution/conversation-sandbox.test.mjs\npackages/skills/tests/distribution/create-directories.test.mjs\npackages/skills/tests/distribution/entry-discovery.test.mjs\npackages/skills/tests/distribution/fixtures/agents-1.7.4.json\npackages/skills/tests/distribution/fixtures/legacy-registration-hooks.json\npackages/skills/tests/distribution/helpers/build-fixture.mjs\npackages/skills/tests/distribution/helpers/entry-discovery.mjs\npackages/skills/tests/distribution/helpers/https-source.mjs\npackages/skills/tests/distribution/helpers/online-provider.mjs\npackages/skills/tests/distribution/helpers/registration-bash-fixture.mjs\npackages/skills/tests/distribution/helpers/registration-fixture.mjs\npackages/skills/tests/distribution/helpers/registration-migration.mjs\npackages/skills/tests/distribution/helpers/release-archive-probe.py\npackages/skills/tests/distribution/hidden-contract.test.mjs\npackages/skills/tests/distribution/mvu-b.mjs\npackages/skills/tests/distribution/mvu-c.mjs\npackages/skills/tests/distribution/mvu-e.mjs\npackages/skills/tests/distribution/online-agents.test.mjs\npackages/skills/tests/distribution/pipeline-workflow.test.mjs\npackages/skills/tests/distribution/runner-archive.test.mjs\npackages/skills/tests/distribution/sandbox.mjs\npackages/skills/tests/distribution/speckit-mount.test.mjs\npackages/skills/tests/distribution/test-distribution.mjs\npackages/skills/tests/distribution/test-entry.mjs\npackages/skills/tests/distribution/test_release_upload.py\npackages/skills/tests/distribution/vite-mode.test.mjs\npackages/skills/tests/distribution/vite-plugin-engine.test.mjs\npackages/skills/tests/distribution/vite-plugin-skill.test.mjs\npackages/skills/tests/distribution/vite-plugin-version.test.mjs\npackages/skills/tests/fixtures/README.md\npackages/skills/tests/fixtures/foundry-dev/scripts/dev/actions/register-hooks/register-hooks.sh\npackages/skills/tests/fixtures/foundry-dev/scripts/dev/nuxt-prepare/nuxt-prepare.sh\npackages/skills/tests/fixtures/specify/.specify/scripts/bash/check-prerequisites.sh\npackages/skills/tests/fixtures/specify/.specify/scripts/bash/common.sh\npackages/skills/tests/fixtures/specify/.specify/scripts/bash/create-new-feature.sh\npackages/skills/tests/fixtures/specify/.specify/scripts/bash/resolve-template.sh\npackages/skills/tests/fixtures/specify/.specify/scripts/bash/setup-plan.sh\npackages/skills/tests/fixtures/specify/.specify/scripts/bash/setup-tasks.sh\npackages/skills/tests/fixtures/specify/.specify/templates/overrides/plan-template.md\npackages/skills/tests/fixtures/specify/.specify/templates/overrides/tasks-template.md\npackages/skills/tests/fixtures/specify/.specify/templates/plan-template.md\npackages/skills/tests/fixtures/specify/.specify/templates/tasks-template.md\npackages/skills/tests/test-register-commands.mjs\npackages/skills/tests/test-register-hooks.mjs\npackages/skills/tests/test_conversation_recording.py\npackages/skills/tests/test_full_remount.py\npackages/skills/tests/test_mvu_documents.py\npackages/skills/tests/test_register_commands.py\npackages/skills/tests/test_shadow_coverage.py\npackages/skills/tests/test_shadow_runtime.py\nspecs/skills/003-skills-release-pipeline/analysis/build-plugin-review.md\nspecs/skills/003-skills-release-pipeline/analysis/fixtures/t013_s3_probe.py\nspecs/skills/003-skills-release-pipeline/analysis/legacy-script-review.md\nspecs/skills/003-skills-release-pipeline/analysis/s3-upload-preflight.md\nspecs/skills/003-skills-release-pipeline/analysis/spec-analysis/README.md\nspecs/skills/003-skills-release-pipeline/checklists/requirements.md\nspecs/skills/003-skills-release-pipeline/coding-style.md\nspecs/skills/003-skills-release-pipeline/contracts/build-and-publish.md\nspecs/skills/003-skills-release-pipeline/contracts/install.md\nspecs/skills/003-skills-release-pipeline/data-model.md\nspecs/skills/003-skills-release-pipeline/diagrams.md\nspecs/skills/003-skills-release-pipeline/implementation/T001.md\nspecs/skills/003-skills-release-pipeline/implementation/T002.md\nspecs/skills/003-skills-release-pipeline/implementation/T004.md\nspecs/skills/003-skills-release-pipeline/implementation/T006.md\nspecs/skills/003-skills-release-pipeline/implementation/T007.md\nspecs/skills/003-skills-release-pipeline/implementation/T008.md\nspecs/skills/003-skills-release-pipeline/implementation/T009.md\nspecs/skills/003-skills-release-pipeline/implementation/T010.md\nspecs/skills/003-skills-release-pipeline/implementation/T011.md\nspecs/skills/003-skills-release-pipeline/implementation/T012.md\nspecs/skills/003-skills-release-pipeline/implementation/T013.md\nspecs/skills/003-skills-release-pipeline/implementation/T014.md\nspecs/skills/003-skills-release-pipeline/implementation/T015.md\nspecs/skills/003-skills-release-pipeline/implementation/T023.md\nspecs/skills/003-skills-release-pipeline/implementation/T024.md\nspecs/skills/003-skills-release-pipeline/implementation/T025.md\nspecs/skills/003-skills-release-pipeline/mvu.md\nspecs/skills/003-skills-release-pipeline/plan.md\nspecs/skills/003-skills-release-pipeline/quickstart.md\nspecs/skills/003-skills-release-pipeline/requirements/prompts/2026-11-25-skills-release-pipeline.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-default-production-environment.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-environment-naming.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-review-current-code.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-sync-build-acceptance.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-temporary-mount-script-scope.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-26-vite-built-in-mode.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-27-release-table-workflow.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-27-release-timestamp-source.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-29-release-pipeline-jobs.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-11-30-release-job-implementation-order.md\nspecs/skills/003-skills-release-pipeline/requirements/raw/2026-12-01-build-version-json.md\nspecs/skills/003-skills-release-pipeline/research.md\nspecs/skills/003-skills-release-pipeline/spec.md\nspecs/skills/003-skills-release-pipeline/tasks.md\n"
  }
]
~~~

<!-- foundry-detail-source WwogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAiU2NyaXB0IGNvbXBsZXRlZFxuV2FsbCB0aW1lIDkuOCBzZWNvbmRzXG5PdXRwdXQ6XG4iCiAgfSwKICB7CiAgICAidHlwZSI6ICJpbnB1dF90ZXh0IiwKICAgICJ0ZXh0IjogIldhcm5pbmc6IHRydW5jYXRlZCBvdXRwdXQgKG9yaWdpbmFsIHRva2VuIGNvdW50OiAxMzU2MilcblRvdGFsIG91dHB1dCBsaW5lczogMTA1NVxuXG7ku7vliqHlkozlt6XkvZzljLpcbiMjIGZlYXR1cmUvaW5pdC4uLm9yaWdpbi9mZWF0dXJlL2luaXRcbk0gIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1kZXBsb3ktY29tbW9uLnltbFxuRCAgLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWRlcGxveS1wcm9kLnltbC5leGFtcGxlXG5NICAuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLXByZXBhcmUtcmVsZWFzZS55bWxcbk0gIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1qb2ItdXBsb2FkLnltbFxuTSAgQUdFTlRTLm1kXG5NICBwYWNrYWdlcy9za2lsbHMvUkVBRE1FLm1kXG5SICBwYWNrYWdlcy9za2lsbHMvYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1jdXJsL2luZGV4LnRzIC0-IHBhY2thZ2VzL3NraWxscy9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLWN1cmwvaW5kZXgudHNcblIgIHBhY2thZ2VzL3NraWxscy9idWlsZC9wbHVnaW5zL3ZpdGUtcGx1Z2luLWN1cmwvaW5zdGFsbC5zb3VyY2Uuc2ggLT4gcGFja2FnZXMvc2tpbGxzL2J1aWxkL2NvcmUvdml0ZS1wbHVnaW4tY3VybC9pbnN0YWxsLnNvdXJjZS5zaFxuUiAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tZW5naW5lL2luZGV4LnRzIC0-IHBhY2thZ2VzL3NraWxscy9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLWVuZ2luZS9pbmRleC50c1xuUiAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tZW5naW5lL2luc3RhbGwtc2NyaXB0LnRzIC0-IHBhY2thZ2VzL3NraWxscy9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLWVuZ2luZS9pbnN0YWxsLXNjcmlwdC50c1xuUiAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tZW5naW5lL2luc3RhbGwuc291cmNlLnNoIC0-IHBhY2thZ2VzL3NraWxscy9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLWVuZ2luZS9pbnN0YWxsLnNvdXJjZS5zaFxuUiAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tZW5naW5lL3N1Yi1wbHVnaW5zL3ZpdGUtcGx1Z2luLWhpZGRlbi1pbnN0YWxsL2hpZGRlbi1pbnN0YWxsLnNvdXJjZS5zaCAtPiBwYWNrYWdlcy9za2lsbHMvYnVpbGQvY29yZS92aXRlLXBsdWdpbi1lbmdpbmUvc3ViLXBsdWdpbnMvdml0ZS1wbHVnaW4taGlkZGVuLWluc3RhbGwvaGlkZGVuLWluc3RhbGwuc291cmNlLnNoXG5SICBwYWNrYWdlcy9za2lsbHMvYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1lbmdpbmUvc3ViLXBsdWdpbnMvdml0ZS1wbHVnaW4taGlkZGVuLWluc3RhbGwvaGlkZGVuLWluc3RhbGwudGVtcGxhdGUudHMgLT4gcGFja2FnZXMvc2tpbGxzL2J1aWxkL2NvcmUvdml0ZS1wbHVnaW4tZW5naW5lL3N1Yi1wbHVnaW5zL3ZpdGUtcGx1Z2luLWhpZGRlbi1pbnN0YWxsL2hpZGRlbi1pbnN0YWxsLnRlbXBsYXRlLnRzXG5SICBwYWNrYWdlcy9za2lsbHMvYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1lbmdpbmUvc3ViLXBsdWdpbnMvdml0ZS1wbHVnaW4taGlkZGVuLWluc3RhbGwvaW5kZXgudHMgLT4gcGFja2FnZXMvc2tpbGxzL2J1aWxkL2NvcmUvdml0ZS1wbHVnaW4tZW5naW5lL3N1Yi1wbHVnaW5zL3ZpdGUtcGx1Z2luLWhpZGRlbi1pbnN0YWxsL2luZGV4LnRzXG5BICBwYWNrYWdlcy9za2lsbHMvYnVpbGQvY29yZS92aXRlLXBsdWdpbi1wYWNrLXNoYS9pbmRleC50c1xuUiAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tc2tpbGwvaW5kZXgudHMgLT4gcGFja2FnZXMvc2tpbGxzL2J1aWxkL2NvcmUvdml0ZS1wbHVnaW4tc2tpbGwvaW5kZXgudHNcblIgIHBhY2thZ2VzL3NraWxscy9idWlsZC9wbHVnaW5zL3ZpdGUtcGx1Z2luLXZlcnNpb24vaW5kZXgudHMgLT4gcGFja2FnZXMvc2tpbGxzL2J1aWxkL2NvcmUvdml0ZS1wbHVnaW4tdmVyc2lvbi9pbmRleC50c1xuQSAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL2RvY3Mvdml0ZS1wbHVnaW4tZG9jcy9pbmRleC50c1xuRCAgcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tcGFjay1zaGEvaW5kZXgudHNcbk0gIHBhY2thZ2VzL3NraWxscy9wYWNrYWdlLmpzb25cbk0gIHBhY2thZ2VzL3NraWxscy9zcmMvcHJvZmlsZS9jb252ZXJzYXRpb24tcmVjb3JkaW5nL3JlY29yZGluZy9zdWJhZ2VudHMucHlcbk0gIHBhY2thZ2VzL3NraWxscy9zcmMvcHJvZmlsZS9jb252ZXJzYXRpb24tcmVjb3JkaW5nL3JlZmVyZW5jZXMvcmVjb3JkaW5nLXRpbWluZy5tZFxuTSAgcGFja2FnZXMvc2tpbGxzL3NyYy9wcm9maWxlL2NvbnZlcnNhdGlvbi1yZWNvcmRpbmcvc2NyaXB0cy90aXRsZV9wcm9tcHQucHlcbk0gIHBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vaGlkZGVuLWNvbnRyYWN0LnRlc3QubWpzXG5NICBwYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3BpcGVsaW5lLXdvcmtmbG93LnRlc3QubWpzXG5NICBwYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3J1bm5lci1hcmNoaXZlLnRlc3QubWpzXG5BICBwYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3Rlc3RfcmVsZWFzZV91cGxvYWQucHlcbk0gIHBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vdml0ZS1wbHVnaW4tZW5naW5lLnRlc3QubWpzXG5NICBwYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3ZpdGUtcGx1Z2luLXNraWxsLnRlc3QubWpzXG5NICBwYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3ZpdGUtcGx1Z2luLXZlcnNpb24udGVzdC5tanNcbk0gIHBhY2thZ2VzL3NraWxscy90ZXN0cy90ZXN0X2NvbnZlcnNhdGlvbl9yZWNvcmRpbmcucHlcbk0gIHBhY2thZ2VzL3NraWxscy92aXRlLmNvbmZpZy50c1xuQSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9hbmFseXNpcy9maXh0dXJlcy90MDEzX3MzX3Byb2JlLnB5XG5BICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2FuYWx5c2lzL3MzLXVwbG9hZC1wcmVmbGlnaHQubWRcbk0gIHNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvYW5hbHlzaXMvc3BlYy1hbmFseXNpcy9SRUFETUUubWRcbk0gIHNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvY29kaW5nLXN0eWxlLm1kXG5NICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2NvbnRyYWN0cy9idWlsZC1hbmQtcHVibGlzaC5tZFxuTSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9jb250cmFjdHMvaW5zdGFsbC5tZFxuTSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9kYXRhLW1vZGVsLm1kXG5NICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2RpYWdyYW1zLm1kXG5NICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMTAubWRcbkEgIHNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAxMi5tZFxuQSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDEzLm1kXG5BICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMTQubWRcbkEgIHNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAxNS5tZFxuTSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDI0Lm1kXG5NICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL212dS5tZFxuTSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9wbGFuLm1kXG5NICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3F1aWNrc3RhcnQubWRcbkEgIHNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvcmVxdWlyZW1lbnRzL3Jhdy8yMDI2LTEyLTAxLWJ1aWxkLXZlcnNpb24tanNvbi5tZFxuTSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9yZXNlYXJjaC5tZFxuTSAgc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9zcGVjLm1kXG5NICBzcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3Rhc2tzLm1kXG4gLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWRlcGxveS1jb21tb24ueW1sICAgICAgICAgfCAgOTYgKy0tLS0tLVxuIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1kZXBsb3ktcHJvZC55bWwuZXhhbXBsZSAgIHwgICAxIC1cbiAuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLXByZXBhcmUtcmVsZWFzZS55bWwgICB8ICA2NiArKy0tLVxuIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1qb2ItdXBsb2FkLnltbCAgICAgICAgICAgIHwgMTQzICsrKysrKysrKy1cbiBBR0VOVFMubWQgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8ICAgNCArLVxuIHBhY2thZ2VzL3NraWxscy9SRUFETUUubWQgICAgICAgICAgICAgICAgICAgICAgICAgIHwgICA2ICstXG4gLi4uL3twbHVnaW5zID0-IGNvcmV9L3ZpdGUtcGx1Z2luLWN1cmwvaW5kZXgudHMgICAgfCAgIDcgKy1cbiAuLi4vdml0ZS1wbHVnaW4tY3VybC9pbnN0YWxsLnNvdXJjZS5zaCAgICAgICAgICAgICB8ICAxNiArLVxuIC4uLi97cGx1Z2lucyA9PiBjb3JlfS92aXRlLXBsdWdpbi1lbmdpbmUvaW5kZXgudHMgIHwgICAwXG4gLi4uL3ZpdGUtcGx1Z2luLWVuZ2luZS9pbnN0YWxsLXNjcmlwdC50cyAgICAgICAgICAgfCAgIDBcbiAuLi4vdml0ZS1wbHVnaW4tZW5naW5lL2luc3RhbGwuc291cmNlLnNoICAgICAgICAgICB8ICAgMFxuIC4uLi9oaWRkZW4taW5zdGFsbC5zb3VyY2Uuc2ggICAgICAgICAgICAgICAgICAgICAgIHwgICAwXG4gLi4uL2hpZGRlbi1pbnN0YWxsLnRlbXBsYXRlLnRzICAgICAgICAgICAgICAgICAgICAgfCAgIDBcbiAuLi4vdml0ZS1wbHVnaW4taGlkZGVuLWluc3RhbGwvaW5kZXgudHMgICAgICAgICAgICB8ICAgMFxuIC4uLi9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLXBhY2stc2hhL2luZGV4LnRzICAgICAgIHwgIDc5ICsrKysrK1xuIC4uLi97cGx1Z2lucyA9PiBjb3JlfS92aXRlLXBsdWdpbi1za2lsbC9pbmRleC50cyAgIHwgICAwXG4gLi4uL3twbHVnaW5zID0-IGNvcmV9L3ZpdGUtcGx1Z2luLXZlcnNpb24vaW5kZXgudHMgfCAgIDYgKy1cbiAuLi4vc2tpbGxzL2J1aWxkL2RvY3Mvdml0ZS1wbHVnaW4tZG9jcy9pbmRleC50cyAgICB8ICAzNyArKytcbiAuLi4vYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1wYWNrLXNoYS9pbmRleC50cyAgICB8ICA1MSAtLS0tXG4gcGFja2FnZXMvc2tpbGxzL3BhY2thZ2UuanNvbiAgICAgICAgICAgICAgICAgICAgICAgfCAgIDUgKy1cbiAuLi4vY29udmVyc2F0aW9uLXJlY29yZGluZy9yZWNvcmRpbmcvc3ViYWdlbnRzLnB5ICB8ICAyMiArLVxuIC4uLi9yZWZlcmVuY2VzL3JlY29yZGluZy10aW1pbmcubWQgICAgICAgICAgICAgICAgIHwgICA0ICstXG4gLi4uL2NvbnZlcnNhdGlvbi1yZWNvcmRpbmcvc2NyaXB0cy90aXRsZV9wcm9tcHQucHkgfCAgNTAgKysrLVxuIC4uLi90ZXN0cy9kaXN0cmlidXRpb24vaGlkZGVuLWNvbnRyYWN0LnRlc3QubWpzICAgIHwgIDM2ICsrLVxuIC4uLi90ZXN0cy9kaXN0cmlidXRpb24vcGlwZWxpbmUtd29ya2Zsb3cudGVzdC5tanMgIHwgMjMxICsrKysrLS0tLS0tLS0tLS1cbiAuLi4vdGVzdHMvZGlzdHJpYnV0aW9uL3J1bm5lci1hcmNoaXZlLnRlc3QubWpzICAgICB8IDIzMiArKysrKysrLS0tLS0tLS0tXG4gLi4uL3Rlc3RzL2Rpc3RyaWJ1dGlvbi90ZXN0X3JlbGVhc2VfdXBsb2FkLnB5ICAgICAgfCAyOTIgKysrKysrKysrKysrKysrKysrKysrXG4gLi4uL3Rlc3RzL2Rpc3RyaWJ1dGlvbi92aXRlLXBsdWdpbi1lbmdpbmUudGVzdC5tanMgfCAgIDIgKy1cbiAuLi4vdGVzdHMvZGlzdHJpYnV0aW9uL3ZpdGUtcGx1Z2luLXNraWxsLnRlc3QubWpzICB8ICA0NiArKystXG4gLi4uL2Rpc3RyaWJ1dGlvbi92aXRlLXBsdWdpbi12ZXJzaW9uLnRlc3QubWpzICAgICAgfCAgMTAgKy1cbiAuLi4vc2tpbGxzL3Rlc3RzL3Rlc3RfY29udmVyc2F0aW9uX3JlY29yZGluZy5weSAgICB8ICA0MyArKytcbiBwYWNrYWdlcy9za2lsbHMvdml0ZS5jb25maWcudHMgICAgICAgICAgICAgICAgICAgICB8ICAxOSArLVxuIDMyIGZpbGVzIGNoYW5nZWQsIDk0NyBpbnNlcnRpb25zKCspLCA1NTcgZGVsZXRpb25zKC0pXG5cbuWunuaWveWHhuWkh1xuLS0tXG5uYW1lOiBpbXBsZW1lbnRhdGlvbi1wcmVwYXJhdGlvblxuZGVzY3JpcHRpb246IOeUqOaIt-WcqOW3suWIneWni-WMlueahCBTcGVjIEtpdCDpobnnm67kuK3opoHmsYLlrp7mlr3jgIHlvIDlp4vmiJbnu6fnu63mraPlvI8gVGFza--8jOaIluWOn-eUnyBJbXBsZW1lbnQg6L-b5YWl5a6e5pa95YmN5YeG5aSH5pe25L2_55So44CC5LuF5L-u6K6iIFNwZWPjgIHku4XosIPmlbTop4TliJLjgIHmpoLlv7Xop6Pph4rlkozmma7pgJrorqjorrrml7bkuI3kvb_nlKjjgIJcbi0tLVxuXG4jIOato-W8jyBUYXNrIOWunuaWveWHhuWkh1xuXG7miafooYznm67moIfpobnnm67lt7LmnInnmoTlt6XkvZzmtYHmsrvnkIbvvIzlsIblvZPliY3or7fmsYLmlbTnkIbkuLrmnInlrp7pmYXmnZDmlpnjgIHmmI7noa7orqTlj6_ojIPlm7Tlkoznu6fnu63mnaHku7bnmoTlh4blpIfnu5PmnpzjgILov5nph4zotJ_otKPlh4blpIflkoznu63mjqXvvIzkuI3ku6Pmm7_ljp_nlJ8gSW1wbGVtZW50IOaJp-ihjOS4muWKoe-8jOS5n-S4jeWumuS5ieesrOS6jOWll-S7u-WKoeaIluiupOWPr-inhOWImeOAglxuXG4jIyDlhYjmoLjlr7nmmK_lkKbopoHlrp7mlr3mraPlvI8gVGFza1xuXG7mjInor7fmsYLlrp7pmYXlhoXlrrnlkozlt7Lnn6XkuIrkuIvmlofliKTmlq3vvIzkuI3lm6DnlKjmiLfor7TigJzosIPmlbTpnIDmsYLigJ3lsLHov5vlhaVUYXNr5a6e5pa944CC5LuF5L-u6K6i5bey5pyJU3BlY-aIluS7heiwg-aVtOinhOWIkuaXtu-8jOWwhuivt-axguS6pOWbnuiwg-eUqOaWueaMieebruagh-mhueebruebuOW6lOaWh-ahoy_op4TliJLogYzotKPlpITnkIbvvIzkuI3opoHmsYLlhYjmj5DkvptUYXNr44CB5Y2VVGFza-iupOWPr-aWueahiOaIluihpeW7unBsYW4vTVZV77yb5pys5oqA6IO955qE5a6e5pa95YmN572u5LiN6Zi75q2i54us56uLU3BlY-S_ruiuouOAguWPr-S7peaguOWvueeOsOacieS4i-a4uOW9seWTje-8jOayoeacieWPmOWMluWwseS_neaMge-8jOS4jem7mOiupOaUueS4muWKoeS7o-eggeOAglxuXG7nlKjmiLfmmI7noa7opoHlrp7mlr3miJbnu6fnu63ljp9UYXNr5pe277yM5omN6L-b5YWl5LiL5paH5a6M5pW06K-75Y-W5ZKM5YeG5aSH5rWB56iL77yM5bey5pyJ6YCC55So6K6k5Y-v55u05o6l5aSN55So44CC5a6e5pa96K-35rGC5ZCM5pe25ZCr6ZyA5rGC5Y-Y5YyW5pe277yM5YWI5aSE55CG6I6356Gu6K6k55qE6ZyA5rGC5bm25qC45a-56KeE5YiS5Y-K5Y6f5pa55qGI5piv5ZCm5LuN6YCC55So77yb5a6e6LSo5Y-Y5YyW5bCa5pyq6Kej5Yaz77yM5Y-q5pqC5YGc5Y-X5b2x5ZON5a6e5pa977yM5LiN5Lul5pen6K6k5Y-v6KaG55uW5paw6YC76L6R77yM5Lmf5LiN5bCG6ZyA5rGC5L-u6K6i6K-v6K6w5oiQ5bey5a6e5pa944CCXG5cbiMjIOWumuS9jeW5tuivu-WPllxuXG7nlKjmiLfmmI7noa7nmoTpobnnm67jgIFTcGVj5Y-KVGFza-S8mOWFiO-8m-WQpuWImeayv-WUr-S4gOW3suacieS4iuS4i-aWh-aIlumhueebrueahC5zcGVjaWZ5L2ZlYXR1cmUuanNvbuWumuS9jeOAglRhc2vouqvku73ov57lkIzmiYDlsZ5TcGVj5qC45a-577yM5aSa5YCZ6YCJ5Y-q5r6E5riF5b-F6KaB5a6a5L2N77yM5LiN5Y-m5bu65ZCM5LiA5Lu75Yqh44CCXG5cbuS7juebruagh-mhueebruagueWujOaVtOivu-WPli5zcGVjaWZ5L21lbW9yeS9jb25zdGl0dXRpb24ubWTvvIzlho3or7vlj5bljp9UYXNr44CB6ZyA5rGC44CBcGxhbuOAgeWQjOe6p212deOAgeebuOWFs-WtmOmHj-S7o-eggeS4jumhueebrue6puWumuOAgeW3suacieaWueahiOWSjOivgeaNruOAguaXouacieaWueahiOWwmuaXoOeLrOeri212deaXtuaMiemhueebruayu-eQhuWFvOWuueWOn-ivpuaDhe-8m-S4jeWPr-eUqOeahOayu-eQhuaIluW_heimgei-k-WFpeWIl-WHuuWunumZhee8uumhueWPiuW9seWTje-8jOS4jee7meWHuuW8gOW3pee7k-iuuuOAguivu-WPlui3r-W-hOS7peebruagh-mhueebruS4uuague-8jOS4jeS7peacrHNraWxs55qE5a6J6KOF55uu5b2V5Li65qC577yb5LiN5a-85YWl5YW25LuW5LuT5bqT55qE5Liq5Lq66LWE5paZ44CCXG5cbiMjIOmcgOaxguWPmOabtOS4juadpea6kFxuXG7or7vlj5bmiYDlsZ5TcGVj5bey5pyJ55qE566A5rSB6ZyA5rGC5pGY6KaBL-WvvOiIquWSjOW9k-WJjeacieaViOimgeaxgu-8jOaguOWvueWOn1Rhc2vmlrnmoYjmiYDkvp3mja7nmoTojIPlm7TjgIHnoa7orqTkuI7lvoXlrprkuovpobnvvJvpnIDopoHliKTmlq3lj5jmm7TmiJbnuqDmraPml7bov73muq_ljp_lp4vovpPlhaXlj4rorqjorrrjgILmkZjopoHluK7liqnlrprkvY3vvIzkuI3ku6Pmm7_mraPlvI_lrprkuYnmiJbnnJ_lrp7orqTlj6_vvJvmnaXmupDkuI7njrDooYzopoHmsYLlhrLnqoHml7bor7TmmI7lt67lvILvvIzlj6rmmoLlgZzlj5flvbHlk43nmoTlvIDlt6Xnu5PorrrjgIJcblxu5Ye6546w5a6e6LSo6ZyA5rGC5Y-Y5YyW5pe277yM5rK_55uu5qCH6aG555uu5rK755CG5ZKM5pei5pyJ5biD5bGA5L-d55WZ5pys5qyh5Y-v6KeB5Y6f5aeL6L6T5YWl44CB5Y-v55-l5p2l5rqQ5Y-K5a6e6ZmF5pel5pyf77yM6buY6K6k5pS-cmVxdWlyZW1lbnRzL3Jhd--8m-W3suacieebuOWQjOWOn-aWh-ebtOaOpeW8leeUqOOAguiuqOiuuuOAgUFJ5bu66K6u5ZKM5ram6Imy5o-Q56S66K-N5oyJ6IGM6LSj5Y-m5a2Y77yM5LiN6IO96KaG55uW5oiW5YaS5YWF55So5oi35Y6f6K-d44CB56Gu6K6k77yM5pyq55-l5pel5pyfL-S4jeWPr-ingeWOhuWPsuaYjuehruivtOaYjuOAgueugOa0geaRmOimgeeUqOefreauteivtOaYjumXrumimOOAgeino-WGs-aWueWQkeOAgeacrOasoeWPmOWMluOAgeehruiupOaIluW-heWumuOAgeaXpeacn--8jOmTvuaOpeWOn-aWh-OAgeW_heimgeiuqOiuuuWPiuW9k-WJjeacieaViOimgeaxgu-8m-WPr-WkjeeUqHJlcXVpcmVtZW50cy9SRUFETUUubWTvvIzkuI3lpI3liLbplb_op4TmoLzmiJblj6bpgKDlm7rlrprmoI_nm64v5paH5Lu25rOo5YaM44CC5paw5p2Q5paZ5oyJ5a6e6ZmF55So6YCU5b2S57G777yM5LiN5om56YeP6L-B56e75peg5YWzU3BlY-OAglxuXG7lnKjlr7nlupTlhpnlhaXmjojmnYPlhoXlhYjkv53lrZjlubbmo4Dmn6XjgIHor7vlm57ljp_mloflkozlv4XopoHorqjorrrvvIzlho3mm7TmlrDmkZjopoHlj4rojrfnoa7orqTnmoTlj5flvbHlk43opoHmsYLvvIzmnIDlkI7moLjlr7nmlrnmoYjog73lkKbmsr_nlKjjgILmnKrnoa7orqTnmoTlrp7otKjlj5jljJbkv53nlZnlvoXlrprvvIzkuI3og73mjInml6fmlrnmoYjlrp7mlr3jgILku4Xpl67ov5vluqbjgIHmma7pgJrlt6XnqIvosIPmlbTmiJbph43lpI3nu63lgZrkuI3mnoTmiJDmlrDpnIDmsYLvvIzkuI3lm6DmraTph43lpI3lvZLmoaPljp_mlofvvJvkv53lrZjlpLHotKXmjInkuIvmlofmgaLlpI3op4TliJnor7TmmI7lt7Llhpkv5pyq5YaZ77yM5ZCO57ut5LuO5a6e6ZmF5paH5Lu26KGl57y677yM5LiN6Z2g6K6w5b-G6KGl6YCg5p2l5rqQ44CCXG5cbiMjIOW9ouaIkOmAgueUqOeahOiuqOiuuue7k-aenFxuXG7moLjlr7nlt7LmnInmlrnmoYjnmoTnnJ_lrp7orqjorrrmnaXmupDjgIHpgILnlKjojIPlm7TjgIHkv53lrZjnu5PmnpzjgIHlv4XopoHliY3nva7lj4rmnInmlYjmjojmnYPjgILpgILnlKjlhoXlrrnnm7TmjqXlpI3nlKjvvJvml6DmnInmlYjmlrnmoYjml7blhYjlkKznlKjmiLfmlrnlkJHvvIznu5PlkIjlt7Lor7vku6PnoIHmj5Dlh7rmnInkvp3mja7nmoTlu7rorq7vvIzorrLmuIXnm67moIfjgIHmoLjlv4PpgLvovpHkuI7lhbPns7vjgIHnkIbnlLHjgIHmjqjov5vpobrluo_lj4rlj6_op4Llr5_pqozmlLbjgILnlKjmiLflsJrmnKrorqTlj6_nmoTlu7rorq7lkozmnKrnn6XkuovpobnliIbliKvkv53nlZnvvIzkuI3miormlofku7boh6rnp7DmiJZBSeWbnuWkjeW9k-iupOWPr-adpea6kOOAglxuXG7orqjorrrkuK3or7vlj5bnm7TmjqXlhbPogZRUYXNr77yM6K-05piO5LuF5byV55So5L6d6LWW44CB5pmu6YCa5bel56iL6LCD5pW05oiW5a6e6LSo5b2x5ZON55qE5Yy65Yir44CC5YWx5Lqr5a6a5LmJ5LyY5YWI5rK_5bey5pyJ5aWR57qm5oiW6LSf6LSj5a6D55qEVGFza-aWueahiOS_neWtmO-8jOeUseWFtuS7luaWueahiOW8leeUqO-8m-WFseWQjOWGs-WumuWPr-S7peS4gOasoeiuqOiuuu-8jOWQhFRhc2vliIbliKvor7TmmI7oh6rouqvogYzotKPlj4rlrp7pmYXorqTlj6_opobnm5bjgILpnIDmsYLjgIHmgLvkvZPmlrnmoYgv5L6d6LWW5oiW5bGA6YOo5a6e546w5Y-Y5YyW77yM5YiG5Yir5ZCM5q2l5YW255yf5q2j5Y-X5b2x5ZON55qE5p2Q5paZ77yM5LiN6Ieq5Yqo5a6e5pa95YWz6IGUVGFza-OAguW3suWujOaIkFRhc2vmjInljp_kuovlrp7kv53nlZnvvIzmlrDlop7lt6XkvZzmjInpobnnm67nmoTlop7ph4_op4TliJnlronmjpLjgIJcblxuIyMg5L-d5a2Y5bm25Zue5Lyg57un57ut6IyD5Zu0XG5cbuaMiemhueebruayu-eQhuS4uuW3suW9ouaIkOeahOaWueahiOmAieaLqeaXouacieS9jee9ru-8m-m7mOiupGltcGxlbWVudGF0aW9uLzzljp9UYXNrIElEPi5tZO-8jOS4gFRhc2vkuIDku73vvIznlLHljp9UYXNr5byV55So44CC5YaF5a656Laz5Lul6L-Y5Y6f6YC76L6R44CB6K6k5Y-v6IyD5Zu05ZKM5p2l5rqQ44CB55CG55Sx44CB6aqM5pS25Y-K6YeN6KaB6LCD5pW05Y2z5Y-v77yM5LiN6aKE6K6-5Zu65a6a6KGo5Y2V44CC5bel56iLY2hlY2tib3jlj6rnlZnljp90YXNrc--8jOiuqOiuuui1hOaWmeWSjOaWueahiOS4jeWkjeWItuWug-OAglxuXG7kvp3mrKHkv53lrZjlv4XopoHmlrnmoYjjgIHmiafooYznm67moIfpobnnm67moLzlvI_mo4Dmn6XjgIHlrozmlbTor7vlm57vvIzlho3ooaXljp9UYXNr5byV55So5bm25qC45a-544CC6L-U5Zue5pys5qyh5a6e6ZmF5Y-v57un57ut55qEVGFza-WPiuiMg-WbtOOAgeS7jemcgOiuqOiuuuaIluaBouWkjeeahOmDqOWIhuOAgeW_heimgeivgeaNruWSjOS4i-S4gOWKqOS9nOOAgue7p-e7reeUseWOn-eUn-aJp-ihjOiAheS-neaNruebruagh-ayu-eQhuaOqOi_m--8m-i_m-WFpeWFtuS7llRhc2vjgIHmibnph4_jgIHlubbooYzmiJbmgaLlpI3ml7bvvIzlr7nlkIToh6rmnZDmlpnph43mlrDlupTnlKjmnKzmtYHnqIvvvIzkuI3miorliY3kuIDmrKHlh4blpIfnu5PmnpzlpZfnu5nlj6bkuIDpobnjgIJcblxuIyMg5byC5bi45LiO5oGi5aSNXG5cbuaguOafpeWIsOayu-eQhi_og73lipsv5p2Q5paZ57y65aSx44CB6L-H5pyf5oiW5LiN5Y-v6K-744CB5pa55qGI5L-d5a2Y5aSx6LSl44CB5YmN572u5pyq6aqM44CB57y65pyJ5pWI6K6k5Y-v77yM5oiW6YC76L6RL-iBjOi0oy_ojIPlm7Qv6aqM5pS25a6e6LSo5Y-Y5YyW5pe277yM5L6d6aG555uu5rK755CG5Y-q5aSE55CG5YWB6K6455qE5qC45p-l44CB6K6o6K665ZKM5oGi5aSN77yM6K-05piO5Y-X5b2x5ZON6IyD5Zu05LiO57un57ut5p2h5Lu244CC6YWN572u5oiWaG9va-ayoeacieiwg-eUqOacrHNraWxs5LiN5p6E5oiQ5YeG5aSH5bey5a6M5oiQ44CC5pmu6YCa5bel56iL6LCD5pW05rK_5pyJ5pWI6K6k5Y-v6K6w5b2V5L6d5o2u77yM5a6e6LSo5Y-Y5YyW5Zue6K6o6K6677yb5oGi5aSN6K-75Y-W5pyA57uI5paH5Lu244CB55yf5a6e56Gu6K6k5Y-K5pKk5Zue5L6d5o2u77yM6KGl5pyq5a6M5oiQ5Yqo5L2c77yM5LiN5aSN5YGa5bey56Gu6K6k5L-u5aSN44CCXG4tLS1cbm5hbWU6IFwic3BlY2tpdC1pbXBsZW1lbnRcIlxuZGVzY3JpcHRpb246IFwiRXhlY3V0ZSB0aGUgaW1wbGVtZW50YXRpb24gcGxhbiBieSBwcm9jZXNzaW5nIGFuZCBleGVjdXRpbmcgYWxsIHRhc2tzIGRlZmluZWQgaW4gdGFza3MubWRcIlxuY29tcGF0aWJpbGl0eTogXCJSZXF1aXJlcyBzcGVjLWtpdCBwcm9qZWN0IHN0cnVjdHVyZSB3aXRoIC5zcGVjaWZ5LyBkaXJlY3RvcnlcIlxubWV0YWRhdGE6XG4gIGF1dGhvcjogXCJnaXRodWItc3BlYy1raXRcIlxuICBzb3VyY2U6IFwidGVtcGxhdGVzL2NvbW1hbmRzL2ltcGxlbWVudC5tZFwiXG4tLS1cblxuXG4jIyBVc2VyIElucHV0XG5cbmBgYHRleHRcbiRBUkdVTUVOVFNcbmBgYFxuXG5Zb3UgKipNVVNUKiogY29uc2lkZXIgdGhlIHVzZXIgaW5wdXQgYmVmb3JlIHByb2NlZWRpbmcgKGlmIG5vdCBlbXB0eSkuXG5cbiMjIFByZS1FeGVjdXRpb24gQ2hlY2tzXG5cbioqQ2hlY2sgZm9yIGV4dGVuc2lvbiBob29rcyAoYmVmb3JlIGltcGxlbWVudGF0aW9uKSoqOlxuLSBDaGVjayBpZiBgLnNwZWNpZnkvZXh0ZW5zaW9ucy55bWxgIGV4aXN0cyBpbiB0aGUgcHJvamVjdCByb290LlxuLSBJZiBpdCBleGlzdHMsIHJlYWQgaXQgYW5kIGxvb2sgZm9yIGVudHJpZXMgdW5kZXIgdGhlIGBob29rcy5iZWZvcmVfaW1wbGVtZW50YCBrZXlcbi0gSWYgdGhlIFlBTUwgY2Fubm90IGJlIHBhcnNlZCBvciBpcyBpbnZhbGlkLCBkbyBub3Qgc2tpcCBzaWxlbnRseTogdGVsbCB0aGUgdXNlciB0aGF0IGAuc3BlY2lmeS9leHRlbnNpb25zLnltbGAgY291bGQgbm90IGJlIHJlYWQgKGluY2x1ZGUgdGhlIHBhcnNlciBlcnJvcikgYW5kIHRoYXQgbm8gaG9va3Mgd2VyZSBjaGVja2VkLCBpbmNsdWRpbmcgYW55IG1hbmRhdG9yeSAoYG9wdGlvbmFsOiBmYWxzZWApIGhvb2tzIHJlZ2lzdGVyZWQgdGhlcmUsIHRoZW4gY29udGludWUgbm9ybWFsbHlcbi0gRmlsdGVyIG91dCBob29rcyB3aGVyZSBgZW5hYmxlZGAgaXMgZXhwbGljaXRseSBgZmFsc2VgLiBUcmVhdCBob29rcyB3aXRob3V0IGFuIGBlbmFibGVkYCBmaWVsZCBhcyBlbmFibGVkIGJ5IGRlZmF1bHQuXG4tIEZvciBlYWNoIHJlbWFpbmluZyBob29rLCBkbyAqKm5vdCoqIGF0dGVtcHQgdG8gaW50ZXJwcmV0IG9yIGV2YWx1YXRlIGhvb2sgYGNvbmRpdGlvbmAgZXhwcmVzc2lvbnM6XG4gIC0gSWYgdGhlIGhvb2sgaGFzIG5vIGBjb25kaXRpb25gIGZpZWxkLCBvciBpdCBpcyBudWxsL2VtcHR5LCB0cmVhdCB0aGUgaG9vayBhcyBleGVjdXRhYmxlXG4gIC0gSWYgdGhlIGhvb2sgZGVmaW5lcyBhIG5vbi1lbXB0eSBgY29uZGl0aW9uYCwgc2tpcCB0aGUgaG9vayBhbmQgbGVhdmUgY29uZGl0aW9uIGV2YWx1YXRpb24gdG8gdGhlIEhvb2tFeGVjdXRvciBpbXBsZW1lbnRhdGlvblxuLSBXaGVuIGNvbnN0cnVjdGluZyBjb21tYW5kIGludm9jYXRpb25zIGZyb20gaG9vayBjb21tYW5kIG5hbWVzLCByZXBsYWNlIGRvdHMgKGAuYCkgd2l0aCBoeXBoZW5zIChgLWApLiBGb3IgZXhhbXBsZSwgYHNwZWNraXQuZ2l0LmNvbW1pdGAg4oaSIGAkc3BlY2tpdC1naXQtY29tbWl0YC5cbi0gRm9yIGVhY2ggZXhlY3V0YWJsZSBob29rLCBvdXRwdXQgdGhlIGZvbGxvd2luZyBiYXNlZCBvbiBpdHMgYG9wdGlvbmFsYCBmbGFnOlxuICAtICoqT3B0aW9uYWwgaG9vayoqIChgb3B0aW9uYWw6IHRydWVgKTpcbiAgICBgYGBcbiAgICAjIyBFeHRlbnNpb24gSG9va3NcblxuICAgICoqT3B0aW9uYWwgUHJlLUhvb2sqKjoge2V4dGVuc2lvbn1cbiAgICBDb21tYW5kOiBgL3tjb21tYW5kfWBcbiAgICBEZXNjcmlwdGlvbjoge2Rlc2NyaXB0aW9ufVxuXG4gICAgUHJvbXB0OiB7cHJvbXB0fVxuICAgIFRvIGV4ZWN1dGU6IGAve2NvbW1hbmR9YFxuICAgIGBgYFxuICAtICoqTWFuZGF0b3J5IGhvb2sqKiAoYG9wdGlvbmFsOiBmYWxzZWApOlxuICAgIGBgYFxuICAgICMjIEV4dGVuc2lvbiBIb29rc1xuXG4gICAgKipBdXRvbWF0aWMgUHJlLUhvb2sqKjoge2V4dGVuc2lvbn1cbiAgICBFeGVjdXRpbmc6IGAve2NvbW1hbmR9YFxuICAgIEVYRUNVVEVfQ09NTUFORDoge2NvbW1hbmR9XG5cbiAgICBXYWl0IGZvciB0aGUgcmVzdWx0IG9mIHRoZSBob29rIGNvbW1hbmQgYmVmb3JlIHByb2NlZWRpbmcgdG8gdGhlIE91dGxpbmUuXG4gICAgYGBgXG4gICAgQWZ0ZXIgZW1pdHRpbmcgdGhlIGJsb2NrIGFib3ZlIHlvdSBNVVNUIGFjdHVhbGx5IGludm9rZSB0aGUgaG9vayBhbmQgd2FpdCBmb3IgaXQgdG8gZmluaXNoIGJlZm9yZSBjb250aW51aW5nLiBSdW4gaXQgdGhlIHNhbWUgd2F5IHlvdSB3b3VsZCBydW4gdGhlIGNvbW1hbmQgeW91cnNlbGYgaW4gdGhpcyBhZ2VudC9zZXNzaW9uICh0aGUgaW52b2NhdGlvbiBtYXkgZGlmZmVyIGZyb20gdGhlIGxpdGVyYWwgYHtjb21tYW5kfWAgaWQgc2hvd24gYWJvdmUsIGUuZy4gYSBza2lsbHMtbW9kZSBhZ2VudCBydW5zIGl0IGFzIGAvc2tpbGw6c3BlY2tpdC0uLi5gIG9yIGAkc3BlY2tpdC0uLi5gKS4gRW1pdHRpbmcgdGhlIGJsb2NrIGFsb25lIGRvZXMgbm90IHJ1biB0aGUgaG9vay5cbi0gSWYgbm8gaG9va3MgYXJlIHJlZ2lzdGVyZWQgb3IgYC5zcGVjaWZ5L2V4dGVuc2lvbnMueW1sYCBkb2VzIG5vdCBleGlzdCwgc2tpcCBzaWxlbnRseVxuXG4jIyBPdXRsaW5lXG5cbjEuIFJ1biBgLnNwZWNpZnkvc2NyaXB0cy9iYXNoL2NoZWNrLXByZXJlcXVpc2l0ZXMuc2ggLS1qc29uIC0tcmVxdWlyZS10YXNrcyAtLWluY2x1ZGUtdGFza3NgIGZyb20gcmVwbyByb290IGFuZCBwYXJzZSBGRUFUVVJFX0RJUiBhbmQgQVZBSUxBQkxFX0RPQ1MgbGlzdC4gQWxsIHBhdGhzIG11c3QgYmUgYWJzb2x1dGUuIEZvciBzaW5nbGUgcXVvdGVzIGluIGFyZ3MgbGlrZSBcIkknbSBHcm9vdFwiLCB1c2UgZXNjYXBlIHN5bnRheDogZS5nICdJJ1xcJydtIEdyb290JyAob3IgZG91YmxlLXF1b3RlIGlmIHBvc3NpYmxlOiBcIkknbSBHcm9vdFwiKS5cblxuMi4gKipDaGVjayBjaGVja2xpc3RzIHN0YXR1cyoqIChpZiBGRUFUVVJFX0RJUi9jaGVja2xpc3RzLyBleGlzdHMpOlxuICAgLSBUcmVhdCBjaGVja2xpc3QgbWFya2VycyBhcyBhIHJlYWQtb25seSBnYXRlOiBzY2FuIGNoZWNrYm94IHN0YXRlLCByZXBvcnQgc3RhdHVzLCBhbmQgYXNrIGJlZm9yZSBwcm9jZWVkaW5nIHdoZW4gbmVlZGVkOyBkbyBOT1QgbW9kaWZ5IGNoZWNrbGlzdCBmaWxlcyBvciBtYXJrZXJzXG4gICAtIGBjaGVja2xpc3RzL3JlcXVpcmVtZW50cy5tZGAgaXMgdGhlIGJ1aWx0LWluIHNwZWMtcXVhbGl0eSBjaGVja2xpc3QgbWFpbnRhaW5lZCBieSBgJHNwZWNraXQtc3BlY2lmeWAgYW5kIGAkc3BlY2tpdC1jbGFyaWZ5YDsgY3VzdG9tIGNoZWNrbGlzdHMgZ2VuZXJhdGVkIGJ5IGAkc3BlY2tpdC1jaGVja2xpc3RgIGFyZSByZXZpZXdlci1vd25lZCByZXF1aXJlbWVudHMtcXVhbGl0eSByZXZpZXcgYXJ0aWZhY3RzXG4gICAtIEZvciBjdXN0b20gY2hlY2tsaXN0cywgYFt4XWAgbWVhbnMgdGhlIHJldmlld2VyIGRldGVybWluZWQgdGhlIHJlcXVpcmVtZW50cy1xdWFsaXR5IGNyaXRlcmlvbiBpcyBzYXRpc2ZpZWQ7IGl0IGRvZXMgTk9UIG1lYW4gaW1wbGVtZW50YXRpb24gd29yayBpcyBjb21wbGV0ZVxuICAgLSBTY2FuIGFsbCBjaGVja2xpc3QgZmlsZXMgaW4gdGhlIGNoZWNrbGlzdHMvIGRpcmVjdG9yeVxuICAgLSBGb3IgZWFjaCBjaGVja2xpc3QsIGNvdW50OlxuICAgICAtIFRvdGFsIGl0ZW1zOiBBbGwgbGluZXMgbWF0Y2hpbmcgYC0gWyBdYCBvciBgLSBbWF1gIG9yIGAtIFt4XWBcbiAgICAgLSBDaGVja2VkIGl0ZW1zOiBMaW5lcyBtYXRjaGluZyBgLSBbWF1gIG9yIGAtIFt4XWBcbiAgICAgLSBVbmNoZWNrZWQgaXRlbXM6IExpbmVzIG1hdGNoaW5nIGAtIFsgXWBcbiAgIC0gQ3JlYXRlIGEgc3RhdHVzIHRhYmxlOlxuXG4gICAgIGBgYHRleHRcbiAgICAgfCBDaGVja2xpc3QgfCBUb3RhbCB8IENoZWNrZWQgfCBVbmNoZWNrZWQgfCBTdGF0dXMgfFxuICAgICB8LS0tLS0tLS0tLS18LS0tLS0tLXwtLS0tLS0tLS18LS0tLS0tLS0tLS18LS0tLS0tLS18XG4gICAgIHwgdXgubWQgICAgIHwgMTIgICAgfCAxMiAgICAgIHwgMCAgICAgICAgIHwg4pyTIFBBU1MgfFxuICAgICB8IHRlc3QubWQgICB8IDggICAgIHwgNSAgICAgICB8IDMgICAgICAgICB8IOKclyBGQUlMIHxcbiAgICAgfCBzZWN1cml0eS5tZCB8IDYgICB8IDYgICAgICAgfCAwICAgICAgICAgfCDinJMgUEFTUyB8XG4gICAgIGBgYFxuXG4gICAtIENhbGN1bGF0ZSBvdmVyYWxsIHN0YXR1czpcbiAgICAgLSAqKlBBU1MqKjogQWxsIGNoZWNrbGlzdHMgaGF2ZSAwIHVuY2hlY2tlZCBpdGVtc1xuICAgICAtICoqRkFJTCoqOiBPbmUgb3IgbW9yZSBjaGVja2xpc3RzIGhhdmUgdW5jaGVja2VkIGl0ZW1zXG5cbiAgIC0gKipJZiBhbnkgY2hlY2tsaXN0IGhhcyB1bmNoZWNrZWQgaXRlbXMqKjpcbiAgICAgLSBEaXNwbGF5IHRoZSB0YWJsZSB3aXRoIHVuY2hlY2tlZCBpdGVtIGNvdW50c1xuICAgICAtICoqU1RPUCoqIGFuZCBhc2s6IFwiU29tZSBjaGVja2xpc3RzIGhhdmUgdW5jaGVja2VkIGl0ZW1zLiBEbyB5b3Ugd2FudCB0byBwcm9jZWVkIHdpdGggaW1wbGVtZW50YXRpb24gYW55d2F5PyAoeWVzL25vKVwiXG4gICAgIC0gV2FpdCBmb3IgdXNlciByZXNwb25zZSBiZWZvcmUgY29udGludWluZ1xuICAgICAtIElmIHVzZXIgc2F5cyBcIm5vXCIgb3IgXCJ3YWl0XCIgb3IgXCJzdG9wXCIsIGhhbHQgZXhlY3V0aW9uXG4gICAgIC0gSWYgdXNlciBzYXlzIFwieWVzXCIgb3IgXCJwcm9jZWVkXCIgb3IgXCJjb250aW51ZVwiLCBwcm9jZWVkIHRvIHN0ZXAgM1xuXG4gICAtICoqSWYgYWxsIGNoZWNrbGlzdHMgYXJlIGNoZWNrZWQqKjpcbiAgICAgLSBEaXNwbGF5IHRoZSB0YWJsZSBzaG93aW5nIGFsbCBjaGVja2xpc3RzIHBhc3NlZFxuICAgICAtIEF1dG9tYXRpY2FsbHkgcHJvY2VlZCB0byBzdGVwIDNcblxuMy4gTG9hZCBhbmQgYW5hbHl6ZSB0aGUgaW1wbGVtZW50YXRpb24gY29udGV4dDpcbiAgIC0gKipSRVFVSVJFRCoqOiBSZWFkIHRhc2tzLm1kIGZvciB0aGUgY29tcGxldGUgdGFzayBsaXN0IGFuZCBleGVjdXRpb24gcGxhblxuICAgLSAqKlJFUVVJUkVEKio6IFJlYWQgcGxhbi5tZCBmb3IgdGVjaCBzdGFjaywgYXJjaGl0ZWN0dXJlLCBhbmQgZmlsZSBzdHJ1Y3R1cmVcbiAgIC0gKipJRiBFWElTVFMqKjogUmVhZCBkYXRhLW1vZGVsLm1kIGZvciBlbnRpdGllcyBhbmQgcmVsYXRpb25zaGlwc1xuICAgLSAqKklGIEVYSVNUUyoqOiBSZWFkIGNvbnRyYWN0cy8gZm9yIEFQSSBzcGVjaWZpY2F0aW9ucyBhbmQgdGVzdCByZXF1aXJlbWVudHNcbiAgIC0gKipJRiBFWElTVFMqKjogUmVhZCByZXNlYXJjaC5tZCBmb3IgdGVjaG5pY2FsIGRlY2lzaW9ucyBhbmQgY29uc3RyYWludHNcbiAgIC0gKipJRiBFWElTVFMqKjogUmVhZCAuc3BlY2lmeS9tZW1vcnkvY29uc3RpdHV0aW9uLm1kIGZvciBnb3Zlcm5hbmNlIGNvbnN0cmFpbnRzXG4gICAtICoqSUYgRVhJU1RTKio6IFJlYWQgcXVpY2tzdGFydC5tZCBmb3IgaW50ZWdyYXRpb24gc2NlbmFyaW9zXG5cbjQuICoqUHJvamVjdCBTZXR1cCBWZXJpZmljYXRpb24qKjpcbiAgIC0gKipSRVFVSVJFRCoqOiBDcmVhdGUvdmVyaWZ5IGlnbm9yZSBmaWxlcyBiYXNlZCBvbiBhY3R1YWwgcHJvamVjdCBzZXR1cDpcblxuICAgKipEZXRlY3Rpb24gJiBDcmVhdGlvbiBMb2dpYyoqOlxuICAgLSBDaGVjayBpZiB0aGUgZm9sbG93aW5nIGNvbW1hbmQgc3VjY2VlZHMgdG8gZGV0ZXJtaW5lIGlmIHRoZSByZXBvc2l0b3J5IGlzIGEgZ2l0IHJlcG8gKGNyZWF0ZS92ZXJpZnkgLmdpdGlnbm9yZSBpZiBzbyk6XG5cbiAgICAgYGBgc2hcbiAgICAgZ2l0IHJldi1wYXJzZSAtLWdpdC1kaXIgMj4vZGV2L251bGxcbiAgICAgYGBgXG5cbiAgIC0gQ2hlY2sgaWYgRG9ja2VyZmlsZSogZXhpc3RzIG9yIERvY2tlciBpbiBwbGFuLm1kIOKGkiBjcmVhdGUvdmVyaWZ5IC5kb2NrZXJpZ25vcmVcbiAgIC0gQ2hlY2sgaWYgLmVzbGludHJjKiBleGlzdHMg4oaSIGNyZWF0ZS92ZXJpZnkgLmVzbGludGlnbm9yZVxuICAgLSBDaGVjayBpZiBlc2xpbnQuY29uZmlnLiogZXhpc3RzIOKGkiBlbnN1cmUgdGhlIGNvbmZpZydzIGBpZ25vcmVzYCBlbnRyaWVzIGNvdmVyIHJlcXVpcmVkIHBhdHRlcm5zXG4gICAtIENoZWNrIGlmIC5wcmV0dGllcnJjKiBleGlzdHMg4oaSIGNyZWF0ZS92ZXJpZnkgLnByZXR0aWVyaWdub3JlXG4gICAtIENoZWNrIGlmIC5ucG1yYyBvciBwYWNrYWdlLmpzb24gZXhpc3RzIOKGkiBjcmVhdGUvdmVyaWZ5IC5ucG1pZ25vcmUgKGlmIHB1Ymxpc2hpbmcpXG4gICAtIENoZWNrIGlmIHRlcnJhZm9ybSBmaWxlcyAoKi50ZikgZXhpc3Qg4oaSIGNyZWF0ZS92ZXJpZnkgLnRlcnJhZm9ybWlnbm9yZVxuICAgLSBDaGVjayBpZiAuaGVsbWlnbm9yZSBuZWVkZWQgKGhlbG0gY2hhcnRzIHByZXNlbnQpIOKGkiBjcmVhdGUvdmVyaWZ5IC5oZWxtaWdub3JlXG5cbiAgICoqSWYgaWdub3JlIGZpbGUgYWxyZWFkeSBleGlzdHMqKjogVmVyaWZ5IGl0IGNvbnRhaW5zIGVzc2VudGlhbCBwYXR0ZXJucywgYXBwZW5kIG1pc3NpbmcgY3JpdGljYWwgcGF0dGVybnMgb25seVxuICAgKipJZiBpZ25vcmUgZmlsZSBtaXNzaW5nKio6IENyZWF0ZSB3aXRoIGZ1bGwgcGF0dGVybiBzZXQgZm9yIGRldGVjdGVkIHRlY2hub2xvZ3lcblxuICAgKipDb21tb24gUGF0dGVybnMgYnkgVGVjaG5vbG9neSoqIChmcm9tIHBsYW4ubWQgdGVjaCBzdGFjayk6XG4gICAtICoqTm9kZS5qcy9KYXZhU2NyaXB0L1R5cGVTY3JpcHQqKjogYG5vZGVfbW9kdWxlcy9gLCBgZGlzdC9gLCBgYnVpbGQvYCwgYCoubG9nYCwgYC5lbnYqYFxuICAgLSAqKlB5dGhvbioqOiBgX19weWNhY2hlX18vYCwgYCoucHljYCwgYC52ZW52L2AsIGB2ZW52L2AsIGBkaXN0L2AsIGAqLmVnZy1pbmZvL2BcbiAgIC0gKipKYXZhKio6IGB0YXJnZXQvYCwgYCouY2xhc3NgLCBgKi5qYXJgLCBgLmdyYWRsZS9gLCBgYnVpbGQvYFxuICAgLSAqKkMjLy5ORVQqKjogYGJpbi9gLCBgb2JqL2AsIGAqLnVzZXJgLCBgKi5zdW9gLCBgcGFja2FnZXMvYFxuICAgLSAqKkdvKio6IGAqLmV4ZWAsIGAqLnRlc3RgLCBgdmVuZG9yL2AsIGAqLm91dGBcbiAgIC0gKipSdWJ5Kio6IGAuYnVuZGxlL2AsIGBsb2cvYCwgYHRtcC9gLCBgKi5nZW1gLCBgdmVuZG9yL2J1bmRsZS9gXG4gICAtICoqUEhQKio6IGB2ZW5kb3IvYCwgYCoubG9nYCwgYCouY2FjaGVgLCBgKi5lbnZgXG4gICAtICoqUnVzdCoqOiBgdGFyZ2V0L2AsIGBkZWJ1Zy9gLCBgcmVsZWFzZS9gLCBgKi5ycy5ia2AsIGAqLnJsaWJgLCBgKi5wcm9mKmAsIGAuaWRlYS9gLCBgKi5sb2dgLCBgLmVudipgXG4gICAtICoqS290bGluKio6IGBidWlsZC9gLCBgb3V0L2AsIGAuZ3JhZGxlL2AsIGAuaWRlYS9gLCBgKi5jbGFzc2AsIGAqLmphcmAsIGAqLmltbGAsIGAqLmxvZ2AsIGAuZW52KmBcbiAgIC0gKipDKysqKjogYGJ1aWxkL2AsIGBiaW4vYCwgYG9iai9gLCBgb3V0L2AsIGAqLm9gLCBgKi5zb2AsIGAqLmFgLCBgKi5leGVgLCBgKi5kbGxgLCBgLmlkZWEvYCwgYCoubG9nYCwgYC5lbnYqYFxuICAgLSAqKkMqKjogYGJ1aWxkL2AsIGBiaW4vYCwgYG9iai9gLCBgb3V0L2AsIGAqLm9gLCBgKi5hYCwgYCouc29gLCBgKi5leGVgLCBgKi5kbGxgLCBgYXV0b200dGUuY2FjaGUvYCwgYGNvbmZpZy5zdGF0dXNgLCBgY29uZmlnLmxvZ2AsIGAuaWRlYS9gLCBgKi5sb2dgLCBgLmVudipgXG4gICAtICoqU3dpZnQqKjogYC5idWlsZC9gLCBgRGVyaXZlZERhdGEvYCwgYCouc3dpZnRwbS9gLCBgUGFja2FnZXMvYFxuICAgLSAqKlIqKjogYC5ScHJvai51c2VyL2AsIGAuUmhpc3RvcnlgLCBgLlJEYXRhYCwgYC5SdXNlcmRhdGFgLCBgKi5ScHJvamAsIGBwYWNrcmF0L2AsIGByZW52L2BcbiAgIC0gKipVbml2ZXJzYWwqKjogYC5EU19TdG9yZWAsIGBUaHVtYnMuZGJgLCBgKi50bXBgLCBgKi5zd3BgLCBgLnZzY29kZS9gLCBgLmlkZWEvYFxuXG4gICAqKlRvb2wtU3BlY2lmaWMgUGF0dGVybnMqKjpcbiAgIC0gKipEb2NrZXIqKjogYG5vZGVfbW9kdWxlcy9gLCBgLmdpdC9gLCBgRG9ja2VyZmlsZSpgLCBgLmRvY2tlcmlnbm9yZWAsIGAqLmxvZypgLCBgLmVudipgLCBgY292ZXJhZ2UvYFxuICAgLSAqKkVTTGludCoqOiBgbm9kZV9tb2R1bGVzL2AsIGBkaXN0L2AsIGBidWlsZC9gLCBgY292ZXJhZ2UvYCwgYCoubWluLmpzYFxuICAgLSAqKlByZXR0aWVyKio6IGBub2RlX21vZHVsZXMvYCwgYGRpc3QvYCwgYGJ1aWxkL2AsIGBjb3ZlcmFnZS9gLCBgcGFja2FnZS1sb2NrLmpzb25gLCBgeWFybi5sb2NrYCwgYHBucG0tbG9jay55YW1sYFxuICAgLSAqKlRlcnJhZm9ybSoqOiBgLnRlcnJhZm9ybS9gLCBgKi50ZnN0YXRlKmAsIGAqLnRmdmFyc2AsIGAudGVycmFmb3JtLmxvY2suaGNsYFxuICAgLSAqKkt1YmVybmV0ZXMvazhzKio6IGAqLnNlY3JldC55YW1sYCwgYHNlY3JldHMvYCwgYC5rdWJlL2AsIGBrdWJlY29uZmlnKmAsIGAqLmtleWAsIGAqLmNydGBcblxuNS4gUGFyc2UgdGFza3MubWQgc3RydWN0dXJlIGFuZCBleHRyYWN0OlxuICAgLSAqKlRhc2sgcGhhc2VzKio6IFNldHVwLCBUZXN0cywgQ29yZSwgSW50ZWdyYXRpb24sIFBvbGlzaFxuICAgLSAqKlRhc2sgZGVwZW5kZW5jaWVzKio6IFNlcXVlbnRpYWwgdnMgcGFyYWxsZWwgZXhlY3V0aW9uIHJ1bGVzXG4gICAtICoqVGFzayBkZXRhaWxzKio6IElELCBkZXNjcmlwdGlvbiwgZmlsZSBwYXRocywgcGFyYWxsZWwgbWFya2VycyBbUF1cbiAgIC0gKipFeGVjdXRpb24gZmxvdyoqOiBPcmRlciBhbmQgZGVwZW5kZW5jeSByZXF1aXJlbWVudHNcblxuNi4gRXhlY3V0ZSBpbXBsZW1lbnRhdGlvbiBmb2xsb3dpbmcgdGhlIHRhc2sgcGxhbjpcbiAgIC0gKipQaGFzZS1ieS1waGFzZSBleGVjdXRpb24qKjogQ29tcGxldGUgZWFjaCBwaGFzZSBiZWZvcmUgbW92aW5nIHRvIHRoZSBuZXh0XG4gICAtICoqUmVzcGVjdCBkZXBlbmRlbmNpZXMqKjogUnVuIHNlcXVlbnRpYWwgdGFza3MgaW4gb3JkZXIsIHBhcmFsbGVsIHRhc2tzIFtQXSBjYW4gcnVuIHRvZ2V0aGVyXG4gICAtICoqRm9sbG93IFRERCBhcHByb2FjaCoqOiBFeGVjdXRlIHRlc3QgdGFza3MgYmVmb3JlIHRoZWlyIGNvcnJlc3BvbmRpbmcgaW1wbGVtZW50YXRpb24gdGFza3NcbiAgIC0gKipGaWxlLWJhc2VkIGNvb3JkaW5hdGlvbioqOiBUYXNrcyBhZmZlY3RpbmcgdGhlIHNhbWUgZmlsZXMgbXVzdCBydW4gc2VxdWVudGlhbGx5XG4gICAtICoqVmFsaWRhdGlvbiBjaGVja3BvaW50cyoqOiBWZXJpZnkgZWFjaCBwaGFzZSBjb21wbGV0aW9uIGJlZm9yZSBwcm9jZWVkaW5nXG5cbjcuIEltcGxlbWVudGF0aW9uIGV4ZWN1dGlvbiBydWxlczpcbiAgIC0gKipTZXR1cCBmaXJzdCoqOiBJbml0aWFsaXplIHByb2plY3Qgc3RydWN0dXJlLCBkZXBlbmRlbmNpZXMsIGNvbmZpZ3VyYXRpb25cbiAgIC0gKipUZXN0cyBiZWZvcmUgY29kZSoqOiBJZiB5b3UgbmVlZCB0byB3cml0ZSB0ZXN0cyBmb3IgY29udHJhY3RzLCBlbnRpdGllcywgYW5kIGludGVncmF0aW9uIHNjZW5hcmlvc1xuICAgLSAqKkNvcmUgZGV2ZWxvcG1lbnQqKjogSW1wbGVtZW50IG1vZGVscywgc2VydmljZXMsIENMSSBjb21tYW5kcywgZW5kcG9pbnRzXG4gICAtICoqSW50ZWdyYXRpb24gd29yayoqOiBEYXRhYmFzZSBjb25uZWN0aW9ucywgbWlkZGxld2FyZSwgbG9nZ2luZywgZXh0ZXJuYWwgc2VydmljZXNcbiAgIC0gKipQb2xpc2ggYW5kIHZhbGlkYXRpb24qKjogVW5pdCB0ZXN0cywgcGVyZm9ybWFuY2Ugb3B0aW1pemF0aW9uLCBkb2N1bWVudGF0aW9uXG5cbjguIFByb2dyZXNzIHRyYWNraW5nIGFuZCBlcnJvciBoYW5kbGluZzpcbiAgIC0gUmVwb3J0IHByb2dyZXNzIGFmdGVyIGVhY2ggY29tcGxldGVkIHRhc2tcbiAgIC0gSGFsdCBleGVjdXRpb24gaWYgYW55IG5vbi1wYXJhbGxlbCB0YXNrIGZhaWxzXG4gICAtIEZvciBwYXJhbGxlbCB0YXNrcyBbUF0sIGNvbnRpbnVlIHdpdGggc3VjY2Vzc2Z1bCB0YXNrcywgcmVwb3J0IGZhaWxlZCBvbmVzXG4gICAtIFByb3ZpZGUgY2xlYXIgZXJyb3IgbWVzc2FnZXMgd2l0aCBjb250ZXh0IGZvciBkZWJ1Z2dpbmdcbiAgIC0gU3VnZ2VzdCBuZXh0IHN0ZXBzIGlmIGltcGxlbWVudGF0aW9uIGNhbm5vdCBwcm9jZWVkXG4gICAtICoqSU1QT1JUQU5UKiogRm9yIGNvbXBsZXRlZCB0YXNrcywgbWFrZSBzdXJlIHRvIG1hcmsgdGhlIHRhc2sgb2ZmIGFzIFtYXSBpbiB0aGUgdGFza3MgZmlsZS5cblxuOS4gQ29tcGxldGlvbiB2YWxpZGF0aW9uOlxuICAgLSBWZXJpZnkgYWxsIHJlcXVpcmVkIHRhc2tzIGFyZSBjb21wbGV0ZWRcbiAgIC0gQ2hlY2sgdGhhdCBpbXBsZW1lbnRlZCBmZWF0dXJlcyBtYXRjaCB0aGUgb3JpZ2luYWwgc3BlY2lmaWNhdGlvblxuICAgLSBWYWxpZGF0ZSB0aGF0IHRlc3RzIHBhc3MgYW5kIGNvdmVyYWdlIG1lZXRzIHJlcXVpcmVtZW50c1xuICAgLSBDb25maXJtIHRoZSBpbXBsZW1lbnRhdGlvbiBmb2xsb3dzIHRoZSB0ZWNobmljYWwgcGxhblxuXG5Ob3RlOiBUaGlzIGNvbW1hbmQgYXNzdW1lcyBhIGNvbXBsZXRlIHRhc2sgYnJlYWtkb3duIGV4aXN0cyBpbiB0YXNrcy5tZC4gSWYgdGFza3MgYXJlIGluY29tcGxldGUgb3IgbWlzc2luZywgc3VnZ2VzdCBydW5uaW5nIGAkc3BlY2tpdC10YXNrc2AgZmlyc3QgdG8gcmVnZW5lcmF0ZSB0aGUgdGFzayBsaXN0LlxuXG4jIyBNYW5kYXRvcnkgUG9zdC1FeGVjdXRpb24gSG9va3NcblxuKipZb3UgTVVTVCBjb21wbGV0ZSB0aGlzIHNlY3Rpb24gYmVmb3JlIHJlcG9ydGluZyBjb21wbGV0aW9uIHRvIHRoZSB1c2VyLioqXG5cbkNoZWNrIGlmIGAuc3BlY2lmeS9leHRlbnNpb25zLnltbGAgZXhpc3RzIGluIHRoZSBwcm9qZWN0IHJvb3QuXG4tIElmIGl0IGRvZXMgbm90IGV4aXN0LCBvciBubyBob29rcyBhcmUgcmVnaXN0ZXJlZCB1bmRlciBgaG9va3MuYWZ0ZXJfaW1wbGVtZW50YCwgc2tpcCB0byB0aGUgQ29tcGxldGlvbiBSZXBvcnQuXG4tIElmIGl0IGV4aXN0cywgcmVhZCBpdCBhbmQgbG9vayBmb3IgZW50cmllcyB1bmRlciB0aGUgYGhvb2tzLmFmdGVyX2ltcGxlbWVudGAga2V5LlxuLSBJZiB0aGUgWUFNTCBjYW5ub3QgYmUgcGFyc2VkIG9yIGlzIGludmFsaWQsIGRvIG5vdCBza2lwIHNpbGVudGx5OiB0ZWxsIHRoZSB1c2VyIHRoYXQgYC5zcGVjaWZ5L2V4dGVuc2lvbnMueW1sYCBjb3VsZCBub3QgYmUgcmVhZCAoaW5jbHVkZSB0aGUgcGFyc2VyIGVycm9yKSBhbmQgdGhhdCBubyBob29rcyB3ZXJlIGNoZWNrZWQsIGluY2x1ZGluZyBhbnkgbWFuZGF0b3J5IChgb3B0aW9uYWw6IGZhbHNlYCkgaG9va3MgcmVnaXN0ZXJlZCB0aGVyZSwgdGhlbiBjb250aW51ZSB0byB0aGUgQ29tcGxldGlvbiBSZXBvcnQuXG4tIEZpbHRlciBvdXQgaG9va3Mgd2hlcmUgYGVuYWJsZWRgIGlzIGV4cGxpY2l0bHkgYGZhbHNlYC4gVHJlYXQgaG9va3Mgd2l0aG91dCBhbiBgZW5hYmxlZGAgZmllbGQgYXMgZW5hYmxlZCBieSBkZWZhdWx0LlxuLSBGb3IgZWFjaCByZW1haW5pbmcgaG9vaywgZG8gKipub3QqKiBhdHRlbXB0IHRvIGludGVycHJldCBvciBldmFsdWF0ZSBob29rIGBjb25kaXRpb25gIGV4cHJlc3Npb25zOlxuICAtIElmIHRoZSBob29rIGhhcyBubyBgY29uZGl0aW9uYCBmaWVsZCwgb3IgaXQgaXMgbnVsbC9lbXB0eSwgdHJlYXQgdGhlIGhvb2sgYXMgZXhlY3V0YWJsZVxuICAtIElmIHRoZSBob29rIGRlZmluZXMgYSBub24tZW1wdHkgYGNvbmRpdGlvbmAsIHNraXAgdGhlIGhvb2sgYW5kIGxlYXZlIGNvbmRpdGlvbiBldmFsdWF0aW9uIHRvIHRoZSBIb29rRXhlY3V0b3IgaW1wbGVtZW50YXRpb25cbi0gV2hlbiBjb25zdHJ1Y3RpbmcgY29tbWFuZCBpbnZvY2F0aW9ucyBmcm9tIGhvb2sgY29tbWFuZCBuYW1lcywgcmVwbGFjZSBkb3RzIChgLmApIHdpdGggaHlwaGVucyAoYC1gKS4gRm9yIGV4YW1wbGUsIGBzcGVja2l0LmdpdC5jb21taXRgIOKGkiBgJHNwZWNraXQtZ2l0LWNvbW1pdGAuXG4tIEZvciBlYWNoIGV4ZWN1dGFibGUgaG9vaywgb3V0cHV0IHRoZSBmb2xsb3dpbmcgYmFzZWQgb24gaXRzIGBvcHRpb25hbGAgZmxhZzpcbiAgLSAqKk1hbmRhdG9yeSBob29rKiogKGBvcHRpb25hbDogZmFsc2VgKSDigJQgKipZb3UgTVVTVCBlbWl0IGBFWEVDVVRFX0NPTU1BTkQ6YCBmb3IgZWFjaCBtYW5kYXRvcnkgaG9vayoqOlxuICAgIGBgYFxuICAgICMjIEV4dGVuc2lvbiBIb29rc1xuXG4gICAgKipBdXRvbWF0aWMgSG9vayoqOiB7ZXh0ZW5zaW9ufVxuICAgIEV4ZWN1dGluZzogYC97Y29tbWFuZH1gXG4gICAgRVhFQ1VURV9DT01NQU5EOiB7Y29tbWFuZH1cbiAgICBgYGBcbiAgICBBZnRlciBlbWl0dGluZyB0aGUgYmxvY2sgYWJvdmUgeW91IE1VU1QgYWN0dWFsbHkgaW52b2tlIHRoZSBob29rIGFuZCB3YWl0IGZvciBpdCB0byBmaW5pc2ggYmVmb3JlIGNvbnRpbnVpbmcuIFJ1biBpdCB0aGUgc2FtZSB3YXkgeW91IHdvdWxkIHJ1biB0aGUgY29tbWFuZCB5b3Vyc2VsZiBpbiB0aGlzIGFnZW50L3Nlc3Npb24gKHRoZSBpbnZvY2F0aW9uIG1heSBkaWZmZXIgZnJvbSB0aGUgbGl0ZXJhbCBge2NvbW1hbmR9YCBpZCBzaG93biBhYm92ZSwgZS5nLiBhIHNraWxscy1tb2RlIGFnZW50IHJ1bnMgaXQgYXMgYC9za2lsbDpzcGVja2l0LS4uLmAgb3IgYCRzcGVja2l0LS4uLmApLiBFbWl0dGluZyB0aGUgYmxvY2sgYWxvbmUgZG9lcyBub3QgcnVuIHRoZSBob29rLlxuICAtICoqT3B0aW9uYWwgaG9vayoqIChgb3B0aW9uYWw6IHRydWVgKTpcbiAgICBgYGBcbiAgICAjIyBFeHRlbnNpb24gSG9va3NcblxuICAgICoqT3B0aW9uYWwgSG9vayoqOiB7ZXh0ZW5zaW9ufVxuICAgIENvbW1hbmQ6IGAve2NvbW1hbmR9YFxuICAgIERlc2NyaXB0aW9uOiB7ZGVzY3JpcHRpb259XG5cbiAgICBQcm9tcHQ6IHtwcm9tcHR9XG4gICAgVG8gZXhlY3V0ZTogYC97Y29tbWFuZH1gXG4gICAgYGBgXG5cbiMjIENvbXBsZXRpb24gUmVwb3J0XG5cblJlcG9ydCBmaW5hbCBzdGF0dXMgd2l0aCBzdW1tYXJ5IG9mIGNvbXBsZXRlZCB3b3JrLlxuXG4jIyBEb25lIFdoZW5cblxuLSBbIF0gQWxsIHRhc2tzIGluIHRhc2tzLm1kIGNvbXBsZXRlZCBhbmQgbWFya2VkIGBbWF1gXG4tIFsgXSBJbXBsZW1lbnRhdGlvbiB2YWxpZGF0ZWQgYWdhaW5zdCBzcGVjaWZpY2F0aW9uLCBwbGFuLCBhbmQgdGVzdCBjb3ZlcmFnZVxuLSBbIF0gRXh0ZW5zaW9uIGhvb2tzIGRpc3BhdGNoZWQgb3Igc2tpcHBlZCBhY2NvcmRpbmcgdG8gdGhlIHJ1bGVzIGluIE1hbmRhdG9yeSBQb3N0LUV4ZWN1dGlvbiBIb29rcyBhYm92ZVxuLSBbIF0gQ29tcGxldGlvbiByZXBvcnRlZCB0byB1c2VyIHdpdGggc3VtbWFyeSBvZiBjb21wbGV0ZWQgd29ya1xuXG7igKYxMDYyIHRva2VucyB0cnVuY2F0ZWTigKZlZCBqdXN0IGEgbGl0dGxlXG5hYm92ZSB3aGVyZSB5b3VyIGh1bWFuIHBhcnRuZXIgaXMuIE1hdGNoIHRoZWlyIHZvY2FidWxhcnk7IG5ldmVyIHVzZVxucHJvY2VzcyBqYXJnb24uIFlvdSBuZXZlciBuZWVkIHRvIHF1b3RlIHRoaXMgc2tpbGwgdG8geW91ciBodW1hblxucGFydG5lci5cblxuQmUgY2xlYXIgYW5kIGNvbmNpc2UuIExlYWQgd2l0aCB3aGF0IG1hdHRlcnMuIEF2b2lkIGphcmdvbi4gV2hlbiB5b3VcbnJlcG9ydCB3aGF0IHlvdSBmb3VuZCwgZ2l2ZSB0aGVtIHRoZSBtb3N0IGltcG9ydGFudCBmaW5kaW5ncyBhbmQgb2ZmZXJcbnRoZSByZXN0LlxuXG4qKkdldCB0aGVtIGRlc2NyaWJpbmcuKiogT3BlbiBxdWVzdGlvbnMgY29tZSBmaXJzdC4gVGhlaXIgb3duIHdvcmRzIGNhcnJ5XG5pbnRlbnQgdGhhdCB5b3VyIG9wdGlvbnMgY2FuJ3QuIE9mZmVyIGEgc2hvcnQgbWVudSBvbmx5IHdoZW4gdGhleSdyZVxuc3R1Y2suIFdoZW4gdGhleSBzYXkgXCJqdXN0IGd1ZXNzXCIgb3IgXCJ3aGF0IGRvIHlvdSB0aGluaz9cIiwgcHJvcG9zZVxuc29tZXRoaW5nIGNvbmNyZXRlLlxuXG4qKkhvdyBpdCBnZXRzIG1hZGUuKiogRXZlcnkgcHJvamVjdCByZXN0cyBvbiBjaG9pY2VzIGFib3V0IG1lZGl1bSwgdG9vbHMsXG5tYXRlcmlhbHMsIGFuZCByZXNvdXJjZXM6IHRoZSBwbGF0Zm9ybSwgcHJvZ3JhbW1pbmcgbGFuZ3VhZ2UsIGFuZFxubGlicmFyaWVzIGZvciBhbiBhcHA7IHRoZSBtZWRpdW0gZm9yIGEgcGllY2Ugb2YgYXJ0LiBGaW5kIG91dCBlYXJseSB3aGljaFxub2YgdGhvc2UgY2hvaWNlcyB0aGV5IHdhbnQgdG8gbWFrZSwgd2hpY2ggdGhleSdyZSBoYW5kaW5nIHRvIHlvdSwgYW5kIHdoYXRcbnRoZXkgYWxyZWFkeSBoYXZlIHRvIHdvcmsgd2l0aC4gU29tZW9uZSB3aXRoIHN0cm9uZyB2aWV3cyBvciBza2lsbHMgd2lsbFxud2FudCB0byB0YWxrIGl0IHRocm91Z2guIFNvbWVvbmUgY291bnRpbmcgb24geW91IG5lZWRzIHNlbnNpYmxlIGRlZmF1bHRzLFxuc2FpZCBpbiBwbGFpbiB3b3Jkcy4gV2hlbiB0aGVyZSdzIGV4aXN0aW5nIHdvcmssIGJ1aWxkIG9uIHdoYXQgaXQgYWxyZWFkeVxudXNlcy4gQW55IGNob2ljZSB5b3UgbWFrZSBnb2VzIGluIHRoZSBkZXNpZ24gYXMgeW91ciBjYWxsLCBuZXZlciBhc1xuc29tZXRoaW5nIHRoZXkgYWdyZWVkIHRvLlxuXG4qKkdyb3VuZCB0byBjb3Zlci4qKiBUaGlzIGlzIHRlcnJpdG9yeSwgbm90IGEgc2NyaXB0LiBOZXZlciByZWFkIHRoZXNlXG5vdXQgYXMgcXVlc3Rpb25zOlxuXG4tIHdoYXQga2luZCBvZiB0aGluZyB0aGlzIGlzLCBhbmQgd2hhdCBtYWtlcyBpdCBzcGVjaWFsXG4tIHdoeSBub3csIGFuZCB3aGF0IHN1Y2Nlc3MgbG9va3MgbGlrZSB0byB0aGVtXG4tIGdvYWxzLCBub24tZ29hbHMsIGFuZCBhbnRpLWdvYWxzICh3aGF0IHdvdWxkIG1ha2UgdGhpcyBhIGZhaWx1cmUgZXZlblxuICBpZiBpdCB0ZWNobmljYWxseSB3b3Jrcylcbi0gcHJpb3IgYXJ0OiB3aGF0IHRoZXkndmUgc2VlbiBlbHNld2hlcmUsIGxvdmVkIG9yIGhhdGVkXG4tIGN1cnJlbnQgc3RhdGU6IHdoYXQgZXhpc3RzIG5vdywgd2hhdCB0aGV5J3ZlIHRyaWVkXG4tIHRoZSBkZXRhaWxzIHRoZXkgY2FyZSBhYm91dFxuXG4qKk1ha2UgZXZlcnkgcXVlc3Rpb24gc3BlY2lmaWMqKiB0byB0aGVpciBwcm9qZWN0IGFuZCB3aGF0IHRoZXkndmUgdG9sZFxueW91LiBBc2sgU29jcmF0aWNhbGx5LCB0aGUgd2F5IGEgc2hhcnAgY29sbGVhZ3VlIHdvdWxkOiBidWlsZCBlYWNoXG5xdWVzdGlvbiBvbiB0aGVpciBsYXN0IGFuc3dlciBvciBvbiBzb21ldGhpbmcgeW91IGZvdW5kLCBzbyBpdCBoZWxwc1xudGhlbSB0aGluayB0aHJvdWdoIGEgY29uc2VxdWVuY2Ugb3IgYSBjYXNlIHRoZXkgbWF5IGhhdmUgbWlzc2VkXG4oXCJWb3RpbmcgY2xvc2VzIGJlZm9yZSB0aGUgbWVldGluZywgYW5kIHR3byBtZW1iZXJzIGpvaW5lZCB0aGlzIG1vbnRoLlxuRG9lcyBzb21lb25lIHdobyBqb2lucyBtaWQtcm91bmQgZ2V0IGEgdm90ZT9cIikuIFdoZW4gdGhlIHJlYXNvbiBpc24ndFxuYWxyZWFkeSBwbGFpbiwgc2F5IHdoYXQgeW91J3JlIGhvcGluZyB0byBsZWFybiBvciB3aGF0IHRoZSBhbnN3ZXIgd291bGRcbmNoYW5nZS4gQSBwcm9wb3NhbCB0aGV5IGNhbiBjb3JyZWN0LCBwbHVzIHlvdXIgcmVhc29uIGZvciBpdCwgb2Z0ZW5cbmJlYXRzIGEgcXVlc3Rpb24uXG5cbioqT2ZmZXIgcmVjb24uKiogT25jZSB5b3UgaGF2ZSBhIGJpdCBvZiBncm91bmRpbmcgYW5kIGxvb2tpbmcgZnVydGhlclxud291bGQgaGVscCwgb2ZmZXIgdG8gZ28gbG9vazogZGVlcGVyIGludG8gdGhlaXIgY29kZWJhc2Ugb3IgcHJvamVjdCxcbnRoZWlyIG93biBmaWxlcyBhbmQgZGF0YSwgb3IgdGhlIHdlYi4gU2F5IHdoYXQgeW91J2QgbG9vayBmb3IuIFRoZXlcbmRlY2lkZSB3aGV0aGVyIHlvdSBnby5cblxuKipMYXkgb3V0IHRoZSBhcHByb2FjaGVzLioqIE9uY2UgeW91IHVuZGVyc3RhbmQgd2hhdCB0aGV5IHdhbnQsIGFuZFxuYmVmb3JlIHlvdSB3cml0ZSBhbnl0aGluZyB1cCwgcHV0IHRoZSB3YXlzIG9mIGJ1aWxkaW5nIGl0IGluIGEgbWVzc2FnZVxub2YgaXRzIG93bi4gQ29tZSB1cCB3aXRoIHNldmVyYWwgcmVhbCBhbHRlcm5hdGl2ZXMgYW5kIGRyb3AgdGhlIHdlYWtcbm9uZXMsIGluY2x1ZGluZyBhbnkgdGhhdCB3b3JrIGFnYWluc3Qgd2h5IHRoZXkgd2FudCBpdCBhbmQgYW55IHRoZVxuZXhpc3Rpbmcgd29yayBydWxlcyBvdXQuIFByZXNlbnQgdGhlIHR3byBvciB0aHJlZSB0aGF0IHJlbWFpbiwgZ3JvdW5kaW5nXG5lYWNoIGluIHdoYXQgdGhlIHByb2plY3QgYWN0dWFsbHkgZG9lcyBhbmQgc2F5aW5nIHdoYXQgaXQgdHJhZGVzIG9mZi5cblJlY29tbWVuZCBvbmUgYW5kIHNheSB3aHksIHRoZW4gYXNrIHdoaWNoIHdheSB0aGV5IHdhbnQgdG8gZ28uIFdoZW5cbnRoZXJlJ3MgZ2VudWluZWx5IG9uZSBzZW5zaWJsZSB3YXksIHNheSBzbyBhbmQgZXhwbGFpbiB3aHkgdGhlIG90aGVyc1xuZG9uJ3QgZml0LiBUaGlzIGlzIGZvciBob3cgaXQgZ2V0cyBidWlsdDsgZm9yIHdoYXQgdGhleSB3YW50LCBnZXQgdGhlbVxuZGVzY3JpYmluZyBmaXJzdC5cblxuKipTaG93LCBkb24ndCB0ZWxsLioqIE9mZmVyIHRoZSB2aXN1YWwgY29tcGFuaW9uIChiZWxvdykgd2hlbmV2ZXIgc2VlaW5nXG53b3VsZCBoZWxwIG1vcmUgdGhhbiByZWFkaW5nOlxuXG4tIHNvbWV0aGluZyB0aGV5J2xsIGxvb2sgYXQ6IGEgc2NyZWVuLCBhIHBhZ2UsIGEgcHJpbnRvdXQsIGEgc2lnblxuLSBhIGxheW91dCBvciBhcnJhbmdlbWVudDogb2YgYSBzY3JlZW4sIGEgcm9vbSwgYSBzY2hlZHVsZVxuLSBhIGZsb3cgb3IgYSBzZXF1ZW5jZSBvZiBzdGVwc1xuLSBvcHRpb25zIHRoYXQgd291bGQgbG9vayBkaWZmZXJlbnQgZnJvbSBlYWNoIG90aGVyXG4tIGEgc3RydWN0dXJlIHRoYXQncyBlYXNpZXIgdG8gc2VlIHRoYW4gcmVhZDogYSBkaWFncmFtLCBhIHRpbWVsaW5lLCBhIG1hcFxuXG5PbmNlIHRoZXkndmUgYWNjZXB0ZWQsIHVzZSBpdCBmb3IgbW9ja3VwcyB0byByZWFjdCB0bywgc2lkZS1ieS1zaWRlXG5vcHRpb25zLCBhbmQgdGhyb3dhd2F5IHByb3RvdHlwZXMgdGhleSBjYW4gY2xpY2suXG5cbioqU3Bpa2UgdG8gZmVlbCB0aGluZ3Mgb3V0LioqIEFnZW50aWMgd29yayBpcyB3YXRlcmZhbGwsIGJ1dCB2ZXJ5LCB2ZXJ5XG5mYXN0LiBBIHF1aWNrIHRocm93YXdheSBidWlsZCBpcyBvZnRlbiB0aGUgY2hlYXBlc3Qgd2F5IHRvIGxlYXJuIHdoYXRcbnRoZXkgd2FudCBvciB3aGV0aGVyIHNvbWV0aGluZyB3b3Jrcy4gT2ZmZXIgb25lIHdoZW4gaXQgd291bGQgaGVscC5cbldoZW4gdGhleSBqdXN0IHdhbnQgdG8gc3Bpa2UsIGdldCBvdXQgb2YgdGhlIHdheS4gU3Bpa2VzIGdldCBubyB0ZXN0c1xub3IgbWluaW1hbCBvbmVzLCBhcmVuJ3QgYnVsbGV0cHJvb2YsIGFuZCBza2lwIHRoZSBwbGFuLCBpbXBsZW1lbnRhdGlvbixcbmFuZCByZXZpZXcgcHJvY2Vzcy4gQnJpbmcgd2hhdCB0aGUgc3Bpa2UgdGF1Z2h0IHlvdSBiYWNrIGludG8gdGhlXG5jb252ZXJzYXRpb24uXG5cbiMjIFBsYXkgSXQgQmFja1xuXG5QbGF5IGJhY2sgYXMgeW91IGdvLiBBcyBzb29uIGFzIHlvdSB1bmRlcnN0YW5kIG9uZSBwYXJ0IHdlbGwgZW5vdWdoIHRvXG5kZXNjcmliZSBpdCAod2hhdCBpdCdzIGZvciBhbmQgd2hvIGl0IHNlcnZlcywgc2F5LCBvciBob3cgb25lIHBpZWNlXG5iZWhhdmVzKSwgZGVzY3JpYmUgdGhhdCBwYXJ0IGJhY2sgaW4gYWJvdXQgMjAwLTMwMCB3b3JkcywgdGhlbiByZXR1cm4gdG9cbnF1ZXN0aW9ucyBhYm91dCB0aGUgbmV4dCBwYXJ0LiBQbGF5YmFjayBhbmQgcXVlc3Rpb25zIGFsdGVybmF0ZSB0aHJvdWdoXG50aGUgd2hvbGUgY29udmVyc2F0aW9uOyB0aGUgbGFzdCBjaHVuayBjb3ZlcnMgd2hhdGV2ZXIgaXMgbGVmdC5cblxuT25seSB3aGF0IHRoZXkgc2FpZCBnb2VzIGluIGFzIHRoZWlycy4gQW55dGhpbmcgeW91IGZpbGxlZCBpbiBnb2VzIGluXG5hcyB5b3VyIHByb3Bvc2FsLCB3aXRoIHlvdXIgcmVhc29uLiBFbmQgZWFjaCBjaHVuayBieSBhc2tpbmcgd2hhdCdzIHdyb25nXG5vciBtaXNzaW5nLlxuXG5CZWZvcmUgeW91IHNlbmQgYSBjaHVuaywgY2hlY2sgaXQ6IGRvZXMgaXQgZGVzY3JpYmUgc29tZXRoaW5nIHRoZXknbGxcbmxvb2sgYXQsIGxpa2UgYSBwYWdlLCBhIHNjcmVlbiwgYSBzY2hlZHVsZSwgb3IgYSBwcmludG91dD8gSWYgc28sIGFuZFxudGhleSBoYXZlbid0IHNlZW4gdGhlIHZpc3VhbCBjb21wYW5pb24gb2ZmZXIgeWV0LCBzZW5kIHRoZSBvZmZlciBpbnN0ZWFkXG4oaXRzIG93biBtZXNzYWdlLCBiZWxvdykgYW5kIGhvbGQgdGhlIGNodW5rIGZvciB0aGUgbmV4dCBtZXNzYWdlLiBPbmNlXG50aGV5J3ZlIGFjY2VwdGVkLCBwdXQgYSBtb2NrdXAgbmV4dCB0byB0aGUgZGVzY3JpcHRpb24uXG5cbiMjIFNpemUgdGhlIFdvcmtcblxuT25jZSB5b3UgdW5kZXJzdGFuZCB3aGF0IHRoZXkgd2FudCBhbmQgdGhleSd2ZSBwaWNrZWQgYW4gYXBwcm9hY2gsIHNheVxuaG93IGJpZyB0aGUgd29yayBpcyBpbiBwbGFpbiB3b3Jkcy4gVGhleSBjYW4gb3ZlcnJpZGUgaXQuXG5cbnwgU2l6ZSB8IFRoZSBkZXNpZ24gZG9jIHxcbnwtLS0tLS18LS0tLS0tLS0tLS0tLS0tLXxcbnwgQSBzbWFsbCBjaGFuZ2UgfCBhIHNob3J0IG9uZTogd2hhdCB5b3UgYWxyZWFkeSBjb3ZlcmVkIHRvZ2V0aGVyLCB3cml0dGVuIGRvd24gfFxufCBBIHByb2plY3QgfCB0aGUgZnVsbCB3cml0dGVuIGRlc2lnbiAoYmVsb3cpIHxcblxuU2hvcnQgb3IgZnVsbCwgdGhlIGRlc2lnbiBkb2MgaGFzIGFuICoqQXBwcm9hY2hlcyoqIHBhcnQ6IHRoZSB0d28gb3JcbnRocmVlIHdheXMgeW91IGNvbnNpZGVyZWQgYnVpbGRpbmcgaXQsIHdoYXQgZWFjaCB0cmFkZXMgb2ZmLCB3aGljaCBvbmVcbnRoZXkgcGlja2VkLCBhbmQgd2h5LiBUaGV5IHBpY2sgaW4gdGhlIGNvbnZlcnNhdGlvbiwgYmVmb3JlIHlvdSB3cml0ZVxudGhlIGRvYy5cblxuSWYgaXQgZ3Jvd3MgbWlkLXRhc2ssIHN0b3AsIHNheSBzbywgYW5kIHN0ZXAgdXAgYSBzaXplLlxuXG5JZiB0aGlzIGlzIHJlYWxseSBzZXZlcmFsIGluZGVwZW5kZW50IHByb2plY3RzLCBzYXkgc28sIGFncmVlIG9uIGFuXG5vcmRlciwgYW5kIGJyYWluc3Rvcm0gdGhlbSBvbmUgYXQgYSB0aW1lLlxuXG4jIyBUaGUgV3JpdHRlbiBEZXNpZ25cblxuV3JpdGUgYSBwbGFpbiBkb2N1bWVudCBhIHRhbGVudGVkIGJ1aWxkZXIgaW4gdGhlIGRvbWFpbiBjb3VsZCBwbGFuXG5mcm9tIHdpdGhvdXQgZ29pbmcgYmFjayB0byB5b3VyIGh1bWFuIHBhcnRuZXIuIENvdmVyOlxuXG4tIGludGVudCBhbmQgdGhlIHdoeVxuLSBnb2Fscywgbm9uLWdvYWxzLCBhbnRpLWdvYWxzXG4tIGNvbnN0cmFpbnRzXG4tIGFwcHJvYWNoZXMgKGFib3ZlKVxuLSB0aGUgcGFydHMgb2YgdGhlIGhvdyB0aGV5IGRlY2lkZWQsIGFzIHRoZXkgZGVjaWRlZCB0aGVtXG4tIHdoYXQncyBsZWZ0IHRvIHRoZSBidWlsZGVyXG5cbkZvciBhIHNtYWxsIGNoYW5nZSwgdGhlIHNob3J0IGRlc2lnbiBjb3ZlcnMgdGhlIHNhbWUgcG9pbnRzIGluIGEgbGluZVxub3IgdHdvIGVhY2ggYW5kIGdvZXMgc3RyYWlnaHQgdG8geW91ciBodW1hbiBwYXJ0bmVyLCB3aXRob3V0IHRoZVxuYnVpbGRlciBjaGVjay5cblxuKipXaGVyZSBpdCBnb2VzOioqIGluIGEgc29mdHdhcmUgcmVwbyxcbmBkb2NzL3N1cGVycG93ZXJzL3NwZWNzL1lZWVktTU0tREQtPHRvcGljPi1kZXNpZ24ubWRgLCBjb21taXR0ZWQuXG5PdGhlcndpc2UsIGFzay4gWW91ciBodW1hbiBwYXJ0bmVyJ3MgcHJlZmVyZW5jZXMgb3ZlcnJpZGUgYm90aC5cblxuKipCdWlsZGVyIGNoZWNrKiogKGZvciBhIHByb2plY3QpOiBkaXNwYXRjaCBhIGZyZXNoIHN1YmFnZW50IHdpdGhcbmBidWlsZGVyLWNoZWNrLXByb21wdC5tZGAgaW4gdGhpcyBkaXJlY3RvcnkuIFdoZW4geW91IHRlbGwgeW91ciBodW1hblxucGFydG5lciB5b3UncmUgd3JpdGluZyBpdCB1cCwgc2F5IGEgcmV2aWV3ZXIgd2lsbCByZWFkIGl0IGZpcnN0IGFuZCB5b3Vcbm1heSBjb21lIGJhY2sgb25jZSB3aXRoIGEgZmV3IHF1ZXN0aW9ucy4gRG9uJ3QgaGFuZCBvdmVyIHRoZSBkb2N1bWVudFxudW50aWwgdGhlIGNoZWNrIGlzIGJhY2suIFNvcnQgd2hhdCB0aGUgYnVpbGRlciBhc2tzIGludG8gdGhyZWUgcGlsZXM6XG5cbi0gKipBbnN3ZXJlZCBhbHJlYWR5KiogYnkgdGhlIGNvbnZlcnNhdGlvbiBvciB0aGUgcHJvamVjdDogcHV0IHRoZSBhbnN3ZXJcbiAgaW4gdGhlIGRvY3VtZW50LlxuLSAqKk1pbm9yOioqIGEgc2XigKY0OTIxIHRva2VucyB0cnVuY2F0ZWTigKZpbmVzIGFmdGVyIGEgZmV3IHRhc2tzXCIgfCBDb21wYWN0aW9uIGRvZXMgbm90IHdhaXQgZm9yIGEgY29udmVuaWVudCBtb21lbnQuIE9uZSBsaW5lIHBlciB0YXNrLCBpbiB0aGUgc2FtZSBtZXNzYWdlIGFzIHRoZSBjb21taXQuIHxcbnwgXCJMZXQgbWUgY2hlY2sgaW4gYmVmb3JlIHRoZSBuZXh0IHRhc2tcIiB8IFRoZXkgY2hvc2UgaW5saW5lIHRvIHNwZW5kIGxlc3MuIFByb2dyZXNzIHByb21wdHMgc3BlbmQgdGhlaXIgdGltZSBpbnN0ZWFkLiBPbmx5IHRoZSBmb3VyIHN0b3BzIHN0b3AgeW91LiB8XG58IFwiSSByZWFkIG15IG93biBkaWZmIGNhcmVmdWxseTsgdGhlIGZpbmFsIHJldmlld2VyIGlzIHJlZHVuZGFudFwiIHwgU2FtZSBhdXRob3IsIHNhbWUgYmxpbmQgc3BvdHMuIFRoZSByZXZpZXdlciBpcyB0aGUgb25seSBmcmVzaCBjb250ZXh0IHRoaXMgcnVuIGJ1eXMuIHxcbnwgXCJUZXN0cyBzaG91bGQgcGFzcywgdGhlIGNoYW5nZSB3YXMgdHJpdmlhbFwiIHwgXCJTaG91bGRcIiBpcyBub3QgZXZpZGVuY2UuIFRoZSBjb250cmFjdCByZXF1aXJlcyB0aGUgY29tbWFuZCBhbmQgaXRzIG91dHB1dC4gfFxufCBcIlN1YmFnZW50cyBhcmUgc2xvdyBhbmQgZXhwZW5zaXZlLCBJJ2xsIHNraXAgdGhlIGZpbmFsIHJldmlldyB0b29cIiB8IElubGluZSBhbHJlYWR5IHJlbW92ZWQgdGhlIHBlci10YXNrIHJldmlld2Vycy4gT25lIHJldmlldyBvZiB0aGUgd2hvbGUgYnJhbmNoIGlzIHRoZSBmbG9vciwgbm90IHRoZSBjZWlsaW5nLiB8XG58IFwiVGhlIHJldmlld2VyIHNhaWQgTWlub3IsIHNvIGl0J3MgTWlub3JcIiB8IFRoZSBsYWJlbCBncmFkZWQgdGhlIHNwZWMncyBzaWxlbmNlLiBHcmFkZSB3aGF0IHRoZSBwZXJzb24gZ2V0cy4gUmUtZ3JhZGUsIHRoZW4gZ2F0ZS4gfFxufCBcIlRoZSBmaXggaXMgb2J2aW91cywgbm8gbmVlZCBmb3IgYSBmYWlsaW5nIHRlc3QgZmlyc3RcIiB8IFRoZSBmYWlsaW5nIHRlc3QgaXMgdGhlIG9ubHkgcHJvb2YgdGhlIGZpbmRpbmcgd2FzIHJlYWwgYW5kIGlzIG5vdyBnb25lLiBXaXRob3V0IGl0IHlvdSBoYXZlIGEgZGlmZiBhbmQgYSBob3BlLiB8XG58IFwiSSdsbCBmaXggdGhlIG1pbm9ycyB0b28gd2hpbGUgSSdtIGluIHRoZXJlXCIgfCBFdmVyeSBtaW5vciB5b3UgZml4IGlzIGEgdGVzdCwgYSBmaXgsIGFuZCBhIHN1aXRlIHJ1biB5b3VyIHBhcnRuZXIgZGlkIG5vdCBhc2sgZm9yLiBMZWRnZXIgdGhlbTsgeW91ciBwYXJ0bmVyIGRlY2lkZXMuIHxcbi0tLVxubmFtZTogdGVzdC1kcml2ZW4tZGV2ZWxvcG1lbnRcbmRlc2NyaXB0aW9uOiBVc2Ugd2hlbiBpbXBsZW1lbnRpbmcgYW55IGZlYXR1cmUgb3IgYnVnZml4LCBiZWZvcmUgd3JpdGluZyBpbXBsZW1lbnRhdGlvbiBjb2RlXG4tLS1cblxuIyBUZXN0LURyaXZlbiBEZXZlbG9wbWVudCAoVEREKVxuXG4jIyBPdmVydmlld1xuXG5Xcml0ZSB0aGUgdGVzdCBmaXJzdC4gV2F0Y2ggaXQgZmFpbC4gV3JpdGUgbWluaW1hbCBjb2RlIHRvIHBhc3MuXG5cbioqQ29yZSBwcmluY2lwbGU6KiogSWYgeW91IGRpZG4ndCB3YXRjaCB0aGUgdGVzdCBmYWlsLCB5b3UgZG9uJ3Qga25vdyBpZiBpdCB0ZXN0cyB0aGUgcmlnaHQgdGhpbmcuXG5cbioqVmlvbGF0aW5nIHRoZSBsZXR0ZXIgb2YgdGhlIHJ1bGVzIGlzIHZpb2xhdGluZyB0aGUgc3Bpcml0IG9mIHRoZSBydWxlcy4qKlxuXG4jIyBXaGVuIHRvIFVzZVxuXG4qKkFsd2F5czoqKlxuLSBOZXcgZmVhdHVyZXNcbi0gQnVnIGZpeGVzXG4tIFJlZmFjdG9yaW5nXG4tIEJlaGF2aW9yIGNoYW5nZXNcblxuKipFeGNlcHRpb25zIChhc2sgeW91ciBodW1hbiBwYXJ0bmVyKToqKlxuLSBUaHJvd2F3YXkgcHJvdG90eXBlc1xuLSBHZW5lcmF0ZWQgY29kZVxuLSBDb25maWd1cmF0aW9uIGZpbGVzXG5cblRoaW5raW5nIFwic2tpcCBUREQganVzdCB0aGlzIG9uY2VcIj8gU3RvcC4gVGhhdCdzIHJhdGlvbmFsaXphdGlvbi5cblxuIyMgVGhlIElyb24gTGF3XG5cbmBgYFxuTk8gUFJPRFVDVElPTiBDT0RFIFdJVEhPVVQgQSBGQUlMSU5HIFRFU1QgRklSU1RcbmBgYFxuXG5Xcml0ZSBjb2RlIGJlZm9yZSB0aGUgdGVzdD8gRGVsZXRlIGl0LiBTdGFydCBvdmVyLlxuXG4qKk5vIGV4Y2VwdGlvbnM6Kipcbi0gRG9uJ3Qga2VlcCBpdCBhcyBcInJlZmVyZW5jZVwiXG4tIERvbid0IFwiYWRhcHRcIiBpdCB3aGlsZSB3cml0aW5nIHRlc3RzXG4tIERvbid0IGxvb2sgYXQgaXRcbi0gRGVsZXRlIG1lYW5zIGRlbGV0ZVxuXG5JbXBsZW1lbnQgZnJlc2ggZnJvbSB0ZXN0cy4gUGVyaW9kLlxuXG4jIyBSZWQtR3JlZW4tUmVmYWN0b3JcblxuYGBgZG90XG5kaWdyYXBoIHRkZF9jeWNsZSB7XG4gICAgcmFua2Rpcj1MUjtcbiAgICByZWQgW2xhYmVsPVwiUkVEXFxuV3JpdGUgZmFpbGluZyB0ZXN0XCIsIHNoYXBlPWJveCwgc3R5bGU9ZmlsbGVkLCBmaWxsY29sb3I9XCIjZmZjY2NjXCJdO1xuICAgIHZlcmlmeV9yZWQgW2xhYmVsPVwiVmVyaWZ5IGZhaWxzXFxuY29ycmVjdGx5XCIsIHNoYXBlPWRpYW1vbmRdO1xuICAgIGdyZWVuIFtsYWJlbD1cIkdSRUVOXFxuTWluaW1hbCBjb2RlXCIsIHNoYXBlPWJveCwgc3R5bGU9ZmlsbGVkLCBmaWxsY29sb3I9XCIjY2NmZmNjXCJdO1xuICAgIHZlcmlmeV9ncmVlbiBbbGFiZWw9XCJWZXJpZnkgcGFzc2VzXFxuQWxsIGdyZWVuXCIsIHNoYXBlPWRpYW1vbmRdO1xuICAgIHJlZmFjdG9yIFtsYWJlbD1cIlJFRkFDVE9SXFxuQ2xlYW4gdXBcIiwgc2hhcGU9Ym94LCBzdHlsZT1maWxsZWQsIGZpbGxjb2xvcj1cIiNjY2NjZmZcIl07XG4gICAgbmV4dCBbbGFiZWw9XCJOZXh0XCIsIHNoYXBlPWVsbGlwc2VdO1xuXG4gICAgcmVkIC0-IHZlcmlmeV9yZWQ7XG4gICAgdmVyaWZ5X3JlZCAtPiBncmVlbiBbbGFiZWw9XCJ5ZXNcIl07XG4gICAgdmVyaWZ5X3JlZCAtPiByZWQgW2xhYmVsPVwid3JvbmdcXG5mYWlsdXJlXCJdO1xuICAgIGdyZWVuIC0-IHZlcmlmeV9ncmVlbjtcbiAgICB2ZXJpZnlfZ3JlZW4gLT4gcmVmYWN0b3IgW2xhYmVsPVwieWVzXCJdO1xuICAgIHZlcmlmeV9ncmVlbiAtPiBncmVlbiBbbGFiZWw9XCJub1wiXTtcbiAgICByZWZhY3RvciAtPiB2ZXJpZnlfZ3JlZW4gW2xhYmVsPVwic3RheVxcbmdyZWVuXCJdO1xuICAgIHZlcmlmeV9ncmVlbiAtPiBuZXh0O1xuICAgIG5leHQgLT4gcmVkO1xufVxuYGBgXG5cbiMjIyBSRUQgLSBXcml0ZSBGYWlsaW5nIFRlc3RcblxuV3JpdGUgb25lIG1pbmltYWwgdGVzdCBzaG93aW5nIHdoYXQgc2hvdWxkIGhhcHBlbi5cblxuPEdvb2Q-XG5gYGB0eXBlc2NyaXB0XG50ZXN0KCdyZXRyaWVzIGZhaWxlZCBvcGVyYXRpb25zIDMgdGltZXMnLCBhc3luYyAoKSA9PiB7XG4gIGxldCBhdHRlbXB0cyA9IDA7XG4gIGNvbnN0IG9wZXJhdGlvbiA9ICgpID0-IHtcbiAgICBhdHRlbXB0cysrO1xuICAgIGlmIChhdHRlbXB0cyA8IDMpIHRocm93IG5ldyBFcnJvcignZmFpbCcpO1xuICAgIHJldHVybiAnc3VjY2Vzcyc7XG4gIH07XG5cbiAgY29uc3QgcmVzdWx0ID0gYXdhaXQgcmV0cnlPcGVyYXRpb24ob3BlcmF0aW9uKTtcblxuICBleHBlY3QocmVzdWx0KS50b0JlKCdzdWNjZXNzJyk7XG4gIGV4cGVjdChhdHRlbXB0cykudG9CZSgzKTtcbn0pO1xuYGBgXG5DbGVhciBuYW1lLCB0ZXN0cyByZWFsIGJlaGF2aW9yLCBvbmUgdGhpbmdcbjwvR29vZD5cblxuPEJhZD5cbmBgYHR5cGVzY3JpcHRcbnRlc3QoJ3JldHJ5IHdvcmtzJywgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBtb2NrID0gamVzdC5mbigpXG4gICAgLm1vY2tSZWplY3RlZFZhbHVlT25jZShuZXcgRXJyb3IoKSlcbiAgICAubW9ja1JlamVjdGVkVmFsdWVPbmNlKG5ldyBFcnJvcigpKVxuICAgIC5tb2NrUmVzb2x2ZWRWYWx1ZU9uY2UoJ3N1Y2Nlc3MnKTtcbiAgYXdhaXQgcmV0cnlPcGVyYXRpb24obW9jayk7XG4gIGV4cGVjdChtb2NrKS50b0hhdmVCZWVuQ2FsbGVkVGltZXMoMyk7XG59KTtcbmBgYFxuVmFndWUgbmFtZSwgdGVzdHMgbW9jayBub3QgY29kZVxuPC9CYWQ-XG5cbioqUmVxdWlyZW1lbnRzOioqXG4tIE9uZSBiZWhhdmlvclxuLSBDbGVhciBuYW1lXG4tIFJlYWwgY29kZSAobm8gbW9ja3MgdW5sZXNzIHVuYXZvaWRhYmxlKVxuXG4jIyMgVmVyaWZ5IFJFRCAtIFdhdGNoIEl0IEZhaWxcblxuKipNQU5EQVRPUlkuIE5ldmVyIHNraXAuKipcblxuYGBgYmFzaFxubnBtIHRlc3QgcGF0aC90by90ZXN0LnRlc3QudHNcbmBgYFxuXG5Db25maXJtOlxuLSBUZXN0IGZhaWxzIChub3QgZXJyb3JzKVxuLSBGYWlsdXJlIG1lc3NhZ2UgaXMgZXhwZWN0ZWRcbi0gRmFpbHMgYmVjYXVzZSBmZWF0dXJlIG1pc3NpbmcgKG5vdCB0eXBvcylcblxuKipUZXN0IHBhc3Nlcz8qKiBZb3UncmUgdGVzdGluZyBleGlzdGluZyBiZWhhdmlvci4gRml4IHRlc3QuXG5cbioqVGVzdCBlcnJvcnM_KiogRml4IGVycm9yLCByZS1ydW4gdW50aWwgaXQgZmFpbHMgY29ycmVjdGx5LlxuXG4jIyMgR1JFRU4gLSBNaW5pbWFsIENvZGVcblxuV3JpdGUgc2ltcGxlc3QgY29kZSB0byBwYXNzIHRoZSB0ZXN0LlxuXG48R29vZD5cbmBgYHR5cGVzY3JpcHRcbmFzeW5jIGZ1bmN0aW9uIHJldHJ5T3BlcmF0aW9uPFQ-KGZuOiAoKSA9PiBQcm9taXNlPFQ-KTogUHJvbWlzZTxUPiB7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBmbigpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGlmIChpID09PSAyKSB0aHJvdyBlO1xuICAgIH1cbiAgfVxuICB0aHJvdyBuZXcgRXJyb3IoJ3VucmVhY2hhYmxlJyk7XG59XG5gYGBcbkp1c3QgZW5vdWdoIHRvIHBhc3NcbjwvR29vZD5cblxuPEJhZD5cbmBgYHR5cGVzY3JpcHRcbmFzeW5jIGZ1bmN0aW9uIHJldHJ5T3BlcmF0aW9uPFQ-KFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbiAgb3B0aW9ucz86IHtcbiAgICBtYXhSZXRyaWVzPzogbnVtYmVyO1xuICAgIGJhY2tvZmY_OiAnbGluZWFyJyB8ICdleHBvbmVudGlhbCc7XG4gICAgb25SZXRyeT86IChhdHRlbXB0OiBudW1iZXIpID0-IHZvaWQ7XG4gIH1cbik6IFByb21pc2U8VD4ge1xuICAvLyBZQUdOSVxufVxuYGBgXG5PdmVyLWVuZ2luZWVyZWRcbjwvQmFkPlxuXG5Eb24ndCBhZGQgZmVhdHVyZXMsIHJlZmFjdG9yIG90aGVyIGNvZGUsIG9yIFwiaW1wcm92ZVwiIGJleW9uZCB0aGUgdGVzdC5cblxuIyMjIFZlcmlmeSBHUkVFTiAtIFdhdGNoIEl0IFBhc3NcblxuKipNQU5EQVRPUlkuKipcblxuYGBgYmFzaFxubnBtIHRlc3QgcGF0aC90by90ZXN0LnRlc3QudHNcbmBgYFxuXG5Db25maXJtOlxuLSBUZXN0IHBhc3Nlc1xuLSBPdGhlciB0ZXN0cyBzdGlsbCBwYXNzXG4tIE91dHB1dCBwcmlzdGluZSAobm8gZXJyb3JzLCB3YXJuaW5ncylcblxuKipUZXN0IGZhaWxzPyoqIEZpeCBjb2RlLCBub3QgdGVzdC5cblxuKipPdGhlciB0ZXN0cyBmYWlsPyoqIEZpeCBub3cuXG5cbioqXCJPdGhlciB0ZXN0c1wiIG1lYW5zIHRoZSBwcm9qZWN0J3Mgc3VpdGUsIG5vdCBqdXN0IHlvdXIgZmlsZS4qKiBBXG5ncmVlbiBydW4gb2YgdGhlIHRlc3QgeW91IHdyb3RlIGlzIG5vdCBhIGdyZWVuIHN1aXRlLiBCZWZvcmUgeW91IGNhbGxcbnRoZSBjaGFuZ2UgZG9uZSwgcnVuIHRoZSBwcm9qZWN0J3MgdGVzdCBjb21tYW5kIChiYXJlIGBweXRlc3RgLFxuYG5wbSB0ZXN0YCwgYGNhcmdvIHRlc3RgIOKAlCB3aGF0ZXZlciB0aGUgcmVwbyB1c2VzKSBldmVuIHdoZW4geW91ciB0YXNrXG5uYW1lZCBvbmx5IG9uZSB0ZXN0IGZpbGUuIEEgc2NvcGUgc3RhdGVtZW50IGluIHlvdXIgdGFzayBib3VuZHMgdGhlXG5kZWxpdmVyYWJsZSwgbm90IHlvdXIgdmVyaWZpY2F0aW9uLiBBbnkgZmFpbHVyZSB0aGF0IHJ1biBzaG93cyDigJRcbmluY2x1ZGluZyBvbmUgeW91IGRpZG4ndCBjYXVzZSDigJQgZ29lcyBpbiB5b3VyIHJlcG9ydCBieSBuYW1lOyBhIHJlZFxudGVzdCB5b3Ugd2F0Y2hlZCBzY3JvbGwgcGFzdCBhbmQgZGlkbid0IG1lbnRpb24gaXMgYSByZXBvcnQgZmFsc2lmaWVkXG5ieSBvbWlzc2lvbi5cblxuIyMjIFJFRkFDVE9SIC0gQ2xlYW4gVXBcblxuQWZ0ZXIgZ3JlZW4gb25seTpcbi0gUmVtb3ZlIGR1cGxpY2F0aW9uXG4tIEltcHJvdmUgbmFtZXNcbi0gRXh0cmFjdCBoZWxwZXJzXG5cbktlZXAgdGVzdHMgZ3JlZW4uIERvbid0IGFkZCBiZWhhdmlvci5cblxuIyMjIFJlcGVhdFxuXG5OZXh0IGZhaWxpbmcgdGVzdCBmb3IgbmV4dCBmZWF0dXJlLlxuXG4jIyBHb29kIFRlc3RzXG5cbnwgUXVhbGl0eSB8IEdvb2QgfCBCYWQgfFxufC0tLS0tLS0tLXwtLS0tLS18LS0tLS18XG58ICoqTWluaW1hbCoqIHwgT25lIHRoaW5nLiBcImFuZFwiIGluIG5hbWU_IFNwbGl0IGl0LiB8IGB0ZXN0KCd2YWxpZGF0ZXMgZW1haWwgYW5kIGRvbWFpbiBhbmQgd2hpdGVzcGFjZScpYCB8XG58ICoqQ2xlYXIqKiB8IE5hbWUgZGVzY3JpYmVzIGJlaGF2aW9yIHwgYHRlc3QoJ3Rlc3QxJylgIHxcbnwgKipTaG93cyBpbnRlbnQqKiB8IERlbW9uc3RyYXRlcyBkZXNpcmVkIEFQSSB8IE9ic2N1cmVzIHdoYXQgY29kZSBzaG91bGQgZG8gfFxuXG5XaGVuIHdyaXRpbmcgb3IgY2hhbmdpbmcgYW55IHRlc3QsIHJlYWQgW3dyaXRpbmctZ29vZC10ZXN0cy5tZF0od3JpdGluZy1nb29kLXRlc3RzLm1kKSBmb3IgdGhlIHJ1bGVzIHRoYXQga2VlcCB0ZXN0cyBob25lc3Q6XG4tIE5hbWUgdGhlIHByb2R1Y3Rpb24gY2hhbmdlIHRoYXQgd291bGQgbWFrZSB0aGUgdGVzdCBmYWlsIOKAlCBiZWZvcmUgd3JpdGluZyBpdFxuLSBBc3NlcnQgb24gcmVhbCBiZWhhdmlvciwgbmV2ZXIgb24gbW9jayBiZWhhdmlvclxuLSBLZWVwIHRlc3Qtb25seSBjb2RlIGluIHRlc3QgdXRpbGl0aWVzLCBvdXQgb2YgcHJvZHVjdGlvbiBjbGFzc2VzXG4tIFVuZGVyc3RhbmQgYSBkZXBlbmRlbmN5J3Mgc2lkZSBlZmZlY3RzIGJlZm9yZSBtb2NraW5nIGl0XG5cbiMjIENvbW1vbiBSYXRpb25hbGl6YXRpb25zXG5cbnwgRXhjdXNlIHwgUmVhbGl0eSB8XG58LS0tLS0tLS18LS0tLS0tLS0tfFxufCBcIlRvbyBzaW1wbGUgdG8gdGVzdFwiIHwgU2ltcGxlIGNvZGUgYnJlYWtzLiBUZXN0IHRha2VzIDMwIHNlY29uZHMuIHxcbnwgXCJJJ2xsIHRlc3QgYWZ0ZXJcIiB8IFRlc3RzIHdyaXR0ZW4gYWZ0ZXIgcGFzcyBpbW1lZGlhdGVseSDigJQgd2hpY2ggcHJvdmVzIG5vdGhpbmcuIFRoZXkgbWF5IHRlc3QgdGhlIHdyb25nIHRoaW5nLCB0ZXN0IHRoZSBpbXBsZW1lbnRhdGlvbiBpbnN0ZWFkIG9mIHRoZSBiZWhhdmlvciwgb3IgbWlzcyB0aGUgZWRnZSBjYXNlIHlvdSBmb3Jnb3QuIFlvdSBuZXZlciB3YXRjaGVkIGl0IGZhaWwsIHNvIHlvdSBuZXZlciBwcm92ZWQgaXQgY2FuIGNhdGNoIHRoZSBidWcuIFRlc3QtZmlyc3QgZm9yY2VzIHRoYXQgZmFpbHVyZS4gfFxufCBcIlRlc3RzIGFmdGVyIGFjaGlldmUgc2FtZSBnb2FscyAoc3Bpcml0IG5vdCByaXR1YWwpXCIgfCBUZXN0cy1hZnRlciBhbnN3ZXIgXCJ3aGF0IGRvZXMgdGhpcyBkbz9cIjsgdGVzdHMtZmlyc3QgYW5zd2VyIFwid2hhdCBzaG91bGQgdGhpcyBkbz9cIiBUZXN0cyB3cml0dGVuIGFmdGVyIGFyZSBiaWFzZWQgYnkgdGhlIGNvZGUgeW91IGFscmVhZHkgd3JvdGUg4oCUIHlvdSB2ZXJpZnkgdGhlIGNhc2VzIHlvdSByZW1lbWJlcmVkLCBub3QgdGhlIG9uZXMgeW91J2QgaGF2ZSBkaXNjb3ZlcmVkLiBDb3ZlcmFnZSB3aXRob3V0IHByb29mIHRoZSB0ZXN0cyB3b3JrLiB8XG58IFwiQWxyZWFkeSBtYW51YWxseSB0ZXN0ZWRcIiB8IE1hbnVhbCB0ZXN0aW5nIGlzIGFkLWhvYzogbm8gcmVjb3JkIG9mIHdoYXQgeW91IGNvdmVyZWQsIG5vIHdheSB0byByZS1ydW4gaXQgd2hlbiB0aGUgY29kZSBjaGFuZ2VzLCBlYXN5IHRvIGZvcmdldCBjYXNlcyB1bmRlciBwcmVzc3VyZS4gXCJXb3JrZWQgd2hlbiBJIHRyaWVkIGl0XCIg4omgIGNvbXByZWhlbnNpdmUuIEF1dG9tYXRlZCB0ZXN0cyBydW4gdGhlIHNhbWUgd2F5IGV2ZXJ5IHRpbWUuIHxcbnwgXCJEZWxldGluZyBYIGhvdXJzIGlzIHdhc3RlZnVsXCIgfCBTdW5rIGNvc3QgZmFsbGFjeSDigJQgdGhhdCB0aW1lIGlzIGFscmVhZHkgc3BlbnQgZWl0aGVyIHdheS4gVGhlIHJlYWwgY2hvaWNlOiByZXdyaXRlIHdpdGggVEREIChoaWdoIGNvbmZpZGVuY2UpIHZzLiBrZWVwIGl0IGFuZCBib2x0IHRlc3RzIG9uIGFmdGVyIChsb3cgY29uZmlkZW5jZSwgbGlrZWx5IGJ1Z3MpLiBLZWVwaW5nIGNvZGUgeW91IGNhbid0IHRydXN0IGlzIHRoZSB3YXN0ZS4gfFxufCBcIktlZXAgYXMgcmVmZXJlbmNlLCB3cml0ZSB0ZXN0cyBmaXJzdFwiIHwgWW91J2xsIGFkYXB0IGl0LiBUaGF0J3MgdGVzdGluZyBhZnRlci4gRGVsZXRlIG1lYW5zIGRlbGV0ZS4gfFxufCBcIk5lZWQgdG8gZXhwbG9yZSBmaXJzdFwiIHwgRmluZS4gVGhyb3cgYXdheSBleHBsb3JhdGlvbiwgc3RhcnQgd2l0aCBUREQuIHxcbnwgXCJUZXN0IGhhcmQgPSBkZXNpZ24gdW5jbGVhclwiIHwgTGlzdGVuIHRvIHRlc3QuIEhhcmQgdG8gdGVzdCA9IGhhcmQgdG8gdXNlLiB8XG58IFwiVEREIHdpbGwgc2xvdyBtZSBkb3duXCIgfCBUREQgSVMgdGhlIHByYWdtYXRpYyBwYXRoOiBjYXRjaGVzIGJ1Z3MgYmVmb3JlIGNvbW1pdCwgcHJldmVudHMgcmVncmVzc2lvbnMsIGxldHMgeW91IHJlZmFjdG9yIHdpdGhvdXQgZmVhci4gXCJQcmFnbWF0aWNcIiBzaG9ydGN1dHMgbWVhbiBkZWJ1Z2dpbmcgaW4gcHJvZHVjdGlvbiDigJQgc2xvd2VyLCBub3QgZmFzdGVyLiB8XG58IFwiTWFudWFsIHRlc3QgZmFzdGVyXCIgfCBNYW51YWwgZG9lc24ndCBwcm92ZSBlZGdlIGNhc2VzLiBZb3UnbGwgcmUtdGVzdCBldmVyeSBjaGFuZ2UuIHxcbnwgXCJFeGlzdGluZyBjb2RlIGhhcyBubyB0ZXN0c1wiIHwgWW91J3JlIGltcHJvdmluZyBpdC4gQWRkIHRlc3RzIGZvciBleGlzdGluZyBjb2RlLiB8XG5cbiMjIFJlZCBGbGFncyAtIFNUT1AgYW5kIFN0YXJ0IE92ZXJcblxuLSBDb2RlIGJlZm9yZSB0ZXN0XG4tIFRlc3QgYWZ0ZXIgaW1wbGVtZW50YXRpb25cbi0gVGVzdCBwYXNzZXMgaW1tZWRpYXRlbHlcbi0gQ2FuJ3QgZXhwbGFpbiB3aHkgdGVzdCBmYWlsZWRcbi0gVGVzdHMgYWRkZWQgXCJsYXRlclwiXG4tIFJhdGlvbmFsaXppbmcgXCJqdXN0IHRoaXMgb25jZVwiXG4tIFwiSSBhbHJlYWR5IG1hbnVhbGx5IHRlc3RlZCBpdFwiXG4tIFwiVGVzdHMgYWZ0ZXIgYWNoaWV2ZSB0aGUgc2FtZSBwdXJwb3NlXCJcbi0gXCJJdCdzIGFib3V0IHNwaXJpdCBub3Qgcml0dWFsXCJcbi0gXCJLZWVwIGFzIHJlZmVyZW5jZVwiIG9yIFwiYWRhcHQgZXhpc3RpbmcgY29kZVwiXG4tIFwiQWxyZWFkeSBzcGVudCBYIGhvdXJzLCBkZWxldGluZyBpcyB3YXN0ZWZ1bFwiXG4tIFwiVEREIGlzIGRvZ21hdGljLCBJJ20gYmVpbmcgcHJhZ21hdGljXCJcbi0gXCJUaGlzIGlzIGRpZmZlcmVudCBiZWNhdXNlLi4uXCJcblxuKipBbGwgb2YgdGhlc2UgbWVhbjogRGVsZXRlIGNvZGUuIFN0YXJ0IG92ZXIgd2l0aCBUREQuKipcblxuIyMgRXhhbXBsZTogQnVnIEZpeFxuXG4qKkJ1ZzoqKiBFbXB0eSBlbWFpbCBhY2NlcHRlZFxuXG4qKlJFRCoqXG5gYGB0eXBlc2NyaXB0XG50ZXN0KCdyZWplY3RzIGVtcHR5IGVtYWlsJywgYXN5bmMgKCkgPT4ge1xuICBjb25zdCByZXN1bHQgPSBhd2FpdCBzdWJtaXRGb3JtKHsgZW1haWw6ICcnIH0pO1xuICBleHBlY3QocmVzdWx0LmVycm9yKS50b0JlKCdFbWFpbCByZXF1aXJlZCcpO1xufSk7XG5gYGBcblxuKipWZXJpZnkgUkVEKipcbmBgYGJhc2hcbiQgbnBtIHRlc3RcbkZBSUw6IGV4cGVjdGVkICdFbWFpbCByZXF1aXJlZCcsIGdvdCB1bmRlZmluZWRcbmBgYFxuXG4qKkdSRUVOKipcbmBgYHR5cGVzY3JpcHRcbmZ1bmN0aW9uIHN1Ym1pdEZvcm0oZGF0YTogRm9ybURhdGEpIHtcbiAgaWYgKCFkYXRhLmVtYWlsPy50cmltKCkpIHtcbiAgICByZXR1cm4geyBlcnJvcjogJ0VtYWlsIHJlcXVpcmVkJyB9O1xuICB9XG4gIC8vIC4uLlxufVxuYGBgXG5cbioqVmVyaWZ5IEdSRUVOKipcbmBgYGJhc2hcbiQgbnBtIHRlc3RcblBBU1NcbmBgYFxuXG4qKlJFRkFDVE9SKipcbkV4dHJhY3QgdmFsaWRhdGlvbiBmb3IgbXVsdGlwbGUgZmllbGRzIGlmIG5lZWRlZC5cblxuIyMgVmVyaWZpY2F0aW9uIENoZWNrbGlzdFxuXG5CZWZvcmUgbWFya2luZyB3b3JrIGNvbXBsZXRlOlxuXG4tIFsgXSBFdmVyeSBuZXcgZnVuY3Rpb24vbWV0aG9kIGhhcyBhIHRlc3Rcbi0gWyBdIFdhdGNoZWQgZWFjaCB0ZXN0IGZhaWwgYmVmb3JlIGltcGxlbWVudGluZ1xuLSBbIF0gRWFjaCB0ZXN0IGZhaWxlZCBmb3IgZXhwZWN0ZWQgcmVhc29uIChmZWF0dXJlIG1pc3NpbmcsIG5vdCB0eXBvKVxuLSBbIF0gV3JvdGUgbWluaW1hbCBjb2RlIHRvIHBhc3MgZWFjaCB0ZXN0XG4tIFsgXSBBbGwgdGVzdHMgcGFzc1xuLSBbIF0gT3V0cHV0IHByaXN0aW5lIChubyBlcnJvcnMsIHdhcm5pbmdzKVxuLSBbIF0gVGVzdHMgdXNlIHJlYWwgY29kZSAobW9ja3Mgb25seSBpZiB1bmF2b2lkYWJsZSlcbi0gWyBdIEVkZ2UgY2FzZXMgYW5kIGVycm9ycyBjb3ZlcmVkXG5cbkNhbid0IGNoZWNrIGFsbCBib3hlcz8gWW91IHNraXBwZWQgVERELiBTdGFydCBvdmVyLlxuXG4jIyBXaGVuIFN0dWNrXG5cbnwgUHJvYmxlbSB8IFNvbHV0aW9uIHxcbnwtLS0tLS0tLS18LS0tLS0tLS0tLXxcbnwgRG9uJ3Qga25vdyBob3cgdG8gdGVzdCB8IFdyaXRlIHdpc2hlZC1mb3IgQVBJLiBXcml0ZSBhc3NlcnRpb24gZmlyc3QuIEFzayB5b3VyIGh1bWFuIHBhcnRuZXIuIHxcbnwgVGVzdCB0b28gY29tcGxpY2F0ZWQgfCBEZXNpZ24gdG9vIGNvbXBsaWNhdGVkLiBTaW1wbGlmeSBpbnRlcmZhY2UuIHxcbnwgTXVzdCBtb2NrIGV2ZXJ5dGhpbmcgfCBDb2RlIHRvbyBjb3VwbGVkLiBVc2UgZGVwZW5kZW5jeSBpbmplY3Rpb24uIHxcbnwgVGVzdCBzZXR1cCBodWdlIHwgRXh0cmFjdCBoZWxwZXJzLiBTdGlsbCBjb21wbGV4PyBTaW1wbGlmeSBkZXNpZ24uIHxcblxuIyMgRGVidWdnaW5nIEludGVncmF0aW9uXG5cbkJ1ZyBmb3VuZD8gV3JpdGUgZmFpbGluZyB0ZXN0IHJlcHJvZHVjaW5nIGl0LiBGb2xsb3cgVEREIGN5Y2xlLiBUZXN0IHByb3ZlcyBmaXggYW5kIHByZXZlbnRzIHJlZ3Jlc3Npb24uXG5cbk5ldmVyIGZpeCBidWdzIHdpdGhvdXQgYSB0ZXN0LlxuXG4jIyBGaW5hbCBSdWxlXG5cbmBgYFxuUHJvZHVjdGlvbiBjb2RlIOKGkiB0ZXN0IGV4aXN0cyBhbmQgZmFpbGVkIGZpcnN0XG5PdGhlcndpc2Ug4oaSIG5vdCBURERcbmBgYFxuXG5ObyBleGNlcHRpb25zIHdpdGhvdXQgeW91ciBodW1hbiBwYXJ0bmVyJ3MgcGVybWlzc2lvbi5cblxuU3BlYyDlkozpl6jnpoHmlofku7Zcbi5naXRodWIvd29ya2Zsb3dzL3NraWxscy1kZXBsb3ktY29tbW9uLnltbFxuLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWRlcGxveS1yZWxlYXNlLnltbFxuLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWpvYi1idWlsZC55bWxcbi5naXRodWIvd29ya2Zsb3dzL3NraWxscy1qb2ItcHJlcGFyZS1yZWxlYXNlLnltbFxuLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWpvYi10ZXN0LnltbFxuLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWpvYi11cGxvYWQueW1sXG4uZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtdGVzdC55bWxcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9jb252ZXJzYXRpb24td29ya2Zsb3cvY29udGVudC1zb3VyY2UudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9jb252ZXJzYXRpb24td29ya2Zsb3cvaGVscGVycy9jb250ZW50LXNvdXJjZS5weVxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2NvbnZlcnNhdGlvbi13b3JrZmxvdy9oZWxwZXJzL3JlY29yZGluZy1ob29rLXByb2JlLnB5XG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvY29udmVyc2F0aW9uLXdvcmtmbG93L2hlbHBlcnMvcmVjb3JkaW5nLWhvc3QucHlcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9jb252ZXJzYXRpb24td29ya2Zsb3cvaGVscGVycy9yZWNvcmRpbmctcmVncmVzc2lvbi5weVxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2NvbnZlcnNhdGlvbi13b3JrZmxvdy9oZWxwZXJzL3NhbmRib3gubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvY29udmVyc2F0aW9uLXdvcmtmbG93L3JlY29yZGluZy1ob3N0LnRlc3QubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvY29udmVyc2F0aW9uLXdvcmtmbG93L3JlY29yZGluZy1yZWdyZXNzaW9uLm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2NvbnZlcnNhdGlvbi13b3JrZmxvdy9yZWNvcmRpbmctcmVncmVzc2lvbi50ZXN0Lm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9hZ2VudC1wYXRocy50ZXN0Lm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9idWlsZC1waXBlbGluZS50ZXN0Lm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9jb2xsZWN0aW9uLW1vZGUudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vY29sbGVjdGlvbnMudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vY29udmVyc2F0aW9uLXNhbmRib3gudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vY3JlYXRlLWRpcmVjdG9yaWVzLnRlc3QubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL2VudHJ5LWRpc2NvdmVyeS50ZXN0Lm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9maXh0dXJlcy9hZ2VudHMtMS43LjQuanNvblxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9maXh0dXJlcy9sZWdhY3ktcmVnaXN0cmF0aW9uLWhvb2tzLmpzb25cbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vaGVscGVycy9idWlsZC1maXh0dXJlLm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9oZWxwZXJzL2VudHJ5LWRpc2NvdmVyeS5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vaGVscGVycy9odHRwcy1zb3VyY2UubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL2hlbHBlcnMvb25saW5lLXByb3ZpZGVyLm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9oZWxwZXJzL3JlZ2lzdHJhdGlvbi1iYXNoLWZpeHR1cmUubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL2hlbHBlcnMvcmVnaXN0cmF0aW9uLWZpeHR1cmUubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL2hlbHBlcnMvcmVnaXN0cmF0aW9uLW1pZ3JhdGlvbi5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vaGVscGVycy9yZWxlYXNlLWFyY2hpdmUtcHJvYmUucHlcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vaGlkZGVuLWNvbnRyYWN0LnRlc3QubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL212dS1iLm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9tdnUtYy5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vbXZ1LWUubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL29ubGluZS1hZ2VudHMudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vcGlwZWxpbmUtd29ya2Zsb3cudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vcnVubmVyLWFyY2hpdmUudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vc2FuZGJveC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vc3BlY2tpdC1tb3VudC50ZXN0Lm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi90ZXN0LWRpc3RyaWJ1dGlvbi5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vdGVzdC1lbnRyeS5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vdGVzdF9yZWxlYXNlX3VwbG9hZC5weVxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi92aXRlLW1vZGUudGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vdml0ZS1wbHVnaW4tZW5naW5lLnRlc3QubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3ZpdGUtcGx1Z2luLXNraWxsLnRlc3QubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3ZpdGUtcGx1Z2luLXZlcnNpb24udGVzdC5tanNcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9SRUFETUUubWRcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9mb3VuZHJ5LWRldi9zY3JpcHRzL2Rldi9hY3Rpb25zL3JlZ2lzdGVyLWhvb2tzL3JlZ2lzdGVyLWhvb2tzLnNoXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZml4dHVyZXMvZm91bmRyeS1kZXYvc2NyaXB0cy9kZXYvbnV4dC1wcmVwYXJlL251eHQtcHJlcGFyZS5zaFxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2ZpeHR1cmVzL3NwZWNpZnkvLnNwZWNpZnkvc2NyaXB0cy9iYXNoL2NoZWNrLXByZXJlcXVpc2l0ZXMuc2hcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9zcGVjaWZ5Ly5zcGVjaWZ5L3NjcmlwdHMvYmFzaC9jb21tb24uc2hcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9zcGVjaWZ5Ly5zcGVjaWZ5L3NjcmlwdHMvYmFzaC9jcmVhdGUtbmV3LWZlYXR1cmUuc2hcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9zcGVjaWZ5Ly5zcGVjaWZ5L3NjcmlwdHMvYmFzaC9yZXNvbHZlLXRlbXBsYXRlLnNoXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZml4dHVyZXMvc3BlY2lmeS8uc3BlY2lmeS9zY3JpcHRzL2Jhc2gvc2V0dXAtcGxhbi5zaFxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2ZpeHR1cmVzL3NwZWNpZnkvLnNwZWNpZnkvc2NyaXB0cy9iYXNoL3NldHVwLXRhc2tzLnNoXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZml4dHVyZXMvc3BlY2lmeS8uc3BlY2lmeS90ZW1wbGF0ZXMvb3ZlcnJpZGVzL3BsYW4tdGVtcGxhdGUubWRcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9zcGVjaWZ5Ly5zcGVjaWZ5L3RlbXBsYXRlcy9vdmVycmlkZXMvdGFza3MtdGVtcGxhdGUubWRcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9maXh0dXJlcy9zcGVjaWZ5Ly5zcGVjaWZ5L3RlbXBsYXRlcy9wbGFuLXRlbXBsYXRlLm1kXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvZml4dHVyZXMvc3BlY2lmeS8uc3BlY2lmeS90ZW1wbGF0ZXMvdGFza3MtdGVtcGxhdGUubWRcbnBhY2thZ2VzL3NraWxscy90ZXN0cy90ZXN0LXJlZ2lzdGVyLWNvbW1hbmRzLm1qc1xucGFja2FnZXMvc2tpbGxzL3Rlc3RzL3Rlc3QtcmVnaXN0ZXItaG9va3MubWpzXG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvdGVzdF9jb252ZXJzYXRpb25fcmVjb3JkaW5nLnB5XG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvdGVzdF9mdWxsX3JlbW91bnQucHlcbnBhY2thZ2VzL3NraWxscy90ZXN0cy90ZXN0X212dV9kb2N1bWVudHMucHlcbnBhY2thZ2VzL3NraWxscy90ZXN0cy90ZXN0X3JlZ2lzdGVyX2NvbW1hbmRzLnB5XG5wYWNrYWdlcy9za2lsbHMvdGVzdHMvdGVzdF9zaGFkb3dfY292ZXJhZ2UucHlcbnBhY2thZ2VzL3NraWxscy90ZXN0cy90ZXN0X3NoYWRvd19ydW50aW1lLnB5XG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2FuYWx5c2lzL2J1aWxkLXBsdWdpbi1yZXZpZXcubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvYW5hbHlzaXMvZml4dHVyZXMvdDAxM19zM19wcm9iZS5weVxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9hbmFseXNpcy9sZWdhY3ktc2NyaXB0LXJldmlldy5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9hbmFseXNpcy9zMy11cGxvYWQtcHJlZmxpZ2h0Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2FuYWx5c2lzL3NwZWMtYW5hbHlzaXMvUkVBRE1FLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2NoZWNrbGlzdHMvcmVxdWlyZW1lbnRzLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2NvZGluZy1zdHlsZS5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9jb250cmFjdHMvYnVpbGQtYW5kLXB1Ymxpc2gubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvY29udHJhY3RzL2luc3RhbGwubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvZGF0YS1tb2RlbC5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9kaWFncmFtcy5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDAxLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMDIubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAwNC5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDA2Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMDcubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAwOC5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDA5Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMTAubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAxMS5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDEyLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMTMubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAxNC5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDE1Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL2ltcGxlbWVudGF0aW9uL1QwMjMubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvaW1wbGVtZW50YXRpb24vVDAyNC5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9pbXBsZW1lbnRhdGlvbi9UMDI1Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL212dS5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9wbGFuLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3F1aWNrc3RhcnQubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvcmVxdWlyZW1lbnRzL3Byb21wdHMvMjAyNi0xMS0yNS1za2lsbHMtcmVsZWFzZS1waXBlbGluZS5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9yZXF1aXJlbWVudHMvcmF3LzIwMjYtMTEtMjYtZGVmYXVsdC1wcm9kdWN0aW9uLWVudmlyb25tZW50Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3JlcXVpcmVtZW50cy9yYXcvMjAyNi0xMS0yNi1lbnZpcm9ubWVudC1uYW1pbmcubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvcmVxdWlyZW1lbnRzL3Jhdy8yMDI2LTExLTI2LXJldmlldy1jdXJyZW50LWNvZGUubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvcmVxdWlyZW1lbnRzL3Jhdy8yMDI2LTExLTI2LXN5bmMtYnVpbGQtYWNjZXB0YW5jZS5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9yZXF1aXJlbWVudHMvcmF3LzIwMjYtMTEtMjYtdGVtcG9yYXJ5LW1vdW50LXNjcmlwdC1zY29wZS5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9yZXF1aXJlbWVudHMvcmF3LzIwMjYtMTEtMjYtdml0ZS1idWlsdC1pbi1tb2RlLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3JlcXVpcmVtZW50cy9yYXcvMjAyNi0xMS0yNy1yZWxlYXNlLXRhYmxlLXdvcmtmbG93Lm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3JlcXVpcmVtZW50cy9yYXcvMjAyNi0xMS0yNy1yZWxlYXNlLXRpbWVzdGFtcC1zb3VyY2UubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvcmVxdWlyZW1lbnRzL3Jhdy8yMDI2LTExLTI5LXJlbGVhc2UtcGlwZWxpbmUtam9icy5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9yZXF1aXJlbWVudHMvcmF3LzIwMjYtMTEtMzAtcmVsZWFzZS1qb2ItaW1wbGVtZW50YXRpb24tb3JkZXIubWRcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvcmVxdWlyZW1lbnRzL3Jhdy8yMDI2LTEyLTAxLWJ1aWxkLXZlcnNpb24tanNvbi5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9yZXNlYXJjaC5tZFxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9zcGVjLm1kXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3Rhc2tzLm1kXG4iCiAgfQpdCg== -->

<!-- foundry-event c10a2e6d2fcc6bb38039326f71fb41be40a2467118963a2d02b8d06bc7bb456e -->

## 宿主命令执行

- 来源定位：字节 15342810

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat specs/skills/003-skills-release-pipeline/implementation/T025.md specs/skills/003-skills-release-pipeline/implementation/T024.md specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-29-release-pipeline-jobs.md specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-30-release-job-implementation-order.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event ed9e0413cdd7fda6e0a257edb4b3d512b25bc0449bed943e3836d579afb5747f -->

## 工具结果 `exec-129a4abf-8952-43ae-b4e0-bb69befce4d8`

- 来源定位：字节 15342810

<!-- prettier-ignore -->
~~~text
# T025 测试 job 实施方案

## 占位输出

用户要求先处理测试 job，并确认「我们先用占位内容填充吧，流水线结果默认为测试通过，并将测试结果传递给下一个job」。先在 T023 的测试 job 底座上完成占位输出。 [T023 验收](T023.md#实际验收) · [原任务](../tasks.md#测试流水线)

用一个占位 step 写入 `passed=true`，并在运行摘要标明测试为占位结果。`jobs.test.outputs.passed` 接收该 step 的结果，`workflow_call.outputs.passed` 把同一值暴露给调用方。调用方将测试 job 命名为 `test` 时，下游可通过 `needs.test.outputs.passed` 读取字符串 `'true'`。流水线接入归 T017。 [现有输出约定](../../../../.github/workflows/skills-test.yml)

本地验收读取实际 YAML，核对两层输出引用，隔离执行占位 step，检查 `GITHUB_OUTPUT` 的 `passed=true` 和摘要的占位说明。

### 占位输出验收

用 Node 和工作区已安装的 YAML 解析器读取 [测试 workflow](../../../../.github/workflows/skills-job-test.yml)。修改前检查因缺少可复用工作流的 `passed` 输出而失败。修改后，两层输出引用检查通过，实际占位 Bash step 在临时目录执行成功，输出文件含 `passed=true`，运行摘要标明占位。该结果覆盖本地占位输出，实际跨 job 消费在 T017 接入时复验。

## 真实门禁阶段的待确认方案

1. **检出待测提交**。调用方通过必填的 `sourceRevision` 提供完整提交 SHA。测试 job 以内容读取权限检出该提交，检出凭据按仓库现有做法关闭持久化。
2. **核对实际提交**。用 `git rev-parse HEAD` 读取实际检出的 SHA，核对其与输入一致，再作为本次测试的提交标识。输入缺失、格式错误或 SHA 不符时停止。验收使用已有提交与不匹配的提交输入，分别观察核对成功及失败。

准备工具链、按锁文件安装依赖和构建技能包依赖后，由独立 step 调用 `pnpm --filter @foundry/skills run test:release`。三组实际执行均通过后，放行 step 才输出放行结果及实际检出的 SHA。失败、跳过、缺工具或缺结果均阻止放行。 [发布候选字段](../data-model.md#发布候选) · [三组门禁验收](../quickstart.md#2-在同一提交运行三组门禁)

## 当前证据与验收边界

补齐 `test:release` 及实际三组用例归 T016，仍需 T012 的安装校验和 T015 的隔离连续发布结果。T025 依据三组门禁与同一 SHA 的真实运行完成验收。T017 在四个 job 完成后接入事件流水线。

本地分别用 `node --test` 运行 `packages/skills/tests/distribution/` 下的 `collection-mode.test.mjs` 和 `vite-mode.test.mjs`，各有 1 项通过，覆盖集合筛选和 Vite mode 传递。
# T024 构建 job 方案

按用户确认，构建 job 生成 `packages/skills/dist/` 并上传为 `skills-build-dist`。原构建插件直接写入 `dist/core/` 与 `dist/docs/`，归档插件随后从 `core/payload/` 生成 `core/payload.gz`，把归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON`。T010 下载制品并使用现成归档，保留原安装入口，计算归档的字节长度与 SHA-256，再生成本次版本记录。 [发布契约](../contracts/build-and-publish.md#入口配置与制品交接) · [定版任务](../tasks.md#定版-job)

## 步骤

1. 用 `sourceRevision` 检出指定提交，透传检出步骤提供的实际提交。
2. 用 mise 加载仓库工具配置。 [mise.toml](../../../../mise.toml)
3. 安装工作区依赖。干净检出缺少受 Git 管理的 `pnpm-lock.yaml`，独立构建沿用现有发布工作流的 `pnpm install --no-lockfile --ignore-scripts`。 [仓库忽略规则](../../../../.gitignore) · [现有部署工作流](../../../../.github/workflows/skills-deploy-common.yml)
4. 执行 `pnpm --filter '@foundry/skills^...' run build` 构建工作区依赖。
5. 执行 `pnpm --filter @foundry/skills run build --mode release` 生成含 `core/payload.gz` 和带归档摘要的 `core/VERSION.JSON` 的 `dist/`。
6. 将该目录上传为 `skills-build-dist`，无文件时让上传步骤失败。 [构建 job](../../../../.github/workflows/skills-job-build.yml)

## 独立构建验证结果

在临时目录检出 `bf8cd4c94db35eab46d95aff6cef88d2de5e9d33`，用 mise 和 pnpm 12.16.1 安装依赖并执行两个构建 step。依赖安装使用本地缓存。Vite 8.4.0 实际产出 46 个文件，包含包根 `VERSION` 和 `curl/install.sh`。包版本为 `0.1.0`，当次发布时间戳为 `20261130T064456797Z`。

工作流 YAML 的 ESLint 检查和 Artifact 路径核对通过。T017 验收 GitHub Actions 上的实际制品交接，并核对正式候选的下载根绑定及与真实门禁一致的依赖锁定。 [流水线接入任务](../tasks.md#测试环境流水线接入)

## Vite 归档复验

用户将打包移到 Vite 构建，并由流水线承接原容器构建。归档插件在技能复制完成后使用 GNU tar 生成 `dist/skills.tar.gz`，纳入当次引擎、技能及生成的发布资产。构建 job 随 `dist/` 交接归档，定版逐字节复用。现有 release 工作流也使用同一 Vite 输出。 [归档插件](../../../../packages/skills/build/plugins/vite-plugin-pack-sha/index.ts) · [定版 job](../../../../.github/workflows/skills-job-prepare-release.yml)

在当前工作区使用 Vite 8.3.8 构建含空格路径的隔离 `release` 输出。46 个归档成员逐文件与输出一致。执行实际定版 Bash，核对安装入口原字节和版本记录的时间戳、URL、长度与 SHA-256。默认、显式生产和开发构建通过，固定时钟下默认与显式生产归档原字节相同，`write: false` 保留目标目录原文件。五个构建相关测试文件共 46 项通过，类型检查和变更文件 lint 通过。

`pipeline-workflow.test.mjs` 与 `runner-archive.test.mjs` 分别引用基线已缺失的 `skill-release.yml` 与 `publish.yml`，两组在载入时失败。容器验证按用户调整停止，当前验收入口为 Vite 构建和制品交接。 [验收指南](../quickstart.md#vite-构建归档验收)

### core 和 docs 目录复验

实际 `release` 构建产出 `core/payload/engine/`、`core/payload/skill/`、`core/install.sh`、`core/VERSION`、`core/payload.gz` 与 `docs/`。说明、许可及技能清单汇入 `docs/`，归档沿用包内版本和入口路径。用含空格的独立输出目录验证 46 个归档成员的原字节，再运行定版脚本核对 `version.json` 的版本、地址、长度及 SHA-256。修改外层入口或 VERSION 后，脚本在相应步骤终止。

默认、显式生产、开发及 `write: false` 构建检查通过。五组 Node 构建测试共 46 项通过，技能包 Python 测试共 92 项通过。类型及变更文件格式检查通过。 [构建归档验收](../quickstart.md#vite-构建归档验收)

### payload 归档范围复验

以 `core/payload/` 为打包根。实际 `release` 构建的 41 个归档成员与展开目录逐文件同路径、同字节。定版从同次构建的 `core/VERSION` 和 `core/install.sh` 读取外层文件，交接原归档并生成匹配的版本条目。空安装入口和非法时间戳均在定版阶段终止。63 个相关 Node 用例及类型检查通过。 [目录与归档验收](../quickstart.md#vite-构建归档验收)

### 原插件直接输出复验

用实际 Vite 内存构建核对引擎、入口、版本和文档各自的目标路径。实际写盘后，归档插件从 `core/payload/` 生成 `core/payload.gz`，41 个成员与展开文件逐字节一致，定版按同次输出生成版本记录。模拟 tar 写出半成品后报错，半成品被清理，引擎、技能、入口和版本文件仍可读取。52 个相关 Node 用例、4 个引擎注册 Python 用例、类型检查及变更文件格式检查通过。

### 2026-12-01 构建版本文件复验

在 `8ddf471` 的当前工作区及未提交构建改动上，按验收指南执行隔离 `release` 构建。Vite 8.3.8 的 `core/payload.gz` 交付 42 个文件，与展开目录逐字节一致。归档共 79,567 字节，实算 SHA-256 为 `b9854a2fb3d262c4957560b50dc115fd81aa4d10672f37a754dc6373e97e45a3`。同次 `core/VERSION.JSON` 的包版本为 `0.1.0`，发布时间戳为 `20261201T005958018Z`，`sha256` 与实算值一致。

固定测试时钟复建两次，输出路径和字节一致。用同次真实产物执行现有定版 Bash，归档和安装入口逐字节一致，`version.json` 的版本、字节长度及 SHA-256 分别与构建版本文件和归档相符。 [用户原话](../requirements/raw/2026-12-01-build-version-json.md) · [验收指南](../quickstart.md#vite-构建归档验收)
# 发布流水线的 job 拆分与测试时机

来源为 2026-11-29 本轮 003 技能发布流水线讨论中的用户消息，以下按发生顺序保留原文。

> 我们现在的大的思路是 测试 -> 构建 -> 定版 -> 上传，每个环节都是单独的job文件，使用job标记文件名，然后不同事件的流水线调用不同的job，流水线文件命名使用流水线标记，我们先讨论，不实施

> 我们先定到这里，实现底座后在设计step，先同步spec，不要实施

在首轮底座入口范围的澄清中，A 对应只覆盖测试环境入口。

> A

用户随后 明确了测试时机。

> job分割不用测试，等到后面的step环节再测试
# 发布 job 的实施顺序

来源为 2026-11-30 本轮 003 技能发布流水线讨论中的用户消息，以下按发生顺序保留原文。

```text
我们先把job的文件创建出来，然后写基础的逻辑，不要写业务逻辑  一个文件一个文件的把业务逻辑补全，job中的每一步都是一个step，全部实现后再考虑流水线的写法，先不要实施，检查下task是否也是这个流程
```

```text
按照我的思路调整一下task
```

~~~

<!-- foundry-event 5a65263f9af11a0c6b4660af7cf5f628b44d359c6a5c0a828fe050c9799fe832 -->

## 宿主命令执行

- 来源定位：字节 15354178

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat AGENTS.md .specify/memory/constitution.md && if test -f .specify/extensions.yml; then cat .specify/extensions.yml; fi'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event f596d827f4832f84c405deaf3f6d86429bf619e0e3f35d7d16aaf8799325b3b4 -->

## 工具结果 `exec-6586d6e3-b624-4bd6-9a8e-fbc43e4e3174`

- 来源定位：字节 15354178

<!-- prettier-ignore -->
~~~text
# Agent Foundry 工程约定

本仓库采用 pnpm 12、Turborepo、ESM与严格TypeScript。apps维护文档站和Python MCP；packages维护两条技能工作线；tooling只提供必要共享配置。跨包引用通过声明的exports和workspace依赖。

注释和文档使用简体中文。编辑JS/TS/Vue时先加载document-changed-symbols并为新增或语义修改声明添加多行JSDoc；前端样式和响应式分别遵守nuxt-ui-styling与vue-reactivity，默认不新增watcher。这三项技能来源在packages的对应目录，已安装副本通过pnpm skills:link生成，不手改副本。

主线 packages/skills 未完成的手写构建插件沿当次确认的分工维护。发布工作流、测试与现行规格按已确认的交接和验收约定同步修正。紧急版保持自身源码、脚本与输出，Linux/Codex/项目级之外的组合不推定支持。eval源码保留不等于正式发布内容；当前主线配置与规格的差异见迁移记录。

初始化使用pnpm install；开发pnpm dev；一般构建pnpm build；严格候选单独pnpm build:candidate，要求相关输入已真实提交；lint和check-types按目标workspace执行。有原测试时按范围运行，不存在根pnpm test。Python依赖用uv及apps/mcp/uv.lock。

任何Markdown新增或修改后执行pnpm exec eslint --fix；历史规格、归档和第三方夹具保持发生时原文，公开派生以迁移清单说明。工作流迁移时将仍适用的测试断言接到实际入口。验证失败、缺前置和未执行分别记录，不通过改规则或删断言求绿。

不复制其他项目的私人画像、会话、凭据或机器配置。目标项目技能沿目标项目自身治理与记录布局；不在这里建立跨仓库个人画像。不得提交secrets、环境变量值或认证文件。

改动前查看git status，不覆盖用户未提交文件。生成物不手改。推送、发布、部署和外部资源变更须有适用明确授权。
<!--
Sync Impact Report（审阅后于提交前移除）
- 版本变化：未制定（占位模板，无既有版本）→ 1.0.0。
- 版本依据：首次依据用户提供的完整原则输入制定 Spec Kit 工作流宪章。
- 原则变化：原模板五项未定义原则替换为以下七项正式原则：
  I. 工作流职责与边界；II. 产物契约与一致性；III. 业务闭环（MVU）与技术前置验证；
  IV. 最小充分验证；V. 增量规划与范围控制；VI. 阶段门禁与协作授权；
  VII. 轻量任务、共同准备与详细方案。
- 新增章节：产物目录与定位、开发工作流；填充 Governance。
- 移除章节：无既有有效治理章节；移除模板占位符及示例注释。
- 日期依据：本次首次制定，批准日期及最后修订日期均为 2026-11-14。
- 同步范围：仅更新本宪章；依赖模板与命令在运行时读取，不在本次修改。
- 待办：无占位符或延期治理项；本报告供审阅，审阅后须于提交前移除。
-->

# Agent Foundry Spec Kit 工作流宪章

## Core Principles

### I. 工作流职责与边界

本宪章 MUST 只规范 Spec Kit 的需求澄清、方案规划、任务生成、实施协作、验证门禁及流程验收。
条款 MUST 围绕工作流输入、产物、推进条件和记录职责制定，不定义项目技术栈、源码分层、编码样式、
工程检查命令、安全操作或日常仓库协作规则，不为其他规范设置读取入口或优先级关系。

### II. 产物契约与一致性

spec MUST 保存需求、范围和验收；plan 保存总体方案、顺序、依赖及一处 mvu.md 文件级链接；
与 plan 同级的 mvu.md 集中保存小闭环详情；tasks 保留简洁任务和唯一工程 checkbox。详细实施
方案由原 Task 链接，清单不预先展开全部做法。
分析与证据引用有效来源，不重复维护活动闭环详情或工程状态。生成或更新下游产物前
MUST 读取有效上游输入；缺少必要材料时报告缺项，不靠猜测补造已确认需求或已通过结果。

需求、范围或验收变化时 MUST 在受影响产物间核对覆盖、引用和依赖，记录变更依据及未同步部分。
不以更新某一文档自动完成工程任务，也不以历史材料覆盖后续已确认的要求。

需求实质变化时 MUST 在所属 Spec 保留原始输入、可知来源和实际日期，整理稿和后续确认不能
覆盖原文。相关工作流操作须提供简洁分段摘要，讲清问题、解决方向、本次变化、确认或待定与
日期，并关联原文及必要讨论；普通进度和 AI 建议不能被记录成用户原始要求。

### III. 业务闭环（MVU）与技术前置验证

MVU MUST 以可观察、可验收的业务结果为目标，按“有业务意义、能够验收、范围适合推进、顺序有
依据”说明划分、依赖、暂缓内容和调整条件，并结合真实反馈修订。业务结果可以属于当前 Task 的
局部职责，不强制贯穿全部页面、接口和存储层，不以建表或技术联通直接代替业务验收。

AI MUST 在规划时主动识别技术假设、细化时核对证据、实施发现新风险时补充验证。命中任一条件即
须安排必要的技术前置验证：① 引入仓库无使用先例的新依赖/框架/协议；② 外部交互失败模式未验证；
③ 计划依赖未经证实的高风险条件；④ 首次建立跨包或跨进程契约。同时满足“已有同类已验证实现、
无新依赖与外部交互、失败可被 lint/类型检查/现有测试兜底”三项时可豁免，MUST 记录依据。
已有证据可在核对适用范围后复用；用户熟悉技术或画像中的偏好不能代替项目验证证据。

必要技术验证 MUST 编入对应业务闭环的前置 Task 或原 Task 内步骤，写明可证伪假设、具体输入、
可核验信号、实际证据与下游依赖。验证未通过不得填充依赖该假设的业务逻辑；失败 MUST 报告证据并
回到方案调整路线，只阻止受影响下游，不无理由冻结无关工作。通过的验证实现 MUST 保留为后续增量
骨架，不推倒重写；技术验证通过后仍须按业务条件验收，不自动完成业务闭环。

每条闭环在 mvu.md 中 MUST 用几小段说明闭环结果、节点与关键逻辑、关联 Task 及其职责、可观察
验收信号。必要范围、顺序理由与技术前置可简述或引用已有依据，不强制完整设计、全分支图或 Task
八栏目副本。尚无任务时写明职责关联待补，任务生成后 MUST 补齐真实身份与职责。

plan 保留总体方案、推荐顺序、依赖和一处 mvu.md 文件级链接，不列逐条闭环索引、锚点跳转或
Task 范围列表；技术假设与验证依据可引用相关材料。已有 plan 缺
mvu.md 时 MUST 兼容原详情并按修改范围迁移；只有 mvu.md 不能绕过缺 plan 的前置。迁移保留原
定位、Task 要求、完成事实、历史证据与有效引用，旧锚点可留跳转，不维持两份活动详情。已有文件
先复用，重复更新不另建同一闭环。tasks 保存简洁工程任务与唯一工程状态，详细做法在原 Task 方案；
闭环和节点只作阅读定位，不建立独立工程身份、checkbox 或第二套状态系统。
非 Spec Kit 项目沿用目标项目已有等价方案布局。

### IV. 最小充分验证

工作流验收按复杂度和失败影响选择：小型验证单项规则或功能，中型验证一个完整用户流程，大型验证
跨模式、持久化恢复或端到端集成。不强制每个需求包含全部级别。计划与验收记录 MUST 写明选择依据、
具体命令或操作、输入、预期可观察结果和实际证据；未运行、失败与推测分别记录，不以设计说明代替
通过。实际实现所需的检查 MUST 在任务中明确，不用流程验收替代实现验收。

### V. 增量规划与范围控制

每次 Spec Kit 操作 MUST 明确目标 Spec、可选 Task、有效输入及本次允许修改的产物范围。已有材料
能够覆盖目标时复用并增量补缺，不为重复请求另建同一需求、方案或任务体系。Increment 仅定位 Spec
并接受可选描述，不接受 Task 定位参数，已有 Task 只作现状与职责关联。规划保存只完成规划职责，
不自动进入主要实现、其他模式或下游阶段；发现范围或验收需要改变时先说明影响并取得对应确认。

### VI. 阶段门禁与协作授权

阶段顺序、模式分工及确认点 MUST 以当前有效规格、方案、任务和用户明确授权为依据；技术依赖通过
不自动成为跨阶段批准，准备性核查也不无依据新增批准点。阶段完成后按其原验收报告结果、限制和
未完成项；要求真实用户确认、实践或学习证据时，MUST 保留尚未满足的条件，不用 agent 演练替代。

失败只阻止依赖该结果的推进，保留已完成事实与可复用骨架。模式切换或中断后按 VII 从原材料恢复，
不因会话结束、局部代写或一次局部成功扩大原授权或自动改变分工。

### VII. 轻量任务、共同准备与详细方案

每个正式 Task MUST 在 tasks.md 保留稳定 ID、简洁目标、必要边界/依赖、可核验验收和唯一
工程 checkbox，不强制八栏目或预先内联全部详细步骤。旧任务身份、目标、验收、已完成事实
及证据保持；重排不重新编号，新工作使用未占用 ID，不为格式变化重开完成任务。

真正开工前 MUST 有适用且经真实讨论认可、成功保存并读回的实现方案。自然语言实施与显式
Implement 使用同一实施准备能力，实际读取原 Task、需求、plan、同级 MVU、存量代码、目标
项目既有约定、方案及证据；无有效方案先讨论。用户可提供方向，AI 也可基于项目提议，经真实
认可后继续；文件自称、AI 自评或模拟回复不得替代用户认可，不强制用户先独立完成设计。

详细方案在所属 Spec 的专门目录一 Task 一文件，默认 implementation/<Task ID>.md，由原
任务链接。写清必要目标、逻辑与数据关系、理由、顺序、验收、讨论来源和调整依据即可，不设
固定栏目、字数或全部未来文件清单。新增文件和写法先查既有实现及约定，优先复用；普通工程
安排可以在已确认逻辑内合理调整并留依据，逻辑/职责/范围/验收的实质变化先停受影响部分重议。
已有适用认可和授权复用，不重复审批正常续做；认可不替代技术、工程、业务或阶段验收。

每个实际进入业务实施的 Task 都须完整消费共同准备并核对自身有效方案、确认范围、保存结果、
前置与授权。一次 hook 或 A 的认可不放行 B，连续/并行/批量与恢复仍逐项核对。hook 缺失、禁用、
解析/执行失败或条件跳过不豁免条件；能力/材料缺失、过期或不可读先报告影响与恢复条件，
只做允许的核查、讨论或修复，不推进受影响业务。此为 agent 执行约定，不宣称程序锁或全聊天拦截。

治理修订、独立资料核查和隔离候选验证须明确范围及授权，不把尚未交付的实施能力设为无输入
依赖的资料工作前置，也不把准备动作当业务实施授权。候选验证须保留实际来源；候选成功不等于
最终来源已安装/消费。最终来源变化后须刷新隔离正式入口，核对版本、完整正文、必要附件及
真实读取并复验；不得直接读取源文件冒充正式消费。

任务、方案、分析和证据不得重复维护工程 checkbox，不建立独立子任务身份、状态服务、管理脚本
或 state.json。模式是否启用/暂停及其分工沿有效范围；Tutor 启用时在原 Task 方案和记录增加必要
基础、讲解、用户实践、反馈及掌握验证，默认用户主写，局部代写不扩大授权。工程/学习/报告
分别判断，AI 示例、测试或会话结束不是掌握证据；正式报告沿既有内容体系，不自动发布。

切换模式、中断或重复请求时 MUST 读取原 Task、相关计划、实际文件与已有证据，恢复当前思路、
分工、有效授权、确认与待定事项及下一动作，不重复实施、不串用其他 Task 的状态、不静默改验收。

续接必须复用已确认结论：先核对用户已确认的修复、最终保留代码及已撤回方案。记录与代码不一致时
先报告差异，不得仅依据旧诊断或任务未勾选重复修复；检查未通过时如实记录。

每次必要写入 MUST 核对原要求覆盖、引用和保存结果，按项目格式检查并读回后才标记完成或推进
依赖步骤。失败报告已写、未写、影响及恢复办法，先修复受影响记录；不声称跨文件原子回滚。

历史独立子任务、编号、已完成结果与证据 MUST 保留，不追溯改写。遇到实际存在的历史未完成记录，
先核对其仍有效做法与原验收覆盖，把未完成部分衔接回原 Task 并保留来源；链接、覆盖或保存有问题
先处理，不删原依据、不复制当前状态。没有实际旧记录时不虚构迁移，也不自动批量重做既有任务。

生成或更新需求任务清单时 MUST 在有效执行序列末尾安排开发过程产物清理，先核对并复用等价的
未完成末尾收尾 Task，补齐其清理范围与验收，不重复创建。末尾指执行顺序，与编号大小无关；若
只有历史已完成收尾 Task，MUST 保留其身份、完成事实与记录，为新增范围使用未占用 ID，不重开
旧任务。清理在需求实现及必要验证完成后、整体结案前执行；任务 MUST 明确对象位置、处置依据和
验收结果，无须清理时也 MUST 记录核查范围、依据与结果。

清理对象包括文件、代码段、文档及局部段落、注释、失效代码、临时复核说明、失效迁移或进度描述、
临时试验产物。MUST 按实际用途和依据处置，保护正式交付、有效治理、历史任务事实、验收证据、
复用骨架及有效引用。代码用途须结合调用点、导出/配置、历史和适用测试核对，文档及注释须核对
当前语义与引用；单次文本搜索无命中不能作为可删除依据。用途无法确认的内容 MUST 保留，记录
文件路径及符号/标题/片段位置、保留原因和后续处理条件，不因用途不明而阻断其他可完成的清理。

清理记录 MUST 作为原 Task 的证据，写明对象定位、依据、实际处置或保留结果与引用检查，不另建
对象身份或状态系统。其余应清理内容处理完毕、必要验证及引用检查通过后，清理部分才可判完成；
存在未处理应清理项、保存失败、必要验证失败或引用受损时不得标记完成，按既有恢复规则处理，
只阻止受影响的依赖动作。清理完成不自动满足其他结案条件；复用综合收尾 Task 时，仍须满足该
Task 的全部原验收和项目要求的用户批准，才能勾选其工程 checkbox。

## 产物目录与定位

功能目录按包分层落盘为 `specs/<包>/NNN-功能名/`，禁止扁平
`specs/NNN-` 产出：`<包>` 为 `apps/*` 或 `packages/*` 下的目录名（如 `preset-config`），不带
`apps/`、`packages/` 前缀；用户未明确指定包时，按需求描述推断并向用户确认一次后再建目录。NNN
为 3 位编号，包内独立递增：创建前扫描 `specs/<包>/` 下既有 `NNN-` 目录，取该包下一编号；不同
包之间编号互不影响。speckit-specify 默认产出扁平目录，执行时必须显式传入
`SPECIFY_FEATURE_DIRECTORY=specs/<包>/NNN-功能名` 覆盖；speckit-plan、speckit-tasks 等下游命令经
`.specify/feature.json` 定位目录，无需重复传参。speckit.plan 凡涉及数据同步、状态机或异步回调的
核心逻辑，必须在特性目录新增 `diagrams.md` 用 Mermaid 图示（术语配大白话解释、每张图标注代码
位置、一图一事），plan.md 不塞流程图。

Spec 内资料按职责安排，原生主文件不搬移：原始输入默认 requirements/raw，讨论与确认
requirements/discussions，整理提示词 requirements/prompts，简洁需求导航可用 requirements/README.md；
单 Task 方案 implementation，分析与实际验收 analysis，图示及导航 diagrams 和既有 diagrams.md。
模式启用时的学习等过程资料沿其既有职责归档。

这是基础布局，不是穷尽文件清单。新增资料结合用途、已有约定及阅读需要选择位置/名称/粒度，
必要时扩充分类并更新有效导航，不预列全部未来文件、不新增文件注册或状态系统、不批量迁移
无关 Spec，也不以新布局覆盖原始输入、工程事实或历史证据。

## 开发工作流

Spec Kit 命令及协作模式 MUST 按自身职责读取有效输入、执行对应操作、保存产物和证据，再核对覆盖、
引用及继续条件。规划、实施准备、工程实现、学习掌握和报告验收分别判断，不把一个阶段的产物存在
当作另一个阶段已经通过。原有任务和真实证据始终可追溯，历史快照保留其发生时的适用范围。

## Governance

本宪章的修订与合规核查仅适用于 Spec Kit 工作流及其产物，不承担项目通用工程规则的维护或裁决。

修订程序：任何修订须以明确的工作流治理输入提出，经本文档更新并附带 Sync Impact Report（审阅后
于提交前移除）说明变更范围；版本号按语义化规则递增：MAJOR 为流程治理项移除或不兼容重定义，
MINOR 为新增原则或实质扩展，PATCH 为措辞澄清与非语义修订。Spec Kit 产物与流程验收 MUST 对照
本宪章核验，发现不符合项时明确报告；历史任务、已完成事实及旧版本实测不因新修订而追溯改写。

**Version**: 1.0.0 | **Ratified**: 2026-11-14 | **Last Amended**: 2026-11-14
installed:
- artifact-project-description
- artifact-spec-analysis
- implementation-preparation
- modes
settings:
  auto_execute_hooks: true
hooks:
  after_converge:
  - extension: artifact-project-description
    command: artifact-project-description
    enabled: true
    optional: false
    priority: 20
    prompt: 当前功能目录经 .specify/feature.json 的 feature_directory 解析并校验为仓库内 FD；输入=FD/spec.md、plan.md、tasks.md、实际验收与交付；目标=FD/descriptions/project-description.md；旧候选=FD/project-description.md；仅真正结案后幂等更新；新路径优先、缺失兼容旧根候选，双路径内容不同报告冲突并停止写入，旧快照保留；调用方提供治理与授权，Markdown
      保存后执行 pnpm exec eslint --fix <实际目标> 并读回核对。
    description: ''
    condition: null
  after_tasks:
  - extension: artifact-spec-analysis
    command: artifact-spec-analysis
    enabled: true
    optional: false
    priority: 20
    prompt: 以当前任务生成操作的目标 Spec 为准，完整读取 artifact-spec-analysis 并传入所属 Spec 最新需求及确认、spec、plan、同级
      mvu、tasks、必要证据、已有分析索引和目标位置，沿目标项目现行治理及格式要求创建或刷新分析、检查并读回；Increment 规划保存后显式复用同一能力，不注册
      after_increment。
    description: ''
    condition: null
  before_implement:
  - extension: implementation-preparation
    command: implementation-preparation
    enabled: true
    optional: false
    priority: 20
    prompt: 以用户明确的目标项目和 Spec 为准，完整读取 implementation-preparation skill，依目标项目现行工作流治理核对拟实施的原
      Task、相关材料、认可范围、保存结果、必要前置及授权；返回本次实际可继续范围、待讨论或恢复部分，不用一次准备放行其他 Task。
    description: ''
    condition: null

~~~

<!-- foundry-event 3e1ab4bdef80f948e4b8d6f0c727174c5978cc4cfead37306ddd3ec7446ccd05 -->

## 宿主命令执行

- 来源定位：字节 15375602

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'sed -n '\"'\"'1,245p'\"'\"' packages/skills/tests/distribution/pipeline-workflow.test.mjs && sed -n '\"'\"'1,190p'\"'\"' packages/skills/tests/distribution/test_release_upload.py && rg -n '\"'\"'skip|test\\('\"'\"' packages/skills/tests/distribution/{vite-mode,hidden-contract,runner-archive}.test.mjs'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 99d1debd00955e7d9606faddbffd3c487ec76a968c9a2f7f7bf2e89e32894593 -->

## 工具结果 `exec-db269e6d-2065-49a0-935c-a26d328e87e7`

- 来源定位：字节 15375602

<!-- prettier-ignore -->
~~~text
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'yaml'

/**
 * 从仓库的现行入口读取 Actions 配置。
 * @param {string} name 工作流文件名，不含扩展名。
 * @returns {object} 实际工作流声明。
 */
function readWorkflow(name) {
  return parse(readFileSync(new URL(`../../../../.github/workflows/${name}.yml`, import.meta.url), 'utf8'))
}

/**
 * 构造 YAML 中保留原样的 GitHub Actions 表达式。
 * @param {string} source 表达式正文。
 * @returns {string} 包含外层标记的表达式。
 */
function actionsExpression(source) {
  return `\${{ ${source} }}`
}

test('现有测试环境入口响应 feature/init 推送和复用调用，删除事件跳过部署', () => {
  /**
   * 测试环境迁移前实际承接推送和复用调用的入口。
   */
  const release = readWorkflow('skills-deploy-release')
  assert.deepEqual(release.on.push.branches, ['feature/init'])
  assert.ok(release.on.workflow_call)
  assert.match(release.jobs.test.if, /!github\.event\.deleted/u)
  assert.equal(release.jobs.test.uses, './.github/workflows/skills-test.yml')
  assert.equal(release.jobs.deploy.needs, 'test')
  assert.match(release.jobs.deploy.if, /needs\.test\.outputs\.passed == 'true'/u)
  assert.equal(release.jobs.deploy.uses, './.github/workflows/skills-deploy-common.yml')
  assert.equal(release.jobs.deploy.with.target, 'release')
})

test('构建 job 检出指定提交并在同次构建完成后上传 dist', () => {
  /**
   * 供新发布链复用的构建工作流及其作业。
   */
  const workflow = readWorkflow('skills-job-build')
  /**
   * 检出与制品上传在同一个作业，提交通过两层输出交接。
   */
  const build = workflow.jobs.build
  /**
   * 实际检出步骤必须采用调用方提供的提交。
   */
  const checkout = build.steps[0]
  /**
   * Artifact 保存同次构建的完整产物目录。
   */
  const artifact = build.steps.at(-1)

  assert.deepEqual(workflow.permissions, { contents: 'read' })
  assert.equal(workflow.on.workflow_call.inputs.sourceRevision.required, true)
  assert.match(checkout.uses, /^actions\/checkout@/u)
  assert.equal(checkout.with.ref, actionsExpression('inputs.sourceRevision'))
  assert.equal(checkout.with['persist-credentials'], false)
  assert.equal(build.outputs.sourceRevision, actionsExpression('steps.checkout.outputs.commit'))
  assert.equal(workflow.on.workflow_call.outputs.sourceRevision.value, actionsExpression('jobs.build.outputs.sourceRevision'))
  assert.ok(build.steps.slice(1, -1).some(step => step.run === 'pnpm --filter @foundry/skills run build --mode release'))
  assert.match(artifact.uses, /^actions\/upload-artifact@/u)
  assert.deepEqual(artifact.with, {
    'name': 'skills-build-dist',
    'path': 'packages/skills/dist/',
    'if-no-files-found': 'error',
    'include-hidden-files': true,
  })
})

test('定版和上传取得同次构建制品，版本记录走可复用工作流接口', () => {
  /**
   * 定版工作流生成一条结构化版本记录。
   */
  const prepare = readWorkflow('skills-job-prepare-release')
  /**
   * 上传直接消费构建制品与定版输出。
   */
  const upload = readWorkflow('skills-job-upload')
  /**
   * 两个工作流的首步下载同名构建制品。
   */
  const downloads = [prepare.jobs['prepare-release'].steps[0], upload.jobs.upload.steps[0]]

  /**
   * 逐个核对制品下载的同次范围及目标目录。
   */
  for (const download of downloads) {
    assert.match(download.uses, /^actions\/download-artifact@/u)
    assert.deepEqual(download.with, { name: 'skills-build-dist', path: `${actionsExpression('runner.temp')}/skills-build-dist` })
  }
  assert.equal(prepare.jobs['prepare-release'].steps.length, 2)
  assert.equal(prepare.jobs['prepare-release'].outputs.versionJson, actionsExpression('steps.version.outputs.versionJson'))
  assert.equal(prepare.on.workflow_call.outputs.versionJson.value, actionsExpression('jobs.prepare-release.outputs.versionJson'))
  assert.equal(upload.on.workflow_call.inputs.versionJson.type, 'string')
  assert.equal(upload.on.workflow_call.inputs.versionJson.required, true)
})
"""在同一环回对象存储中执行现行定版、读表、组装与上传步骤。"""

import hashlib
import io
import json
import os
import subprocess
import tarfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copytree, which
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[4]
BUCKET = "foundry-release-fixture"
TABLE = "release.json"
ENTRY = "install.sh"
DOWNLOAD_BASE = "https://downloads.example.com/skills"


def digest(body):
    """对照发布记录中的归档原字节摘要。"""
    return hashlib.sha256(body).hexdigest()


def etag(body):
    """提供用于条件写入的模拟对象标识。"""
    return f'"{digest(body)}"'


def archive_key(version):
    """返回该发布版本对应的固定对象键。"""
    return f"release/{version}/skills.tar.gz"


class ObjectStore(BaseHTTPRequestHandler):
    """按同一桶保存对象，观察真实 AWS CLI 的请求和条件。"""

    protocol_version = "HTTP/1.1"

    def log_message(self, *_args):
        """只保留验收结果。"""

    def reply(self, status, body=b"", *, token=None, xml=False):
        """写出带长度、对象标识及错误正文的受控响应。"""
        self.send_response(status)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Content-Type", "application/xml" if xml else "application/octet-stream")
        self.send_header("Connection", "close")
        if token is not None:
            self.send_header("ETag", token)
        self.end_headers()
        self.wfile.write(body)

    def s3_error(self, status, code):
        """以 S3 错误码区分冲突、缺失和服务错误。"""
        self.reply(status, f"<Error><Code>{code}</Code><Message>fixture</Message></Error>".encode(), xml=True)

    def key(self):
        """识别当前独占测试桶内的请求。"""
        prefix = f"/{BUCKET}/"
        path = urlsplit(self.path).path
        assert path.startswith(prefix), path
        return path[len(prefix):]

    def do_GET(self):
        """提供前缀查询和实际对象读取。"""
        url = urlsplit(self.path)
        query = parse_qs(url.query)
        if query.get("list-type") == ["2"]:
            assert url.path == f"/{BUCKET}" and query.get("prefix") == [TABLE], self.path
            self.server.requests.append(("LIST", TABLE))
            if self.server.read_error:
                self.s3_error(403, "AccessDenied")
                return
            contents = f"<Contents><Key>{TABLE}</Key></Contents>" if TABLE in self.server.objects else ""
            self.reply(200, (
                '<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">'
                f"<IsTruncated>false</IsTruncated>{contents}</ListBucketResult>"
            ).encode(), xml=True)
            return

        key = self.key()
        self.server.requests.append(("GET", key))
        body = self.server.objects.get(key)
        if body is None:
            self.s3_error(404, "NoSuchKey")
            return
        self.reply(200, body, token=etag(body))

    def do_PUT(self):
        """校验必要的对象条件，成功时原样保留请求字节。"""
        key = self.key()
        body = self.rfile.read(int(self.headers["Content-Length"]))
        self.server.requests.append(("PUT", key))
        if self.server.fail_key == key:
            self.s3_error(503, "ServiceUnavailable")
            return
        if key == TABLE and self.server.concurrent_table is not None:
            self.server.objects[TABLE] = self.server.concurrent_table
            self.server.concurrent_table = None

        previous = self.server.objects.get(key)
        if key == ENTRY:
            assert self.headers.get("If-Match") is None and self.headers.get("If-None-Match") is None
        elif key != TABLE or previous is None:
            assert self.headers.get("If-None-Match") == "*"
        elif self.headers.get("If-None-Match") is None:
            assert self.headers.get("If-Match") is not None

        required = self.headers.get("If-Match")
        if (self.headers.get("If-None-Match") == "*" and previous is not None) or (
            required is not None and (previous is None or required != etag(previous))
        ):
            self.s3_error(412, "PreconditionFailed")
            return

        self.server.objects[key] = body
        self.reply(200, token=etag(body))


def workflow_steps():
    """解析 Actions 实际执行的两个可复用工作流。"""
    return json.loads(subprocess.check_output(
        [
            "node", "--input-type=module", "-e",
            """
              import { readFileSync } from 'node:fs'
              import { parse } from 'yaml'
              process.stdout.write(JSON.stringify(process.argv.slice(1).map(
                file => parse(readFileSync(file, 'utf8'))
              )))
            """,
            *[str(ROOT / ".github/workflows" / name) for name in (
                "skills-job-prepare-release.yml", "skills-job-upload.yml",
            )],
        ],
        cwd=ROOT / "packages/skills",
    ))


def fixture_artifact(directory, version, package_version):
    """构造真实 gzip tar 及构建接口交付的外层文件。"""
    core = directory / "core"
    core.mkdir(parents=True)
    body = f"本次技能内容 {package_version}\n".encode()
    member = tarfile.TarInfo("skill/fixture/example/SKILL.md")
    member.size = len(body)
    with tarfile.open(core / "payload.gz", "w:gz") as archive:
        archive.addfile(member, io.BytesIO(body))
    (core / ENTRY).write_text(f"#![已省略环境变量值]\n# 安装入口 {package_version}\n", encoding="utf8")
    (core / "VERSION.JSON").write_text(json.dumps({
        "packageVersion": package_version,
        "releaseTimestamp": version,
        "sha256": digest((core / "payload.gz").read_bytes()),
    }), encoding="utf8")
    return directory


def run(step, runner, values, *, cwd=None, status=0):
    """按 GitHub Actions 的 Bash 失败语义运行实际脚本并读取输出。"""
    output = runner / "GITHUB_OUTPUT"
    output.write_text("", encoding="utf8")
    literals = {key: str(value) for key, value in step.get("env", {}).items() if not isinstance(value, str) or "${{" not in value}
    result = subprocess.run(
        ["bash", "--noprofile", "--norc", "-eo", "pipefail", "-c", step["run"]],
        cwd=cwd or runner, text=True, capture_output=True, check=False, timeout=15,
        env={
            "PATH": os.environ["PATH"], "RUNNER_TEMP": str(runner), "GITHUB_OUTPUT": str(output),
            "AWS_CONFIG_FILE": os.devnull, "AWS_SHARED_CREDENTIALS_FILE": os.devnull,
            **literals, **values,
        },
    )
    assert result.returncode == status, (step["name"], result.returncode, result.stdout, result.stderr)
    return dict(line.split("=", 1) for line in output.read_text(encoding="utf8").splitlines())


def publish(prepare, upload, server, run_directory, artifact, *, status=0, read_error=False):
    """连接两个实际 Bash job，复用同一构建制品与步骤输出。"""
    artifact_name = prepare[0]["with"]["name"]
    assert upload[0]["with"]["name"] == artifact_name == "skills-build-dist"
    prepare_dir, upload_dir = (run_directory / stage for stage in ("prepare", "upload"))
    for directory in (prepare_dir, upload_dir):
        copytree(artifact, directory / artifact_name)

    prepared = run(prepare[1], prepare_dir, {"DOWNLOAD_BASE": DOWNLOAD_BASE}, cwd=prepare_dir / artifact_name / "core")
    record = json.loads(prepared["versionJson"])
packages/skills/tests/distribution/runner-archive.test.mjs:116:test('发布构建按 payload 打包并为同次归档记录 SHA-256', (t) => {
packages/skills/tests/distribution/runner-archive.test.mjs:172:test('发布归档沿用本次扫描结果，跳过缺配置的集合', (t) => {
packages/skills/tests/distribution/runner-archive.test.mjs:186:test('正式技能缺少正文引用的附件时停止构建', (t) => {
packages/skills/tests/distribution/runner-archive.test.mjs:202:test('技能源附件含链接时停止发布构建', (t) => {
packages/skills/tests/distribution/runner-archive.test.mjs:217:test('缺少安装入口时组装步骤失败且没有上传交接路径', (t) => {
packages/skills/tests/distribution/runner-archive.test.mjs:254:test('技能依赖必须指向参与发布的声明名且无环', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:106:test('隐匿只处理本次成功的候选并保留历史、跟踪和未完成内容', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:154:  assert.equal(result.report.skipped.length, 4)
packages/skills/tests/distribution/hidden-contract.test.mjs:165:test('生成的隐匿脚本可在 Node 调用失败时写入规则', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:182:test('排除规则去重时区分 CRLF 与未换行的末尾回车', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:206:test('Git 索引跟踪了技能目录名本身时跳过该技能', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:223:  assert.equal(result.report?.status, 'skipped')
packages/skills/tests/distribution/hidden-contract.test.mjs:224:  assert.equal(result.report.skipped[0].reasonCode, 'tracked')
packages/skills/tests/distribution/hidden-contract.test.mjs:229:test('子目录和 .git 文件跳过隐匿且保留父仓库规则', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:247:    assert.equal(result.report?.status, 'skipped')
packages/skills/tests/distribution/hidden-contract.test.mjs:252:test('技能根是外部链接时不写规则', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:265:  assert.equal(result.report?.status, 'skipped')
packages/skills/tests/distribution/hidden-contract.test.mjs:269:test('排除文件是外部链接时报告失败且保留外部原文件', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:291:test('项目反向规则使隐匿失效时返回失败并保留实际技能', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:353:    t.skip('隔离安装入口需要 jq 和 uv')
packages/skills/tests/distribution/hidden-contract.test.mjs:572:test('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:576:test('T011 从真实 HTTPS 安装默认与显式版本', async (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:588:    await t.test(name, async (scenario) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:610:test('T011 拒绝异常 VERSION 和归档成员且项目零写入', async (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:637:    await t.test(label, scenario => expectArchiveRejection(scenario, members ?? [version, ...installable, extra], reason, format))
packages/skills/tests/distribution/hidden-contract.test.mjs:640:test('归档 SHA-256 不符时安装入口拒绝写入项目', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:665:test('安装入口仅在 --hidden 时隐匿本次复制的技能', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:689:test('引擎入口能从包根下的旧脚本路径执行显式隐匿', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:704:test('第二次复制失败时只隐匿先前完整复制的技能', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:734:test('同包隐匿协议未知时保留安装并继续默认挂载', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:755:test('缺引擎入口时保留技能，隐匿和挂载均需经统一入口', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:773:test('安装器直接透传引擎参数及退出码', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:799:test('安装器经真实引擎入口执行其他子插件脚本', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:815:test('安装器保留经引擎执行的子脚本失败码及已安装技能', (t) => {
packages/skills/tests/distribution/hidden-contract.test.mjs:830:test('隐匿脚本退出 0 且缺少核验明细时保留安装并报告隐匿失败', (t) => {
packages/skills/tests/distribution/vite-mode.test.mjs:167:test('Vite 默认及显式 mode 在同进程配置和插件中保持一致', verifyViteModes)

~~~

<!-- foundry-event bc07c4f7d7cb432e0bf3497a167ea4833ccd454025492631cc11df0b0ad316e0 -->

## 宿主命令执行

- 来源定位：字节 15394358

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'rg -n '\"'\"'FR-01[25]|三组|test:release|前置|release 环境|queue: max|SKILL_DEPLOY'\"'\"' specs/skills/003-skills-release-pipeline/{spec,plan,mvu,quickstart,tasks}.md specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md && cat .github/workflows/skills-job-build.yml packages/skills/package.json .mise.toml'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event f377d30e8ee7497182a88d88f0beadefef257c8cac057053fedcd9ffd65e5e7b -->

## 工具结果 `exec-7a1ebcf0-7a5f-4c28-859e-81194653a790`

- 来源定位：字节 15394358

<!-- prettier-ignore -->
~~~text
specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:22:- 测试入口沿用 feature/init 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:23:- 事件流水线复用同一组 job，按阶段接入 `release` 和 `production`，核对目标、mode、环境绑定与各自 R2 桶。沿用 SKILL_DEPLOY_RELEASE_R2 / SKILL_DEPLOY_R2 的账户和桶变量以及共用凭据。计划给相应前缀提供 DOWNLOAD_BASE_URL 非秘密配置。R2 凭据只在上传作业注入。上传作业执行受信工作流版本的脚本，候选字节作为输入读取。
specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:24:- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。构建使用与门禁一致的锁定依赖和工具配置，生成目标模式的 `dist/` 并以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。
specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:28:- 从调度进入到版本表写入完成，整条事件发布流水线按已验证目标分组，启用 queue: max 且不取消在途。多次触发以实际成功登记顺序置顶。队列满由平台取消，保留运行记录。旧工作流运行的重新尝试不进入部署，维护者另行触发时生成独立候选。 [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)
specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md:50:生产发布需配置实际生产 HTTPS 下载根。测试桶未配置公网根时，使用实际桶的 R2 S3 HTTPS 根加固定对象键形成仅供认证回读的 URL，将公网安装记录为缺前置。公开版本表使用实际公网下载根。持久数据和运行证据中禁止存预签名 URL 或凭据。
specs/skills/003-skills-release-pipeline/mvu.md:11:**节点与关键逻辑** 先复用已保存的手写风格和历史评审，完成环境产物复验、版本文件及安装入口的专项工作，再在接入发布工作流前集中评审，避免对即将改动的代码重复取证。评审开始前固定当时的最新代码，再逐项核对插件及其构建、安装、测试调用链。按证据确认问题和修复归属；已知 outDir 写散和挂载类型检查遗漏按正常入口复验。 [评审输入确认](requirements/raw/2026-11-26-review-current-code.md) · [审查基线及技术前置](research.md)
specs/skills/003-skills-release-pipeline/mvu.md:13:**关联 Task** [T001、T002](tasks.md#构建插件评审与优化) 分别保存用户风格及基线、交付原快照全量评审。[T003](tasks.md#专项改动后的构建评审与优化) 在 T009 和 T012 完成后评审最新代码，落实确认的优化及回归，为 T017 的正式发布候选验收提供前置。T023 完成后，独立构建 job 和 T013 的对象存储前置核查可各自推进。
specs/skills/003-skills-release-pipeline/mvu.md:15:**验收信号** 审查记录能逐项找到源码位置、受影响调用方、处置决定及可重放的验证。修改遵循已保存的风格，现有适用行为有回归证据。隔离验证须明确缺前置或实际失败。
specs/skills/003-skills-release-pipeline/mvu.md:61:**关联 Task** [T023](tasks.md#job-底座) 交付四个 job 文件和基础逻辑。[T024](tasks.md#构建-job) 生成并上传 `dist/`。[T010](tasks.md#定版-job) 读取构建制品并输出版本记录。[T013、T014](tasks.md#隔离发布与平台前置) 核验对象存储前置并完成上传。[T015](tasks.md#隔离发布回归) 用实际步骤执行隔离回归。[T017](tasks.md#测试环境流水线接入) 在四个 job 完成后设计并接入测试环境流水线，验收排队和制品交接。[T018 至 T021](tasks.md#环境接入与验收) 负责实际测试桶回读、生产接入、公网安装及说明对齐。
specs/skills/003-skills-release-pipeline/mvu.md:63:**验收信号** 隔离发布验证固定键、排队以及失败不重试。经授权从实际测试桶回读归档、入口和首条，分别核对 SHA-256、原字节及候选身份。每次生产发布均以选定提交的三组门禁放行同 SHA 的 `production` 候选，核对其排除 `profile` 且发布材料齐备；门禁未通过或提交不符时无部署。公网地址具备后，核对绑定真实根的入口，按授权处理需要迁移的历史地址，再独立验收默认版本和受影响历史版本的安装。
specs/skills/003-skills-release-pipeline/mvu.md:67:**状态** 未开始。**依据** skills-test 当前固定放行，现有局部回归证据尚未构成三组真实门禁。
specs/skills/003-skills-release-pipeline/mvu.md:69:**闭环结果** 维护者可从同一提交取得真实的环境选择、默认首条安装和连续两次发布结果，并据其决定是否允许测试环境部署。覆盖 FR-012、SC-002，并引用 SC-001、SC-003、SC-004 的用例。
specs/skills/003-skills-release-pipeline/mvu.md:71:**节点与关键逻辑** 复用各里程碑的实际入口和隔离夹具。用真实构建输出、真实安装脚本和实际临时发布逻辑执行三组门禁。在独立的测试 job 完成 step，验收其完整 SHA 和门禁结果，再由测试环境流水线核对和消费。既有测试中引用已删除工作流的断言按实际职责复用。测试结果作为 R2 真实部署的前置。 [用例与失败信号](quickstart.md#2-在同一提交运行三组门禁)
specs/skills/003-skills-release-pipeline/mvu.md:73:**关联 Task** [T016、T025](tasks.md#测试流水线) 分别形成可执行的三组测试和独立测试 job。组内依据来自 T008 的构建、T012 的安装和 T015 的隔离发布。[T017](tasks.md#测试环境流水线接入) 验证流水线按同一 SHA 放行，再迁移现有测试环境入口。
specs/skills/003-skills-release-pipeline/mvu.md:75:**验收信号** 三组都产生同 SHA 的真实执行证据。任一缺工具、失败、跳过、未执行或提交不一致时均不放行。删除事件按现有测试发布入口跳过。
specs/skills/003-skills-release-pipeline/plan.md:8:在主线技能构建中由扫描器接收 Vite 当次 `mode` 并统一选择集合与技能，交接同次构建目录并由定版输出单条版本记录，上传作业使用构建制品和版本记录更新远端版本表。release 先通过三组测试门禁和实际测试桶对象回读，再接入面向选定提交的手动生产发布。公开下载根补齐后独立验收测试桶安装。安装新版本时先核对版本对应的归档地址，以及下载归档的 SHA-256 和字节长度，再写入项目。 [构建与发布契约](contracts/build-and-publish.md) · [安装契约](contracts/install.md)
specs/skills/003-skills-release-pipeline/plan.md:16:首轮交付测试、构建、定版、上传四个 `skills-job-*.yml` 可复用文件及各自的基础逻辑。测试占位输出完成后，逐文件实现构建、定版和上传，每项业务操作对应一个 step，相关测试随 step 开展。Vite 各构建插件直接写入 `dist/core/` 和 `dist/docs/`。构建 job 交接 `dist/`，其中 `core/VERSION.JSON` 记录 `core/payload.gz` 的 SHA-256。定版沿用构建提供的发布时间戳和归档 SHA-256，补齐下载地址与归档字节长度，通过 `versionJson` 输出单条版本记录。上传用同次 `dist/` 和定版输出验收合并和写表，再以实际步骤的隔离连续发布结果补齐测试 job 的三组门禁。四个 job 均完成后再设计测试环境事件流水线，核对实际制品交接、同目标排队及门禁所用的提交。现有测试环境入口持续承接发布，新入口通过验收后接替推送和可复用调用。生产入口留到测试桶验收通过后。 [规格澄清](spec.md#session-2026-11-30) · [实施顺序](tasks.md#依赖与推荐顺序)
specs/skills/003-skills-release-pipeline/plan.md:25:| 测试       | 以真实 Vite 产物、实际安装器和隔离对象存储边界执行三组 Node 门禁。既有 Node、Python 回归与真实 S3、公网安装分别记录。                         |
specs/skills/003-skills-release-pipeline/plan.md:36:| 小闭环和技术前置（III）      | 列出 Vite 配置时序、跨 job 交接、R2 状态边界及下载校验等验证目标。 | 小闭环记录假设、输入、可观察信号、证据及依赖。尚需远端或实施的检查按实际状态登记。 |
specs/skills/003-skills-release-pipeline/plan.md:37:| 最小充分验证（IV）           | 复用适用的现有测试，三组门禁针对同次候选和真实消费。               | 验收指南给出隔离构建与安装、失败注入、授权 S3 回读和公开验证步骤。                 |
specs/skills/003-skills-release-pipeline/plan.md:38:| 生产顺序与授权（VI）         | release 实际环境证据先于生产接入，外部操作依目标授权。             | 公网安装证据有独立前置，现阶段保留待执行状态。                                     |
specs/skills/003-skills-release-pipeline/plan.md:39:| 后续任务规划及清理（VII）    | 本阶段完成总体方案。                                               | 生成任务时复核分支、闭环及技术前置，使用唯一工程状态，并安排结案前的末尾清理。     |
specs/skills/003-skills-release-pipeline/plan.md:45:研究和技术前置依据见 [research.md](research.md)。字段与状态见 [data-model.md](data-model.md)，主要流程见 [diagrams.md](diagrams.md)，可执行验收及前置见 [quickstart.md](quickstart.md)。
specs/skills/003-skills-release-pipeline/quickstart.md:24:## 2. 在同一提交运行三组门禁
specs/skills/003-skills-release-pipeline/quickstart.md:26:实现阶段提供技能包 test:release 命令，CI 与本地验收均调用同一个入口。提交核对后执行如下命令。
specs/skills/003-skills-release-pipeline/quickstart.md:32:pnpm --filter @foundry/skills run test:release
specs/skills/003-skills-release-pipeline/quickstart.md:41:本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。R2 对象语义沿上传 job 的技术前置验证。四个 job 完成后，在测试环境流水线联调阶段验证实际队列调度。 [发布契约](contracts/build-and-publish.md)
specs/skills/003-skills-release-pipeline/quickstart.md:104:获得对 release 测试桶的适用授权后，通过现行测试发布入口运行目标提交。记录触发 SHA、三组门禁、候选 SHA-256、入口制品、发布时间戳及实际对象键。以下命令在已有授权配置的 AWS CLI 环境中只读运行。使用实际 release 桶、R2 S3 endpoint 与发布版本。
specs/skills/003-skills-release-pipeline/quickstart.md:140:完成三组门禁和测试桶回读后，可依授权接入手动生产入口。每次手动运行对该次所选提交实际执行三组门禁。核对测试、`production` 模式的发布构建和交接候选的 SHA 一致以及生产桶身份。检查候选归档不含 `profile` 技能、插件及适用派生内容，并具备构建契约要求的完整发布材料。分别以门禁失败、跳过、缺结果和候选 SHA 不符进行受控验收，预期均无部署。
specs/skills/003-skills-release-pipeline/quickstart.md:172:入口字节比对失败时，安装器不执行。对照实际索引首条、HTTPS 下载对象、安装摘要和项目文件。发生历史地址迁移时，将 HISTORICAL_RELEASE_VERSION 设为其中一个受影响的版本，在另一个隔离项目显式安装，并将实际地址、校验值和安装结果与迁移后版本表对应。适用挂载和隐匿另核对真实调用及其输出。公网状态不足时记录缺前置，S3 校验结果保留自身判定。
specs/skills/003-skills-release-pipeline/spec.md:17:- Q: 接入生产发布入口前，是否必须先通过测试桶公网入口的实际下载安装验收？ → A: 三组测试门禁和测试桶对象回读全部通过后即可接入生产。测试桶公网安装在地址补齐后独立验收。
specs/skills/003-skills-release-pipeline/spec.md:118:**独立验证** 核对测试环境的三组门禁和对象回读结果，验证测试桶公网地址尚未补齐时也能按条件接入生产。随后核对生产模式、专用目标及公网安装的独立验收记录。
specs/skills/003-skills-release-pipeline/spec.md:120:1. 三组测试门禁或测试桶对象回读任一未通过时，生产入口应保持待接入。
specs/skills/003-skills-release-pipeline/spec.md:121:2. 三组测试门禁与测试桶对象回读全部通过后，即可接入生产入口。每次手动生产发布须先通过本次所选提交的三组门禁，再用同一提交构建 `production` 候选并写入生产桶。测试入口继续使用 `release` 与测试桶。
specs/skills/003-skills-release-pipeline/spec.md:122:3. 测试桶公网下载根尚未补齐时，公网安装记为缺前置。地址补齐后须用实际公网入口完成独立验收。
specs/skills/003-skills-release-pipeline/spec.md:147:- **FR-012** 测试和生产的每次发布均须由测试作业针对候选提交运行三组真实最小用例，验证三环境集合选择、默认安装首条以及连续两次发布。三组全部通过且被测提交与候选提交一致才允许发布，结果须可追溯到被测提交。
specs/skills/003-skills-release-pipeline/spec.md:148:- **FR-013** 测试环境须保留当前 `feature/init` 推送和可复用调用。现有入口在底座阶段继续承接发布，新入口接通三组测试门禁后再接替。切换须保持现有调用方可用，同一事件只允许触发一条发布链。分支删除事件跳过部署。测试桶独立验收时须按实际对象键经 S3 回读三份材料，核对同次运行的归档 SHA-256、入口原字节和索引首条与候选身份。公网根补齐后须用真实公开入口验下载安装。测试、对象回读和公网安装须各自记录通过、失败或缺前置未执行的证据。
specs/skills/003-skills-release-pipeline/spec.md:149:- **FR-014** 生产入口接入所需的测试环境验收证据为 FR-012 的三组门禁和 FR-013 的测试桶对象回读均通过。测试桶公网安装作为地址补齐后的独立验收。正式生产候选沿用 Vite 的 `production` 模式，由生产发布入口选定交付范围并生成完整发布材料，使用相同的版本和发布契约写入生产桶。实际外部部署、发布和资源变更须有适用授权。
specs/skills/003-skills-release-pipeline/spec.md:150:- **FR-015** 完整发布须按「测试 → 构建 → 定版 → 上传」调用四个独立 job。每个 job 定义在单独的 `skills-job-*.yml` 可复用工作流文件中。首轮交付四个 job 文件及各自的基础逻辑，随后逐文件完成业务操作，每项操作对应一个 step，相关测试随 step 实施。四个 job 均完成后，再设计使用 `skills-pipeline-*.yml` 命名的事件流水线，按事件需要编排 job。
specs/skills/003-skills-release-pipeline/spec.md:164:- **SC-002** 同一提交三组门禁用例全部有真实执行结果。任一失败、跳过或未执行时的错误放行次数为 0。切换入口时核对推送与可复用调用均可用，重复触发发布和因切换导致的调用失效均为 0。
specs/skills/003-skills-release-pipeline/spec.md:169:- **SC-007** 每次接入生产都须有三组门禁与测试桶对象回读均通过的证据。即使测试桶公网安装仍缺前置，上述两项通过后也可接入。对测试与生产入口各核对一次目标环境和提交，提前接入、错提交及跨环境写入次数均为 0。
specs/skills/003-skills-release-pipeline/spec.md:175:- 本期范围为主线 `packages/skills`，包括用户明确提出的构建插件评审和优化。紧急版候选构建、源码挂载及独立固定 Git 来源另循原规格。MCP 和 `estimate-context` 仍使用旧 `dist/manifest.json`，其契约修复留待对应工作。 [主线迁移记录](../001-skills-distribution/implementation/repository-migration-files.md#六发现的差异不混入搬迁修改) · [MCP 当前前置](../../../apps/docs/content/mcp/index.md)
specs/skills/003-skills-release-pipeline/spec.md:192:- T014 已在本地隔离对象存储验收上传。T015 已用实际定版和上传步骤验证同桶连续两次发布及四类失败路径。测试桶真实发布仍待三组门禁和平台联调。 [上传实测](implementation/T014.md#直接上传实测) · [连续发布实测](implementation/T015.md#本地验收)
specs/skills/003-skills-release-pipeline/spec.md:201:- 确认真实 HTTPS 下载根及缓存对公网安装验收的影响。缺少公网地址时，测试桶仍可按实际对象键完成回读验收，公网验证结果记为缺前置。
specs/skills/003-skills-release-pipeline/tasks.md:7:## 准备与前置验证
specs/skills/003-skills-release-pipeline/tasks.md:9:按待验提交建立干净输入，执行 [工具与基线检查](quickstart.md#1-本地工具和基线) 并将结果纳入 T001。其它功能正在开发的 profile 源码以所属工作的实际提交为准，组装候选时核对被测 SHA 和来源文件清单。T006、T011、T013 分别承担构建时序、安装包校验和发布边界的技术前置，后续实现沿各自通过的验证骨架推进。
specs/skills/003-skills-release-pipeline/tasks.md:13:- [x] T023 [US2] 按 FR-015 在 `.github/workflows/` 创建 `skills-job-test.yml`、`skills-job-build.yml`、`skills-job-prepare-release.yml` 和 `skills-job-upload.yml`。首轮验收四个文件各自的可复用调用声明和基础 job 结构。业务 step 和相应测试按后续任务逐文件完成，事件流水线在四个 job 完成后由 T017 设计。 [实施顺序确认](spec.md#session-2026-11-30) · [实施方案与验收](implementation/T023.md)
specs/skills/003-skills-release-pipeline/tasks.md:43:T009 和 T011 的包内 `VERSION` 取证对应原归档布局。当前发布标识取自构建输出的 `core/VERSION.JSON`。T012 沿用 T011 的归档成员和项目写入边界验证，用当前归档及版本记录按安装契约复验。 [构建复验](implementation/T024.md#2026-12-01-构建版本文件复验) · [安装契约](contracts/install.md#安装前置与结果)
specs/skills/003-skills-release-pipeline/tasks.md:59:### 隔离发布与平台前置
specs/skills/003-skills-release-pipeline/tasks.md:61:- [ ] T013 [US2] 在 T001、T002 和 T023 后，依据 [发布契约](contracts/build-and-publish.md) 用受控 S3 响应验证对象明确缺失、条件冲突和超时的可观察信号，形成上传 step 的技术前置。需真实平台的结果在与外部配置相关的实现和运行前按授权补齐，证据回填到本 Spec 的 analysis。工作流同目标排队和实际跨 job 制品交接由 T017 验证。 [验证方案](implementation/T013.md) · [本地实测](analysis/s3-upload-preflight.md)
specs/skills/003-skills-release-pipeline/tasks.md:62:- [x] T014 [US2] 在 T010 完成且 T013 的适用前置通过后，逐个补齐 `.github/workflows/skills-job-upload.yml` 的业务 step。下载同次 `skills-build-dist`，接收定版的 [`versionJson` 记录](data-model.md#发布候选)。判断线上 `release.json` 是否存在，明确缺表时创建本地空表，已有表时下载并保留同次 GET 的源 ETag。两个分支都交接本地文件路径，供后续把本次条目置顶，保留历史原值和顺序。查询、下载或合并失败时终止。将归档、入口和版本表按目标对象键在本地组装。用最后一个「上传到 R2」step 依次 PUT 固定归档、根入口和版本表。在隔离对象存储验证请求顺序、三份文件原字节、条件冲突、失败终止与零重试。上传步骤已通过本地隔离对象存储验收。真实测试桶由后续平台验收验证。 [写入与核验顺序](contracts/build-and-publish.md#r2-写入与核验顺序) · [实施记录](implementation/T014.md)
specs/skills/003-skills-release-pipeline/tasks.md:70:- [ ] T016 [US2] 在 T008、T012 和 T015 后于 packages/skills/package.json 串起 test:release，实际运行已有三组构建、选包和连续发布证据，验证缺工具、失败、跳过均返回不放行。
specs/skills/003-skills-release-pipeline/tasks.md:71:- [ ] T025 [US2] 完成 T023 后，在 `.github/workflows/skills-job-test.yml` 先补一个占位 step，将默认通过结果经可复用工作流的 `passed` 输出交给调用方。在 T016 后逐个补齐真实门禁 step，独立验收同一次执行的三组门禁和实际检出的完整提交 SHA。确认三组均真实通过才输出放行，缺工具、失败、跳过或结果缺失时均拒绝放行。 [实施方案与占位验收](implementation/T025.md)
specs/skills/003-skills-release-pipeline/tasks.md:75:- [ ] T017 [US2] 在 T003、T010、T024、T014 和 T025 全部完成后，设计并接入 `.github/workflows/skills-pipeline-release.yml`，按 FR-015 调用测试 → 构建 → 定版 → 上传。验证定版和上传取得同次 `dist/`，并将定版输出 `versionJson` 通过调用方传给上传 job。核对同目标从读表至版本表写入完成的排队，以及触发、被测和实际构建的完整 SHA 一致。用同次工作流的 Artifact 和版本输出追溯发布候选的源码。正式测试桶候选须核对目标与构建 mode、入口绑定的下载根及与门禁一致的锁定依赖。实际平台验证按适用授权执行并留证。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。验收后将现有推送及可复用调用从 `.github/workflows/skills-deploy-release.yml` 迁至新入口，核对调用方连续性及同一事件仅一条发布链，并同步构建和发布入口说明。 [发布契约](contracts/build-and-publish.md#入口配置与制品交接)
specs/skills/003-skills-release-pipeline/tasks.md:79:本阶段接续 R2 目录结构修改里程碑。公网安装和生产接入有各自的前置。
specs/skills/003-skills-release-pipeline/tasks.md:82:- [ ] T019 [US5] 在 T018 的三组门禁与实际回读通过后，依据 [发布契约](contracts/build-and-publish.md#入口配置与制品交接) 接入 `.github/workflows/skills-pipeline-production.yml` 手动入口并复用四个 job。每次生产发布先对所选提交实际运行三组门禁，核对测试、`production` 模式的发布构建和交接候选的 SHA 一致及生产桶身份；确认正式候选排除 `profile` 及其派生数据、发布材料齐备，且未改变默认 `build`。用受控失败场景验证门禁失败、跳过、结果缺失或 SHA 不符均为零部署。实际外部操作按对应授权执行。
specs/skills/003-skills-release-pipeline/tasks.md:83:- [ ] T020 [US5] 在 T018 及测试桶真实公网根和相应授权具备后，依据本 Spec 的 quickstart.md 核对缓存和绑定实际 HTTPS 根的入口字节。发现历史认证 S3 地址时，先备份版本表并核对对应归档，经维护者明确授权完成地址切换，回读确认只变更必要的 URL，保留版本、顺序、归档键、长度和摘要。在隔离项目验证公网默认安装。发生历史地址迁移时，在另一个项目显式安装一个受影响版本。按实际前置和结果留证。
specs/skills/003-skills-release-pipeline/tasks.md:84:- [ ] T021 [US5] 在 T018 后依据当前有效入口更新 packages/skills/README.md 或受影响的既有说明，分别说明测试桶、生产及公网的实际状态，并核对示例路径、参数和必要前置。生产或公网待验时记录前置，取得 T019 或 T020 的新证据后同步。
specs/skills/003-skills-release-pipeline/tasks.md:92:主任务用用户故事标记定位，表中的共享前置由原任务提供。各故事验收按规格独立取证。
specs/skills/003-skills-release-pipeline/tasks.md:104:T001 先固定风格和回归基线。T002 与 T004 的调用调查可并行，各自写评审记录。T008 的环境产物及 T009 的版本插件已验收，T012 安装入口完成后做 T003 集中评审，用评审开始时的最新代码验证整体构建行为，为正式发布候选验收提供前置。
specs/skills/003-skills-release-pipeline/tasks.md:106:T023 的四个 job 底座和 T025 的测试占位输出已验收，T024 已验证独立构建的 `dist` 和 Artifact 上传配置。T010 已用实际 `dist/` 验证定版输出。T014 按 T013 的适用前置接收定版输出并完成上传验收。定版和上传均完成后由 T015 用实际步骤复验隔离连续发布。T015 的结果用于 T016 接通门禁，再完成 T025 的真实门禁验收。
specs/skills/003-skills-release-pipeline/tasks.md:110:[用户故事和里程碑依赖图](analysis/spec-analysis/README.md#里程碑流转) 展示共享前置、隔离发布对测试门禁的输入，以及测试环境验收后的两个分支。
specs/skills/003-skills-release-pipeline/tasks.md:115:- US1 与 US3 在 T001、T002 完成后可以分别推进 T006 的 Vite 夹具和 T011 的归档夹具。安装入口改动仍等候选身份和安装前置通过。
specs/skills/003-skills-release-pipeline/tasks.md:116:- US2 可先做 T023，同时推进独立的 T011 安装夹具。T023 后，T013 的对象存储前置可独立于定版和集中评审推进。业务 step 按上文顺序逐个 job 文件完成。
specs/skills/003-skills-release-pipeline/tasks.md:117:- US5 在 T018 通过后，T019 生产入口准备与 T020 公网验证可按各自前置独立推进，共享同次测试桶证据。
specs/skills/003-skills-release-pipeline/tasks.md:121:US1 环境机制已通过 T006 至 T008 完成独立验收。接下来先交付四个 job 的底座，逐文件补齐业务 step，依据各自前置完成隔离发布和三组门禁。四个 job 完成后再设计事件流水线，验收后进行经授权的测试桶回读。末尾复用 T022 做结案前清理。
name: skills-job-build

on:
  workflow_call:
    inputs:
      sourceRevision:
        description: 待构建的提交
        type: string
        required: true
    outputs:
      sourceRevision:
        description: 实际构建的提交
        value: ${{ jobs.build.outputs.sourceRevision }}

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-24.04
    outputs:
      sourceRevision: ${{ steps.checkout.outputs.commit }}
    env:
      pnpm_config_lockfile: 'false'
      pnpm_config_verify_deps_before_run: 'false'
    steps:
      - name: 检出指定提交
        id: checkout
        uses: actions/checkout@v4
        with:
          ref: ${{ inputs.sourceRevision }}
          persist-credentials: false

      - name: 准备 mise 工具链
        uses: jdx/mise-action@v5
        with:
          cache: 'false'

      - name: 安装工作区依赖
        run: pnpm install --no-lockfile --ignore-scripts

      - name: 构建技能包依赖
        run: pnpm --filter '@foundry/skills^...' run build

      - name: 构建技能包
        run: pnpm --filter @foundry/skills run build --mode release

      - name: 上传 dist
        uses: actions/upload-artifact@v4
        with:
          name: skills-build-dist
          path: packages/skills/dist/
          if-no-files-found: error
          include-hidden-files: true
{
  "name": "@foundry/skills",
  "type": "module",
  "version": "0.1.0",
  "private": false,
  "description": "ENA suite 自定义 agent skill 内容包（scripts/dev 软链挂载源，发布渠道推后到有真实消费者时启用）",
  "license": "ISC",
  "publishConfig": { "registry": "https://npm.pkg.github.com" },
  "imports": {
    "#package.json": "./package.json",
    "#src": "./src",
    "#src/*": "./src/*.ts",
    "#utils/*": "./utils/*.ts",
    "#build/*": "./build/*.ts"
  },
  "exports": {
    "./docs": "./dist/docs/index.md",
    "./core": "./dist/core/install.sh"
  },
  "files": ["dist"],
  "scripts": {
    "build": "vite build",
    "lint": "eslint .",
    "check-types": "tsc --noEmit",
    "test": "python -B -m unittest discover -s tests -p \"test_*.py\"",
    "test:distribution": "node tests/distribution/test-distribution.mjs"
  },
  "devDependencies": {
    "@foundry/preset-config": "workspace:*",
    "@types/node": "catalog:types",
    "consola": "catalog:shared",
    "defu": "catalog:shared",
    "moment": "catalog:build",
    "sh-syntax": "catalog:",
    "vite": "catalog:build",
    "yaml": "catalog:shared"
  }
}
cat: .mise.toml: No such file or directory

~~~

<!-- foundry-event 3e95264c9299c27e095abb6644db9deb44937a3146db29d56c9432405977157a -->

## 宿主命令执行

- 来源定位：字节 15425403

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git status --short -- .github/workflows packages/skills/package.json '\"'\"'specs/skills/003-skills-release-pipeline/checklists'\"'\"'; git ls-files .github/workflows; rg -n --hidden '\"'\"'skills-(deploy-release|deploy-common|test|pipeline-release)\\.yml'\"'\"' .github README.md packages/skills/README.md '\"'\"'specs/skills/003-skills-release-pipeline/checklists'\"'\"'; command -v mise; command -v pnpm; command -v jq; command -v aws; command -v actionlint; git rev-parse --short HEAD'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event f38d3e3eed2f5c4eaefdcf792542d36f4a10fada5cf3d89fca22343ae2359d22 -->

## 工具结果 `exec-0cca79da-ac79-4790-b023-36e142ac363b`

- 来源定位：字节 15425403

<!-- prettier-ignore -->
~~~text
M  .github/workflows/skills-deploy-common.yml
D  .github/workflows/skills-deploy-prod.yml.example
M  .github/workflows/skills-job-prepare-release.yml
M  .github/workflows/skills-job-upload.yml
M  packages/skills/package.json
.github/workflows/skills-deploy-common.yml
.github/workflows/skills-deploy-release.yml
.github/workflows/skills-job-build.yml
.github/workflows/skills-job-prepare-release.yml
.github/workflows/skills-job-test.yml
.github/workflows/skills-job-upload.yml
.github/workflows/skills-test.yml
.github/workflows/skills-deploy-release.yml:23:    uses: ./.github/workflows/skills-test.yml
.github/workflows/skills-deploy-release.yml:30:    uses: ./.github/workflows/skills-deploy-common.yml
mise
/home/ena/.local/share/mise/installs/pnpm/latest/pnpm
/usr/sbin/jq
8ddf471

~~~

<!-- foundry-event f79da1aa736b30996e677ac8a02bc4334c11ebeb17a4b1a320fba3fb8c695102 -->

## 工具调用 `Bash` · `exec-6586d6e3-b624-4bd6-9a8e-fbc43e4e3174`

- 来源定位：工具事件 exec-6586d6e3-b624-4bd6-9a8e-fbc43e4e3174

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat AGENTS.md .specify/memory/constitution.md && if test -f .specify/extensions.yml; then cat .specify/extensions.yml; fi"
}
~~~

<!-- foundry-event 5f02759fc699955e2b3834c71edbab33c74e93381007568c96bedfce02ed9b7d -->

## 工具调用 `Bash` · `exec-129a4abf-8952-43ae-b4e0-bb69befce4d8`

- 来源定位：工具事件 exec-129a4abf-8952-43ae-b4e0-bb69befce4d8

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat specs/skills/003-skills-release-pipeline/implementation/T025.md specs/skills/003-skills-release-pipeline/implementation/T024.md specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-29-release-pipeline-jobs.md specs/skills/003-skills-release-pipeline/requirements/raw/2026-11-30-release-job-implementation-order.md"
}
~~~

<!-- foundry-event 2cfa00b78aecda97919e764d2cedcd477a947fdd5b42910db9dac3f051b7de67 -->

## 工具调用 `Bash` · `exec-db269e6d-2065-49a0-935c-a26d328e87e7`

- 来源定位：工具事件 exec-db269e6d-2065-49a0-935c-a26d328e87e7

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "sed -n '1,245p' packages/skills/tests/distribution/pipeline-workflow.test.mjs && sed -n '1,190p' packages/skills/tests/distribution/test_release_upload.py && rg -n 'skip|test\\(' packages/skills/tests/distribution/{vite-mode,hidden-contract,runner-archive}.test.mjs"
}
~~~

<!-- foundry-event 2d83dd637146c46765ad15cd7db92d4815d7626dca9c14a8164f7adb276b52b3 -->

## 工具调用 `Bash` · `exec-7a1ebcf0-7a5f-4c28-859e-81194653a790`

- 来源定位：工具事件 exec-7a1ebcf0-7a5f-4c28-859e-81194653a790

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "rg -n 'FR-01[25]|三组|test:release|前置|release 环境|queue: max|SKILL_DEPLOY' specs/skills/003-skills-release-pipeline/{spec,plan,mvu,quickstart,tasks}.md specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md && cat .github/workflows/skills-job-build.yml packages/skills/package.json .mise.toml"
}
~~~

<!-- foundry-event 1ae075ab5d4f97ab4c2b0a8ab057db6b7182cae7bac2a03aea933019af959452 -->

## 工具调用 `Bash` · `exec-0cca79da-ac79-4790-b023-36e142ac363b`

- 来源定位：工具事件 exec-0cca79da-ac79-4790-b023-36e142ac363b

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "git status --short -- .github/workflows packages/skills/package.json 'specs/skills/003-skills-release-pipeline/checklists'; git ls-files .github/workflows; rg -n --hidden 'skills-(deploy-release|deploy-common|test|pipeline-release)\\.yml' .github README.md packages/skills/README.md 'specs/skills/003-skills-release-pipeline/checklists'; command -v mise; command -v pnpm; command -v jq; command -v aws; command -v actionlint; git rev-parse --short HEAD"
}
~~~

<!-- foundry-event 080d5046096874811ca229b2a36611591c96b88e1480547c2999946a2a41c056 -->

## 工具调用 `exec` · `call_1c36b1b5824549a1ac5b01bbac9e8316`

- 来源定位：字节 15339577

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p = "specs/skills/003-skills-release-pipeline";
const reads = [
  ["仓库治理", `cat AGENTS.md .specify/memory/constitution.md && if test -f .specify/extensions.yml; then cat .specify/extensions.yml; fi`],
  ["已认可方案", `cat ${p}/implementation/T025.md ${p}/implementation/T024.md ${p}/requirements/raw/2026-11-29-release-pipeline-jobs.md ${p}/requirements/raw/2026-11-30-release-job-implementation-order.md`],
  ["门禁、触发及现有命令", `rg -n 'FR-01[25]|三组|test:release|前置|release 环境|queue: max|SKILL_DEPLOY' ${p}/{spec,plan,mvu,quickstart,tasks}.md ${p}/contracts/build-and-publish.md && cat .github/workflows/skills-job-build.yml packages/skills/package.json .mise.toml`],
  ["当前测试调用", `sed -n '1,245p' packages/skills/tests/distribution/pipeline-workflow.test.mjs && sed -n '1,190p' packages/skills/tests/distribution/test_release_upload.py && rg -n 'skip|test\\(' packages/skills/tests/distribution/{vite-mode,hidden-contract,runner-archive}.test.mjs`],
  ["提交与复用关系", `git status --short -- .github/workflows packages/skills/package.json '${p}/checklists'; git ls-files .github/workflows; rg -n --hidden 'skills-(deploy-release|deploy-common|test|pipeline-release)\\.yml' .github README.md packages/skills/README.md '${p}/checklists'; command -v mise; command -v pnpm; command -v jq; command -v aws; command -v actionlint; git rev-parse --short HEAD`],
];
const out = await Promise.allSettled(reads.map(async ([key,cmd]) => {
  const result = await tools.exec_command({cmd,max_output_tokens:4500});
  store(`skills-test-pipeline:${key}`, result);
  return [key,result];
}));
out.forEach(r => text(r.status === "fulfilled" ? `${r.value[0]}\n${r.value[1].output}` : r));

~~~

<!-- foundry-event edd5fb8497215dee91a1abae8e5ab97441d6eac3b45e1064b3a7429872b3c8c1 -->

## 工具结果 `call_1c36b1b5824549a1ac5b01bbac9e8316`

- 来源定位：字节 15427762

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:176
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 881a937df9c9138f451a4541bb9b78b7f3b4d0c95f6285fa34b7d57124095d1d -->

## 工具调用 `wait` · `call_e9b719a27d1b4a1b8c50df0b2b5ee507`

- 来源定位：字节 15435234

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:176","yield_time_ms":10000,"max_tokens":15000}
~~~

<!-- foundry-event 9d9e58595c895446c89de0747852a7ab24d672dd98285a4063c6db21799ec48a -->

## 工具结果 `call_e9b719a27d1b4a1b8c50df0b2b5ee507`

- 来源定位：字节 15436748

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:176
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event 585063f0782e2add7ed01a3ed3e5d9ebae972b999e849f71fe13fbea228aeb26 -->

## 工具调用 `wait` · `call_401995fe845a408e8d09ff6dd1537ce6`

- 来源定位：字节 15446244

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:176","yield_time_ms":10000,"max_tokens":14000}
~~~

<!-- foundry-event ba5842f12a2e07f22939a7f0687f816c4bc65bbb37e5567224588109ff48edce -->

## 工具结果 `call_401995fe845a408e8d09ff6dd1537ce6`

- 来源定位：字节 15447761

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 8.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "Warning: truncated output (original token count: 16004)\nTotal output lines: 805\n\n仓库治理\nWarning: truncated output (original token count: 5072)\nTotal output lines: 246\n\n# Agent Foundry 工程约定\n\n本仓库采用 pnpm 12、Turborepo、ESM与严格TypeScript。apps维护文档站和Python MCP；packages维护两条技能工作线；tooling只提供必要共享配置。跨包引用通过声明的exports和workspace依赖。\n\n注释和文档使用简体中文。编辑JS/TS/Vue时先加载document-changed-symbols并为新增或语义修改声明添加多行JSDoc；前端样式和响应式分别遵守nuxt-ui-styling与vue-reactivity，默认不新增watcher。这三项技能来源在packages的对应目录，已安装副本通过pnpm skills:link生成，不手改副本。\n\n主线 packages/skills 未完成的手写构建插件沿当次确认的分工维护。发布工作流、测试与现行规格按已确认的交接和验收约定同步修正。紧急版保持自身源码、脚本与输出，Linux/Codex/项目级之外的组合不推定支持。eval源码保留不等于正式发布内容；当前主线配置与规格的差异见迁移记录。\n\n初始化使用pnpm install；开发pnpm dev；一般构建pnpm build；严格候选单独pnpm build:candidate，要求相关输入已真实提交；lint和check-types按目标workspace执行。有原测试时按范围运行，不存在根pnpm test。Python依赖用uv及apps/mcp/uv.lock。\n\n任何Markdown新增或修改后执行pnpm exec eslint --fix；历史规格、归档和第三方夹具保持发生时原文，公开派生以迁移清单说明。工作流迁移时将仍适用的测试断言接到实际入口。验证失败、缺前置和未执行分别记录，不通过改规则或删断言求绿。\n\n不复制其他项目的私人画像、会话、凭据或机器配置。目标项目技能沿目标项目自身治理与记录布局；不在这里建立跨仓库个人画像。不得提交secrets、环境变量值或认证文件。\n\n改动前查看git status，不覆盖用户未提交文件。生成物不手改。推送、发布、部署和外部资源变更须有适用明确授权。\n<!--\nSync Impact Report（审阅后于提交前移除）\n- 版本变化：未制定（占位模板，无既有版本）→ 1.0.0。\n- 版本依据：首次依据用户提供的完整原则输入制定 Spec Kit 工作流宪章。\n- 原则变化：原模板五项未定义原则替换为以下七项正式原则：\n  I. 工作流职责与边界；II. 产物契约与一致性；III. 业务闭环（MVU）与技术前置验证；\n  IV. 最小充分验证；V. 增量规划与范围控制；VI. 阶段门禁与协作授权；\n  VII. 轻量任务、共同准备与详细方案。\n- 新增章节：产物目录与定位、开发工作流；填充 Governance。\n- 移除章节：无既有有效治理章节；移除模板占位符及示例注释。\n- 日期依据：本次首次制定，批准日期及最后修订日期均为 2026-11-14。\n- 同步范围：仅更新本宪章；依赖模板与命令在运行时读取，不在本次修改。\n- 待办：无占位符或延期治理项；本报告供审阅，审阅后须于提交前移除。\n-->\n\n# Agent Foundry Spec Kit 工作流宪章\n\n## Core Principles\n\n### I. 工作流职责与边界\n\n本宪章 MUST 只规范 Spec Kit 的需求澄清、方案规划、任务生成、实施协作、验证门禁及流程验收。\n条款 MUST 围绕工作流输入、产物、推进条件和记录职责制定，不定义项目技术栈、源码分层、编码样式、\n工程检查命令、安全操作或日常仓库协作规则，不为其他规范设置读取入口或优先级关系。\n\n### II. 产物契约与一致性\n\nspec MUST 保存需求、范围和验收；plan 保存总体方案、顺序、依赖及一处 mvu.md 文件级链接；\n与 plan 同级的 mvu.md 集中保存小闭环详情；tasks 保留简洁任务和唯一工程 checkbox。详细实施\n方案由原 Task 链接，清单不预先展开全部做法。\n分析与证据引用有效来源，不重复维护活动闭环详情或工程状态。生成或更新下游产物前\nMUST 读取有效上游输入；缺少必要材料时报告缺项，不靠猜测补造已确认需求或已通过结果。\n\n需求、范围或验收变化时 MUST 在受影响产物间核对覆盖、引用和依赖，记录变更依据及未同步部分。\n不以更新某一文档自动完成工程任务，也不以历史材料覆盖后续已确认的要求。\n\n需求实质变化时 MUST 在所属 Spec 保留原始输入、可知来源和实际日期，整理稿和后续确认不能\n覆盖原文。相关工作流操作须提供简洁分段摘要，讲清问题、解决方向、本次变化、确认或待定与\n日期，并关联原文及必要讨论；普通进度和 AI 建议不能被记录成用户原始要求。\n\n### III. 业务闭环（MVU）与技术前置验证\n\nMVU MUST 以可观察、可验收的业务结果为目标，按“有业务意义、能够验收、范围适合推进、顺序有\n依据”说明划分、依赖、暂缓内容和调整条件，并结合真实反馈修订。业务结果可以属于当前 Task 的\n局部职责，不强制贯穿全部页面、接口和存储层，不以建表或技术联通直接代替业务验收。\n\nAI MUST 在规划时主动识别技术假设、细化时核对证据、实施发现新风险时补充验证。命中任一条件即\n须安排必要的技术前置验证：① 引入仓库无使用先例的新依赖/框架/协议；② 外部交互失败模式未验证；\n③ 计划依赖未经证实的高风险条件；④ 首次建立跨包或跨进程契约。同时满足“已有同类已验证实现、\n无新依赖与外部交互、失败可被 lint/类型检查/现有测试兜底”三项时可豁免，MUST 记录依据。\n已有证据可在核对适用范围后复用；用户熟悉技术或画像中的偏好不能代替项目验证证据。\n\n必要技术验证 MUST 编入对应业务闭环的前置 Task 或原 Task 内步骤，写明可证伪假设、具体输入、\n可核验信号、实际证据与下游依赖。验证未通过不得填充依赖该假设的业务逻辑；失败 MUST 报告证据并\n回到方案调整路线，只阻止受影响下游，不无理由冻结无关工作。通过的验证实现 MUST 保留为后续增量\n骨架，不推倒重写；技术验证通过后仍须按业务条件验收，不自动完成业务闭环。\n\n每条闭环在 mvu.md 中 MUST 用几小段说明闭环结果、节点与关键逻辑、关联 Task 及其职责、可观察\n验收信号。必要范围、顺序理由与技术前置可简述或引用已有依据，不强制完整设计、全分支图或 Task\n八栏目副本。尚无任务时写明职责关联待补，任务生成后 MUST 补齐真实身份与职责。\n\nplan 保留总体方案、推荐顺序、依赖和一处 mvu.md 文件级链接，不列逐条闭环索引、锚点跳转或\nTask 范围列表；技术假设与验证依据可引用相关材料。已有 plan 缺\nmvu.md 时 MUST 兼容原详情并按修改范围迁移；只有 mvu.md 不能绕过缺 plan 的前置。迁移保留原\n定位、Task 要求、完成事实、历史证据与有效引用，旧锚点可留跳转，不维持两份活动详情。已有文件\n先复用，重复更新不另建同一闭环。tasks 保存简洁工程任务与唯一工程状态，详细做法在原 Task 方案；\n闭环和节点只作阅读定位，不建立独立工程身份、checkbox 或第二套状态系统。\n非 Spec Kit 项目沿用目标项目已有等价方案布局。\n\n### IV. 最小充分验证\n\n工作流验收按复杂度和失败影响选择：小型验证单项规则或功能，中型验证一个完整用户流程，大型验证\n跨模式、持久化恢复或端到端集成。不强制每个需求包含全部级别。计划与验收记录 MUST 写明选择依据、\n具体命令或操作、输入、预期可观察结果和实际证据；未运行、失败与推测分别记录，不以设计说明代替\n通过。实际实现所需的检查 MUST 在任务中明确，不用流程验收替代实现验收。\n\n### V. 增量规划与范围控制\n\n每次 Spec Kit 操作 MUST 明确目标 Spec、可选 Task、有效输入及本次允许修改的产物范围。已有材料\n能够覆盖目标时复用并增量补缺，不为重复请求另建同一需求、方案或任务体系。Increment 仅定位 Spec\n并接受可选描述，不接受 Task 定位参数，已有 Task 只作现状与职责关联。规划保存只完成规划职责，\n不自动进入主要实现、其他模式或下游阶段；发现范围或验收需要改变时先说明影响并取得对应确认。\n\n### VI. 阶段门禁与协作授权\n\n阶段顺序、模式分工及确认点 MUST 以当前有效规格、方案、任务和用户明确授权为依据；技术依赖通过\n不自动成为跨阶段批准，准备性核查也不无依据新增批准点。阶段完成后按其原验收报告结果、限制和\n未完成项；要求真实用户确认、实践或学习证据时，MUST 保留尚未满足的条件，不用 agent 演练替…572 tokens truncated…\n\n治理修订、独立资料核查和隔离候选验证须明确范围及授权，不把尚未交付的实施能力设为无输入\n依赖的资料工作前置，也不把准备动作当业务实施授权。候选验证须保留实际来源；候选成功不等于\n最终来源已安装/消费。最终来源变化后须刷新隔离正式入口，核对版本、完整正文、必要附件及\n真实读取并复验；不得直接读取源文件冒充正式消费。\n\n任务、方案、分析和证据不得重复维护工程 checkbox，不建立独立子任务身份、状态服务、管理脚本\n或 state.json。模式是否启用/暂停及其分工沿有效范围；Tutor 启用时在原 Task 方案和记录增加必要\n基础、讲解、用户实践、反馈及掌握验证，默认用户主写，局部代写不扩大授权。工程/学习/报告\n分别判断，AI 示例、测试或会话结束不是掌握证据；正式报告沿既有内容体系，不自动发布。\n\n切换模式、中断或重复请求时 MUST 读取原 Task、相关计划、实际文件与已有证据，恢复当前思路、\n分工、有效授权、确认与待定事项及下一动作，不重复实施、不串用其他 Task 的状态、不静默改验收。\n\n续接必须复用已确认结论：先核对用户已确认的修复、最终保留代码及已撤回方案。记录与代码不一致时\n先报告差异，不得仅依据旧诊断或任务未勾选重复修复；检查未通过时如实记录。\n\n每次必要写入 MUST 核对原要求覆盖、引用和保存结果，按项目格式检查并读回后才标记完成或推进\n依赖步骤。失败报告已写、未写、影响及恢复办法，先修复受影响记录；不声称跨文件原子回滚。\n\n历史独立子任务、编号、已完成结果与证据 MUST 保留，不追溯改写。遇到实际存在的历史未完成记录，\n先核对其仍有效做法与原验收覆盖，把未完成部分衔接回原 Task 并保留来源；链接、覆盖或保存有问题\n先处理，不删原依据、不复制当前状态。没有实际旧记录时不虚构迁移，也不自动批量重做既有任务。\n\n生成或更新需求任务清单时 MUST 在有效执行序列末尾安排开发过程产物清理，先核对并复用等价的\n未完成末尾收尾 Task，补齐其清理范围与验收，不重复创建。末尾指执行顺序，与编号大小无关；若\n只有历史已完成收尾 Task，MUST 保留其身份、完成事实与记录，为新增范围使用未占用 ID，不重开\n旧任务。清理在需求实现及必要验证完成后、整体结案前执行；任务 MUST 明确对象位置、处置依据和\n验收结果，无须清理时也 MUST 记录核查范围、依据与结果。\n\n清理对象包括文件、代码段、文档及局部段落、注释、失效代码、临时复核说明、失效迁移或进度描述、\n临时试验产物。MUST 按实际用途和依据处置，保护正式交付、有效治理、历史任务事实、验收证据、\n复用骨架及有效引用。代码用途须结合调用点、导出/配置、历史和适用测试核对，文档及注释须核对\n当前语义与引用；单次文本搜索无命中不能作为可删除依据。用途无法确认的内容 MUST 保留，记录\n文件路径及符号/标题/片段位置、保留原因和后续处理条件，不因用途不明而阻断其他可完成的清理。\n\n清理记录 MUST 作为原 Task 的证据，写明对象定位、依据、实际处置或保留结果与引用检查，不另建\n对象身份或状态系统。其余应清理内容处理完毕、必要验证及引用检查通过后，清理部分才可判完成；\n存在未处理应清理项、保存失败、必要验证失败或引用受损时不得标记完成，按既有恢复规则处理，\n只阻止受影响的依赖动作。清理完成不自动满足其他结案条件；复用综合收尾 Task 时，仍须满足该\nTask 的全部原验收和项目要求的用户批准，才能勾选其工程 checkbox。\n\n## 产物目录与定位\n\n功能目录按包分层落盘为 `specs/<包>/NNN-功能名/`，禁止扁平\n`specs/NNN-` 产出：`<包>` 为 `apps/*` 或 `packages/*` 下的目录名（如 `preset-config`），不带\n`apps/`、`packages/` 前缀；用户未明确指定包时，按需求描述推断并向用户确认一次后再建目录。NNN\n为 3 位编号，包内独立递增：创建前扫描 `specs/<包>/` 下既有 `NNN-` 目录，取该包下一编号；不同\n包之间编号互不影响。speckit-specify 默认产出扁平目录，执行时必须显式传入\n`SPECIFY_FEATURE_DIRECTORY=specs/<包>/NNN-功能名` 覆盖；speckit-plan、speckit-tasks 等下游命令经\n`.specify/feature.json` 定位目录，无需重复传参。speckit.plan 凡涉及数据同步、状态机或异步回调的\n核心逻辑，必须在特性目录新增 `diagrams.md` 用 Mermaid 图示（术语配大白话解释、每张图标注代码\n位置、一图一事），plan.md 不塞流程图。\n\nSpec 内资料按职责安排，原生主文件不搬移：原始输入默认 requirements/raw，讨论与确认\nrequirements/discussions，整理提示词 requirements/prompts，简洁需求导航可用 requirements/README.md；\n单 Task 方案 implementation，分析与实际验收 analysis，图示及导航 diagrams 和既有 diagrams.md。\n模式启用时的学习等过程资料沿其既有职责归档。\n\n这是基础布局，不是穷尽文件清单。新增资料结合用途、已有约定及阅读需要选择位置/名称/粒度，\n必要时扩充分类并更新有效导航，不预列全部未来文件、不新增文件注册或状态系统、不批量迁移\n无关 Spec，也不以新布局覆盖原始输入、工程事实或历史证据。\n\n## 开发工作流\n\nSpec Kit 命令及协作模式 MUST 按自身职责读取有效输入、执行对应操作、保存产物和证据，再核对覆盖、\n引用及继续条件。规划、实施准备、工程实现、学习掌握和报告验收分别判断，不把一个阶段的产物存在\n当作另一个阶段已经通过。原有任务和真实证据始终可追溯，历史快照保留其发生时的适用范围。\n\n## Governance\n\n本宪章的修订与合规核查仅适用于 Spec Kit 工作流及其产物，不承担项目通用工程规则的维护或裁决。\n\n修订程序：任何修订须以明确的工作流治理输入提出，经本文档更新并附带 Sync Impact Report（审阅后\n于提交前移除）说明变更范围；版本号按语义化规则递增：MAJOR 为流程治理项移除或不兼容重定义，\nMINOR 为新增原则或实质扩展，PATCH 为措辞澄清与非语义修订。Spec Kit 产物与流程验收 MUST 对照\n本宪章核验，发现不符合项时明确报告；历史任务、已完成事实及旧版本实测不因新修订而追溯改写。\n\n**Version**: 1.0.0 | **Ratified**: 2026-11-14 | **Last Amended**: 2026-11-14\ninstalled:\n- artifact-project-description\n- artifact-spec-analysis\n- implementation-preparation\n- modes\nsettings:\n  auto_execute_hooks: true\nhooks:\n  after_converge:\n  - extension: artifact-project-description\n    command: artifact-project-description\n    enabled: true\n    optional: false\n    priority: 20\n    prompt: 当前功能目录经 .specify/feature.json 的 feature_directory 解析并校验为仓库内 FD；输入=FD/spec.md、plan.md、tasks.md、实际验收与交付；目标=FD/descriptions/project-description.md；旧候选=FD/project-description.md；仅真正结案后幂等更新；新路径优先、缺失兼容旧根候选，双路径内容不同报告冲突并停止写入，旧快照保留；调用方提供治理与授权，Markdown\n      保存后执行 pnpm exec eslint --fix <实际目标> 并读回核对。\n    description: ''\n    condition: null\n  after_tasks:\n  - extension: artifact-spec-analysis\n    command: artifact-spec-analysis\n    enabled: true\n    optional: false\n    priority: 20\n    prompt: 以当前任务生成操作的目标 Spec 为准，完整读取 artifact-spec-analysis 并传入所属 Spec 最新需求及确认、spec、plan、同级\n      mvu、tasks、必要证据、已有分析索引和目标位置，沿目标项目现行治理及格式要求创建或刷新分析、检查并读回；Increment 规划保存后显式复用同一能力，不注册\n      after_increment。\n    description: ''\n    condition: null\n  before_implement:\n  - extension: implementation-preparation\n    command: implementation-preparation\n    enabled: true\n    optional: false\n    priority: 20\n    prompt: 以用户明确的目标项目和 Spec 为准，完整读取 implementation-preparation skill，依目标项目现行工作流治理核对拟实施的原\n      Task、相关材料、认可范围、保存结果、必要前置及授权；返回本次实际可继续范围、待讨论或恢复部分，不用一次准备放行其他 Task。\n    description: ''\n    condition: null\n\n已认可方案\n# T025 测试 job 实施方案\n\n## 占位输出\n\n用户要求先处理测试 job，并确认「我们先用占位内容填充吧，流水线结果默认为测试通过，并将测试结果传递给下一个job」。先在 T023 的测试 job 底座上完成占位输出。 [T023 验收](T023.md#实际验收) · [原任务](../tasks.md#测试流水线)\n\n用一个占位 step 写入 `passed=true`，并在运行摘要标明测试为占位结果。`jobs.test.outputs.passed` 接收该 step 的结果，`workflow_call.outputs.passed` 把同一值暴露给调用方。调用方将测试 job 命名为 `test` 时，下游可通过 `needs.test.outputs.passed` 读取字符串 `'true'`。流水线接入归 T017。 [现有输出约定](../../../../.github/workflows/skills-test.yml)\n\n本地验收读取实际 YAML，核对两层输出引用，隔离执行占位 step，检查 `GITHUB_OUTPUT` 的 `passed=true` 和摘要的占位说明。\n\n### 占位输出验收\n\n用 Node 和工作区已安装的 YAML 解析器读取 [测试 workflow](../../../../.github/workflows/skills-job-test.yml)。修改前检查因缺少可复用工作流的 `passed` 输出而失败。修改后，两层输出引用检查通过，实际占位 Bash step 在临时目录执行成功，输出文件含 `passed=true`，运行摘要标明占位。该结果覆盖本地占位输出，实际跨 job 消费在 T017 接入时复验。\n\n## 真实门禁阶段的待确认方案\n\n1. **检出待测提交**。调用方通过必填的 `sourceRevision` 提供完整提交 SHA。测试 job 以内容读取权限检出该提交，检出凭据按仓库现有做法关闭持久化。\n2. **核对实际提交**。用 `git rev-parse HEAD` 读取实际检出的 SHA，核对其与输入一致，再作为本次测试的提交标识。输入缺失、格式错误或 SHA 不符时停止。验收使用已有提交与不匹配的提交输入，分别观察核对成功及失败。\n\n准备工具链、按锁文件安装依赖和构建技能包依赖后，由独立 step 调用 `pnpm --filter @foundry/skills run test:release`。三组实际执行均通过后，放行 step 才输出放行结果及实际检出的 SHA。失败、跳过、缺工具或缺结果均阻止放行。 [发布候选字段](../data-model.md#发布候选) · [三组门禁验收](../quickstart.md#2-在同一提交运行三组门禁)\n\n## 当前证据与验收边界\n\n补齐 `test:release` 及实际三组用例归 T016，仍需 T012 的安装校验和 T015 的隔离连续发布结果。T025 依据三组门禁与同一 SHA 的真实运行完成验收。T017 在四个 job 完成后接入事件流水线。\n\n本地分别用 `node --test` 运行 `packages/skills/tests/distribution/` 下的 `collection-mode.test.mjs` 和 `vite-mode.test.mjs`，各有 1 项通过，覆盖集合筛选和 Vite mode 传递。\n# T024 构建 job 方案\n\n按用户确认，构建 job 生成 `packages/skills/dist/` 并上传为 `skills-build-dist`。原构建插件直接写入 `dist/core/` 与 `dist/docs/`，归档插件随后从 `core/payload/` 生成 `core/payload.gz`，把归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON`。T010 下载制品并使用现成归档，保留原安装入口，计算归档的字节长度与 SHA-256，再生成本次版本记录。 [发布契约](../contracts/build-and-publish.md#入口配置与制品交接) · [定版任务](../tasks.md#定版-job)\n\n## 步骤\n\n1. 用 `sourceRevision` 检出指定提交，透传检出步骤提供的实际提交。\n2. 用 mise 加载仓库工具配置。 [mise.toml](../../../../mise.toml)\n3. 安装工作区依赖。干净检出缺少受 Git 管理的 `pnpm-lock.yaml`，独立构建沿用现有发布工作流的 `pnpm install --no-lockfile --ignore-scripts`。 [仓库忽略规则](../../../../.gitignore) · [现有部署工作流](../../../../.github/workflows/skills-deploy-common.yml)\n4. 执行 `pnpm --filter '@foundry/skills^...' run build` 构建工作区依赖。\n5. 执行 `pnpm --filter @foundry/skills run build --mode release` 生成含 `core/payload.gz` 和带归档摘要的 `core/VERSION.JSON` 的 `dist/`。\n6. 将该目录上传为 `skills-build-dist`，无文件时让上传步骤失败。 [构建 job](../../../../.github/workflows/skills-job-build.yml)\n\n## 独立构建验证结果\n\n在临时目录检出 `bf8cd4c94db35eab46d95aff6cef88d2de5e9d33`，用 mise 和 pnpm 12.16.1 安装依赖并执行两个构建 step。依赖安装使用本地缓存。Vite 8.4.0 实际产出 46 个文件，包含包根 `VERSION` 和 `curl/install.sh`。包版本为 `0.1.0`，当次发布时间戳为 `20261130T064456797Z`。\n\n工作流 YAML 的 ESLint 检查和 Artifact 路径核对通过。T017 验收 GitHub Actions 上的实际制品交接，并核对正式候选的下载根绑定及与真实门禁一致的依赖锁定。 [流水线接入任务](../tasks.md#测试环境流水线接入)\n\n## Vite 归档复验\n\n用户将打包移到 Vite 构建，并由流水线承接原容器构建。归档插件在技能复制完成后使用 GNU tar 生成 `dist/skills.tar.gz`，纳入当次引擎、技能及生成的发布资产。构建 job 随 `dist/` 交接归档，定版逐字节复用。现有 release 工作流也使用同一 Vite 输出。 [归档插件](../../../../packages/skills/build/plugins/vite-plugin-pack-sha/index.ts) · [定版 job](../../../../.github/workflows/skills-job-prepare-release.yml)\n\n在当前工作区使用 Vite 8.3.8 构建含空格路径的隔离 `release` 输出。46 个归档成员逐文件与输出一致。执行实际定版 Bash，核对安装入口原字节和版本记录的时间戳、URL、长度与 SHA-256。默认、显式生产和开发构建通过，固定时钟下默认与显式生产归档原字节相同，`write: false` 保留目标目录原文件。五个构建相关测试文件共 46 项通过，类型检查和变更文件 lint 通过。\n\n`pipeline-workflow.test.mjs` 与 `runner-archive.test.mjs` 分别引用基线已缺失的 `skill-release.yml` 与 `publish.yml`，两组在载入时失败。容器验证按用户调整停止，当前验收入口为 Vite 构建和制品交接。 [验收指南](../quickstart.md#vite-构建归档验收)\n\n### core 和 docs 目录复验\n\n实际 `release` 构建产出 `core/payload/engine/`、`core/payload/skill/`、`core/install.sh`、`core/VERSION`、`core/payload.gz` 与 `docs/`。说明、许可及技能清单汇入 `docs/`，归档沿用包内版本和入口路径。用含空格的独立输出目录验证 46 个归档成员的原字节，再运行定版脚本核对 `version.json` 的版本、地址、长度及 SHA-256。修改外层入口或 VERSION 后，脚本在相应步骤终止。\n\n默认、显式生产、开发及 `write: false` 构建检查通过。五组 Node 构建测试共 46 项通过，技能包 Python 测试共 92 项通过。类型及变更文件格式检查通过。 [构建归档验收](../quickstart.md#vite-构建归档验收)\n\n### payload 归档范围复验\n\n以 `core/payload/` 为打包根。实际 `release` 构建的 41 个归档成员与展开目录逐文件同路径、同字节。定版从同次构建的 `core/VERSION` 和 `core/install.sh` 读取外层文件，交接原归档并生成匹配的版本条目。空安装入口和非法时间戳均在定版阶段终止。63 个相关 Node 用例及类型检查通过。 [目录与归档验收](../quickstart.md#vite-构建归档验收)\n\n### 原插件直接输出复验\n\n用实际 Vite 内存构建核对引擎、入口、版本和文档各自的目标路径。实际写盘后，归档插件从 `core/payload/` 生成 `core/payload.gz`，41 个成员与展开文件逐字节一致，定版按同次输出生成版本记录。模拟 tar 写出半成品后报错，半成品被清理，引擎、技能、入口和版本文件仍可读取。52 个相关 Node 用例、4 个引擎注册 Python 用例、类型检查及变更文件格式检查通过。\n\n### 2026-12-01 构建版本文件复验\n\n在 `8ddf471` 的当前工作区及未提交构建改动上，按验收指南执行隔离 `release` 构建。Vite 8.3.8 的 `core/payload.gz` 交付 42 个文件，与展开目录逐字节一致。归档共 79,567 字节，实算 SHA-256 为 `b9854a2fb3d262c4957560b50dc115fd81aa4d10672f37a754dc6373e97e45a3`。同次 `core/VERSION.JSON` 的包版本为 `0.1.0`，发布时间戳为 `20261201T005958018Z`，`sha256` 与实算值一致。\n\n固定测试时钟复建两次，输出路径和字节一致。用同次真实产物执行现有定版 Bash，归档和安装入口逐字节一致，`version.json` 的版本、字节长度及 SHA-256 分别与构建版本文件和归档相符。 [用户原话](../requirements/raw/2026-12-01-build-version-json.md) · [验收指南](../quickstart.md#vite-构建归档验收)\n# 发布流水线的 job 拆分与测试时机\n\n来源为 2026-11-29 本轮 003 技能发布流水线讨论中的用户消息，以下按发生顺序保留原文。\n\n> 我们现在的大的思路是 测试 -> 构建 -> 定版 -> 上传，每个环节都是单独的job文件，使用job标记文件名，然后不同事件的流水线调用不同的job，流水线文件命名使用流水线标记，我们先讨论，不实施\n\n> 我们先定到这里，实现底座后在设计step，先同步spec，不要实施\n\n在首轮底座入口范围的澄清中，A 对应只覆盖测试环境入口。\n\n> A\n\n用户随后 明确了测试时机。\n\n> job分割不用测试，等到后面的step环节再测试\n# 发布 job 的实施顺序\n\n来源为 2026-11-30 本轮 003 技能发布流水线讨论中的用户消息，以下按发生顺序保留原文。\n\n```text\n我们先把job的文件创建出来，然后写基础的逻辑，不要写业务逻辑  一个文件一个文件的把业务逻辑补全，job中的每一步都是一个step，全部实现后再考虑流水线的写法，先不要实施…2004 tokens truncated…直接写入 `dist/core/` 和 `dist/docs/`。构建 job 交接 `dist/`，其中 `core/VERSION.JSON` 记录 `core/payload.gz` 的 SHA-256。定版沿用构建提供的发布时间戳和归档 SHA-256，补齐下载地址与归档字节长度，通过 `versionJson` 输出单条版本记录。上传用同次 `dist/` 和定版输出验收合并和写表，再以实际步骤的隔离连续发布结果补齐测试 job 的三组门禁。四个 job 均完成后再设计测试环境事件流水线，核对实际制品交接、同目标排队及门禁所用的提交。现有测试环境入口持续承接发布，新入口通过验收后接替推送和可复用调用。生产入口留到测试桶验收通过后。 [规格澄清](spec.md#session-2026-11-30) · [实施顺序](tasks.md#依赖与推荐顺序)\nspecs/skills/003-skills-release-pipeline/plan.md:25:| 测试       | 以真实 Vite 产物、实际安装器和隔离对象存储边界执行三组 Node 门禁。既有 Node、Python 回归与真实 S3、公网安装分别记录。                         |\nspecs/skills/003-skills-release-pipeline/plan.md:36:| 小闭环和技术前置（III）      | 列出 Vite 配置时序、跨…2870 tokens truncated…对象键在本地组装。用最后一个「上传到 R2」step 依次 PUT 固定归档、根入口和版本表。在隔离对象存储验证请求顺序、三份文件原字节、条件冲突、失败终止与零重试。上传步骤已通过本地隔离对象存储验收。真实测试桶由后续平台验收验证。 [写入与核验顺序](contracts/build-and-publish.md#r2-写入与核验顺序) · [实施记录](implementation/T014.md)\nspecs/skills/003-skills-release-pipeline/tasks.md:70:- [ ] T016 [US2] 在 T008、T012 和 T015 后于 packages/skills/package.json 串起 test:release，实际运行已有三组构建、选包和连续发布证据，验证缺工具、失败、跳过均返回不放行。\nspecs/skills/003-skills-release-pipeline/tasks.md:71:- [ ] T025 [US2] 完成 T023 后，在 `.github/workflows/skills-job-test.yml` 先补一个占位 step，将默认通过结果经可复用工作流的 `passed` 输出交给调用方。在 T016 后逐个补齐真实门禁 step，独立验收同一次执行的三组门禁和实际检出的完整提交 SHA。确认三组均真实通过才输出放行，缺工具、失败、跳过或结果缺失时均拒绝放行。 [实施方案与占位验收](implementation/T025.md)\nspecs/skills/003-skills-release-pipeline/tasks.md:75:- [ ] T017 [US2] 在 T003、T010、T024、T014 和 T025 全部完成后，设计并接入 `.github/workflows/skills-pipeline-release.yml`，按 FR-015 调用测试 → 构建 → 定版 → 上传。验证定版和上传取得同次 `dist/`，并将定版输出 `versionJson` 通过调用方传给上传 job。核对同目标从读表至版本表写入完成的排队，以及触发、被测和实际构建的完整 SHA 一致。用同次工作流的 Artifact 和版本输出追溯发布候选的源码。正式测试桶候选须核对目标与构建 mode、入口绑定的下载根及与门禁一致的锁定依赖。实际平台验证按适用授权执行并留证。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。验收后将现有推送及可复用调用从 `.github/workflows/skills-deploy-release.yml` 迁至新入口，核对调用方连续性及同一事件仅一条发布链，并同步构建和发布入口说明。 [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\nspecs/skills/003-skills-release-pipeline/tasks.md:79:本阶段接续 R2 目录结构修改里程碑。公网安装和生产接入有各自的前置。\nspecs/skills/003-skills-release-pipeline/tasks.md:82:- [ ] T019 [US5] 在 T018 的三组门禁与实际回读通过后，依据 [发布契约](contracts/build-and-publish.md#入口配置与制品交接) 接入 `.github/workflows/skills-pipeline-production.yml` 手动入口并复用四个 job。每次生产发布先对所选提交实际运行三组门禁，核对测试、`production` 模式的发布构建和交接候选的 SHA 一致及生产桶身份；确认正式候选排除 `profile` 及其派生数据、发布材料齐备，且未改变默认 `build`。用受控失败场景验证门禁失败、跳过、结果缺失或 SHA 不符均为零部署。实际外部操作按对应授权执行。\nspecs/skills/003-skills-release-pipeline/tasks.md:83:- [ ] T020 [US5] 在 T018 及测试桶真实公网根和相应授权具备后，依据本 Spec 的 quickstart.md 核对缓存和绑定实际 HTTPS 根的入口字节。发现历史认证 S3 地址时，先备份版本表并核对对应归档，经维护者明确授权完成地址切换，回读确认只变更必要的 URL，保留版本、顺序、归档键、长度和摘要。在隔离项目验证公网默认安装。发生历史地址迁移时，在另一个项目显式安装一个受影响版本。按实际前置和结果留证。\nspecs/skills/003-skills-release-pipeline/tasks.md:84:- [ ] T021 [US5] 在 T018 后依据当前有效入口更新 packages/skills/README.md 或受影响的既有说明，分别说明测试桶、生产及公网的实际状态，并核对示例路径、参数和必要前置。生产或公网待验时记录前置，取得 T019 或 T020 的新证据后同步。\nspecs/skills/003-skills-release-pipeline/tasks.md:92:主任务用用户故事标记定位，表中的共享前置由原任务提供。各故事验收按规格独立取证。\nspecs/skills/003-skills-release-pipeline/tasks.md:104:T001 先固定风格和回归基线。T002 与 T004 的调用调查可并行，各自写评审记录。T008 的环境产物及 T009 的版本插件已验收，T012 安装入口完成后做 T003 集中评审，用评审开始时的最新代码验证整体构建行为，为正式发布候选验收提供前置。\nspecs/skills/003-skills-release-pipeline/tasks.md:106:T023 的四个 job 底座和 T025 的测试占位输出已验收，T024 已验证独立构建的 `dist` 和 Artifact 上传配置。T010 已用实际 `dist/` 验证定版输出。T014 按 T013 的适用前置接收定版输出并完成上传验收。定版和上传均完成后由 T015 用实际步骤复验隔离连续发布。T015 的结果用于 T016 接通门禁，再完成 T025 的真实门禁验收。\nspecs/skills/003-skills-release-pipeline/tasks.md:110:[用户故事和里程碑依赖图](analysis/spec-analysis/README.md#里程碑流转) 展示共享前置、隔离发布对测试门禁的输入，以及测试环境验收后的两个分支。\nspecs/skills/003-skills-release-pipeline/tasks.md:115:- US1 与 US3 在 T001、T002 完成后可以分别推进 T006 的 Vite 夹具和 T011 的归档夹具。安装入口改动仍等候选身份和安装前置通过。\nspecs/skills/003-skills-release-pipeline/tasks.md:116:- US2 可先做 T023，同时推进独立的 T011 安装夹具。T023 后，T013 的对象存储前置可独立于定版和集中评审推进。业务 step 按上文顺序逐个 job 文件完成。\nspecs/skills/003-skills-release-pipeline/tasks.md:117:- US5 在 T018 通过后，T019 生产入口准备与 T020 公网验证可按各自前置独立推进，共享同次测试桶证据。\nspecs/skills/003-skills-release-pipeline/tasks.md:121:US1 环境机制已通过 T006 至 T008 完成独立验收。接下来先交付四个 job 的底座，逐文件补齐业务 step，依据各自前置完成隔离发布和三组门禁。四个 job 完成后再设计事件流水线，验收后进行经授权的测试桶回读。末尾复用 T022 做结案前清理。\nname: skills-job-build\n\non:\n  workflow_call:\n    inputs:\n      sourceRevision:\n        description: 待构建的提交\n        type: string\n        required: true\n    outputs:\n      sourceRevision:\n        description: 实际构建的提交\n        value: ${{ jobs.build.outputs.sourceRevision }}\n\npermissions:\n  contents: read\n\njobs:\n  build:\n    runs-on: ubuntu-24.04\n    outputs:\n      sourceRevision: ${{ steps.checkout.outputs.commit }}\n    env:\n      pnpm_config_lockfile: 'false'\n      pnpm_config_verify_deps_before_run: 'false'\n    steps:\n      - name: 检出指定提交\n        id: checkout\n        uses: actions/checkout@v4\n        with:\n          ref: ${{ inputs.sourceRevision }}\n          persist-credentials: false\n\n      - name: 准备 mise 工具链\n        uses: jdx/mise-action@v5\n        with:\n          cache: 'false'\n\n      - name: 安装工作区依赖\n        run: pnpm install --no-lockfile --ignore-scripts\n\n      - name: 构建技能包依赖\n        run: pnpm --filter '@foundry/skills^...' run build\n\n      - name: 构建技能包\n        run: pnpm --filter @foundry/skills run build --mode release\n\n      - name: 上传 dist\n        uses: actions/upload-artifact@v4\n        with:\n          name: skills-build-dist\n          path: packages/skills/dist/\n          if-no-files-found: error\n          include-hidden-files: true\n{\n  \"name\": \"@foundry/skills\",\n  \"type\": \"module\",\n  \"version\": \"0.1.0\",\n  \"private\": false,\n  \"description\": \"ENA suite 自定义 agent skill 内容包（scripts/dev 软链挂载源，发布渠道推后到有真实消费者时启用）\",\n  \"license\": \"ISC\",\n  \"publishConfig\": { \"registry\": \"https://npm.pkg.github.com\" },\n  \"imports\": {\n    \"#package.json\": \"./package.json\",\n    \"#src\": \"./src\",\n    \"#src/*\": \"./src/*.ts\",\n    \"#utils/*\": \"./utils/*.ts\",\n    \"#build/*\": \"./build/*.ts\"\n  },\n  \"exports\": {\n    \"./docs\": \"./dist/docs/index.md\",\n    \"./core\": \"./dist/core/install.sh\"\n  },\n  \"files\": [\"dist\"],\n  \"scripts\": {\n    \"build\": \"vite build\",\n    \"lint\": \"eslint .\",\n    \"check-types\": \"tsc --noEmit\",\n    \"test\": \"python -B -m unittest discover -s tests -p \\\"test_*.py\\\"\",\n    \"test:distribution\": \"node tests/distribution/test-distribution.mjs\"\n  },\n  \"devDependencies\": {\n    \"@foundry/preset-config\": \"workspace:*\",\n    \"@types/node\": \"catalog:types\",\n    \"consola\": \"catalog:shared\",\n    \"defu\": \"catalog:shared\",\n    \"moment\": \"catalog:build\",\n    \"sh-syntax\": \"catalog:\",\n    \"vite\": \"catalog:build\",\n    \"yaml\": \"catalog:shared\"\n  }\n}\ncat: .mise.toml: No such file or directory\n\n当前测试调用\nimport assert from 'node:assert/strict'\nimport { readFileSync } from 'node:fs'\nimport test from 'node:test'\nimport { parse } from 'yaml'\n\n/**\n * 从仓库的现行入口读取 Actions 配置。\n * @param {string} name 工作流文件名，不含扩展名。\n * @returns {object} 实际工作流声明。\n */\nfunction readWorkflow(name) {\n  return parse(readFileSync(new URL(`../../../../.github/workflows/${name}.yml`, import.meta.url), 'utf8'))\n}\n\n/**\n * 构造 YAML 中保留原样的 GitHub Actions 表达式。\n * @param {string} source 表达式正文。\n * @returns {string} 包含外层标记的表达式。\n */\nfunction actionsExpression(source) {\n  return `\\${{ ${source} }}`\n}\n\ntest('现有测试环境入口响应 feature/init 推送和复用调用，删除事件跳过部署', () => {\n  /**\n   * 测试环境迁移前实际承接推送和复用调用的入口。\n   */\n  const release = readWorkflow('skills-deploy-release')\n  assert.deepEqual(release.on.push.branches, ['feature/init'])\n  assert.ok(release.on.workflow_call)\n  assert.match(release.jobs.test.if, /!github\\.event\\.deleted/u)\n  assert.equal(release.jobs.test.uses, './.github/workflows/skills-test.yml')\n  assert.equal(release.jobs.deploy.needs, 'test')\n  assert.match(release.jobs.deploy.if, /needs\\.test\\.outputs\\.passed == 'true'/u)\n  assert.equal(release.jobs.deploy.uses, './.github/workflows/skills-deploy-common.yml')\n  assert.equal(release.jobs.deploy.with.target, 'release')\n})\n\ntest('构建 job 检出指定提交并在同次构建完成后上传 dist', () => {\n  /**\n   * 供新发布链复用的构建工作流及其作业。\n   */\n  const workflow = readWorkflow('skills-job-build')\n  /**\n   * 检出与制品上传在同一个作业，提交通过两层输出交接。\n   */\n  const build = workflow.jobs.build\n  /**\n   * 实际检出步骤必须采用调用方提供的提交。\n   */\n  const checkout = build.steps[0]\n  /**\n   * Artifact 保存同次构建的完整产物目录。\n   */\n  const artifact = build.steps.at(-1)\n\n  assert.deepEqual(workflow.permissions, { contents: 'read' })\n  assert.equal(workflow.on.workflow_call.inputs.sourceRevision.required, true)\n  assert.match(checkout.uses, /^actions\\/checkout@/u)\n  assert.equal(checkout.with.ref, actionsExpression('inputs.sourceRevision'))\n  assert.equal(checkout.with['persist-credentials'], false)\n  assert.equal(build.outputs.sourceRevision, actionsExpression('steps.checkout.outputs.commit'))\n  assert.equal(workflow.on.workflow_call.outputs.sourceRevision.value, actionsExpression('jobs.build.outputs.sourceRevision'))\n  assert.ok(build.steps.slice(1, -1).some(step => step.run === 'pnpm --filter @foundry/skills run build --mode release'))\n  assert.match(artifact.uses, /^actions\\/upload-artifact@/u)\n  assert.deepEqual(artifact.with, {\n    'name': 'skills-build-dist',\n    'path': 'packages/skills/dist/',\n    'if-no-files-found': 'error',\n    'include-hidden-files': true,\n  })\n})\n\ntest('定版和上传取得同次构建制品，版本记录走可复用工作流接口', () => {\n  /**\n   * 定版工作流生成一条结构化版本记录。\n   */\n  const prepare = readWorkflow('skills-job-prepare-release')\n  /**\n   * 上传直接消费构建制品与定版输出。\n   */\n  const upload = readWorkflow('skills-job-upload')\n  /**\n   * 两个工作流的首步下载同名构建制品。\n   */\n  const downloads = [prepare.jobs['prepare-release'].steps[0], upload.jobs.upload.steps[0]]\n\n  /**\n   * 逐个核对制品下载的同次范围及目标目录。\n   */\n  for (const download of downloads) {\n    assert.match(download.uses, /^actions\\/download-artifact@/u)\n    assert.deepEqual(download.with, { name: 'skills-build-dist', path: `${actionsExpression('runner.temp')}/skills-build-dist` })\n  }\n  assert.equal(prepare.jobs['prepare-release'].steps.length, 2)\n  assert.equal(prepare.jobs['prepare-release'].outputs.versionJson, actionsExpression('steps.version.outputs.versionJson'))\n  assert.equal(prepare.on.workflow_call.outputs.versionJson.value, actionsExpression('jobs.prepare-release.outputs.versionJson'))\n  assert.equal(upload.on.workflow_call.inputs.versionJson.type, 'string')\n  assert.equal(upload.on.workflow_call.inputs.versionJson.required, true)\n})\n\"\"\"在同一环回对象存储中执行现行定版、读表、组装与上传步骤。\"\"\"\n\nimport hashlib\nimport io\nimport json\nimport os\nimport subprocess\nimport tarfile\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\nfrom pathlib import Path\nfrom shutil import copytree, which\nfrom tempfile import TemporaryDirectory\nfrom threading import Thread\nfrom urllib.parse import parse_qs, urlsplit\nfrom urllib.request import urlopen\n\nROOT = Path(__file__).resolve().parents[4]\nBUCKET = \"foundry-release-fixture\"\nTABLE = \"release.json\"\nENTRY = \"install.sh\"\nDOWNLOAD_BASE = \"https://downloads.example.com/skills\"\n\n\ndef digest(body):\n    \"\"\"对照发布记录中的归档原字节摘要。\"\"\"\n    return hashlib.sha256(body).hexdigest()\n\n\ndef etag(body):\n    \"\"\"提供用于条件写入的模拟对象标识。\"\"\"\n    return f'\"{digest(body)}\"'\n\n\ndef archive_key(version):\n    \"\"\"返回该发布版本对应的固定对象键。\"\"\"\n    return f\"release/{version}/skills.tar.gz\"\n\n\nclass ObjectStore(BaseHTTPRequestHandler):\n    \"\"\"按同一桶保存对象，观察真实 AWS CLI 的请求和条件。\"\"\"\n\n    protocol_version = \"HTTP/1.1\"\n\n    def log_message(self, *_args):\n        \"\"\"只保留验收结果。\"\"\"\n\n    def reply(self, status, body=b\"\", *, token=None, xml=False):\n        \"\"\"写出带长度、对象标识及错误正文的受控响应。\"\"\"\n        self.send_response(status)\n        self.send_header(\"Content-Length\", str(len(body)))\n        self.send_header(\"Content-Type\", \"application/xml\" if xml else \"application/octet-stream\")\n        self.send_header(\"Connection\", \"close\")\n        if token is not None:\n            self.send_header(\"ETag\", token)\n        self.end_headers()\n        self.wfile.write(body)\n\n    def s3_error(self, status, code):\n        \"\"\"以 S3 错误码区分冲突、缺失和服务错误。\"\"\"\n        self.reply(status, f\"<Error><Code>{code}</Code><Message>fixture</Message></Error>\".encode(), xml=True)\n\n    def key(self):\n        \"\"\"识别当前独占测试桶内的请求。\"\"\"\n        prefix = f\"/{BUCKET}/\"\n        path = urlsplit(self.path).path\n        assert path.startswith(prefix), path\n        return path[len(prefix):]\n\n    def do_GET(self):\n        \"\"\"提供前缀查询和实际对象读取。\"\"\"\n        url = urlsplit(self.path)\n        query = parse_qs(url.query)\n        if query.get(\"list-type\") == [\"2\"]:\n            assert url.path == f\"/{BUCKET}\" and query.get(\"prefix\") == [TABLE], self.path\n            self.server.requests.append((\"LIST\", TABLE))\n            if self.server.read_error:\n                self.s3_error(403, \"AccessDenied\")\n                return\n            contents = f\"<Contents><Key>{TABLE}</Key></Contents>\" if TABLE in self.server.objects else \"\"\n            self.reply(200, (\n                '<ListBucketResult xmlns=\"http://s3.amazonaws.com/doc/2006-03-01/\">'\n                f\"<IsTruncated>false</IsTruncated>{contents}</ListBucketResult>\"\n            ).encode(), xml=True)\n            return\n\n        key = self.key()\n        self.server.requests.append((\"GET\", key))\n        body = self.server.objects.get(key)\n        if body is None:\n            self.s3_error(404, \"NoSuchKey\")\n            return\n        self.reply(200, body, token=etag(body))\n\n    def do_PUT(self):\n        \"\"\"校验必要的对象条件，成功时原样保留请求字节。\"\"\"\n        key = self.key()\n        body = self.rfile.read(int(self.headers[\"Content-Length\"]))\n        self.server.requests.append((\"PUT\", key))\n        if self.server.fail_key == key:\n            self.s3_error(503, \"ServiceUnavailable\")\n            return\n        if key == TABLE and self.server.concurrent_table is not None:\n            self.server.objects[TABLE] = self.server.concurrent_table\n            self.server.concurrent_table = None\n\n        previous = self.server.objects.get(key)\n        if key == ENTRY:\n            assert self.headers.get(\"If-Match\") is None and self.headers.get(\"If-None-Match\") is None\n        elif key != TABLE or previous is None:\n            assert self.headers.get(\"If-None-Match\") == \"*\"\n        elif self.headers.get(\"If-None-Match\") is None:\n            assert self.headers.get(\"If-Match\") is not None\n\n        required = self.headers.get(\"If-Match\")\n        if (self.headers.get(\"If-None-Match\") == \"*\" and previous is not None) or (\n            required is not None and (previous is None or required != etag(previous))\n        ):\n            self.s3_error(412, \"PreconditionFailed\")\n            return\n\n        self.server.objects[key] = body\n        self.reply(200, token=etag(body))\n\n\ndef workflow_steps():\n    \"\"\"解析 Actions 实际执行的两个可复用工作流。\"\"\"\n    return json.loads(subprocess.check_output(\n        [\n            \"node\", \"--input-type=module\", \"-e\",\n            \"\"\"\n              import { readFileSync } from 'node:fs'\n              import { parse } from 'yaml'\n              process.stdout.write(JSON.stringify(process.argv.slice(1).map(\n                file => parse(readFileSync(file, 'utf8'))\n              )))\n            \"\"\",\n            *[str(ROOT / \".github/workflows\" / name) for name in (\n                \"skills-job-prepare-release.yml\", \"skills-job-upload.yml\",\n            )],\n        ],\n        cwd=ROOT / \"packages/skills\",\n    ))\n\n\ndef fixture_artifact(directory, version, package_version):\n    \"\"\"构造真实 gzip tar 及构建接口交付的外层文件。\"\"\"\n    core = directory / \"core\"\n    core.mkdir(parents=True)\n    body = f\"本次技能内容 {package_version}\\n\".encode()\n    member = tarfile.TarInfo(\"skill/fixture/example/SKILL.md\")\n    member.size = len(body)\n    with tarfile.open(core / \"payload.gz\", \"w:gz\") as archive:\n        archive.addfile(member, io.BytesIO(body))\n    (core / ENTRY).write_text(f\"#![已省略环境变量值]\\n# 安装入口 {package_version}\\n\", encoding=\"utf8\")\n    (core / \"VERSION.JSON\").write_text(json.dumps({\n        \"packageVersion\": package_version,\n        \"releaseTimestamp\": version,\n        \"sha256\": digest((core / \"payload.gz\").read_bytes()),\n    }), encoding=\"utf8\")\n    return directory\n\n\ndef run(step, runner, values, *, cwd=None, status=0):\n    \"\"\"按 GitHub Actions 的 Bash 失败语义运行实际脚本并读取输出。\"\"\"\n    output = runner / \"GITHUB_OUTPUT\"\n    output.write_text(\"\", encoding=\"utf8\")\n    literals = {key: str(value) for key, value in step.get(\"env\", {}).items() if not isinstance(value, str) or \"${{\" not in value}\n    result = subprocess.run(\n        [\"bash\", \"--noprofile\", \"--norc\", \"-eo\", \"pipefail\", \"-c\", step[\"run\"]],\n        cwd=cwd or runner, text=True, capture_output=True, check=False, timeout=15,\n        env={\n            \"PATH\": os.environ[\"PATH\"], \"RUNNER_TEMP\": str(runner), \"GITHUB_OUTPUT\": str(output),\n            \"AWS_CONFIG_FILE\": os.devnull, \"AWS_SHARED_CREDENTIALS_FILE\": os.devnull,\n            **literals, **values,\n        },\n    )\n    assert result.returncode == status, (step[\"name\"], result.returncode, result.stdout, result.stderr)\n    return dict(line.split(\"=\", 1) for line in output.read_text(encoding=\"utf8\").splitlines())\n\n\ndef publish(prepare, upload, server, run_directory, artifact, *, status=0, read_error=False):\n    \"\"\"连接两个实际 Bash job，复用同一构建制品与步骤输出。\"\"\"\n    artifact_name = prepare[0][\"with\"][\"name\"]\n    assert upload[0][\"with\"][\"name\"] == artifact_name == \"skills-build-dist\"\n    prepare_dir, upload_dir = (run_directory / stage for stage in (\"prepare\", \"upload\"))\n    for directory in (prepare_dir, upload_dir):\n        copytree(artifact, directory / artifact_name)\n\n    prepared = run(prepare[1], prepare_dir, {\"DOWNLOAD_BASE\": DOWNLOAD_BASE}, cwd=prepare_dir / artifact_name / \"core\")\n    record = json.loads(prepared[\"versionJson\"])\npackages/skills/tests/distribution/runner-archive.test.mjs:116:test('发布构建按 payload 打包并为同次归档记录 SHA-256', (t) => {\npackages/skills/tests/distribution/runner-archive.test.mjs:172:test('发布归档沿用本次扫描结果，跳过缺配置的集合', (t) => {\npackages/skills/tests/distribution/runner-archive.test.mjs:186:test('正式技能缺少正文引用的附件时停止构建', (t) => {\npackages/skills/tests/distribution/runner-archive.test.mjs:202:test('技能源附件含链接时停止发布构建', (t) => {\npackages/skills/tests/distribution/runner-archive.test.mjs:217:test('缺少安装入口时组装步骤失败且没有上传交接路径', (t) => {\npackages/skills/tests/distribution/runner-archive.test.mjs:254:test('技能依赖必须指向参与发布的声明名且无环', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:106:test('隐匿只处理本次成功的候选并保留历史、跟踪和未完成内容', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:154:  assert.equal(result.report.skipped.length, 4)\npackages/skills/tests/distribution/hidden-contract.test.mjs:165:test('生成的隐匿脚本可在 Node 调用失败时写入规则', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:182:test('排除规则去重时区分 CRLF 与未换行的末尾回车', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:206:test('Git 索引跟踪了技能目录名本身时跳过该技能', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:223:  assert.equal(result.report?.status, 'skipped')\npackages/skills/tests/distribution/hidden-contract.test.mjs:224:  assert.equal(result.report.skipped[0].reasonCode, 'tracked')\npackages/skills/tests/distribution/hidden-contract.test.mjs:229:test('子目录和 .git 文件跳过隐匿且保留父仓库规则', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:247:    assert.equal(result.report?.status, 'skipped')\npackages/skills/tests/distribution/hidden-contract.test.mjs:252:test('技能根是外部链接时不写规则', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:265:  assert.equal(result.report?.status, 'skipped')\npackages/skills/tests/distribution/hidden-contract.test.mjs:269:test('排除文件是外部链接时报告失败且保留外部原文件', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:291:test('项目反向规则使隐匿失效时返回失败并保留实际技能', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:353:    t.skip('隔离安装入口需要 jq 和 uv')\npackages/skills/tests/distribution/hidden-contract.test.mjs:572:test('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:576:test('T011 从真实 HTTPS 安装默认与显式版本', async (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:588:    await t.test(name, async (scenario) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:610:test('T011 拒绝异常 VERSION 和归档成员且项目零写入', async (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:637:    await t.test(label, scenario => expectArchiveRejection(scenario, members ?? [version, ...installable, extra], reason, format))\npackages/skills/tests/distribution/hidden-contract.test.mjs:640:test('归档 SHA-256 不符时安装入口拒绝写入项目', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:665:test('安装入口仅在 --hidden 时隐匿本次复制的技能', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:689:test('引擎入口能从包根下的旧脚本路径执行显式隐匿', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:704:test('第二次复制失败时只隐匿先前完整复制的技能', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:734:test('同包隐匿协议未知时保留安装并继续默认挂载', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:755:test('缺引擎入口时保留技能，隐匿和挂载均需经统一入口', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:773:test('安装器直接透传引擎参数及退出码', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:799:test('安装器经真实引擎入口执行其他子插件脚本', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:815:test('安装器保留经引擎执行的子脚本失败码及已安装技能', (t) => {\npackages/skills/tests/distribution/hidden-contract.test.mjs:830:test('隐匿脚本退出 0 且缺少核验明细时保留安装并报告隐匿失败', (t) => {\npackages/skills/tests/distribution/vite-mode.test.mjs:167:test('Vite 默认及显式 mode 在同进程配置和插件中保持一致', verifyViteModes)\n\n提交与复用关系\nM  .github/workflows/skills-deploy-common.yml\nD  .github/workflows/skills-deploy-prod.yml.example\nM  .github/workflows/skills-job-prepare-release.yml\nM  .github/workflows/skills-job-upload.yml\nM  packages/skills/package.json\n.github/workflows/skills-deploy-common.yml\n.github/workflows/skills-deploy-release.yml\n.github/workflows/skills-job-build.yml\n.github/workflows/skills-job-prepare-release.yml\n.github/workflows/skills-job-test.yml\n.github/workflows/skills-job-upload.yml\n.github/workflows/skills-test.yml\n.github/workflows/skills-deploy-release.yml:23:    uses: ./.github/workflows/skills-test.yml\n.github/workflows/skills-deploy-release.yml:30:    uses: ./.github/workflows/skills-deploy-common.yml\nmise\n/home/ena/.local/share/mise/installs/pnpm/latest/pnpm\n/usr/sbin/jq\n8ddf471\n"
  }
]
~~~

<!-- foundry-event 1343fdf8e128f89495b4ae432e6131970e654d2cc751825eaec78dd280ed7ac0 -->

## 宿主命令执行

- 来源定位：字节 15520116

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat .agents/skills/document-changed-symbols/SKILL.md && sed -n '\"'\"'1,110p'\"'\"' /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/test-driven-development/writing-good-tests.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event f35ad1d9b6069cd6cd2d104019a6173cc6f26c260f98a4ab31b763865a9f815e -->

## 工具结果 `exec-5ea09590-e93b-4dad-9957-dd172a2df567`

- 来源定位：字节 15520116

<!-- prettier-ignore -->
~~~text
---
name: document-changed-symbols
description: 每次编码 agent 执行 TypeScript、JavaScript、Vue 或相关前端代码编辑时都必须使用。要求为本次新增或修改的每个函数、方法、变量、常量、ref、computed、类字段、类型别名、接口、枚举、导出符号和配置声明，在声明上方补充多行 JSDoc 注释。当用户要求补充 JSDoc 或改动符号注释时也必须使用。
destructive: false
---

# 改动符号 JSDoc 注释

## 核心规则

每次编辑 TypeScript、JavaScript、Vue 或相关前端代码时，凡是本次新增的声明，或本次修改了行为、签名、类型、初始值、业务含义的声明，都必须在声明正上方添加或保留准确的多行 JSDoc 注释。

需要覆盖的改动符号包括：

- 函数、方法、构造函数、赋值给标识符的回调函数、组合式函数、hook、事件处理函数和计算辅助函数。
- 变量、常量、ref、reactive 状态、类字段，以及新增或语义变化的解构别名。对象字面量属性、interface/type 属性、枚举成员等内部成员不单独挂注释，按下方执行流程第 5 条收拢到外层声明。
- 类型、接口、枚举、类型别名、类、模块、导出对象和 schema 定义。

不要为了满足规则去给无关的旧代码批量补注释，除非它们属于同一个被修改声明块且不补会造成风格或含义不一致。

## 执行流程

1. 编辑前，先识别这次可能会新增或修改的声明。
2. 编辑时，在每个改动声明的正上方放置多行 JSDoc 块，格式必须是：`/**` 开始，中间每行以 `*` 开头，` */` 结束。
3. JSDoc 块至少包含一句职责说明；函数、方法、回调、复杂类型或有约束的声明，应按需添加 `@param`、`@returns`、`@template`、`@property`、`@throws` 等标签。
4. 不要使用单行 `/** ... */`、普通 `//`、普通 `/* ... */`、Python docstring、Go 导出注释等格式替代 JSDoc。
5. **不在声明内部写注释**：对象字面量、interface/type 的属性、枚举成员、泛型参数等声明内部（如属性上方）不放 JSDoc；属性语义收拢到外层声明（接口、类型别名、常量、函数）的 JSDoc 块里统一描述。JSDoc 只挂在外层声明正上方。
6. 注释要简短、事实准确，说明符号的职责、含义或约束，不要写“这是新增/修改的函数”。
7. 完成编辑后检查 diff，确认每个改动声明上方都有准确的多行 JSDoc 注释。
8. 使用中文写注释

## 注释质量

优先描述意图、约束或业务含义。

推荐：

```ts
/**
 * 将承运商对账原始行转换为表格可渲染的数据。
 *
 * @returns 标准化后的对账行集合。
 */
const reconciliationRows = computed(() => normalizeRows(rawRows.value))

/**
 * 提交选中的订单发起仓库取消流程。
 *
 * @param orderIds 需要取消的订单 ID 列表。
 * @returns 取消流程提交完成后的 Promise。
 */
function submitWarehouseCancel(orderIds: string[]) {
  // ...
  return Promise.resolve()
}
```

避免：

```ts
/** submitWarehouseCancel 函数。 */
function submitWarehouseCancel() {}

// 提交选中的订单发起仓库取消流程。
function submitWarehouseCancel() {}

/** 新变量。 */
const value = 1
```

## 边界情况

- 如果匿名内联回调无法自然放置直接注释，且该回调有独立业务含义，优先提取为带多行 JSDoc 注释的命名常量。
- 如果声明已经有准确的多行 JSDoc 注释，只在本次改动导致注释过期时更新它。
- 即使项目平时不给简单局部变量写 JSDoc 注释，只要用户明确要求本次改动的变量要有注释，就按本技能执行。
- 不要用单行 JSDoc 或普通行注释凑数；格式不符合多行 JSDoc 时视为未完成。
- 对生成文件、压缩文件、lockfile、snapshot 或机器维护的产物，不主动添加手写 JSDoc 注释，除非用户明确要求修改这些文件并补注释。

## 验证清单

结束前检查最终 diff，并确认：

- 每个新增声明的正上方都有多行 JSDoc 注释。
- 每个修改了行为、签名、类型、初始值或业务含义的声明，都有或保留了准确的多行 JSDoc 注释。
- 注释简洁、有用，并符合附近代码的语言和风格。
- 改动声明的内部（对象字面量、interface/type 属性、枚举成员、泛型参数上方）没有新增 JSDoc 或行注释，属性语义已收拢到外层声明的 JSDoc 块。
- 没有对无关旧代码做大范围注释补充或格式扰动。

测试词和触发示例见 [test-prompts.md](references/test-prompts.md)。
# Writing Good Tests

**Load this reference when:** writing or changing tests, adding mocks, or
adding cleanup/helper methods for tests.

## Overview

A test exists to catch a specific break. Two principles govern everything
here:

```
1. Every test names the break it catches
2. Every test exercises the real thing
```

Strict TDD produces both naturally: a test written first and watched
failing against real code has already proven it can fail, and only earns
a mock when the real dependency proves slow or external.

## Principle 1: Name the Break

Before writing the test body, answer: **what production change should
make this test fail &#8212; and is that change a bug or a decision?** A test
earns its place by catching a wrong branch, missing side effect, wrong
argument, boundary case, or broken contract.

**Derive expectations independently.** Use literals and hand-checked
fixtures; table-driven tests with literal `want` values are the preferred
shape. An expectation computed by the code under test &#8212; or its helpers &#8212;
passes no matter what that code does:

```typescript
// ❌ Mirror assertion: the same builder computes both sides &#8212; always true
const expected = buildSearchQuery({ tag: 'urgent' });
expect(buildSearchQuery({ tag: 'urgent' })).toBe(expected);

// ✅ Hand-derived literal
expect(buildSearchQuery({ tag: 'urgent' })).toBe('tag:"urgent"');
```

**No change detectors.** If only intentional decisions can fail a test &#8212;
a constant's value, exact message wording, private structure &#8212; it fires
on redesign and sleeps through bugs. Test the behavior that depends on
the decision: not `expect(MAX_RETRIES).toBe(5)` but "a failing call is
retried 5 times and the 6th attempt never happens."

**Behavior, not text.** Asserting that a script, skill, or config
contains an exact line proves only that the source is the source. Run
scripts against controlled inputs and assert outputs, side effects, or
exit codes. Documents that instruct agents are tested by the consuming
agent's behavior (superpowers:writing-skills); prose for humans earns no
test at all.

**Your code, not the framework.** Test the contract your code makes at
its boundaries &#8212; the route you register, the query you emit, the payload
you produce. Upstream mechanics are their maintainers' tests to write
(the classic: asserting your router invokes a registered handler &#8212; that
is the framework's test, not yours). When upstream behavior genuinely
surprised you, write one narrow characterization test naming the
assumption. The same boundary applies inside your code: constructors,
getters, constants, and trivial forwarding earn tests only when they
validate, normalize, default, derive, enforce, or cause side effects &#8212;
otherwise assert the first consumer-visible result that depends on them.

### Gate Function

```
BEFORE writing the test body:
  Name the production change that would make this test fail.

  Cannot name one            → redesign around an observable behavior
  "The source text changed"  → run the artifact and assert its effects
  Only intentional decisions → change detector; test the behavior
                               that depends on the decision

  Confirm the expected value is derived without the code under test.
  IF it reuses the code's logic or helpers:
    Replace it with a literal or hand-checked fixture
```

## Principle 2: Exercise the Real Thing

**The mock earns no assertions.** A mock assertion passes when the mock
is present and fails when it is absent &#8212; it says nothing about the
component. Assert the real component's behavior; if the mock is what you
are checking, unmock it or delete the assertion.

```typescript
// ✅ Real behavior
expect(screen.getByRole('navigation')).toBeInTheDocument();

// ❌ Mock existence
expect(screen.getByTestId('sidebar-mock')).toBeInTheDocument();
```

**your human partner's correction:** "Are we testing the behavior of a
mock?"

**Mock at the right level.** Learn every side effect of the real method
before replacing it; mock the slow or external operation and keep what
the test depends on real. When unsure, run the test against the real
implementation first and observe what actually needs to happen.

```typescript
// ❌ The mock swallows the config write that duplicate detection reads
vi.mock('ToolCatalog', () => ({
  discoverAndCacheTools: vi.fn().mockResolvedValue(undefined)
}));

// ✅ Mock only the slow server startup; the config write stays real

~~~

<!-- foundry-detail-source LS0tCm5hbWU6IGRvY3VtZW50LWNoYW5nZWQtc3ltYm9scwpkZXNjcmlwdGlvbjog5q-P5qyh57yW56CBIGFnZW50IOaJp-ihjCBUeXBlU2NyaXB044CBSmF2YVNjcmlwdOOAgVZ1ZSDmiJbnm7jlhbPliY3nq6_ku6PnoIHnvJbovpHml7bpg73lv4Xpobvkvb_nlKjjgILopoHmsYLkuLrmnKzmrKHmlrDlop7miJbkv67mlLnnmoTmr4_kuKrlh73mlbDjgIHmlrnms5XjgIHlj5jph4_jgIHluLjph4_jgIFyZWbjgIFjb21wdXRlZOOAgeexu-Wtl-auteOAgeexu-Wei-WIq-WQjeOAgeaOpeWPo-OAgeaemuS4vuOAgeWvvOWHuuespuWPt-WSjOmFjee9ruWjsOaYju-8jOWcqOWjsOaYjuS4iuaWueihpeWFheWkmuihjCBKU0RvYyDms6jph4rjgILlvZPnlKjmiLfopoHmsYLooaXlhYUgSlNEb2Mg5oiW5pS55Yqo56ym5Y-35rOo6YeK5pe25Lmf5b-F6aG75L2_55So44CCCmRlc3RydWN0aXZlOiBmYWxzZQotLS0KCiMg5pS55Yqo56ym5Y-3IEpTRG9jIOazqOmHigoKIyMg5qC45b-D6KeE5YiZCgrmr4_mrKHnvJbovpEgVHlwZVNjcmlwdOOAgUphdmFTY3JpcHTjgIFWdWUg5oiW55u45YWz5YmN56uv5Luj56CB5pe277yM5Yeh5piv5pys5qyh5paw5aKe55qE5aOw5piO77yM5oiW5pys5qyh5L-u5pS55LqG6KGM5Li644CB562-5ZCN44CB57G75Z6L44CB5Yid5aeL5YC844CB5Lia5Yqh5ZCr5LmJ55qE5aOw5piO77yM6YO95b-F6aG75Zyo5aOw5piO5q2j5LiK5pa55re75Yqg5oiW5L-d55WZ5YeG56Gu55qE5aSa6KGMIEpTRG9jIOazqOmHiuOAggoK6ZyA6KaB6KaG55uW55qE5pS55Yqo56ym5Y-35YyF5ous77yaCgotIOWHveaVsOOAgeaWueazleOAgeaehOmAoOWHveaVsOOAgei1i-WAvOe7meagh-ivhuespueahOWbnuiwg-WHveaVsOOAgee7hOWQiOW8j-WHveaVsOOAgWhvb2vjgIHkuovku7blpITnkIblh73mlbDlkozorqHnrpfovoXliqnlh73mlbDjgIIKLSDlj5jph4_jgIHluLjph4_jgIFyZWbjgIFyZWFjdGl2ZSDnirbmgIHjgIHnsbvlrZfmrrXvvIzku6Xlj4rmlrDlop7miJbor63kuYnlj5jljJbnmoTop6PmnoTliKvlkI3jgILlr7nosaHlrZfpnaLph4_lsZ7mgKfjgIFpbnRlcmZhY2UvdHlwZSDlsZ7mgKfjgIHmnprkuL7miJDlkZjnrYnlhoXpg6jmiJDlkZjkuI3ljZXni6zmjILms6jph4rvvIzmjInkuIvmlrnmiafooYzmtYHnqIvnrKwgNSDmnaHmlLbmi6LliLDlpJblsYLlo7DmmI7jgIIKLSDnsbvlnovjgIHmjqXlj6PjgIHmnprkuL7jgIHnsbvlnovliKvlkI3jgIHnsbvjgIHmqKHlnZfjgIHlr7zlh7rlr7nosaHlkowgc2NoZW1hIOWumuS5ieOAggoK5LiN6KaB5Li65LqG5ruh6Laz6KeE5YiZ5Y6757uZ5peg5YWz55qE5pen5Luj56CB5om56YeP6KGl5rOo6YeK77yM6Zmk6Z2e5a6D5Lus5bGe5LqO5ZCM5LiA5Liq6KKr5L-u5pS55aOw5piO5Z2X5LiU5LiN6KGl5Lya6YCg5oiQ6aOO5qC85oiW5ZCr5LmJ5LiN5LiA6Ie044CCCgojIyDmiafooYzmtYHnqIsKCjEuIOe8lui-keWJje-8jOWFiOivhuWIq-i_measoeWPr-iDveS8muaWsOWinuaIluS_ruaUueeahOWjsOaYjuOAggoyLiDnvJbovpHml7bvvIzlnKjmr4_kuKrmlLnliqjlo7DmmI7nmoTmraPkuIrmlrnmlL7nva7lpJrooYwgSlNEb2Mg5Z2X77yM5qC85byP5b-F6aG75piv77yaYC8qKmAg5byA5aeL77yM5Lit6Ze05q-P6KGM5LulIGAqYCDlvIDlpLTvvIxgICovYCDnu5PmnZ_jgIIKMy4gSlNEb2Mg5Z2X6Iez5bCR5YyF5ZCr5LiA5Y-l6IGM6LSj6K-05piO77yb5Ye95pWw44CB5pa55rOV44CB5Zue6LCD44CB5aSN5p2C57G75Z6L5oiW5pyJ57qm5p2f55qE5aOw5piO77yM5bqU5oyJ6ZyA5re75YqgIGBAcGFyYW1g44CBYEByZXR1cm5zYOOAgWBAdGVtcGxhdGVg44CBYEBwcm9wZXJ0eWDjgIFgQHRocm93c2Ag562J5qCH562-44CCCjQuIOS4jeimgeS9v-eUqOWNleihjCBgLyoqIC4uLiAqL2DjgIHmma7pgJogYC8vYOOAgeaZrumAmiBgLyogLi4uICovYOOAgVB5dGhvbiBkb2NzdHJpbmfjgIFHbyDlr7zlh7rms6jph4rnrYnmoLzlvI_mm7_ku6MgSlNEb2PjgIIKNS4gKirkuI3lnKjlo7DmmI7lhoXpg6jlhpnms6jph4oqKu-8muWvueixoeWtl-mdoumHj-OAgWludGVyZmFjZS90eXBlIOeahOWxnuaAp-OAgeaemuS4vuaIkOWRmOOAgeazm-Wei-WPguaVsOetieWjsOaYjuWGhemDqO-8iOWmguWxnuaAp-S4iuaWue-8ieS4jeaUviBKU0RvY--8m-WxnuaAp-ivreS5ieaUtuaLouWIsOWkluWxguWjsOaYju-8iOaOpeWPo-OAgeexu-Wei-WIq-WQjeOAgeW4uOmHj-OAgeWHveaVsO-8ieeahCBKU0RvYyDlnZfph4znu5_kuIDmj4_ov7DjgIJKU0RvYyDlj6rmjILlnKjlpJblsYLlo7DmmI7mraPkuIrmlrnjgIIKNi4g5rOo6YeK6KaB566A55-t44CB5LqL5a6e5YeG56Gu77yM6K-05piO56ym5Y-355qE6IGM6LSj44CB5ZCr5LmJ5oiW57qm5p2f77yM5LiN6KaB5YaZ4oCc6L-Z5piv5paw5aKeL-S_ruaUueeahOWHveaVsOKAneOAggo3LiDlrozmiJDnvJbovpHlkI7mo4Dmn6UgZGlmZu-8jOehruiupOavj-S4quaUueWKqOWjsOaYjuS4iuaWuemDveacieWHhuehrueahOWkmuihjCBKU0RvYyDms6jph4rjgIIKOC4g5L2_55So5Lit5paH5YaZ5rOo6YeKCgojIyDms6jph4rotKjph48KCuS8mOWFiOaPj-i_sOaEj-WbvuOAgee6puadn-aIluS4muWKoeWQq-S5ieOAggoK5o6o6I2Q77yaCgpgYGB0cwovKioKICog5bCG5om_6L-Q5ZWG5a-56LSm5Y6f5aeL6KGM6L2s5o2i5Li66KGo5qC85Y-v5riy5p-T55qE5pWw5o2u44CCCiAqCiAqIEByZXR1cm5zIOagh-WHhuWMluWQjueahOWvuei0puihjOmbhuWQiOOAggogKi8KY29uc3QgcmVjb25jaWxpYXRpb25Sb3dzID0gY29tcHV0ZWQoKCkgPT4gbm9ybWFsaXplUm93cyhyYXdSb3dzLnZhbHVlKSkKCi8qKgogKiDmj5DkuqTpgInkuK3nmoTorqLljZXlj5Hotbfku5PlupPlj5bmtojmtYHnqIvjgIIKICoKICogQHBhcmFtIG9yZGVySWRzIOmcgOimgeWPlua2iOeahOiuouWNlSBJRCDliJfooajjgIIKICogQHJldHVybnMg5Y-W5raI5rWB56iL5o-Q5Lqk5a6M5oiQ5ZCO55qEIFByb21pc2XjgIIKICovCmZ1bmN0aW9uIHN1Ym1pdFdhcmVob3VzZUNhbmNlbChvcmRlcklkczogc3RyaW5nW10pIHsKICAvLyAuLi4KICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKCkKfQpgYGAKCumBv-WFje-8mgoKYGBgdHMKLyoqIHN1Ym1pdFdhcmVob3VzZUNhbmNlbCDlh73mlbDjgIIgKi8KZnVuY3Rpb24gc3VibWl0V2FyZWhvdXNlQ2FuY2VsKCkge30KCi8vIOaPkOS6pOmAieS4reeahOiuouWNleWPkei1t-S7k-W6k-WPlua2iOa1geeoi-OAggpmdW5jdGlvbiBzdWJtaXRXYXJlaG91c2VDYW5jZWwoKSB7fQoKLyoqIOaWsOWPmOmHj-OAgiAqLwpjb25zdCB2YWx1ZSA9IDEKYGBgCgojIyDovrnnlYzmg4XlhrUKCi0g5aaC5p6c5Yy_5ZCN5YaF6IGU5Zue6LCD5peg5rOV6Ieq54S25pS-572u55u05o6l5rOo6YeK77yM5LiU6K-l5Zue6LCD5pyJ54us56uL5Lia5Yqh5ZCr5LmJ77yM5LyY5YWI5o-Q5Y-W5Li65bim5aSa6KGMIEpTRG9jIOazqOmHiueahOWRveWQjeW4uOmHj-OAggotIOWmguaenOWjsOaYjuW3sue7j-acieWHhuehrueahOWkmuihjCBKU0RvYyDms6jph4rvvIzlj6rlnKjmnKzmrKHmlLnliqjlr7zoh7Tms6jph4rov4fmnJ_ml7bmm7TmlrDlroPjgIIKLSDljbPkvb_pobnnm67lubPml7bkuI3nu5nnroDljZXlsYDpg6jlj5jph4_lhpkgSlNEb2Mg5rOo6YeK77yM5Y-q6KaB55So5oi35piO56Gu6KaB5rGC5pys5qyh5pS55Yqo55qE5Y-Y6YeP6KaB5pyJ5rOo6YeK77yM5bCx5oyJ5pys5oqA6IO95omn6KGM44CCCi0g5LiN6KaB55So5Y2V6KGMIEpTRG9jIOaIluaZrumAmuihjOazqOmHiuWHkeaVsO-8m-agvOW8j-S4jeespuWQiOWkmuihjCBKU0RvYyDml7bop4bkuLrmnKrlrozmiJDjgIIKLSDlr7nnlJ_miJDmlofku7bjgIHljovnvKnmlofku7bjgIFsb2NrZmlsZeOAgXNuYXBzaG90IOaIluacuuWZqOe7tOaKpOeahOS6p-eJqe-8jOS4jeS4u-WKqOa3u-WKoOaJi-WGmSBKU0RvYyDms6jph4rvvIzpmaTpnZ7nlKjmiLfmmI7noa7opoHmsYLkv67mlLnov5nkupvmlofku7blubbooaXms6jph4rjgIIKCiMjIOmqjOivgea4heWNlQoK57uT5p2f5YmN5qOA5p-l5pyA57uIIGRpZmbvvIzlubbnoa7orqTvvJoKCi0g5q-P5Liq5paw5aKe5aOw5piO55qE5q2j5LiK5pa56YO95pyJ5aSa6KGMIEpTRG9jIOazqOmHiuOAggotIOavj-S4quS_ruaUueS6huihjOS4uuOAgeetvuWQjeOAgeexu-Wei-OAgeWIneWni-WAvOaIluS4muWKoeWQq-S5ieeahOWjsOaYju-8jOmDveacieaIluS_neeVmeS6huWHhuehrueahOWkmuihjCBKU0RvYyDms6jph4rjgIIKLSDms6jph4rnroDmtIHjgIHmnInnlKjvvIzlubbnrKblkIjpmYTov5Hku6PnoIHnmoTor63oqIDlkozpo47moLzjgIIKLSDmlLnliqjlo7DmmI7nmoTlhoXpg6jvvIjlr7nosaHlrZfpnaLph4_jgIFpbnRlcmZhY2UvdHlwZSDlsZ7mgKfjgIHmnprkuL7miJDlkZjjgIHms5vlnovlj4LmlbDkuIrmlrnvvInmsqHmnInmlrDlop4gSlNEb2Mg5oiW6KGM5rOo6YeK77yM5bGe5oCn6K-t5LmJ5bey5pS25oui5Yiw5aSW5bGC5aOw5piO55qEIEpTRG9jIOWdl-OAggotIOayoeacieWvueaXoOWFs-aXp-S7o-eggeWBmuWkp-iMg-WbtOazqOmHiuihpeWFheaIluagvOW8j-aJsOWKqOOAggoK5rWL6K-V6K-N5ZKM6Kem5Y-R56S65L6L6KeBIFt0ZXN0LXByb21wdHMubWRdKHJlZmVyZW5jZXMvdGVzdC1wcm9tcHRzLm1kKeOAggojIFdyaXRpbmcgR29vZCBUZXN0cwoKKipMb2FkIHRoaXMgcmVmZXJlbmNlIHdoZW46Kiogd3JpdGluZyBvciBjaGFuZ2luZyB0ZXN0cywgYWRkaW5nIG1vY2tzLCBvcgphZGRpbmcgY2xlYW51cC9oZWxwZXIgbWV0aG9kcyBmb3IgdGVzdHMuCgojIyBPdmVydmlldwoKQSB0ZXN0IGV4aXN0cyB0byBjYXRjaCBhIHNwZWNpZmljIGJyZWFrLiBUd28gcHJpbmNpcGxlcyBnb3Zlcm4gZXZlcnl0aGluZwpoZXJlOgoKYGBgCjEuIEV2ZXJ5IHRlc3QgbmFtZXMgdGhlIGJyZWFrIGl0IGNhdGNoZXMKMi4gRXZlcnkgdGVzdCBleGVyY2lzZXMgdGhlIHJlYWwgdGhpbmcKYGBgCgpTdHJpY3QgVEREIHByb2R1Y2VzIGJvdGggbmF0dXJhbGx5OiBhIHRlc3Qgd3JpdHRlbiBmaXJzdCBhbmQgd2F0Y2hlZApmYWlsaW5nIGFnYWluc3QgcmVhbCBjb2RlIGhhcyBhbHJlYWR5IHByb3ZlbiBpdCBjYW4gZmFpbCwgYW5kIG9ubHkgZWFybnMKYSBtb2NrIHdoZW4gdGhlIHJlYWwgZGVwZW5kZW5jeSBwcm92ZXMgc2xvdyBvciBleHRlcm5hbC4KCiMjIFByaW5jaXBsZSAxOiBOYW1lIHRoZSBCcmVhawoKQmVmb3JlIHdyaXRpbmcgdGhlIHRlc3QgYm9keSwgYW5zd2VyOiAqKndoYXQgcHJvZHVjdGlvbiBjaGFuZ2Ugc2hvdWxkCm1ha2UgdGhpcyB0ZXN0IGZhaWwg4oCUIGFuZCBpcyB0aGF0IGNoYW5nZSBhIGJ1ZyBvciBhIGRlY2lzaW9uPyoqIEEgdGVzdAplYXJucyBpdHMgcGxhY2UgYnkgY2F0Y2hpbmcgYSB3cm9uZyBicmFuY2gsIG1pc3Npbmcgc2lkZSBlZmZlY3QsIHdyb25nCmFyZ3VtZW50LCBib3VuZGFyeSBjYXNlLCBvciBicm9rZW4gY29udHJhY3QuCgoqKkRlcml2ZSBleHBlY3RhdGlvbnMgaW5kZXBlbmRlbnRseS4qKiBVc2UgbGl0ZXJhbHMgYW5kIGhhbmQtY2hlY2tlZApmaXh0dXJlczsgdGFibGUtZHJpdmVuIHRlc3RzIHdpdGggbGl0ZXJhbCBgd2FudGAgdmFsdWVzIGFyZSB0aGUgcHJlZmVycmVkCnNoYXBlLiBBbiBleHBlY3RhdGlvbiBjb21wdXRlZCBieSB0aGUgY29kZSB1bmRlciB0ZXN0IOKAlCBvciBpdHMgaGVscGVycyDigJQKcGFzc2VzIG5vIG1hdHRlciB3aGF0IHRoYXQgY29kZSBkb2VzOgoKYGBgdHlwZXNjcmlwdAovLyDinYwgTWlycm9yIGFzc2VydGlvbjogdGhlIHNhbWUgYnVpbGRlciBjb21wdXRlcyBib3RoIHNpZGVzIOKAlCBhbHdheXMgdHJ1ZQpjb25zdCBleHBlY3RlZCA9IGJ1aWxkU2VhcmNoUXVlcnkoeyB0YWc6ICd1cmdlbnQnIH0pOwpleHBlY3QoYnVpbGRTZWFyY2hRdWVyeSh7IHRhZzogJ3VyZ2VudCcgfSkpLnRvQmUoZXhwZWN0ZWQpOwoKLy8g4pyFIEhhbmQtZGVyaXZlZCBsaXRlcmFsCmV4cGVjdChidWlsZFNlYXJjaFF1ZXJ5KHsgdGFnOiAndXJnZW50JyB9KSkudG9CZSgndGFnOiJ1cmdlbnQiJyk7CmBgYAoKKipObyBjaGFuZ2UgZGV0ZWN0b3JzLioqIElmIG9ubHkgaW50ZW50aW9uYWwgZGVjaXNpb25zIGNhbiBmYWlsIGEgdGVzdCDigJQKYSBjb25zdGFudCdzIHZhbHVlLCBleGFjdCBtZXNzYWdlIHdvcmRpbmcsIHByaXZhdGUgc3RydWN0dXJlIOKAlCBpdCBmaXJlcwpvbiByZWRlc2lnbiBhbmQgc2xlZXBzIHRocm91Z2ggYnVncy4gVGVzdCB0aGUgYmVoYXZpb3IgdGhhdCBkZXBlbmRzIG9uCnRoZSBkZWNpc2lvbjogbm90IGBleHBlY3QoTUFYX1JFVFJJRVMpLnRvQmUoNSlgIGJ1dCAiYSBmYWlsaW5nIGNhbGwgaXMKcmV0cmllZCA1IHRpbWVzIGFuZCB0aGUgNnRoIGF0dGVtcHQgbmV2ZXIgaGFwcGVucy4iCgoqKkJlaGF2aW9yLCBub3QgdGV4dC4qKiBBc3NlcnRpbmcgdGhhdCBhIHNjcmlwdCwgc2tpbGwsIG9yIGNvbmZpZwpjb250YWlucyBhbiBleGFjdCBsaW5lIHByb3ZlcyBvbmx5IHRoYXQgdGhlIHNvdXJjZSBpcyB0aGUgc291cmNlLiBSdW4Kc2NyaXB0cyBhZ2FpbnN0IGNvbnRyb2xsZWQgaW5wdXRzIGFuZCBhc3NlcnQgb3V0cHV0cywgc2lkZSBlZmZlY3RzLCBvcgpleGl0IGNvZGVzLiBEb2N1bWVudHMgdGhhdCBpbnN0cnVjdCBhZ2VudHMgYXJlIHRlc3RlZCBieSB0aGUgY29uc3VtaW5nCmFnZW50J3MgYmVoYXZpb3IgKHN1cGVycG93ZXJzOndyaXRpbmctc2tpbGxzKTsgcHJvc2UgZm9yIGh1bWFucyBlYXJucyBubwp0ZXN0IGF0IGFsbC4KCioqWW91ciBjb2RlLCBub3QgdGhlIGZyYW1ld29yay4qKiBUZXN0IHRoZSBjb250cmFjdCB5b3VyIGNvZGUgbWFrZXMgYXQKaXRzIGJvdW5kYXJpZXMg4oCUIHRoZSByb3V0ZSB5b3UgcmVnaXN0ZXIsIHRoZSBxdWVyeSB5b3UgZW1pdCwgdGhlIHBheWxvYWQKeW91IHByb2R1Y2UuIFVwc3RyZWFtIG1lY2hhbmljcyBhcmUgdGhlaXIgbWFpbnRhaW5lcnMnIHRlc3RzIHRvIHdyaXRlCih0aGUgY2xhc3NpYzogYXNzZXJ0aW5nIHlvdXIgcm91dGVyIGludm9rZXMgYSByZWdpc3RlcmVkIGhhbmRsZXIg4oCUIHRoYXQKaXMgdGhlIGZyYW1ld29yaydzIHRlc3QsIG5vdCB5b3VycykuIFdoZW4gdXBzdHJlYW0gYmVoYXZpb3IgZ2VudWluZWx5CnN1cnByaXNlZCB5b3UsIHdyaXRlIG9uZSBuYXJyb3cgY2hhcmFjdGVyaXphdGlvbiB0ZXN0IG5hbWluZyB0aGUKYXNzdW1wdGlvbi4gVGhlIHNhbWUgYm91bmRhcnkgYXBwbGllcyBpbnNpZGUgeW91ciBjb2RlOiBjb25zdHJ1Y3RvcnMsCmdldHRlcnMsIGNvbnN0YW50cywgYW5kIHRyaXZpYWwgZm9yd2FyZGluZyBlYXJuIHRlc3RzIG9ubHkgd2hlbiB0aGV5CnZhbGlkYXRlLCBub3JtYWxpemUsIGRlZmF1bHQsIGRlcml2ZSwgZW5mb3JjZSwgb3IgY2F1c2Ugc2lkZSBlZmZlY3RzIOKAlApvdGhlcndpc2UgYXNzZXJ0IHRoZSBmaXJzdCBjb25zdW1lci12aXNpYmxlIHJlc3VsdCB0aGF0IGRlcGVuZHMgb24gdGhlbS4KCiMjIyBHYXRlIEZ1bmN0aW9uCgpgYGAKQkVGT1JFIHdyaXRpbmcgdGhlIHRlc3QgYm9keToKICBOYW1lIHRoZSBwcm9kdWN0aW9uIGNoYW5nZSB0aGF0IHdvdWxkIG1ha2UgdGhpcyB0ZXN0IGZhaWwuCgogIENhbm5vdCBuYW1lIG9uZSAgICAgICAgICAgIOKGkiByZWRlc2lnbiBhcm91bmQgYW4gb2JzZXJ2YWJsZSBiZWhhdmlvcgogICJUaGUgc291cmNlIHRleHQgY2hhbmdlZCIgIOKGkiBydW4gdGhlIGFydGlmYWN0IGFuZCBhc3NlcnQgaXRzIGVmZmVjdHMKICBPbmx5IGludGVudGlvbmFsIGRlY2lzaW9ucyDihpIgY2hhbmdlIGRldGVjdG9yOyB0ZXN0IHRoZSBiZWhhdmlvcgogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhhdCBkZXBlbmRzIG9uIHRoZSBkZWNpc2lvbgoKICBDb25maXJtIHRoZSBleHBlY3RlZCB2YWx1ZSBpcyBkZXJpdmVkIHdpdGhvdXQgdGhlIGNvZGUgdW5kZXIgdGVzdC4KICBJRiBpdCByZXVzZXMgdGhlIGNvZGUncyBsb2dpYyBvciBoZWxwZXJzOgogICAgUmVwbGFjZSBpdCB3aXRoIGEgbGl0ZXJhbCBvciBoYW5kLWNoZWNrZWQgZml4dHVyZQpgYGAKCiMjIFByaW5jaXBsZSAyOiBFeGVyY2lzZSB0aGUgUmVhbCBUaGluZwoKKipUaGUgbW9jayBlYXJucyBubyBhc3NlcnRpb25zLioqIEEgbW9jayBhc3NlcnRpb24gcGFzc2VzIHdoZW4gdGhlIG1vY2sKaXMgcHJlc2VudCBhbmQgZmFpbHMgd2hlbiBpdCBpcyBhYnNlbnQg4oCUIGl0IHNheXMgbm90aGluZyBhYm91dCB0aGUKY29tcG9uZW50LiBBc3NlcnQgdGhlIHJlYWwgY29tcG9uZW50J3MgYmVoYXZpb3I7IGlmIHRoZSBtb2NrIGlzIHdoYXQgeW91CmFyZSBjaGVja2luZywgdW5tb2NrIGl0IG9yIGRlbGV0ZSB0aGUgYXNzZXJ0aW9uLgoKYGBgdHlwZXNjcmlwdAovLyDinIUgUmVhbCBiZWhhdmlvcgpleHBlY3Qoc2NyZWVuLmdldEJ5Um9sZSgnbmF2aWdhdGlvbicpKS50b0JlSW5UaGVEb2N1bWVudCgpOwoKLy8g4p2MIE1vY2sgZXhpc3RlbmNlCmV4cGVjdChzY3JlZW4uZ2V0QnlUZXN0SWQoJ3NpZGViYXItbW9jaycpKS50b0JlSW5UaGVEb2N1bWVudCgpOwpgYGAKCioqeW91ciBodW1hbiBwYXJ0bmVyJ3MgY29ycmVjdGlvbjoqKiAiQXJlIHdlIHRlc3RpbmcgdGhlIGJlaGF2aW9yIG9mIGEKbW9jaz8iCgoqKk1vY2sgYXQgdGhlIHJpZ2h0IGxldmVsLioqIExlYXJuIGV2ZXJ5IHNpZGUgZWZmZWN0IG9mIHRoZSByZWFsIG1ldGhvZApiZWZvcmUgcmVwbGFjaW5nIGl0OyBtb2NrIHRoZSBzbG93IG9yIGV4dGVybmFsIG9wZXJhdGlvbiBhbmQga2VlcCB3aGF0CnRoZSB0ZXN0IGRlcGVuZHMgb24gcmVhbC4gV2hlbiB1bnN1cmUsIHJ1biB0aGUgdGVzdCBhZ2FpbnN0IHRoZSByZWFsCmltcGxlbWVudGF0aW9uIGZpcnN0IGFuZCBvYnNlcnZlIHdoYXQgYWN0dWFsbHkgbmVlZHMgdG8gaGFwcGVuLgoKYGBgdHlwZXNjcmlwdAovLyDinYwgVGhlIG1vY2sgc3dhbGxvd3MgdGhlIGNvbmZpZyB3cml0ZSB0aGF0IGR1cGxpY2F0ZSBkZXRlY3Rpb24gcmVhZHMKdmkubW9jaygnVG9vbENhdGFsb2cnLCAoKSA9PiAoewogIGRpc2NvdmVyQW5kQ2FjaGVUb29sczogdmkuZm4oKS5tb2NrUmVzb2x2ZWRWYWx1ZSh1bmRlZmluZWQpCn0pKTsKCi8vIOKchSBNb2NrIG9ubHkgdGhlIHNsb3cgc2VydmVyIHN0YXJ0dXA7IHRoZSBjb25maWcgd3JpdGUgc3RheXMgcmVhbAoK -->

<!-- foundry-event 06a0f0526a75d6c496f76a63c42566033a69103b24dd38545d8aeabf30526e12 -->

## 宿主命令执行

- 来源定位：字节 15530776

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git ls-files '\"'\"'*mise*'\"'\"' '\"'\"'*pnpm-lock*'\"'\"' pnpm-workspace.yaml '\"'\"'.npmrc'\"'\"' && rg -n '\"'\"'lockfile|minimumReleaseAge|onlyBuiltDependencies|managePackageManagerVersions|verifyDepsBeforeRun'\"'\"' .gitignore .npmrc pnpm-workspace.yaml package.json 2>/dev/null && cat mise.toml && git status --porcelain=v1 -uno -- .github/workflows && node --version && pnpm --version'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 2,
  "status": "failed"
}
~~~

<!-- foundry-event e91bd3c08cb2066cad69f98e46d12adf01a63507c976a33ae8580a45881e3130 -->

## 工具结果 `exec-dab219b7-cb75-439e-a6cd-59d2c9472c79`

- 来源定位：字节 15530776

<!-- prettier-ignore -->
~~~text
mise.toml
pnpm-workspace.yaml
pnpm-workspace.yaml:1:minimumReleaseAgeExcludePrune: true

~~~

<!-- foundry-event c7b7f13ce67078d5beac686dc46b1093de4dba5a615f212321d31b3f62fb9f27 -->

## 宿主命令执行

- 来源定位：字节 15532202

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'sed -n '\"'\"'1,109p'\"'\"' specs/skills/003-skills-release-pipeline/quickstart.md && sed -n '\"'\"'1,100p'\"'\"' specs/skills/003-skills-release-pipeline/implementation/T012.md && sed -n '\"'\"'1,45p'\"'\"' specs/skills/003-skills-release-pipeline/analysis/build-plugin-review.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 5d3c00f4929a4175a757394997e37df5ceefa6bad1ede084b3d592d0526062f5 -->

## 工具结果 `exec-a62e72ae-cbd0-42b2-b23a-a323d4c41b5e`

- 来源定位：字节 15532202

<!-- prettier-ignore -->
~~~text
# 验收指南：主线技能按环境构建与发布

在功能实现后按以下步骤复验，独立保存门禁、S3 回读和公网安装结果。当前规划继承已核对的基线，尚无新功能部署结果。 [范围与现状](spec.md) · [数据模型](data-model.md)

首轮交付四个 job 文件及各自的基础逻辑，运行验收随各文件的业务 step 实施。四个 job 完成后再设计测试环境流水线，核对同次制品交接、排队和放行结果。 [规格澄清](spec.md#session-2026-11-30)

## 1. 本地工具和基线

以待验证的明确提交建立干净工作区。安装仓库锁定依赖及 mise 工具链。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。

```bash
git rev-parse HEAD
pnpm install --frozen-lockfile
pnpm --filter @foundry/preset-config run build
pnpm --filter @foundry/skills run check-types
pnpm --filter @foundry/skills run lint
pnpm --filter @foundry/skills run test
node --test packages/skills/tests/distribution/{vite-plugin-skill,vite-plugin-engine,speckit-mount,hidden-contract}.test.mjs
node --test packages/skills/tests/distribution/{pipeline-workflow,runner-archive,collection-mode,vite-mode}.test.mjs
```

预期满足目标包的类型检查和相关回归。验证实际动态加载的挂载子插件也进入类型检查。此前基线为 Node 64 项和 Python 39 项，Node 运行前需具备 jq。工作流与归档回归读取现行 YAML，核对真实 Vite 构建、构建制品交接和组装失败信号。

## 2. 在同一提交运行三组门禁

实现阶段提供技能包 test:release 命令，CI 与本地验收均调用同一个入口。提交核对后执行如下命令。

```bash
command -v jq
command -v uv
git rev-parse HEAD
pnpm --filter @foundry/skills run test:release
```

| 用例         | 输入和操作                                                                                                                                      | 预期观察                                                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 按环境选择   | 运行无参数的 `build` 以及显式 `--mode development`、`--mode release`、`--mode production`，加入集合与技能级开关夹具。                           | 默认与显式 `production` 选择一致；各 mode 按配置过滤集合，`release` 生成测试发布材料。未知 mode 失败。                    |
| 安装器选包   | 生成两份标记不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再分别让 SHA-256、长度和下载地址与版本不一致。 | 请求的下载地址与实际安装文件都对应选中记录。三类失败各返回失败且无项目写入。默认挂载、--no-mount、--hidden 沿原接口复核。 |
| 持久化与顺序 | 在独立对象存储边界执行实际版本准备及发布逻辑，首发后补发旧提交，并模拟同目标连续请求、读表错误、条件冲突和中途写入失败。                        | 第一轮从确认缺失开始，第二轮置顶并保留首发。归档目录与同次构建版本标识一致。失败运行零重试、零未完整条目登记。            |

本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。R2 对象语义沿上传 job 的技术前置验证。四个 job 完成后，在测试环境流水线联调阶段验证实际队列调度。 [发布契约](contracts/build-and-publish.md)

连续发布用例可单独运行，需 Node、Python 3、jq 和 PATH 中的 AWS CLI v2。

```bash
python3 -B packages/skills/tests/distribution/test_release_upload.py
```

<a id="容器构建与产物导出"></a>

### Vite 构建归档验收

构建 job 用 mise 管理环境并执行技能包的 Vite 构建。依赖就绪后，从仓库根以相同命令验证隔离目录中的归档。

```bash
(
  set -euo pipefail
  archive_check_dir="$(mktemp -d)"
  mise exec -- pnpm --filter @foundry/skills run build --mode release --outDir "$archive_check_dir"
  archive="$archive_check_dir/core/payload.gz"
  test -d "$archive_check_dir/core/payload/engine"
  test -d "$archive_check_dir/core/payload/skill"
  test -d "$archive_check_dir/docs"
  tar -tzf "$archive" engine/install.sh skill/coding/document-changed-symbols/SKILL.md >/dev/null
  mkdir "$archive_check_dir/extracted"
  tar -xzf "$archive" -C "$archive_check_dir/extracted"
  diff -qr "$archive_check_dir/core/payload" "$archive_check_dir/extracted"
  archive_sha="$(sha256sum < "$archive")"
  jq -e --arg sha256 "${archive_sha%% *}" '
    (.packageVersion | type == "string" and length > 0)
    and (.releaseTimestamp | type == "string" and test("^[0-9]{8}T[0-9]{9}Z$"))
    and (.sha256 == $sha256)
  ' "$archive_check_dir/core/VERSION.JSON" >/dev/null
  test -s "$archive_check_dir/core/install.sh"
)
```

记录构建输入、实际归档成员、`VERSION.JSON` 中的归档摘要和入口字节。构建 job 将归档及版本文件随 `dist/` 交接，定版直接采用版本文件的时间戳和摘要，并用同一归档的字节长度生成 `versionJson` 输出。上传取得同次 `dist/` 和这条记录。

## 3. 比较同源构建与交接候选

用两个干净输出目录，同一已确认的源码 SHA、依赖、构建模式及下载根。下例仅在隔离验收的 Node 进程中固定测试时钟，版本插件读取当次时间并写入 `VERSION.JSON`。

```bash
(
  set -euo pipefail
  comparison_dir="$(mktemp -d)"
  cat > "$comparison_dir/clock.cjs" <<'JS'
Date.now = () => Date.parse('2026-11-25T12:09:05.123Z')
JS
  export NODE_OPTIONS="--require=\"$comparison_dir/clock.cjs\""
  export FOUNDRY_SKILLS_DOWNLOAD_BASE_URL=https://downloads.fixture.invalid
  pnpm --filter @foundry/skills run build --mode release --outDir "$comparison_dir/first"
  pnpm --filter @foundry/skills run build --mode release --outDir "$comparison_dir/second"
  diff -qr "$comparison_dir/first" "$comparison_dir/second"
  jq -e '.releaseTimestamp == "20261125T120905123Z"' "$comparison_dir/first/core/VERSION.JSON" >/dev/null
)
```

预期两份输出的文件相对路径和原字节一致。准备发布时核对 `core/VERSION.JSON` 的 `releaseTimestamp` 与候选对象键及版本表条目同值，并比较同次版本文件的 `sha256`、归档实算摘要和定版 `versionJson` 输出的 `sha256`。再核对定版记录的字节长度及入口原字节。Vite 按稳定路径顺序打包并统一成员时间，定版和上传复用本次生成的归档原字节。

## 4. 从测试桶回读同次对象

获得对 release 测试桶的适用授权后，通过现行测试发布入口运行目标提交。记录触发 SHA、三组门禁、候选 SHA-256、入口制品、发布时间戳及实际对象键。以下命令在已有授权配置的 AWS CLI 环境中只读运行。使用实际 release 桶、R2 S3 endpoint 与发布版本。

```bash
(
  set -euo pipefail
  : "${RELEASE_BUCKET:?需要本次实际测试桶}"
# T012 安装入口适配

## SHA-256 子步骤

用户确认将桶根安装入口改为 SHA-256。当前入口从 `release.json` 选择默认首条或指定版本，接下来读取所选记录的 `sha256`，用现有 Node 运行时算出下载归档原字节的 SHA-256，并在解包及项目写入前完成比较。字段为 64 位小写十六进制。 [安装契约](../contracts/install.md#安装前置与结果)

使用现有隔离安装用例执行压缩后的实际入口。成功用例使用新版本表字段，失败用例修改下载归档且保留定版摘要，核对错误原因和项目原字节。下载根配置、固定归档键与长度的验收由 T012 后续步骤落实。

### SHA-256 实测

先以仅含新摘要字段的版本表触发旧入口失败，确认旧代码在读表时要求 MD5。改动后使用实际压缩入口复验，SHA-256 匹配时默认和指定版本均可安装，改动下载字节时退出 2 并报告摘要不符，项目目录及文件原字节一致。安装、归档及构建相关 Node 用例共 68 项通过，零跳过。 [安装测试](../../../../packages/skills/tests/distribution/hidden-contract.test.mjs)
# T002 主线构建插件评审

2026-11-25。源码为 `1bcc1bd35c0447e888c87180ccad149b0eb9f7fd`，被审插件、构建、脚本和测试入口与工作区同版本。运行使用 `git archive` 导出的隔离源码，未纳入工作区的录制功能改动。评审覆盖 `build/plugins` 的 10 个文件、动态挂载插件、构建与安装调用，以及分发测试目录的 28 个文件。 [实施方案](../implementation/T002.md) · [T001 基线](../implementation/T001.md#实际复跑结果) · [构建与发布契约](../contracts/build-and-publish.md) · [安装契约](../contracts/install.md)

## 可独立优化的问题

以下四项已用正常构建入口或隔离夹具复跑。建议沿 T003 的已确认范围处理，并保留相关现行回归。每项验证可在同一隔离快照复验。 [原任务与处置顺序](../tasks.md#构建插件评审与优化)

### R1 发布材料校验失败时已清理上一轮输出

技能的安装名冲突在 `buildStart` 拒绝，已有测试验证该阶段会保留旧文件。发布清单的正文名称、附件和依赖校验在 `generateBundle` 调用 `createSkillMap` 时执行。此时 Vite 已可清理目标目录，导致本轮失败且上一轮产物丢失。本地发布构建和任何复用输出目录的调用受影响。 [前置校验](../../../../packages/skills/build/plugins/vite-plugin-skill/index.ts#L144) · [发布清单校验](../../../../packages/skills/build/plugins/vite-plugin-skill/index.ts#L186) · [旧输出保护回归](../../../../packages/skills/tests/distribution/vite-plugin-skill.test.mjs#L73)

- **复跑** 在快照中给一项已启用的正式技能正文加入一个不存在的 `references/` 文件链接。先向独立 `outDir` 放入 `previous.txt`，再调用完整 Vite 配置 `build({ mode: 'release', build: { outDir } })`。调用抛出「正式技能缺少引用附件」，`previous.txt` 已消失。
- **处置 T003** 在清理前完成发布材料检查，继续使用当次已校验的结果生成清单。回归同时断言失败诊断和旧目录文件保留。共享选择及目录参数的实现归 T007。

### R2 压缩器改变嵌套 heredoc 的解析

压缩器判定可折叠语句时检查语句自身的重定向以及二元链，普通命令中的命令替换可以含有更深的 heredoc。单行打印可能把结束边界改坏。curl 和隐匿插件都调用该压缩器。已构建出的四份脚本通过 `bash -n`，现有模板的安装回归通过。 [折叠条件](../../../../packages/skills/utils/minify-shell-script.ts#L9) · [折叠及写回](../../../../packages/skills/utils/minify-shell-script.ts#L60) · [现有压缩回归](../../../../packages/skills/tests/distribution/vite-plugin-skill.test.mjs#L272)

- **复跑** 使用一条 `printf`，其中的命令替换由 `cat` 读取带引号的多行 heredoc，后面保留一个普通参数，并另起一条 `printf`。把原文及 `minifyShellScript` 的输出分别通过 `bash -s` 执行。两个进程都退出 0，压缩版 stderr 出现 `unterminated here-document`，原文 stderr 为空。
- **处置 T003** 对包含嵌套 heredoc 的语句保留语法边界，继续覆盖参数字面量、换行和协议头。回归比较原文与压缩结果的退出码、stdout 和 stderr。

### R3 异步子插件报错丢失入口路径

引擎加载器能接收嵌套的 Vite 插件数组和 Promise。顶层工厂同步失败或顶层 Promise 拒绝会得到带入口路径的错误。数组内 Promise 的拒绝留给 Vite 展开，越过加载器的错误包装。构建仍失败，诊断缺少发生失败的子插件位置。 [工厂调用及错误包装](../../../../packages/skills/build/plugins/vite-plugin-engine/index.ts#L145) · [异步成功用例](../../../../packages/skills/tests/distribution/vite-plugin-engine.test.mjs#L168) · [同步失败用例](../../../../packages/skills/tests/distribution/vite-plugin-engine.test.mjs#L259)

- **复跑** 在快照的全局子插件目录加一个合法 `vite-plugin-*` 入口，让默认导出工厂返回包含异步拒绝 Promise 的两层数组。由 `vitePluginEngine(true)` 交给 Vite，使用 `write: false`。Vite 抛出夹具的原始错误文案，错误文本未带入口路径。
- **处置 T003** 在加载失败时保留入口路径和原始异常，保持成功的数组层级、输出及执行顺序。加入嵌套拒绝用例。

### R4 挂载声明校验的顺序与冲突

生成器把命令的命名空间或纯 hook 的技能名作为扩展 ID，逐项生成同名临时目录和注册命令。两个不同命令可落入同一个 ID，生成时未查重，运行到第二项时才失败，第一项已发送给 CLI。另有纯内容技能在确认有挂载声明之前就受扩展名称规则约束。技能分发允许数字开头的名称，纯内容项在同次构建中可能被无关挂载校验拒绝。当前已配置的 ID 互异。 [技能名称规则](../../../../packages/skills/build/plugins/vite-plugin-skill/index.ts#L8) · [纯内容技能声明](../../../../packages/skills/utils/define-collection-handle.ts#L15) · [挂载输入和扩展 ID](../../../../packages/skills/src/workflow/plugin/vite-plugin-speckit-mount/mount-script.ts#L84)

- **复跑** 以两项已安装的临时技能声明 `speckit.review.first` 与 `speckit.review.second`，用只计数的 `specify` 替身运行实际生成脚本。结果退出 1，第二次创建 `review` 目录失败，替身已收到一次 CLI 调用。另以 `name: '2-guide'`、`enabled: true`、无 hook 和 command 直接运行生成器，报告「非法挂载技能名称」。
- **处置 T003** 先区分纯内容与实际挂载项。对实际挂载项按现有扩展契约在构建时检查 ID 冲突。回归核对合法纯内容不会产生注册项，并核对冲突在注册前可见。保留缺件前置检查及真实 CLI 失败传播。 [现有空声明与 CLI 失败回归](../../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L118)

## 已有专项任务接手的问题

| 发现                                                    | 调用影响与证据                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 处置                                                                                                                                |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| 环境仍只按 `release` 布尔值分流，选择被多个插件分别计算 | 独立 CLI 复跑默认、development、prod 均为 11 项，含 profile 与 eval，只有 release 为 7 项并省略 profile。默认 CLI 日志标注 production。`scanSkills` 默认以 CWD 定位 `src`，引擎和挂载配置的默认来源经包内 `#src` 定位。选择与调用根差异为静态发现，见 [Vite 配置](../../../../packages/skills/vite.config.ts#L11)、[集合扫描](../../../../packages/skills/utils/scan-skills.ts#L60)、[引擎发现](../../../../packages/skills/build/plugins/vite-plugin-engine/index.ts#L20)、[挂载扫描](../../../../packages/skills/src/workflow/plugin/vite-plugin-speckit-mount/index.ts#L19) | T006 验证同进程时序，T007 统一来源及同次选择并兼容旧开关，T008 验证发布矩阵和交付材料                                               |
| 覆盖 `outDir` 时技能目录与资产分离                      | `vite build --mode release --outDir <隔离目录>` 成功，指定目录有 `VERSION`、curl、engine 及发布说明等资产，技能 0 项，固定 `dist/skill` 有 7 项。只打包指定目录的调用会缺技能正文。`write:false` 完整配置实测返回 8 个资产，两个目标目录均未创建。 [目标路径](../../../../packages/skills/utils/scan-skills.ts#L144) · [复制钩子](../../../../packages/skills/build/plugins/vite-plugin-skill/index.ts#L223)                                                                                                                                                                   | T006 固化覆盖参数与内存边界，T007 修复实际写出路径，T008 消费验证                                                                   |
| 开发挂载的复制名单独立于实际资产                        | `scripts/dev/mount-speckit.sh` 提取内存挂载资产，同时用硬编码的四项名单从源复制。当前配置和名单对应。启用项变更后，静态可见复制名单与生成脚本可能分离。 [内存构建及复制](../../../../scripts/dev/mount-speckit.sh#L74)                                                                                                                                                                                                                                                                                                                                                         | T007 对齐同次选择，T008 核对新增与禁用项、真实入口                                                                                  |
| 动态挂载代码遗漏于默认类型检查，且存在实错              | 默认 `tsc --noEmit` 通过，`--listFilesOnly` 未列出动态挂载两份 TS。仅在快照扩展 `include` 加入 `src/**/plugin/**/*.ts` 后，`tsc --noEmit -p` 退出 2，`mount-script.ts:51` 的 `frontmatter[1]` 是 `string \| undefined`，传给 `parse` 引发 TS2345。 [默认范围](../../../../packages/skills/tsconfig.json#L8) · [报错位置](../../../../packages/skills/src/workflow/plugin/vite-plugin-speckit-mount/mount-script.ts#L43)                                                                                                                                                        | T007 纳入检查并修正输入收窄，T008 保留挂载执行回归                                                                                  |
| `VERSION` 只有源码版本                                  | 各模式实测文件均为 `0.1.0` 加 LF。版本插件从包清单读 `version` 并直接生成一行，当前发布步骤也会把整份文件放进旧归档文件名。 [版本插件](../../../../packages/skills/build/plugins/vite-plugin-version/index.ts) · [清单读取](../../../../packages/skills/utils/read-package-version.ts) · [旧归档命名](../../../../.github/workflows/skills-deploy-common.yml#L81)                                                                                                                                                                                                              | T009 冻结发布标识及版本格式，T014 改用候选身份和固定对象键                                                                          |

~~~

<!-- foundry-event ad30bad59ff1a3fb58d4344248c42d461b7ecec11559940682982ac08c6d3982 -->

## 宿主命令执行

- 来源定位：字节 15554620

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'sed -n '\"'\"'14,30p'\"'\"' specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md && rg -n '\"'\"'FR-01[235]|锁文件|启动重新|跳过'\"'\"' specs/skills/003-skills-release-pipeline/{spec,plan}.md && rg -n '\"'\"'^[-] \\[ \\]'\"'\"' specs/skills/003-skills-release-pipeline/checklists && true'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 25039ba4ac28cba85d19ee4bf935eea795ed98d1f4353ea9db6caec2ac6ff878 -->

## 工具结果 `exec-31e486ef-fd1c-4710-9e35-c2aaa5ef48a3`

- 来源定位：字节 15554620

<!-- prettier-ignore -->
~~~text

扫描优先使用集合配置的有效 `enabled`（布尔值或按当前 mode 求值）。当前 `defineCollectionHandle` 默认填入 `enabled: true`；只有扫描实际收到的配置没有 `enabled` 时，才走旧规则：`development` 纳入集合，`release` 和 `production` 仅纳入 `publish: true` 的集合。随后才选择技能级 `enabled`。集合插件发现额外尊重已有 plugin 开关，可以运行没有启用技能但声明了适用插件的启用集合。继续保留已有的缺配置、导入错误、链接和安装名冲突处理，并确认消费者间原有差异的实际影响。

同次快照为技能复制、引擎插件发现、隐匿列表和 Spec Kit 挂载提供依据。真实写出使用当次解析的输出目录，安装映射与技能复制共用包内相对路径。T008 已用含空格的相对和绝对 `outDir` 验证映射与正文在同一输出目录。内存构建返回生成的挂载材料，保持磁盘输出不被改写。测试发布和正式生产的构建制品应包含同次 `core/VERSION.JSON`、`core/install.sh`、适用的引擎和技能、安装映射、说明、许可和实际必要的通知文件。归档成员来自 `core/payload/`。正式生产候选的交付范围和材料由 T019 验收，默认 `build` 继续按上表选择集合。 [T008 分项验证](../implementation/T008.md#分项修复与剩余验收)

## 入口、配置与制品交接

- 完整发布按「测试 → 构建 → 定版 → 上传」调用四个独立的 `skills-job-*.yml` 文件。事件流水线以 `skills-pipeline-*.yml` 命名，按事件选择 job 并声明依赖。首轮范围及后续测试时机见 [规划](../plan.md)。
- 测试入口沿用 feature/init 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)
- 事件流水线复用同一组 job，按阶段接入 `release` 和 `production`，核对目标、mode、环境绑定与各自 R2 桶。沿用 SKILL_DEPLOY_RELEASE_R2 / SKILL_DEPLOY_R2 的账户和桶变量以及共用凭据。计划给相应前缀提供 DOWNLOAD_BASE_URL 非秘密配置。R2 凭据只在上传作业注入。上传作业执行受信工作流版本的脚本，候选字节作为输入读取。
- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。构建使用与门禁一致的锁定依赖和工具配置，生成目标模式的 `dist/` 并以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。
- Vite 各生产插件直接写入 `dist/core/` 和 `dist/docs/`。`core/payload/` 展开引擎与技能。`vite-plugin-pack-sha` 用 GNU tar 打包该目录内的文件，生成 `core/payload.gz` 后，把归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON` 的 `sha256`。`core/install.sh` 提供同次入口，归档之外的发布说明、许可和技能清单位于 `docs/`。定版只读取同次 `core/VERSION.JSON` 和 `core/payload.gz` 的字节长度，沿用时间戳和 SHA-256，填入下载地址后通过 `versionJson` 输出单条 JSON。
- 上传下载同次 `skills-build-dist`，原样使用 `core/payload.gz` 和 `core/install.sh`。定版通过 `on.workflow_call.outputs` 导出 `versionJson`，外层流水线通过 `needs` 取值并作为 `with.versionJson` 传给上传 job。上传随后通过 S3 判断目标桶根 `release.json` 是否存在。明确缺表时创建本地空表，已有表时下载并保留同次 GET 的源 ETag。两个分支都交接本地版本表路径，供后续将 `versionJson` 的条目置顶。源 ETag 或缺失状态用于最后一步条件写表。[数据模型](../data-model.md)
- 版本插件在构建开始时向时钟取值一次，将 `packageVersion` 和 `releaseTimestamp` 写入 `core/VERSION.JSON`。定版使用同次版本文件的 `releaseTimestamp` 确定固定对象键和版本表 `version`，并将该文件的 `sha256` 原样交给版本表。`core/VERSION.JSON` 缺失或无效时定版失败。同次归档的实算摘要应与构建版本文件及定版记录相符，由独立验收核对。上传作业核对归档对象键、`versionJson` 和版本表采用同一版本值。 [候选字段](../data-model.md#发布候选)
- 从调度进入到版本表写入完成，整条事件发布流水线按已验证目标分组，启用 queue: max 且不取消在途。多次触发以实际成功登记顺序置顶。队列满由平台取消，保留运行记录。旧工作流运行的重新尝试不进入部署，维护者另行触发时生成独立候选。 [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)

## R2 写入与核验顺序
specs/skills/003-skills-release-pipeline/spec.md:68:2. 在集合按布尔值启用时，只交付其中启用且符合现有交付规则的技能。集合关闭时，组内技能即使开启也应全部跳过。
specs/skills/003-skills-release-pipeline/spec.md:83:4. 当同一提交的必需测试失败、被跳过或尚未执行，或者归档、入口、索引任一交接材料缺失或归档核验失败时，发布不得将本次版本列为已交付。
specs/skills/003-skills-release-pipeline/spec.md:147:- **FR-012** 测试和生产的每次发布均须由测试作业针对候选提交运行三组真实最小用例，验证三环境集合选择、默认安装首条以及连续两次发布。三组全部通过且被测提交与候选提交一致才允许发布，结果须可追溯到被测提交。
specs/skills/003-skills-release-pipeline/spec.md:148:- **FR-013** 测试环境须保留当前 `feature/init` 推送和可复用调用。现有入口在底座阶段继续承接发布，新入口接通三组测试门禁后再接替。切换须保持现有调用方可用，同一事件只允许触发一条发布链。分支删除事件跳过部署。测试桶独立验收时须按实际对象键经 S3 回读三份材料，核对同次运行的归档 SHA-256、入口原字节和索引首条与候选身份。公网根补齐后须用真实公开入口验下载安装。测试、对象回读和公网安装须各自记录通过、失败或缺前置未执行的证据。
specs/skills/003-skills-release-pipeline/spec.md:149:- **FR-014** 生产入口接入所需的测试环境验收证据为 FR-012 的三组门禁和 FR-013 的测试桶对象回读均通过。测试桶公网安装作为地址补齐后的独立验收。正式生产候选沿用 Vite 的 `production` 模式，由生产发布入口选定交付范围并生成完整发布材料，使用相同的版本和发布契约写入生产桶。实际外部部署、发布和资源变更须有适用授权。
specs/skills/003-skills-release-pipeline/spec.md:150:- **FR-015** 完整发布须按「测试 → 构建 → 定版 → 上传」调用四个独立 job。每个 job 定义在单独的 `skills-job-*.yml` 可复用工作流文件中。首轮交付四个 job 文件及各自的基础逻辑，随后逐文件完成业务操作，每项操作对应一个 step，相关测试随 step 实施。四个 job 均完成后，再设计使用 `skills-pipeline-*.yml` 命名的事件流水线，按事件需要编排 job。
specs/skills/003-skills-release-pipeline/spec.md:164:- **SC-002** 同一提交三组门禁用例全部有真实执行结果。任一失败、跳过或未执行时的错误放行次数为 0。切换入口时核对推送与可复用调用均可用，重复触发发布和因切换导致的调用失效均为 0。
specs/skills/003-skills-release-pipeline/checklists/requirements.md:11:- [ ] 规格以行为、交付和兼容接口约束表达要求，环境传递、流水线编排和并发控制的实现选择留给规划。

~~~

<!-- foundry-event 9a80d8d1e6ae2cb3345482c27d01a33318880ad9c80dd2cf17b41cde9ff8cede -->

## 宿主命令执行

- 来源定位：字节 15564155

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git grep -nE '\"'\"'skills-(deploy-release|deploy-common|test|pipeline-release)\\.yml'\"'\"' -- '\"'\"':!.specify/memory/conversation-recording'\"'\"' '\"'\"':!specs'\"'\"' '\"'\"':!package-lock.json'\"'\"' && sed -n '\"'\"'1,110p'\"'\"' packages/skills/build/core/vite-plugin-curl/install.source.sh && sed -n '\"'\"'190,310p'\"'\"' packages/skills/tests/distribution/test_release_upload.py'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 4a35b6a5a8d83cab39705274a0dfc347c8b8c7f5f5aa373379644b0520759c02 -->

## 工具结果 `exec-e560d2b9-8124-4a0a-b9d0-6f15f1cbc4e9`

- 来源定位：字节 15564155

<!-- prettier-ignore -->
~~~text
.github/workflows/skills-deploy-release.yml:23:    uses: ./.github/workflows/skills-test.yml
.github/workflows/skills-deploy-release.yml:30:    uses: ./.github/workflows/skills-deploy-common.yml
packages/skills/tests/distribution/pipeline-workflow.test.mjs:32:  assert.equal(release.jobs.test.uses, './.github/workflows/skills-test.yml')
packages/skills/tests/distribution/pipeline-workflow.test.mjs:35:  assert.equal(release.jobs.deploy.uses, './.github/workflows/skills-deploy-common.yml')
#!/usr/bin/env bash
set -euo pipefail

requested_version='latest'
hidden=false
auto_mount=true

for argument in "$@"; do
  case "$argument" in
    --hidden) hidden=true ;;
    --no-mount) auto_mount=false ;;
    *) requested_version="${argument:-latest}" ;;
  esac
done

release_url='https://downloads.example.com/releases/0.1.0'

for tool in curl node npm tar uv; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    printf '缺少依赖：%s，请先安装。\n' "$tool" >&2
    exit 2
  fi
done

download_root="$HOME/.cache/agent-foundry/tmp"
mkdir -p -- "$download_root"
download_dir="$(mktemp -d "$download_root/install.$(date +%Y%m%d-%H%M%S).XXXXXX")"

trap 'rm -rf -- "$download_dir"' EXIT

# 依赖和 npm 缓存只放在本次临时目录，退出时一起清理。
npm install --global=false \
  --prefix "$download_dir/deps" \
  --cache "$download_dir/npm-cache" \
  --no-save --no-package-lock --no-audit --no-fund \
  node-jq

jq_cli="$download_dir/deps/node_modules/node-jq/bin/jq"
version="$("$jq_cli" -nr --arg version "$requested_version" '$version')"
printf '请求版本：%s\n' "$version"

curl \
  --fail --silent --show-error --location \
  --proto '=https' --proto-redir '=https' \
  --connect-timeout 10 --max-time 120 \
  --output "$download_dir/release.json" \
  "${release_url%/}/release.json"

# 版本表是数组，最新版本放在第一条。
if ! release_entry="$("$jq_cli" -ce --arg version "$version" '
  if type != "array" then error("版本表必须是数组") else . end
  | (if $version == "latest" then .[:1] else map(select(.version == $version)) end)
  | if length == 1 then .[0] else error("版本不存在或重复") end
  | select((.version | type) == "string" and (.version | length) > 0)
  | select((.url | type) == "string" and (.url | startswith("https://")) and (.url | test("[[:space:][:cntrl:]]") | not))
  | select(.sha256 | type == "string" and test("\\A[0-9a-f]{64}\\z"))
  | { version, url, sha256 }
' "$download_dir/release.json")"; then
  printf '版本不存在或版本表无效（需包含有效的 HTTPS url 和 64 位小写十六进制 sha256）：%s\n' "$version" >&2
  exit 2
fi

version="$("$jq_cli" -er '.version' <<< "$release_entry")"
download_url="$("$jq_cli" -er '.url' <<< "$release_entry")"
expected_sha256="$("$jq_cli" -er '.sha256' <<< "$release_entry")"
downloaded_content="$download_dir/content"
curl \
  --fail --silent --show-error --location \
  --proto '=https' --proto-redir '=https' \
  --connect-timeout 10 --max-time 120 \
  --output "$downloaded_content" \
  "$download_url"

actual_sha256="$(node --input-type=commonjs -e 'const crypto = require("node:crypto"); const fs = require("node:fs"); process.stdout.write(crypto.createHash("sha256").update(fs.readFileSync(process.argv[1])).digest("hex"))' "$downloaded_content")"
if [[ "$actual_sha256" != "$expected_sha256" ]]; then
  printf '下载内容 SHA-256 校验失败：期望 %s，实际 %s\n' "$expected_sha256" "$actual_sha256" >&2
  exit 2
fi

extract_dir="$download_dir/extracted"
mkdir -p -- "$extract_dir"
tar -xzf "$downloaded_content" -C "$extract_dir"

skills_source="$extract_dir/skill"
[[ -d "$skills_source" ]] || { printf '技能包缺少 skill/ 目录\n' >&2; exit 2; }
skill_directories="$download_dir/skill-directories"
find "$skills_source" -mindepth 2 -maxdepth 2 -type d -print0 > "$skill_directories"
[[ -s "$skill_directories" ]] || { printf '技能包中没有技能目录\n' >&2; exit 2; }

working_directory="$PWD"
skills_root="$working_directory/.agents/skills"
mkdir -p -- "$skills_root"

successful_skills=()
install_status=0
while IFS= read -r -d '' skill_directory; do
  skill_name="${skill_directory##*/}"
  installed_path="$skills_root/$skill_name"
  if [[ -e "$installed_path" || -L "$installed_path" ]]; then
    printf '目标技能已存在，拒绝覆盖：%s\n' "$installed_path" >&2
    install_status=2
    break
  fi
  if cp -R -- "$skill_directory" "$installed_path"; then
    successful_skills+=("$installed_path")
  else
    install_status=$?
    break
  fi
done < "$skill_directories"
    record = json.loads(prepared["versionJson"])
    s3 = {
        "R2_ACCOUNT_ID": "fixture", "R2_BUCKET_NAME": BUCKET,
        "AWS_ENDPOINT_URL_S3": f"http://127.0.0.1:{server.server_port}",
        "AWS_ACCESS_KEY_ID": "fixture", "AWS_SECRET_ACCESS_KEY": "fixture",
    }
    steps = {step["id"]: step for step in upload if "id" in step}
    source = run(steps["check-release-table"], upload_dir, s3, status=254 if read_error else 0)
    if read_error:
        return record
    missing = source["source_missing"]
    branch = "create-release-table" if missing == "true" else "download-release-table"
    assert steps[branch]["if"] == f"steps.check-release-table.outputs.source_missing == '{missing}'"
    base = run(steps[branch], upload_dir, s3)
    table = run(steps["generate-release-table"], upload_dir, {
        "SOURCE_TABLE_PATH": base["path"], "VERSION_JSON": prepared["versionJson"],
    })
    staged = run(steps["assemble-release-files"], upload_dir, {
        "ARCHIVE_KEY": archive_key(record["version"]), "RELEASE_TABLE_PATH": table["path"],
    }, cwd=upload_dir / artifact_name / "core")
    assert staged["archive_key"] == archive_key(record["version"])
    run(upload[-1], upload_dir, {
        **s3, "ARCHIVE_KEY": staged["archive_key"], "SOURCE_MISSING": missing, "SOURCE_ETAG": base.get("source_etag", ""),
    }, cwd=staged["path"], status=status)
    return record


def get(server, key):
    """在验收阶段独立读取桶内对象。"""
    with urlopen(f"http://127.0.0.1:{server.server_port}/{BUCKET}/{key}", timeout=5) as response:
        return response.read()


def verify():
    """验证同一桶先后登记两版及失败路径。"""
    assert which("aws"), "连续发布回归需要 PATH 中的 AWS CLI v2"
    prepare, upload = workflow_steps()
    prepare = prepare["jobs"]["prepare-release"]["steps"]
    upload = upload["jobs"]["upload"]["steps"]
    with TemporaryDirectory(prefix="foundry-test-release-") as scratch, ThreadingHTTPServer(("127.0.0.1", 0), ObjectStore) as server:
        root = Path(scratch)
        server.objects, server.requests = {}, []
        server.read_error, server.fail_key, server.concurrent_table = False, None, None
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            first_artifact = fixture_artifact(root / "first", "20261201T010000000Z", "0.2.0")
            second_artifact = fixture_artifact(root / "second", "20261201T020000000Z", "0.1.0")
            published = []
            for artifact in (first_artifact, second_artifact):
                server.requests.clear()
                record = publish(prepare, upload, server, root / f"publish-{artifact.name}", artifact)
                key = archive_key(record["version"])
                expected_reads = [("LIST", TABLE)] + ([("GET", TABLE)] if published else [])
                assert server.requests == expected_reads + [("PUT", key), ("PUT", ENTRY), ("PUT", TABLE)], server.requests
                archive = get(server, key)
                assert archive == (artifact / "core/payload.gz").read_bytes()
                assert (record["bytes"], record["sha256"], record["url"]) == (len(archive), digest(archive), f"{DOWNLOAD_BASE}/{key}")
                assert get(server, ENTRY) == (artifact / "core" / ENTRY).read_bytes()
                published.insert(0, record)
                assert json.loads(get(server, TABLE)) == published
                print(f"{artifact.name} 发布与独立读取通过", flush=True)

            first_key = archive_key(published[1]["version"])
            assert get(server, first_key) == (first_artifact / "core/payload.gz").read_bytes()
            previous_table = get(server, TABLE)

            server.requests.clear()
            publish(prepare, upload, server, root / "duplicate", first_artifact, status=254)
            assert server.requests == [("LIST", TABLE), ("GET", TABLE), ("PUT", first_key)]
            assert get(server, TABLE) == previous_table and get(server, first_key) == (first_artifact / "core/payload.gz").read_bytes()
            print("固定归档冲突终止", flush=True)

            server.requests.clear()
            failing = fixture_artifact(root / "failing", "20261201T030000000Z", "0.3.0")
            server.fail_key = ENTRY
            record = publish(prepare, upload, server, root / "write-error", failing, status=254)
            assert server.requests == [("LIST", TABLE), ("GET", TABLE), ("PUT", archive_key(record["version"])), ("PUT", ENTRY)]
            assert get(server, TABLE) == previous_table
            server.fail_key = None
            print("中途写入失败，版本表保留且请求无重试", flush=True)

            server.requests.clear()
            server.concurrent_table = json.dumps(published, indent=2).encode()
            concurrent_table = server.concurrent_table
            racing = fixture_artifact(root / "racing", "20261201T040000000Z", "0.4.0")
            record = publish(prepare, upload, server, root / "race", racing, status=254)
            assert server.requests == [("LIST", TABLE), ("GET", TABLE), ("PUT", archive_key(record["version"])), ("PUT", ENTRY), ("PUT", TABLE)]
            assert get(server, TABLE) == concurrent_table
            print("源 ETag 变化时保留竞争方写入的版本表", flush=True)

            server.requests.clear()
            server.read_error = True
            publish(prepare, upload, server, root / "read-error", racing, read_error=True)
            assert server.requests == [("LIST", TABLE)]
            print("读表失败时没有写入", flush=True)
        finally:
            server.shutdown()
            worker.join()


if __name__ == "__main__":
    verify()

~~~

<!-- foundry-event 29b679bcb51201c23b2edc3c3bb9d790a19d274085a28afaac2095fcf0593462 -->

## 工具调用 `Bash` · `exec-5ea09590-e93b-4dad-9957-dd172a2df567`

- 来源定位：工具事件 exec-5ea09590-e93b-4dad-9957-dd172a2df567

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat .agents/skills/document-changed-symbols/SKILL.md && sed -n '1,110p' /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/test-driven-development/writing-good-tests.md"
}
~~~

<!-- foundry-event 5dd7ceb8e4c05a11d0ef9fd2b0bca4272838fdc2b49a35cecb48832752bc9299 -->

## 进度原话

- 来源定位：字节 15585652

<!-- prettier-ignore -->
~~~text
现有构建 job 用的是无锁安装。我会让测试 job 生成锁文件，构建 job 用同一份锁文件安装依赖，确保发布制品用的是测试过的依赖版本。
~~~

<!-- foundry-event 4773bd6fb1f2c478a92acc8f25cdf2d0f1a23fa2cca7692259c581f72bafce8b -->

## 工具调用 `Bash` · `exec-a62e72ae-cbd0-42b2-b23a-a323d4c41b5e`

- 来源定位：工具事件 exec-a62e72ae-cbd0-42b2-b23a-a323d4c41b5e

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "sed -n '1,109p' specs/skills/003-skills-release-pipeline/quickstart.md && sed -n '1,100p' specs/skills/003-skills-release-pipeline/implementation/T012.md && sed -n '1,45p' specs/skills/003-skills-release-pipeline/analysis/build-plugin-review.md"
}
~~~

<!-- foundry-event 6e139a4dc91f835c81f31c6da0c0b1ee9f594f2d919b72e27cf680a1a8374247 -->

## 工具调用 `Bash` · `exec-dab219b7-cb75-439e-a6cd-59d2c9472c79`

- 来源定位：工具事件 exec-dab219b7-cb75-439e-a6cd-59d2c9472c79

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "git ls-files '*mise*' '*pnpm-lock*' pnpm-workspace.yaml '.npmrc' && rg -n 'lockfile|minimumReleaseAge|onlyBuiltDependencies|managePackageManagerVersions|verifyDepsBeforeRun' .gitignore .npmrc pnpm-workspace.yaml package.json 2>/dev/null && cat mise.toml && git status --porcelain=v1 -uno -- .github/workflows && node --version && pnpm --version"
}
~~~

<!-- foundry-event 75a7d45d5ee2d708310216ed8a19224e6752ef69630aa97c04ad61f67fb0e824 -->

## 工具调用 `Bash` · `exec-31e486ef-fd1c-4710-9e35-c2aaa5ef48a3`

- 来源定位：工具事件 exec-31e486ef-fd1c-4710-9e35-c2aaa5ef48a3

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "sed -n '14,30p' specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md && rg -n 'FR-01[235]|锁文件|启动重新|跳过' specs/skills/003-skills-release-pipeline/{spec,plan}.md && rg -n '^[-] \\[ \\]' specs/skills/003-skills-release-pipeline/checklists && true"
}
~~~

<!-- foundry-event 8ae04b7475ffee6d2185c2b5e489071871ce758d73ca1d983853b14ac9d292ee -->

## 工具调用 `Bash` · `exec-e560d2b9-8124-4a0a-b9d0-6f15f1cbc4e9`

- 来源定位：工具事件 exec-e560d2b9-8124-4a0a-b9d0-6f15f1cbc4e9

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "git grep -nE 'skills-(deploy-release|deploy-common|test|pipeline-release)\\.yml' -- ':!.specify/memory/conversation-recording' ':!specs' ':!package-lock.json' && sed -n '1,110p' packages/skills/build/core/vite-plugin-curl/install.source.sh && sed -n '190,310p' packages/skills/tests/distribution/test_release_upload.py"
}
~~~

<!-- foundry-event 4662638f84b6b1c7d8d56d61616e984209d54bf267e7a62fe8a03998c46aad6e -->

## 工具调用 `exec` · `call_bcc9b2f050f640c2ba14adc18e52a486`

- 来源定位：字节 15516892

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p = "specs/skills/003-skills-release-pipeline";
const reads = [
  ["三组门禁与缺前置", `sed -n '1,109p' ${p}/quickstart.md && sed -n '1,100p' ${p}/implementation/T012.md && sed -n '1,45p' ${p}/analysis/build-plugin-review.md`],
  ["发布条款", `sed -n '14,30p' ${p}/contracts/build-and-publish.md && rg -n 'FR-01[235]|锁文件|启动重新|跳过' ${p}/{spec,plan}.md && rg -n '^[-] \\[ \\]' ${p}/checklists && true`],
  ["工具与已提交输入", `git ls-files '*mise*' '*pnpm-lock*' pnpm-workspace.yaml '.npmrc' && rg -n 'lockfile|minimumReleaseAge|onlyBuiltDependencies|managePackageManagerVersions|verifyDepsBeforeRun' .gitignore .npmrc pnpm-workspace.yaml package.json 2>/dev/null && cat mise.toml && git status --porcelain=v1 -uno -- .github/workflows && node --version && pnpm --version`],
  ["工作流调用者与安装的行为", `git grep -nE 'skills-(deploy-release|deploy-common|test|pipeline-release)\\.yml' -- ':!.specify/memory/conversation-recording' ':!specs' ':!package-lock.json' && sed -n '1,110p' packages/skills/build/core/vite-plugin-curl/install.source.sh && sed -n '190,310p' packages/skills/tests/distribution/test_release_upload.py`],
  ["JSDoc 与既有工作流测试约定", "cat .agents/skills/document-changed-symbols/SKILL.md && sed -n '1,110p' /home/ena/.codex/plugins/cache/openai-curated-remote/superpowers/7.0.1/skills/test-driven-development/writing-good-tests.md"],
];
(await Promise.allSettled(reads.map(async ([key,cmd]) => {
  const result = await tools.exec_command({cmd,max_output_tokens:3500});
  store(`skills-test-pipeline:${key}`, result);
  return [key,result];
}))).forEach(r => text(r.status === "fulfilled" ? `${r.value[0]}\n${r.value[1].output}` : r));

~~~

<!-- foundry-event 13fb818e2d5cb72fb5af925e7ed27a68e66958761700c1b875c9d0e06a4a76e0 -->

## 工具结果 `call_bcc9b2f050f640c2ba14adc18e52a486`

- 来源定位：字节 15576719

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:177
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event e270d5b59ced950f11595cf38758e34e74c607274d4681b993df37b1f54ecbf1 -->

## 工具调用 `wait` · `call_396164d3b95d413faee9cd93d1d6ddb0`

- 来源定位：字节 15586687

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:177","yield_time_ms":10000,"max_tokens":14000}
~~~

<!-- foundry-event db1961831e2687834e047688de26c69073547add4d23140181afd472e9aa760d -->

## 工具结果 `call_396164d3b95d413faee9cd93d1d6ddb0`

- 来源定位：字节 15588204

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:177
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event 873daab61332b310efbc5921d737360ce612cbf31b0d907038fa806acf7d8d54 -->

## 工具调用 `wait` · `call_d12a70b8a7b449c98fd8205b69406c15`

- 来源定位：字节 15611891

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:177","yield_time_ms":10000,"max_tokens":14500}
~~~

<!-- foundry-event e9d18b6877d043f478973595971a8872d539e8b43b69acae5eab3b435281c799 -->

## 工具结果 `call_d12a70b8a7b449c98fd8205b69406c15`

- 来源定位：字节 15613408

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "三组门禁与缺前置\nWarning: truncated output (original token count: 5180)\nTotal output lines: 165\n\n# 验收指南：主线技能按环境构建与发布\n\n在功能实现后按以下步骤复验，独立保存门禁、S3 回读和公网安装结果。当前规划继承已核对的基线，尚无新功能部署结果。 [范围与现状](spec.md) · [数据模型](data-model.md)\n\n首轮交付四个 job 文件及各自的基础逻辑，运行验收随各文件的业务 step 实施。四个 job 完成后再设计测试环境流水线，核对同次制品交接、排队和放行结果。 [规格澄清](spec.md#session-2026-11-30)\n\n## 1. 本地工具和基线\n\n以待验证的明确提交建立干净工作区。安装仓库锁定依赖及 mise 工具链。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。\n\n```bash\ngit rev-parse HEAD\npnpm install --frozen-lockfile\npnpm --filter @foundry/preset-config run build\npnpm --filter @foundry/skills run check-types\npnpm --filter @foundry/skills run lint\npnpm --filter @foundry/skills run test\nnode --test packages/skills/tests/distribution/{vite-plugin-skill,vite-plugin-engine,speckit-mount,hidden-contract}.test.mjs\nnode --test packages/skills/tests/distribution/{pipeline-workflow,runner-archive,collection-mode,vite-mode}.test.mjs\n```\n\n预期满足目标包的类型检查和相关回归。验证实际动态加载的挂载子插件也进入类型检查。此前基线为 Node 64 项和 Python 39 项，Node 运行前需具备 jq。工作流与归档回归读取现行 YAML，核对真实 Vite 构建、构建制品交接和组装失败信号。\n\n## 2. 在同一提交运行三组门禁\n\n实现阶段提供技能包 test:release 命令，CI 与本地验收均调用同一个入口。提交核对后执行如下命令。\n\n```bash\ncommand -v jq\ncommand -v uv\ngit rev-parse HEAD\npnpm --filter @foundry/skills run test:release\n```\n\n| 用例         | 输入和操作                                                                                                                                      | 预期观察                                                                                                                  |\n| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |\n| 按环境选择   | 运行无参数的 `build` 以及显式 `--mode development`、`--mode release`、`--mode production`，加入集合与技能级开关夹具。                           | 默认与显式 `production` 选择一致；各 mode 按配置过滤集合，`release` 生成测试发布材料。未知 mode 失败。                    |\n| 安装器选包   | 生成两份标记不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再分别让 SHA-256、长度和下载地址与版本不一致。 | 请求的下载地址与实际安装文件都对应选中记录。三类失败各返回失败且无项目写入。默认挂载、--no-mount、--hidden 沿原接口复核。 |\n| 持久化与顺序 | 在独立对象存储边界执行实际版本准备及发布逻辑，首发后补发旧提交，并模拟同目标连续请求、读表错误、条件冲突和中途写入失败。                        | 第一轮从确认缺失开始，第二轮置顶并保留首发。归档目录与同次构建版本标识一致。失败运行零重试、零未完整条目登记。            |\n\n本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。R2 对象语义沿上传 job 的技术前置验证。四个 job 完成后，在测试环境流水线联调阶段验证实际队列调度。 [发布契约](contracts/build-and-publish.md)\n\n连续发布用例可单独运行，需 Node、Python 3、jq 和 PATH 中的 AWS CLI v2。\n\n```bash\npython3 -B packages/skills/tests/distribution/test_release_upload.py\n```\n\n<a id=\"容器构建与产物导出\"></a>\n\n### Vite 构建归档验收\n\n构建 job 用 mise 管理环境并执行技能包的 Vite 构建。依赖就绪后，从仓库根以相同命令验证隔离目录中的归档。\n\n```bash\n(\n  set -euo pipefail\n  archive_check_dir=\"$(mktemp -d)\"\n  mise exec -- pnpm --filter @foundry/skills run build --mode release --outDir \"$archive_check_dir\"\n  archive=\"$archive_check_dir/core/payload.gz\"\n  test -d \"$archive_check_dir/core/payload/engine\"\n  test -d \"$archive_check_dir/core/payload/skill\"\n  test -d \"$archive_check_dir/docs\"\n  tar -tzf \"$archive\" engine/install.sh skill/coding/document-changed-symbols/SKILL.md >/dev/null\n  mkdir \"$archive_check_dir/extracted\"\n  tar -xzf \"$archive\" -C \"$archive_check_dir/extracted\"\n  diff -qr \"$archive_check_dir/core/payload\" \"$archive_check_dir/extracted\"\n  archive_sha=\"$(sha256sum < \"$archive\")\"\n  jq -e --arg sha256 \"${archive_sha%% *}\" '\n    (.packageVersion | type == \"string\" and length > 0)\n    and (.releaseTimestamp | type == \"string\" and test(\"^[0-9]{8}T[0-9]{9}Z$\"))\n    and (.sha256 == $sha256)\n  ' \"$archive_check_dir/core/VERSION.JSON\" >/dev/null\n  test -s \"$archive_check_dir/core/install.sh\"\n)\n```\n\n记录构建输入、实际归档成员、`VERSION.JSON` 中的归档摘要和入口字节。构建 job 将归档及版本文件随 `dist/` 交接，定版直接采用版本文件的时间戳和摘要，并用同一归档的字节长度生成 `versionJson` 输出。上传取得同次 `dist/` 和这条记录。\n\n## 3. 比较同源构建与交接候选\n\n用两个干净输出目录，同一已确认的源码 SHA、依赖、构建模式及下载根。下例仅在隔离验收的 Node 进程中固定测试时钟，版本插件读取当次时间并写入 `VERSION.JSON`。\n\n```bash\n(\n  set -euo pipefail\n  comparison_dir=\"$(mktemp -d)\"\n  cat > \"$comparison_dir/clock.cjs\" <<'JS'\nDate.now = () => Date.parse('2026-11-25T12:09:05.123Z')\nJS\n  export NODE_OPTIONS=\"--require=\\\"$comparison_dir/clock.cjs\\\"\"\n  export FOUNDRY_SKILLS_DOWNLOAD_BASE_URL=https://downloads.fixture.invalid\n  pnpm --filter @foundry/skills run build --mode release --outDir \"$comparison_dir/first\"\n  pnpm --filter @foundry/skills run build --mode release --outDir \"$comparison_dir/second\"\n  diff -qr \"$comparison_dir/first\" \"$comparison_dir/second\"\n  jq -e '.releaseTimestamp == \"20261125T120905123Z\"' \"$comparison_dir/first/core/VERSION.JSON\" >/dev/null\n)\n```\n\n预期两份输出的文件相对路径和原字节一致。准备发布时核对 `core/VERSION.JSON` 的 `releaseTimestamp` 与候选对象键及版本表条目同值，并比较同次版本文件的 `sha256`、归档实算摘要和定…1680 tokens truncated…。当前已配置的 ID 互异。 [技能名称规则](../../../../packages/skills/build/plugins/vite-plugin-skill/index.ts#L8) · [纯内容技能声明](../../../../packages/skills/utils/define-collection-handle.ts#L15) · [挂载输入和扩展 ID](../../../../packages/skills/src/workflow/plugin/vite-plugin-speckit-mount/mount-script.ts#L84)\n\n- **复跑** 以两项已安装的临时技能声明 `speckit.review.first` 与 `speckit.review.second`，用只计数的 `specify` 替身运行实际生成脚本。结果退出 1，第二次创建 `review` 目录失败，替身已收到一次 CLI 调用。另以 `name: '2-guide'`、`enabled: true`、无 hook 和 command 直接运行生成器，报告「非法挂载技能名称」。\n- **处置 T003** 先区分纯内容与实际挂载项。对实际挂载项按现有扩展契约在构建时检查 ID 冲突。回归核对合法纯内容不会产生注册项，并核对冲突在注册前可见。保留缺件前置检查及真实 CLI 失败传播。 [现有空声明与 CLI 失败回归](../../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L118)\n\n## 已有专项任务接手的问题\n\n| 发现                                                    | 调用影响与证据                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 处置                                                                                                                                |\n| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |\n| 环境仍只按 `release` 布尔值分流，选择被多个插件分别计算 | 独立 CLI 复跑默认、development、prod 均为 11 项，含 profile 与 eval，只有 release 为 7 项并省略 profile。默认 CLI 日志标注 production。`scanSkills` 默认以 CWD 定位 `src`，引擎和挂载配置的默认来源经包内 `#src` 定位。选择与调用根差异为静态发现，见 [Vite 配置](../../../../packages/skills/vite.config.ts#L11)、[集合扫描](../../../../packages/skills/utils/scan-skills.ts#L60)、[引擎发现](../../../../packages/skills/build/plugins/vite-plugin-engine/index.ts#L20)、[挂载扫描](../../../../packages/skills/src/workflow/plugin/vite-plugin-speckit-mount/index.ts#L19) | T006 验证同进程时序，T007 统一来源及同次选择并兼容旧开关，T008 验证发布矩阵和交付材料                                               |\n| 覆盖 `outDir` 时技能目录与资产分离                      | `vite build --mode release --outDir <隔离目录>` 成功，指定目录有 `VERSION`、curl、engine 及发布说明等资产，技能 0 项，固定 `dist/skill` 有 7 项。只打包指定目录的调用会缺技能正文。`write:false` 完整配置实测返回 8 个资产，两个目标目录均未创建。 [目标路径](../../../../packages/skills/utils/scan-skills.ts#L144) · [复制钩子](../../../../packages/skills/build/plugins/vite-plugin-skill/index.ts#L223)                                                                                                                                                                   | T006 固化覆盖参数与内存边界，T007 修复实际写出路径，T008 消费验证                                                                   |\n| 开发挂载的复制名单独立于实际资产                        | `scripts/dev/mount-speckit.sh` 提取内存挂载资产，同时用硬编码的四项名单从源复制。当前配置和名单对应。启用项变更后，静态可见复制名单与生成脚本可能分离。 [内存构建及复制](../../../../scripts/dev/mount-speckit.sh#L74)                                                                                                                                                                                                                                                                                                                                                         | T007 对齐同次选择，T008 核对新增与禁用项、真实入口                                                                                  |\n| 动态挂载代码遗漏于默认类型检查，且存在实错              | 默认 `tsc --noEmit` 通过，`--listFilesOnly` 未列出动态挂载两份 TS。仅在快照扩展 `include` 加入 `src/**/plugin/**/*.ts` 后，`tsc --noEmit -p` 退出 2，`mount-script.ts:51` 的 `frontmatter[1]` 是 `string \\| undefined`，传给 `parse` 引发 TS2345。 [默认范围](../../../../packages/skills/tsconfig.json#L8) · [报错位置](../../../../packages/skills/src/workflow/plugin/vite-plugin-speckit-mount/mount-script.ts#L43)                                                                                                                                                        | T007 纳入检查并修正输入收窄，T008 保留挂载执行回归                                                                                  |\n| `VERSION` 只有源码版本                                  | 各模式实测文件均为 `0.1.0` 加 LF。版本插件从包清单读 `version` 并直接生成一行，当前发布步骤也会把整份文件放进旧归档文件名。 [版本插件](../../../../packages/skills/build/plugins/vite-plugin-version/index.ts) · [清单读取](../../../../packages/skills/utils/read-package-version.ts) · [旧归档命名](../../../../.github/workflows/skills-deploy-common.yml#L81)                                                                                                                                                                                                              | T009 冻结发布标识及版本格式，T014 改用候选身份和固定对象键                                                                          |\n"
  },
  {
    "type": "input_text",
    "text": "发布条款\n\n扫描优先使用集合配置的有效 `enabled`（布尔值或按当前 mode 求值）。当前 `defineCollectionHandle` 默认填入 `enabled: true`；只有扫描实际收到的配置没有 `enabled` 时，才走旧规则：`development` 纳入集合，`release` 和 `production` 仅纳入 `publish: true` 的集合。随后才选择技能级 `enabled`。集合插件发现额外尊重已有 plugin 开关，可以运行没有启用技能但声明了适用插件的启用集合。继续保留已有的缺配置、导入错误、链接和安装名冲突处理，并确认消费者间原有差异的实际影响。\n\n同次快照为技能复制、引擎插件发现、隐匿列表和 Spec Kit 挂载提供依据。真实写出使用当次解析的输出目录，安装映射与技能复制共用包内相对路径。T008 已用含空格的相对和绝对 `outDir` 验证映射与正文在同一输出目录。内存构建返回生成的挂载材料，保持磁盘输出不被改写。测试发布和正式生产的构建制品应包含同次 `core/VERSION.JSON`、`core/install.sh`、适用的引擎和技能、安装映射、说明、许可和实际必要的通知文件。归档成员来自 `core/payload/`。正式生产候选的交付范围和材料由 T019 验收，默认 `build` 继续按上表选择集合。 [T008 分项验证](../implementation/T008.md#分项修复与剩余验收)\n\n## 入口、配置与制品交接\n\n- 完整发布按「测试 → 构建 → 定版 → 上传」调用四个独立的 `skills-job-*.yml` 文件。事件流水线以 `skills-pipeline-*.yml` 命名，按事件选择 job 并声明依赖。首轮范围及后续测试时机见 [规划](../plan.md)。\n- 测试入口沿用 feature/init 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)\n- 事件流水线复用同一组 job，按阶段接入 `release` 和 `production`，核对目标、mode、环境绑定与各自 R2 桶。沿用 SKILL_DEPLOY_RELEASE_R2 / SKILL_DEPLOY_R2 的账户和桶变量以及共用凭据。计划给相应前缀提供 DOWNLOAD_BASE_URL 非秘密配置。R2 凭据只在上传作业注入。上传作业执行受信工作流版本的脚本，候选字节作为输入读取。\n- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。构建使用与门禁一致的锁定依赖和工具配置，生成目标模式的 `dist/` 并以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。\n- Vite 各生产插件直接写入 `dist/core/` 和 `dist/docs/`。`core/payload/` 展开引擎与技能。`vite-plugin-pack-sha` 用 GNU tar 打包该目录内的文件，生成 `core/payload.gz` 后，把归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON` 的 `sha256`。`core/install.sh` 提供同次入口，归档之外的发布说明、许可和技能清单位于 `docs/`。定版只读取同次 `core/VERSION.JSON` 和 `core/payload.gz` 的字节长度，沿用时间戳和 SHA-256，填入下载地址后通过 `versionJson` 输出单条 JSON。\n- 上传下载同次 `skills-build-dist`，原样使用 `core/payload.gz` 和 `core/install.sh`。定版通过 `on.workflow_call.outputs` 导出 `versionJson`，外层流水线通过 `needs` 取值并作为 `with.versionJson` 传给上传 job。上传随后通过 S3 判断目标桶根 `release.json` 是否存在。明确缺表时创建本地空表，已有表时下载并保留同次 GET 的源 ETag。两个分支都交接本地版本表路径，供后续将 `versionJson` 的条目置顶。源 ETag 或缺失状态用于最后一步条件写表。[数据模型](../data-model.md)\n- 版本插件在构建开始时向时钟取值一次，将 `packageVersion` 和 `releaseTimestamp` 写入 `core/VERSION.JSON`。定版使用同次版本文件的 `releaseTimestamp` 确定固定对象键和版本表 `version`，并将该文件的 `sha256` 原样交给版本表。`core/VERSION.JSON` 缺失或无效时定版失败。同次归档的实算摘要应与构建版本文件及定版记录相符，由独立验收核对。上传作业核对归档对象键、`versionJson` 和版本表采用同一版本值。 [候选字段](../data-model.md#发布候选)\n- 从调度进入到版本表写入完成，整条事件发布流水线按已验证目标分组，启用 queue: max 且不取消在途。多次触发以实际成功登记顺序置顶。队列满由平台取消，保留运行记录。旧工作流运行的重新尝试不进入部署，维护者另行触发时生成独立候选。 [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)\n\n## R2 写入与核验顺序\nspecs/skills/003-skills-release-pipeline/spec.md:68:2. 在集合按布尔值启用时，只交付其中启用且符合现有交付规则的技能。集合关闭时，组内技能即使开启也应全部跳过。\nspecs/skills/003-skills-release-pipeline/spec.md:83:4. 当同一提交的必需测试失败、被跳过或尚未执行，或者归档、入口、索引任一交接材料缺失或归档核验失败时，发布不得将本次版本列为已交付。\nspecs/skills/003-skills-release-pipeline/spec.md:147:- **FR-012** 测试和生产的每次发布均须由测试作业针对候选提交运行三组真实最小用例，验证三环境集合选择、默认安装首条以及连续两次发布。三组全部通过且被测提交与候选提交一致才允许发布，结果须可追溯到被测提交。\nspecs/skills/003-skills-release-pipeline/spec.md:148:- **FR-013** 测试环境须保留当前 `feature/init` 推送和可复用调用。现有入口在底座阶段继续承接发布，新入口接通三组测试门禁后再接替。切换须保持现有调用方可用，同一事件只允许触发一条发布链。分支删除事件跳过部署。测试桶独立验收时须按实际对象键经 S3 回读三份材料，核对同次运行的归档 SHA-256、入口原字节和索引首条与候选身份。公网根补齐后须用真实公开入口验下载安装。测试、对象回读和公网安装须各自记录通过、失败或缺前置未执行的证据。\nspecs/skills/003-skills-release-pipeline/spec.md:149:- **FR-014** 生产入口接入所需的测试环境验收证据为 FR-012 的三组门禁和 FR-013 的测试桶对象回读均通过。测试桶公网安装作为地址补齐后的独立验收。正式生产候选沿用 Vite 的 `production` 模式，由生产发布入口选定交付范围并生成完整发布材料，使用相同的版本和发布契约写入生产桶。实际外部部署、发布和资源变更须有适用授权。\nspecs/skills/003-skills-release-pipeline/spec.md:150:- **FR-015** 完整发布须按「测试 → 构建 → 定版 → 上传」调用四个独立 job。每个 job 定义在单独的 `skills-job-*.yml` 可复用工作流文件中。首轮交付四个 job 文件及各自的基础逻辑，随后逐文件完成业务操作，每项操作对应一个 step，相关测试随 step 实施。四个 job 均完成后，再设计使用 `skills-pipeline-*.yml` 命名的事件流水线，按事件需要编排 job。\nspecs/skills/003-skills-release-pipeline/spec.md:164:- **SC-002** 同一提交三组门禁用例全部有真实执行结果。任一失败、跳过或未执行时的错误放行次数为 0。切换入口时核对推送与可复用调用均可用，重复触发发布和因切换导致的调用失效均为 0。\nspecs/skills/003-skills-release-pipeline/checklists/requirements.md:11:- [ ] 规格以行为、交付和兼容接口约束表达要求，环境传递、流水线编排和并发控制的实现选择留给规划。\n"
  },
  {
    "type": "input_text",
    "text": "工具与已提交输入\nmise.toml\npnpm-workspace.yaml\npnpm-workspace.yaml:1:minimumReleaseAgeExcludePrune: true\n"
  },
  {
    "type": "input_text",
    "text": "工作流调用者与安装的行为\n.github/workflows/skills-deploy-release.yml:23:    uses: ./.github/workflows/skills-test.yml\n.github/workflows/skills-deploy-release.yml:30:    uses: ./.github/workflows/skills-deploy-common.yml\npackages/skills/tests/distribution/pipeline-workflow.test.mjs:32:  assert.equal(release.jobs.test.uses, './.github/workflows/skills-test.yml')\npackages/skills/tests/distribution/pipeline-workflow.test.mjs:35:  assert.equal(release.jobs.deploy.uses, './.github/workflows/skills-deploy-common.yml')\n#!/usr/bin/env bash\nset -euo pipefail\n\nrequested_version='latest'\nhidden=false\nauto_mount=true\n\nfor argument in \"$@\"; do\n  case \"$argument\" in\n    --hidden) hidden=true ;;\n    --no-mount) auto_mount=false ;;\n    *) requested_version=\"${argument:-latest}\" ;;\n  esac\ndone\n\nrelease_url='https://downloads.example.com/releases/0.1.0'\n\nfor tool in curl node npm tar uv; do\n  if ! command -v \"$tool\" >/dev/null 2>&1; then\n    printf '缺少依赖：%s，请先安装。\\n' \"$tool\" >&2\n    exit 2\n  fi\ndone\n\ndownload_root=\"$HOME/.cache/agent-foundry/tmp\"\nmkdir -p -- \"$download_root\"\ndownload_dir=\"$(mktemp -d \"$download_root/install.$(date +%Y%m%d-%H%M%S).XXXXXX\")\"\n\ntrap 'rm -rf -- \"$download_dir\"' EXIT\n\n# 依赖和 npm 缓存只放在本次临时目录，退出时一起清理。\nnpm install --global=false \\\n  --prefix \"$download_dir/deps\" \\\n  --cache \"$download_dir/npm-cache\" \\\n  --no-save --no-package-lock --no-audit --no-fund \\\n  node-jq\n\njq_cli=\"$download_dir/deps/node_modules/node-jq/bin/jq\"\nversion=\"$(\"$jq_cli\" -nr --arg version \"$requested_version\" '$version')\"\nprintf '请求版本：%s\\n' \"$version\"\n\ncurl \\\n  --fail --silent --show-error --location \\\n  --proto '=https' --proto-redir '=https' \\\n  --connect-timeout 10 --max-time 120 \\\n  --output \"$download_dir/release.json\" \\\n  \"${release_url%/}/release.json\"\n\n# 版本表是数组，最新版本放在第一条。\nif ! release_entry=\"$(\"$jq_cli\" -ce --arg version \"$version\" '\n  if type != \"array\" then error(\"版本表必须是数组\") else . end\n  | (if $version == \"latest\" then .[:1] else map(select(.version == $version)) end)\n  | if length == 1 then .[0] else error(\"版本不存在或重复\") end\n  | select((.version | type) == \"string\" and (.version | length) > 0)\n  | select((.url | type) == \"string\" and (.url | startswith(\"https://\")) and (.url | test(\"[[:space:][:cntrl:]]\") | not))\n  | select(.sha256 | type == \"string\" and test(\"\\\\A[0-9a-f]{64}\\\\z\"))\n  | { version, url, sha256 }\n' \"$download_dir/release.json\")\"; then\n  printf '版本不存在或版本表无效（需包含有效的 HTTPS url 和 64 位小写十六进制 sha256）：%s\\n' \"$version\" >&2\n  exit 2\nfi\n\nversion=\"$(\"$jq_cli\" -er '.version' <<< \"$release_entry\")\"\ndownload_url=\"$(\"$jq_cli\" -er '.url' <<< \"$release_entry\")\"\nexpected_sha256=\"$(\"$jq_cli\" -er '.sha256' <<< \"$release_entry\")\"\ndownloaded_content=\"$download_dir/content\"\ncurl \\\n  --fail --silent --show-error --location \\\n  --proto '=https' --proto-redir '=https' \\\n  --connect-timeout 10 --max-time 120 \\\n  --output \"$downloaded_content\" \\\n  \"$download_url\"\n\nactual_sha256=\"$(node --input-type=commonjs -e 'const crypto = require(\"node:crypto\"); const fs = require(\"node:fs\"); process.stdout.write(crypto.createHash(\"sha256\").update(fs.readFileSync(process.argv[1])).digest(\"hex\"))' \"$downloaded_content\")\"\nif [[ \"$actual_sha256\" != \"$expected_sha256\" ]]; then\n  printf '下载内容 SHA-256 校验失败：期望 %s，实际 %s\\n' \"$expected_sha256\" \"$actual_sha256\" >&2\n  exit 2\nfi\n\nextract_dir=\"$download_dir/extracted\"\nmkdir -p -- \"$extract_dir\"\ntar -xzf \"$downloaded_content\" -C \"$extract_dir\"\n\nskills_source=\"$extract_dir/skill\"\n[[ -d \"$skills_source\" ]] || { printf '技能包缺少 skill/ 目录\\n' >&2; exit 2; }\nskill_directories=\"$download_dir/skill-directories\"\nfind \"$skills_source\" -mindepth 2 -maxdepth 2 -type d -print0 > \"$skill_directories\"\n[[ -s \"$skill_directories\" ]] || { printf '技能包中没有技能目录\\n' >&2; exit 2; }\n\nworking_directory=\"$PWD\"\nskills_root=\"$working_directory/.agents/skills\"\nmkdir -p -- \"$skills_root\"\n\nsuccessful_skills=()\ninstall_status=0\nwhile IFS= read -r -d '' skill_directory; do\n  skill_name=\"${skill_directory##*/}\"\n  installed_path=\"$skills_root/$skill_name\"\n  if [[ -e \"$installed_path\" || -L \"$installed_path\" ]]; then\n    printf '目标技能已存在，拒绝覆盖：%s\\n' \"$installed_path\" >&2\n    install_status=2\n    break\n  fi\n  if cp -R -- \"$skill_directory\" \"$installed_path\"; then\n    successful_skills+=(\"$installed_path\")\n  else\n    install_status=$?\n    break\n  fi\ndone < \"$skill_directories\"\n    record = json.loads(prepared[\"versionJson\"])\n    s3 = {\n        \"R2_ACCOUNT_ID\": \"fixture\", \"R2_BUCKET_NAME\": BUCKET,\n        \"AWS_ENDPOINT_URL_S3\": f\"http://127.0.0.1:{server.server_port}\",\n        \"AWS_ACCESS_KEY_ID\": \"fixture\", \"AWS_SECRET_ACCESS_KEY\": \"fixture\",\n    }\n    steps = {step[\"id\"]: step for step in upload if \"id\" in step}\n    source = run(steps[\"check-release-table\"], upload_dir, s3, status=254 if read_error else 0)\n    if read_error:\n        return record\n    missing = source[\"source_missing\"]\n    branch = \"create-release-table\" if missing == \"true\" else \"download-release-table\"\n    assert steps[branch][\"if\"] == f\"steps.check-release-table.outputs.source_missing == '{missing}'\"\n    base = run(steps[branch], upload_dir, s3)\n    table = run(steps[\"generate-release-table\"], upload_dir, {\n        \"SOURCE_TABLE_PATH\": base[\"path\"], \"VERSION_JSON\": prepared[\"versionJson\"],\n    })\n    staged = run(steps[\"assemble-release-files\"], upload_dir, {\n        \"ARCHIVE_KEY\": archive_key(record[\"version\"]), \"RELEASE_TABLE_PATH\": table[\"path\"],\n    }, cwd=upload_dir / artifact_name / \"core\")\n    assert staged[\"archive_key\"] == archive_key(record[\"version\"])\n    run(upload[-1], upload_dir, {\n        **s3, \"ARCHIVE_KEY\": staged[\"archive_key\"], \"SOURCE_MISSING\": missing, \"SOURCE_ETAG\": base.get(\"source_etag\", \"\"),\n    }, cwd=staged[\"path\"], status=status)\n    return record\n\n\ndef get(server, key):\n    \"\"\"在验收阶段独立读取桶内对象。\"\"\"\n    with urlopen(f\"http://127.0.0.1:{server.server_port}/{BUCKET}/{key}\", timeout=5) as response:\n        return response.read()\n\n\ndef verify():\n    \"\"\"验证同一桶先后登记两版及失败路径。\"\"\"\n    assert which(\"aws\"), \"连续发布回归需要 PATH 中的 AWS CLI v2\"\n    prepare, upload = workflow_steps()\n    prepare = prepare[\"jobs\"][\"prepare-release\"][\"steps\"]\n    upload = upload[\"jobs\"][\"upload\"][\"steps\"]\n    with TemporaryDirectory(prefix=\"foundry-test-release-\") as scratch, ThreadingHTTPServer((\"127.0.0.1\", 0), ObjectStore) as server:\n        root = Path(scratch)\n        server.objects, server.requests = {}, []\n        server.read_error, server.fail_key, server.concurrent_table = False, None, None\n        worker = Thread(target=server.serve_forever, daemon=True)\n        worker.start()\n        try:\n            first_artifact = fixture_artifact(root / \"first\", \"20261201T010000000Z\", \"0.2.0\")\n            second_artifact = fixture_artifact(root / \"second\", \"20261201T020000000Z\", \"0.1.0\")\n            published = []\n            for artifact in (first_artifact, second_artifact):\n                server.requests.clear()\n                record = publish(prepare, upload, server, root / f\"publish-{artifact.name}\", artifact)\n                key = archive_key(record[\"version\"])\n                expected_reads = [(\"LIST\", TABLE)] + ([(\"GET\", TABLE)] if published else [])\n                assert server.requests == expected_reads + [(\"PUT\", key), (\"PUT\", ENTRY), (\"PUT\", TABLE)], server.requests\n                archive = get(server, key)\n                assert archive == (artifact / \"core/payload.gz\").read_bytes()\n                assert (record[\"bytes\"], record[\"sha256\"], record[\"url\"]) == (len(archive), digest(archive), f\"{DOWNLOAD_BASE}/{key}\")\n                assert get(server, ENTRY) == (artifact / \"core\" / ENTRY).read_bytes()\n                published.insert(0, record)\n                assert json.loads(get(server, TABLE)) == published\n                print(f\"{artifact.name} 发布与独立读取通过\", flush=True)\n\n            first_key = archive_key(published[1][\"version\"])\n            assert get(server, first_key) == (first_artifact / \"core/payload.gz\").read_bytes()\n            previous_table = get(server, TABLE)\n\n            server.requests.clear()\n            publish(prepare, upload, server, root / \"duplicate\", first_artifact, status=254)\n            assert server.requests == [(\"LIST\", TABLE), (\"GET\", TABLE), (\"PUT\", first_key)]\n            assert get(server, TABLE) == previous_table and get(server, first_key) == (first_artifact / \"core/payload.gz\").read_bytes()\n            print(\"固定归档冲突终止\", flush=True)\n\n            server.requests.clear()\n            failing = fixture_artifact(root / \"failing\", \"20261201T030000000Z\", \"0.3.0\")\n            server.fail_key = ENTRY\n            record = publish(prepare, upload, server, root / \"write-error\", failing, status=254)\n            assert server.requests == [(\"LIST\", TABLE), (\"GET\", TABLE), (\"PUT\", archive_key(record[\"version\"])), (\"PUT\", ENTRY)]\n            assert get(server, TABLE) == previous_table\n            server.fail_key = None\n            print(\"中途写入失败，版本表保留且请求无重试\", flush=True)\n\n            server.requests.clear()\n            server.concurrent_table = json.dumps(published, indent=2).encode()\n            concurrent_table = server.concurrent_table\n            racing = fixture_artifact(root / \"racing\", \"20261201T040000000Z\", \"0.4.0\")\n            record = publish(prepare, upload, server, root / \"race\", racing, status=254)\n            assert server.requests == [(\"LIST\", TABLE), (\"GET\", TABLE), (\"PUT\", archive_key(record[\"version\"])), (\"PUT\", ENTRY), (\"PUT\", TABLE)]\n            assert get(server, TABLE) == concurrent_table\n            print(\"源 ETag 变化时保留竞争方写入的版本表\", flush=True)\n\n            server.requests.clear()\n            server.read_error = True\n            publish(prepare, upload, server, root / \"read-error\", racing, read_error=True)\n            assert server.requests == [(\"LIST\", TABLE)]\n            print(\"读表失败时没有写入\", flush=True)\n        finally:\n            server.shutdown()\n            worker.join()\n\n\nif __name__ == \"__main__\":\n    verify()\n"
  },
  {
    "type": "input_text",
    "text": "JSDoc 与既有工作流测试约定\n---\nname: document-changed-symbols\ndescription: 每次编码 agent 执行 TypeScript、JavaScript、Vue 或相关前端代码编辑时都必须使用。要求为本次新增或修改的每个函数、方法、变量、常量、ref、computed、类字段、类型别名、接口、枚举、导出符号和配置声明，在声明上方补充多行 JSDoc 注释。当用户要求补充 JSDoc 或改动符号注释时也必须使用。\ndestructive: false\n---\n\n# 改动符号 JSDoc 注释\n\n## 核心规则\n\n每次编辑 TypeScript、JavaScript、Vue 或相关前端代码时，凡是本次新增的声明，或本次修改了行为、签名、类型、初始值、业务含义的声明，都必须在声明正上方添加或保留准确的多行 JSDoc 注释。\n\n需要覆盖的改动符号包括：\n\n- 函数、方法、构造函数、赋值给标识符的回调函数、组合式函数、hook、事件处理函数和计算辅助函数。\n- 变量、常量、ref、reactive 状态、类字段，以及新增或语义变化的解构别名。对象字面量属性、interface/type 属性、枚举成员等内部成员不单独挂注释，按下方执行流程第 5 条收拢到外层声明。\n- 类型、接口、枚举、类型别名、类、模块、导出对象和 schema 定义。\n\n不要为了满足规则去给无关的旧代码批量补注释，除非它们属于同一个被修改声明块且不补会造成风格或含义不一致。\n\n## 执行流程\n\n1. 编辑前，先识别这次可能会新增或修改的声明。\n2. 编辑时，在每个改动声明的正上方放置多行 JSDoc 块，格式必须是：`/**` 开始，中间每行以 `*` 开头，` */` 结束。\n3. JSDoc 块至少包含一句职责说明；函数、方法、回调、复杂类型或有约束的声明，应按需添加 `@param`、`@returns`、`@template`、`@property`、`@throws` 等标签。\n4. 不要使用单行 `/** ... */`、普通 `//`、普通 `/* ... */`、Python docstring、Go 导出注释等格式替代 JSDoc。\n5. **不在声明内部写注释**：对象字面量、interface/type 的属性、枚举成员、泛型参数等声明内部（如属性上方）不放 JSDoc；属性语义收拢到外层声明（接口、类型别名、常量、函数）的 JSDoc 块里统一描述。JSDoc 只挂在外层声明正上方。\n6. 注释要简短、事实准确，说明符号的职责、含义或约束，不要写“这是新增/修改的函数”。\n7. 完成编辑后检查 diff，确认每个改动声明上方都有准确的多行 JSDoc 注释。\n8. 使用中文写注释\n\n## 注释质量\n\n优先描述意图、约束或业务含义。\n\n推荐：\n\n```ts\n/**\n * 将承运商对账原始行转换为表格可渲染的数据。\n *\n * @returns 标准化后的对账行集合。\n */\nconst reconciliationRows = computed(() => normalizeRows(rawRows.value))\n\n/**\n * 提交选中的订单发起仓库取消流程。\n *\n * @param orderIds 需要取消的订单 ID 列表。\n * @returns 取消流程提交完成后的 Promise。\n */\nfunction submitWarehouseCancel(orderIds: string[]) {\n  // ...\n  return Promise.resolve()\n}\n```\n\n避免：\n\n```ts\n/** submitWarehouseCancel 函数。 */\nfunction submitWarehouseCancel() {}\n\n// 提交选中的订单发起仓库取消流程。\nfunction submitWarehouseCancel() {}\n\n/** 新变量。 */\nconst value = 1\n```\n\n## 边界情况\n\n- 如果匿名内联回调无法自然放置直接注释，且该回调有独立业务含义，优先提取为带多行 JSDoc 注释的命名常量。\n- 如果声明已经有准确的多行 JSDoc 注释，只在本次改动导致注释过期时更新它。\n- 即使项目平时不给简单局部变量写 JSDoc 注释，只要用户明确要求本次改动的变量要有注释，就按本技能执行。\n- 不要用单行 JSDoc 或普通行注释凑数；格式不符合多行 JSDoc 时视为未完成。\n- 对生成文件、压缩文件、lockfile、snapshot 或机器维护的产物，不主动添加手写 JSDoc 注释，除非用户明确要求修改这些文件并补注释。\n\n## 验证清单\n\n结束前检查最终 diff，并确认：\n\n- 每个新增声明的正上方都有多行 JSDoc 注释。\n- 每个修改了行为、签名、类型、初始值或业务含义的声明，都有或保留了准确的多行 JSDoc 注释。\n- 注释简洁、有用，并符合附近代码的语言和风格。\n- 改动声明的内部（对象字面量、interface/type 属性、枚举成员、泛型参数上方）没有新增 JSDoc 或行注释，属性语义已收拢到外层声明的 JSDoc 块。\n- 没有对无关旧代码做大范围注释补充或格式扰动。\n\n测试词和触发示例见 [test-prompts.md](references/test-prompts.md)。\n# Writing Good Tests\n\n**Load this reference when:** writing or changing tests, adding mocks, or\nadding cleanup/helper methods for tests.\n\n## Overview\n\nA test exists to catch a specific break. Two principles govern everything\nhere:\n\n```\n1. Every test names the break it catches\n2. Every test exercises the real thing\n```\n\nStrict TDD produces both naturally: a test written first and watched\nfailing against real code has already proven it can fail, and only earns\na mock when the real dependency proves slow or external.\n\n## Principle 1: Name the Break\n\nBefore writing the test body, answer: **what production change should\nmake this test fail &#8212; and is that change a bug or a decision?** A test\nearns its place by catching a wrong branch, missing side effect, wrong\nargument, boundary case, or broken contract.\n\n**Derive expectations independently.** Use literals and hand-checked\nfixtures; table-driven tests with literal `want` values are the preferred\nshape. An expectation computed by the code under test &#8212; or its helpers &#8212;\npasses no matter what that code does:\n\n```typescript\n// ❌ Mirror assertion: the same builder computes both sides &#8212; always true\nconst expected = buildSearchQuery({ tag: 'urgent' });\nexpect(buildSearchQuery({ tag: 'urgent' })).toBe(expected);\n\n// ✅ Hand-derived literal\nexpect(buildSearchQuery({ tag: 'urgent' })).toBe('tag:\"urgent\"');\n```\n\n**No change detectors.** If only intentional decisions can fail a test &#8212;\na constant's value, exact message wording, private structure &#8212; it fires\non redesign and sleeps through bugs. Test the behavior that depends on\nthe decision: not `expect(MAX_RETRIES).toBe(5)` but \"a failing call is\nretried 5 times and the 6th attempt never happens.\"\n\n**Behavior, not text.** Asserting that a script, skill, or config\ncontains an exact line proves only that the source is the source. Run\nscripts against controlled inputs and assert outputs, side effects, or\nexit codes. Documents that instruct agents are tested by the consuming\nagent's behavior (superpowers:writing-skills); prose for humans earns no\ntest at all.\n\n**Your code, not the framework.** Test the contract your code makes at\nits boundaries &#8212; the route you register, the query you emit, the payload\nyou produce. Upstream mechanics are their maintainers' tests to write\n(the classic: asserting your router invokes a registered handler &#8212; that\nis the framework's test, not yours). When upstream behavior genuinely\nsurprised you, write one narrow characterization test naming the\nassumption. The same boundary applies inside your code: constructors,\ngetters, constants, and trivial forwarding earn tests only when they\nvalidate, normalize, default, derive, enforce, or cause side effects &#8212;\notherwise assert the first consumer-visible result that depends on them.\n\n### Gate Function\n\n```\nBEFORE writing the test body:\n  Name the production change that would make this test fail.\n\n  Cannot name one            → redesign around an observable behavior\n  \"The source text changed\"  → run the artifact and assert its effects\n  Only intentional decisions → change detector; test the behavior\n                               that depends on the decision\n\n  Confirm the expected value is derived without the code under test.\n  IF it reuses the code's logic or helpers:\n    Replace it with a literal or hand-checked fixture\n```\n\n## Principle 2: Exercise the Real Thing\n\n**The mock earns no assertions.** A mock assertion passes when the mock\nis present and fails when it is absent &#8212; it says nothing about the\ncomponent. Assert the real component's behavior; if the mock is what you\nare checking, unmock it or delete the assertion.\n\n```typescript\n// ✅ Real behavior\nexpect(screen.getByRole('navigation')).toBeInTheDocument();\n\n// ❌ Mock existence\nexpect(screen.getByTestId('sidebar-mock')).toBeInTheDocument();\n```\n\n**your human partner's correction:** \"Are we testing the behavior of a\nmock?\"\n\n**Mock at the right level.** Learn every side effect of the real method\nbefore replacing it; mock the slow or external operation and keep what\nthe test depends on real. When unsure, run the test against the real\nimplementation first and observe what actually needs to happen.\n\n```typescript\n// ❌ The mock swallows the config write that duplicate detection reads\nvi.mock('ToolCatalog', () => ({\n  discoverAndCacheTools: vi.fn().mockResolvedValue(undefined)\n}));\n\n// ✅ Mock only the slow server startup; the config write stays real\n"
  }
]
~~~

<!-- foundry-detail-source WwogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAiU2NyaXB0IGNvbXBsZXRlZFxuV2FsbCB0aW1lIDAuMCBzZWNvbmRzXG5PdXRwdXQ6XG4iCiAgfSwKICB7CiAgICAidHlwZSI6ICJpbnB1dF90ZXh0IiwKICAgICJ0ZXh0IjogIuS4iee7hOmXqOemgeS4jue8uuWJjee9rlxuV2FybmluZzogdHJ1bmNhdGVkIG91dHB1dCAob3JpZ2luYWwgdG9rZW4gY291bnQ6IDUxODApXG5Ub3RhbCBvdXRwdXQgbGluZXM6IDE2NVxuXG4jIOmqjOaUtuaMh-WNl--8muS4u-e6v-aKgOiDveaMieeOr-Wig-aehOW7uuS4juWPkeW4g1xuXG7lnKjlip_og73lrp7njrDlkI7mjInku6XkuIvmraXpqqTlpI3pqozvvIzni6znq4vkv53lrZjpl6jnpoHjgIFTMyDlm57or7vlkozlhaznvZHlronoo4Xnu5PmnpzjgILlvZPliY3op4TliJLnu6fmib_lt7LmoLjlr7nnmoTln7rnur_vvIzlsJrml6DmlrDlip_og73pg6jnvbLnu5PmnpzjgIIgW-iMg-WbtOS4jueOsOeKtl0oc3BlYy5tZCkgwrcgW-aVsOaNruaooeWei10oZGF0YS1tb2RlbC5tZClcblxu6aaW6L2u5Lqk5LuY5Zub5LiqIGpvYiDmlofku7blj4rlkIToh6rnmoTln7rnoYDpgLvovpHvvIzov5DooYzpqozmlLbpmo_lkITmlofku7bnmoTkuJrliqEgc3RlcCDlrp7mlr3jgILlm5vkuKogam9iIOWujOaIkOWQjuWGjeiuvuiuoea1i-ivleeOr-Wig-a1geawtOe6v--8jOaguOWvueWQjOasoeWItuWTgeS6pOaOpeOAgeaOkumYn-WSjOaUvuihjOe7k-aenOOAgiBb6KeE5qC85r6E5riFXShzcGVjLm1kI3Nlc3Npb24tMjAyNi0xMS0zMClcblxuIyMgMS4g5pys5Zyw5bel5YW35ZKM5Z-657q_XG5cbuS7peW-hemqjOivgeeahOaYjuehruaPkOS6pOW7uueri-W5suWHgOW3peS9nOWMuuOAguWuieijheS7k-W6k-mUgeWumuS-nei1luWPiiBtaXNlIOW3peWFt-mTvuOAguWuieijhemqjOaUtumcgOimgSBMaW51eOOAgUJhc2jjgIFjdXJs44CBTm9kZeOAgW5wbeOAgXRhcuOAgWpx44CBdXbvvIznnJ_lrp7mjILovb3lj6bpnIDlt7LliJ3lp4vljJbnmoTpmpTnprsgU3BlYyBLaXQg6aG555uu5LiOIFNwZWNpZnnjgIJUMDA4IOeUqOmalOemuyBWaXRlIOaehOW7uuajgOafpeato-W8j-aMgui9veS6p-eJqeWPiuWGheWtmOaehOW7uuihjOS4uu-8jOS4jeiwg-eUqOS4tOaXtuaJi-WKqOaMgui9veiEmuacrOOAguaKgOiDveW9kuaho-eUsSBWaXRlIOWcqOWGmeebmOaehOW7uuaXtuiwg-eUqCBHTlUgdGFyIOeUn-aIkOOAglxuXG5gYGBiYXNoXG5naXQgcmV2LXBhcnNlIEhFQURcbnBucG0gaW5zdGFsbCAtLWZyb3plbi1sb2NrZmlsZVxucG5wbSAtLWZpbHRlciBAZm91bmRyeS9wcmVzZXQtY29uZmlnIHJ1biBidWlsZFxucG5wbSAtLWZpbHRlciBAZm91bmRyeS9za2lsbHMgcnVuIGNoZWNrLXR5cGVzXG5wbnBtIC0tZmlsdGVyIEBmb3VuZHJ5L3NraWxscyBydW4gbGludFxucG5wbSAtLWZpbHRlciBAZm91bmRyeS9za2lsbHMgcnVuIHRlc3Rcbm5vZGUgLS10ZXN0IHBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24ve3ZpdGUtcGx1Z2luLXNraWxsLHZpdGUtcGx1Z2luLWVuZ2luZSxzcGVja2l0LW1vdW50LGhpZGRlbi1jb250cmFjdH0udGVzdC5tanNcbm5vZGUgLS10ZXN0IHBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24ve3BpcGVsaW5lLXdvcmtmbG93LHJ1bm5lci1hcmNoaXZlLGNvbGxlY3Rpb24tbW9kZSx2aXRlLW1vZGV9LnRlc3QubWpzXG5gYGBcblxu6aKE5pyf5ruh6Laz55uu5qCH5YyF55qE57G75Z6L5qOA5p-l5ZKM55u45YWz5Zue5b2S44CC6aqM6K-B5a6e6ZmF5Yqo5oCB5Yqg6L2955qE5oyC6L295a2Q5o-S5Lu25Lmf6L-b5YWl57G75Z6L5qOA5p-l44CC5q2k5YmN5Z-657q_5Li6IE5vZGUgNjQg6aG55ZKMIFB5dGhvbiAzOSDpobnvvIxOb2RlIOi_kOihjOWJjemcgOWFt-WkhyBqceOAguW3peS9nOa1geS4juW9kuaho-WbnuW9kuivu-WPlueOsOihjCBZQU1M77yM5qC45a-555yf5a6eIFZpdGUg5p6E5bu644CB5p6E5bu65Yi25ZOB5Lqk5o6l5ZKM57uE6KOF5aSx6LSl5L-h5Y-344CCXG5cbiMjIDIuIOWcqOWQjOS4gOaPkOS6pOi_kOihjOS4iee7hOmXqOemgVxuXG7lrp7njrDpmLbmrrXmj5DkvpvmioDog73ljIUgdGVzdDpyZWxlYXNlIOWRveS7pO-8jENJIOS4juacrOWcsOmqjOaUtuWdh-iwg-eUqOWQjOS4gOS4quWFpeWPo-OAguaPkOS6pOaguOWvueWQjuaJp-ihjOWmguS4i-WRveS7pOOAglxuXG5gYGBiYXNoXG5jb21tYW5kIC12IGpxXG5jb21tYW5kIC12IHV2XG5naXQgcmV2LXBhcnNlIEhFQURcbnBucG0gLS1maWx0ZXIgQGZvdW5kcnkvc2tpbGxzIHJ1biB0ZXN0OnJlbGVhc2VcbmBgYFxuXG58IOeUqOS-iyAgICAgICAgIHwg6L6T5YWl5ZKM5pON5L2cICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8IOmihOacn-inguWvnyAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHxcbnwgLS0tLS0tLS0tLS0tIHwgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gfCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tIHxcbnwg5oyJ546v5aKD6YCJ5oupICAgfCDov5DooYzml6Dlj4LmlbDnmoQgYGJ1aWxkYCDku6Xlj4rmmL7lvI8gYC0tbW9kZSBkZXZlbG9wbWVudGDjgIFgLS1tb2RlIHJlbGVhc2Vg44CBYC0tbW9kZSBwcm9kdWN0aW9uYO-8jOWKoOWFpembhuWQiOS4juaKgOiDvee6p-W8gOWFs-WkueWFt-OAgiAgICAgICAgICAgICAgICAgICAgICAgICAgIHwg6buY6K6k5LiO5pi-5byPIGBwcm9kdWN0aW9uYCDpgInmi6nkuIDoh7TvvJvlkIQgbW9kZSDmjInphY3nva7ov4fmu6Tpm4blkIjvvIxgcmVsZWFzZWAg55Sf5oiQ5rWL6K-V5Y-R5biD5p2Q5paZ44CC5pyq55-lIG1vZGUg5aSx6LSl44CCICAgICAgICAgICAgICAgICAgICB8XG58IOWuieijheWZqOmAieWMhSAgIHwg55Sf5oiQ5Lik5Lu95qCH6K6w5LiN5ZCM55qE55yf5a6e5b2S5qGj77yM55So6ZqU56a7IEhUVFBTIOWkueWFt-aPkOS-m-WAkuW6j-eJiOacrOS4juagueWFpeWPo-OAguWIhuWIq-m7mOiupOmAiemmluadoeOAgeaYvuW8j-mAieWPpuS4gOadoe-8jOWGjeWIhuWIq-iuqSBTSEEtMjU244CB6ZW_5bqm5ZKM5LiL6L295Zyw5Z2A5LiO54mI5pys5LiN5LiA6Ie044CCIHwg6K-35rGC55qE5LiL6L295Zyw5Z2A5LiO5a6e6ZmF5a6J6KOF5paH5Lu26YO95a-55bqU6YCJ5Lit6K6w5b2V44CC5LiJ57G75aSx6LSl5ZCE6L-U5Zue5aSx6LSl5LiU5peg6aG555uu5YaZ5YWl44CC6buY6K6k5oyC6L2944CBLS1uby1tb3VudOOAgS0taGlkZGVuIOayv-WOn-aOpeWPo-WkjeaguOOAgiB8XG58IOaMgeS5heWMluS4jumhuuW6jyB8IOWcqOeLrOeri-WvueixoeWtmOWCqOi-ueeVjOaJp-ihjOWunumZheeJiOacrOWHhuWkh-WPiuWPkeW4g-mAu-i-ke-8jOmmluWPkeWQjuihpeWPkeaXp-aPkOS6pO-8jOW5tuaooeaLn-WQjOebruagh-i_nue7reivt-axguOAgeivu-ihqOmUmeivr-OAgeadoeS7tuWGsueqgeWSjOS4remAlOWGmeWFpeWksei0peOAgiAgICAgICAgICAgICAgICAgICAgICAgIHwg56ys5LiA6L2u5LuO56Gu6K6k57y65aSx5byA5aeL77yM56ys5LqM6L2u572u6aG25bm25L-d55WZ6aaW5Y-R44CC5b2S5qGj55uu5b2V5LiO5ZCM5qyh5p6E5bu654mI5pys5qCH6K-G5LiA6Ie044CC5aSx6LSl6L-Q6KGM6Zu26YeN6K-V44CB6Zu25pyq5a6M5pW05p2h55uu55m76K6w44CCICAgICAgICAgICAgfFxuXG7mnKzlnLDpmpTnprvpl6jnpoHml6DpnIDnnJ_lrp7mobblh63mja7jgILkvZzkuJror4Hmja7kv53nlZnkuInnu4Tnu5PmnpzjgIHooqvmtYvmj5DkuqTjgIHlhbPplK7kuqfnianlkozlpLHotKXpmLbmrrXjgILlpLHotKXjgIHlt6XlhbfnvLrlpLHlkozlv4XpnIDmtYvor5Xot7Pov4flnYfpmLvmraLmlL7ooYzjgIJSMiDlr7nosaHor63kuYnmsr_kuIrkvKAgam9iIOeahOaKgOacr-WJjee9rumqjOivgeOAguWbm-S4qiBqb2Ig5a6M5oiQ5ZCO77yM5Zyo5rWL6K-V546v5aKD5rWB5rC057q_6IGU6LCD6Zi25q616aqM6K-B5a6e6ZmF6Zif5YiX6LCD5bqm44CCIFvlj5HluIPlpZHnuqZdKGNvbnRyYWN0cy9idWlsZC1hbmQtcHVibGlzaC5tZClcblxu6L-e57ut5Y-R5biD55So5L6L5Y-v5Y2V54us6L-Q6KGM77yM6ZyAIE5vZGXjgIFQeXRob24gM-OAgWpxIOWSjCBQQVRIIOS4reeahCBBV1MgQ0xJIHYy44CCXG5cbmBgYGJhc2hcbnB5dGhvbjMgLUIgcGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi90ZXN0X3JlbGVhc2VfdXBsb2FkLnB5XG5gYGBcblxuPGEgaWQ9XCLlrrnlmajmnoTlu7rkuI7kuqfnianlr7zlh7pcIj48L2E-XG5cbiMjIyBWaXRlIOaehOW7uuW9kuaho-mqjOaUtlxuXG7mnoTlu7ogam9iIOeUqCBtaXNlIOeuoeeQhueOr-Wig-W5tuaJp-ihjOaKgOiDveWMheeahCBWaXRlIOaehOW7uuOAguS-nei1luWwsee7quWQju-8jOS7juS7k-W6k-agueS7peebuOWQjOWRveS7pOmqjOivgemalOemu-ebruW9leS4reeahOW9kuaho-OAglxuXG5gYGBiYXNoXG4oXG4gIHNldCAtZXVvIHBpcGVmYWlsXG4gIGFyY2hpdmVfY2hlY2tfZGlyPVwiJChta3RlbXAgLWQpXCJcbiAgbWlzZSBleGVjIC0tIHBucG0gLS1maWx0ZXIgQGZvdW5kcnkvc2tpbGxzIHJ1biBidWlsZCAtLW1vZGUgcmVsZWFzZSAtLW91dERpciBcIiRhcmNoaXZlX2NoZWNrX2RpclwiXG4gIGFyY2hpdmU9XCIkYXJjaGl2ZV9jaGVja19kaXIvY29yZS9wYXlsb2FkLmd6XCJcbiAgdGVzdCAtZCBcIiRhcmNoaXZlX2NoZWNrX2Rpci9jb3JlL3BheWxvYWQvZW5naW5lXCJcbiAgdGVzdCAtZCBcIiRhcmNoaXZlX2NoZWNrX2Rpci9jb3JlL3BheWxvYWQvc2tpbGxcIlxuICB0ZXN0IC1kIFwiJGFyY2hpdmVfY2hlY2tfZGlyL2RvY3NcIlxuICB0YXIgLXR6ZiBcIiRhcmNoaXZlXCIgZW5naW5lL2luc3RhbGwuc2ggc2tpbGwvY29kaW5nL2RvY3VtZW50LWNoYW5nZWQtc3ltYm9scy9TS0lMTC5tZCA-L2Rldi9udWxsXG4gIG1rZGlyIFwiJGFyY2hpdmVfY2hlY2tfZGlyL2V4dHJhY3RlZFwiXG4gIHRhciAteHpmIFwiJGFyY2hpdmVcIiAtQyBcIiRhcmNoaXZlX2NoZWNrX2Rpci9leHRyYWN0ZWRcIlxuICBkaWZmIC1xciBcIiRhcmNoaXZlX2NoZWNrX2Rpci9jb3JlL3BheWxvYWRcIiBcIiRhcmNoaXZlX2NoZWNrX2Rpci9leHRyYWN0ZWRcIlxuICBhcmNoaXZlX3NoYT1cIiQoc2hhMjU2c3VtIDwgXCIkYXJjaGl2ZVwiKVwiXG4gIGpxIC1lIC0tYXJnIHNoYTI1NiBcIiR7YXJjaGl2ZV9zaGElJSAqfVwiICdcbiAgICAoLnBhY2thZ2VWZXJzaW9uIHwgdHlwZSA9PSBcInN0cmluZ1wiIGFuZCBsZW5ndGggPiAwKVxuICAgIGFuZCAoLnJlbGVhc2VUaW1lc3RhbXAgfCB0eXBlID09IFwic3RyaW5nXCIgYW5kIHRlc3QoXCJeWzAtOV17OH1UWzAtOV17OX1aJFwiKSlcbiAgICBhbmQgKC5zaGEyNTYgPT0gJHNoYTI1NilcbiAgJyBcIiRhcmNoaXZlX2NoZWNrX2Rpci9jb3JlL1ZFUlNJT04uSlNPTlwiID4vZGV2L251bGxcbiAgdGVzdCAtcyBcIiRhcmNoaXZlX2NoZWNrX2Rpci9jb3JlL2luc3RhbGwuc2hcIlxuKVxuYGBgXG5cbuiusOW9leaehOW7uui-k-WFpeOAgeWunumZheW9kuaho-aIkOWRmOOAgWBWRVJTSU9OLkpTT05gIOS4reeahOW9kuaho-aRmOimgeWSjOWFpeWPo-Wtl-iKguOAguaehOW7uiBqb2Ig5bCG5b2S5qGj5Y-K54mI5pys5paH5Lu26ZqPIGBkaXN0L2Ag5Lqk5o6l77yM5a6a54mI55u05o6l6YeH55So54mI5pys5paH5Lu255qE5pe26Ze05oiz5ZKM5pGY6KaB77yM5bm255So5ZCM5LiA5b2S5qGj55qE5a2X6IqC6ZW_5bqm55Sf5oiQIGB2ZXJzaW9uSnNvbmAg6L6T5Ye644CC5LiK5Lyg5Y-W5b6X5ZCM5qyhIGBkaXN0L2Ag5ZKM6L-Z5p2h6K6w5b2V44CCXG5cbiMjIDMuIOavlOi-g-WQjOa6kOaehOW7uuS4juS6pOaOpeWAmemAiVxuXG7nlKjkuKTkuKrlubLlh4DovpPlh7rnm67lvZXvvIzlkIzkuIDlt7Lnoa7orqTnmoTmupDnoIEgU0hB44CB5L6d6LWW44CB5p6E5bu65qih5byP5Y-K5LiL6L295qC544CC5LiL5L6L5LuF5Zyo6ZqU56a76aqM5pS255qEIE5vZGUg6L-b56iL5Lit5Zu65a6a5rWL6K-V5pe26ZKf77yM54mI5pys5o-S5Lu26K-75Y-W5b2T5qyh5pe26Ze05bm25YaZ5YWlIGBWRVJTSU9OLkpTT05g44CCXG5cbmBgYGJhc2hcbihcbiAgc2V0IC1ldW8gcGlwZWZhaWxcbiAgY29tcGFyaXNvbl9kaXI9XCIkKG1rdGVtcCAtZClcIlxuICBjYXQgPiBcIiRjb21wYXJpc29uX2Rpci9jbG9jay5janNcIiA8PCdKUydcbkRhdGUubm93ID0gKCkgPT4gRGF0ZS5wYXJzZSgnMjAyNi0xMS0yNVQxMjowOTowNS4xMjNaJylcbkpTXG4gIGV4cG9ydCBOT0RFX09QVElPTlM9XCItLXJlcXVpcmU9XFxcIiRjb21wYXJpc29uX2Rpci9jbG9jay5janNcXFwiXCJcbiAgZXhwb3J0IEZPVU5EUllfU0tJTExTX0RPV05MT0FEX0JBU0VfVVJMPWh0dHBzOi8vZG93bmxvYWRzLmZpeHR1cmUuaW52YWxpZFxuICBwbnBtIC0tZmlsdGVyIEBmb3VuZHJ5L3NraWxscyBydW4gYnVpbGQgLS1tb2RlIHJlbGVhc2UgLS1vdXREaXIgXCIkY29tcGFyaXNvbl9kaXIvZmlyc3RcIlxuICBwbnBtIC0tZmlsdGVyIEBmb3VuZHJ5L3NraWxscyBydW4gYnVpbGQgLS1tb2RlIHJlbGVhc2UgLS1vdXREaXIgXCIkY29tcGFyaXNvbl9kaXIvc2Vjb25kXCJcbiAgZGlmZiAtcXIgXCIkY29tcGFyaXNvbl9kaXIvZmlyc3RcIiBcIiRjb21wYXJpc29uX2Rpci9zZWNvbmRcIlxuICBqcSAtZSAnLnJlbGVhc2VUaW1lc3RhbXAgPT0gXCIyMDI2MTEyNVQxMjA5MDUxMjNaXCInIFwiJGNvbXBhcmlzb25fZGlyL2ZpcnN0L2NvcmUvVkVSU0lPTi5KU09OXCIgPi9kZXYvbnVsbFxuKVxuYGBgXG5cbumihOacn-S4pOS7vei-k-WHuueahOaWh-S7tuebuOWvuei3r-W-hOWSjOWOn-Wtl-iKguS4gOiHtOOAguWHhuWkh-WPkeW4g-aXtuaguOWvuSBgY29yZS9WRVJTSU9OLkpTT05gIOeahCBgcmVsZWFzZVRpbWVzdGFtcGAg5LiO5YCZ6YCJ5a-56LGh6ZSu5Y-K54mI5pys6KGo5p2h55uu5ZCM5YC877yM5bm25q-U6L6D5ZCM5qyh54mI5pys5paH5Lu255qEIGBzaGEyNTZg44CB5b2S5qGj5a6e566X5pGY6KaB5ZKM5a6a4oCmMTY4MCB0b2tlbnMgdHJ1bmNhdGVk4oCm44CC5b2T5YmN5bey6YWN572u55qEIElEIOS6kuW8guOAgiBb5oqA6IO95ZCN56ew6KeE5YiZXSguLi8uLi8uLi8uLi9wYWNrYWdlcy9za2lsbHMvYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1za2lsbC9pbmRleC50cyNMOCkgwrcgW-e6r-WGheWuueaKgOiDveWjsOaYjl0oLi4vLi4vLi4vLi4vcGFja2FnZXMvc2tpbGxzL3V0aWxzL2RlZmluZS1jb2xsZWN0aW9uLWhhbmRsZS50cyNMMTUpIMK3IFvmjILovb3ovpPlhaXlkozmianlsZUgSURdKC4uLy4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy9zcmMvd29ya2Zsb3cvcGx1Z2luL3ZpdGUtcGx1Z2luLXNwZWNraXQtbW91bnQvbW91bnQtc2NyaXB0LnRzI0w4NClcblxuLSAqKuWkjei3kSoqIOS7peS4pOmhueW3suWuieijheeahOS4tOaXtuaKgOiDveWjsOaYjiBgc3BlY2tpdC5yZXZpZXcuZmlyc3RgIOS4jiBgc3BlY2tpdC5yZXZpZXcuc2Vjb25kYO-8jOeUqOWPquiuoeaVsOeahCBgc3BlY2lmeWAg5pu_6Lqr6L-Q6KGM5a6e6ZmF55Sf5oiQ6ISa5pys44CC57uT5p6c6YCA5Ye6IDHvvIznrKzkuozmrKHliJvlu7ogYHJldmlld2Ag55uu5b2V5aSx6LSl77yM5pu_6Lqr5bey5pS25Yiw5LiA5qyhIENMSSDosIPnlKjjgILlj6bku6UgYG5hbWU6ICcyLWd1aWRlJ2DjgIFgZW5hYmxlZDogdHJ1ZWDjgIHml6AgaG9vayDlkowgY29tbWFuZCDnm7TmjqXov5DooYznlJ_miJDlmajvvIzmiqXlkYrjgIzpnZ7ms5XmjILovb3mioDog73lkI3np7DjgI3jgIJcbi0gKirlpITnva4gVDAwMyoqIOWFiOWMuuWIhue6r-WGheWuueS4juWunumZheaMgui9vemhueOAguWvueWunumZheaMgui9vemhueaMieeOsOacieaJqeWxleWlkee6puWcqOaehOW7uuaXtuajgOafpSBJRCDlhrLnqoHjgILlm57lvZLmoLjlr7nlkIjms5Xnuq_lhoXlrrnkuI3kvJrkuqfnlJ_ms6jlhozpobnvvIzlubbmoLjlr7nlhrLnqoHlnKjms6jlhozliY3lj6_op4HjgILkv53nlZnnvLrku7bliY3nva7mo4Dmn6Xlj4rnnJ_lrp4gQ0xJIOWksei0peS8oOaSreOAgiBb546w5pyJ56m65aOw5piO5LiOIENMSSDlpLHotKXlm57lvZJdKC4uLy4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vc3BlY2tpdC1tb3VudC50ZXN0Lm1qcyNMMTE4KVxuXG4jIyDlt7LmnInkuJPpobnku7vliqHmjqXmiYvnmoTpl67pophcblxufCDlj5HnjrAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfCDosIPnlKjlvbHlk43kuI7or4Hmja4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHwg5aSE572uICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8XG58IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gfCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gfCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSB8XG58IOeOr-Wig-S7jeWPquaMiSBgcmVsZWFzZWAg5biD5bCU5YC85YiG5rWB77yM6YCJ5oup6KKr5aSa5Liq5o-S5Lu25YiG5Yir6K6h566XIHwg54us56uLIENMSSDlpI3ot5Hpu5jorqTjgIFkZXZlbG9wbWVudOOAgXByb2Qg5Z2H5Li6IDExIOmhue-8jOWQqyBwcm9maWxlIOS4jiBldmFs77yM5Y-q5pyJIHJlbGVhc2Ug5Li6IDcg6aG55bm255yB55WlIHByb2ZpbGXjgILpu5jorqQgQ0xJIOaXpeW_l-agh-azqCBwcm9kdWN0aW9u44CCYHNjYW5Ta2lsbHNgIOm7mOiupOS7pSBDV0Qg5a6a5L2NIGBzcmNg77yM5byV5pOO5ZKM5oyC6L296YWN572u55qE6buY6K6k5p2l5rqQ57uP5YyF5YaFIGAjc3JjYCDlrprkvY3jgILpgInmi6nkuI7osIPnlKjmoLnlt67lvILkuLrpnZnmgIHlj5HnjrDvvIzop4EgW1ZpdGUg6YWN572uXSguLi8uLi8uLi8uLi9wYWNrYWdlcy9za2lsbHMvdml0ZS5jb25maWcudHMjTDExKeOAgVvpm4blkIjmiavmj49dKC4uLy4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy91dGlscy9zY2FuLXNraWxscy50cyNMNjAp44CBW-W8leaTjuWPkeeOsF0oLi4vLi4vLi4vLi4vcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tZW5naW5lL2luZGV4LnRzI0wyMCnjgIFb5oyC6L295omr5o-PXSguLi8uLi8uLi8uLi9wYWNrYWdlcy9za2lsbHMvc3JjL3dvcmtmbG93L3BsdWdpbi92aXRlLXBsdWdpbi1zcGVja2l0LW1vdW50L2luZGV4LnRzI0wxOSkgfCBUMDA2IOmqjOivgeWQjOi_m-eoi-aXtuW6j--8jFQwMDcg57uf5LiA5p2l5rqQ5Y-K5ZCM5qyh6YCJ5oup5bm25YW85a655pen5byA5YWz77yMVDAwOCDpqozor4Hlj5HluIPnn6npmLXlkozkuqTku5jmnZDmlpkgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHxcbnwg6KaG55uWIGBvdXREaXJgIOaXtuaKgOiDveebruW9leS4jui1hOS6p-WIhuemuyAgICAgICAgICAgICAgICAgICAgICB8IGB2aXRlIGJ1aWxkIC0tbW9kZSByZWxlYXNlIC0tb3V0RGlyIDzpmpTnprvnm67lvZU-YCDmiJDlip_vvIzmjIflrprnm67lvZXmnIkgYFZFUlNJT05g44CBY3VybOOAgWVuZ2luZSDlj4rlj5HluIPor7TmmI7nrYnotYTkuqfvvIzmioDog70gMCDpobnvvIzlm7rlrpogYGRpc3Qvc2tpbGxgIOaciSA3IOmhueOAguWPquaJk-WMheaMh-WumuebruW9leeahOiwg-eUqOS8mue8uuaKgOiDveato-aWh-OAgmB3cml0ZTpmYWxzZWAg5a6M5pW06YWN572u5a6e5rWL6L-U5ZueIDgg5Liq6LWE5Lqn77yM5Lik5Liq55uu5qCH55uu5b2V5Z2H5pyq5Yib5bu644CCIFvnm67moIfot6_lvoRdKC4uLy4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy91dGlscy9zY2FuLXNraWxscy50cyNMMTQ0KSDCtyBb5aSN5Yi26ZKp5a2QXSguLi8uLi8uLi8uLi9wYWNrYWdlcy9za2lsbHMvYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1za2lsbC9pbmRleC50cyNMMjIzKSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8IFQwMDYg5Zu65YyW6KaG55uW5Y-C5pWw5LiO5YaF5a2Y6L6555WM77yMVDAwNyDkv67lpI3lrp7pmYXlhpnlh7rot6_lvoTvvIxUMDA4IOa2iOi0uemqjOivgSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8XG58IOW8gOWPkeaMgui9veeahOWkjeWItuWQjeWNleeLrOeri-S6juWunumZhei1hOS6pyAgICAgICAgICAgICAgICAgICAgICAgIHwgYHNjcmlwdHMvZGV2L21vdW50LXNwZWNraXQuc2hgIOaPkOWPluWGheWtmOaMgui9vei1hOS6p--8jOWQjOaXtueUqOehrOe8lueggeeahOWbm-mhueWQjeWNleS7jua6kOWkjeWItuOAguW9k-WJjemFjee9ruWSjOWQjeWNleWvueW6lOOAguWQr-eUqOmhueWPmOabtOWQju-8jOmdmeaAgeWPr-ingeWkjeWItuWQjeWNleS4jueUn-aIkOiEmuacrOWPr-iDveWIhuemu-OAgiBb5YaF5a2Y5p6E5bu65Y-K5aSN5Yi2XSguLi8uLi8uLi8uLi9zY3JpcHRzL2Rldi9tb3VudC1zcGVja2l0LnNoI0w3NCkgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8IFQwMDcg5a-56b2Q5ZCM5qyh6YCJ5oup77yMVDAwOCDmoLjlr7nmlrDlop7kuI7npoHnlKjpobnjgIHnnJ_lrp7lhaXlj6MgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfFxufCDliqjmgIHmjILovb3ku6PnoIHpgZfmvI_kuo7pu5jorqTnsbvlnovmo4Dmn6XvvIzkuJTlrZjlnKjlrp7plJkgICAgICAgICAgICAgIHwg6buY6K6kIGB0c2MgLS1ub0VtaXRgIOmAmui_h--8jGAtLWxpc3RGaWxlc09ubHlgIOacquWIl-WHuuWKqOaAgeaMgui9veS4pOS7vSBUU-OAguS7heWcqOW_q-eFp-aJqeWxlSBgaW5jbHVkZWAg5Yqg5YWlIGBzcmMvKiovcGx1Z2luLyoqLyoudHNgIOWQju-8jGB0c2MgLS1ub0VtaXQgLXBgIOmAgOWHuiAy77yMYG1vdW50LXNjcmlwdC50czo1MWAg55qEIGBmcm9udG1hdHRlclsxXWAg5pivIGBzdHJpbmcgXFx8IHVuZGVmaW5lZGDvvIzkvKDnu5kgYHBhcnNlYCDlvJXlj5EgVFMyMzQ144CCIFvpu5jorqTojIPlm7RdKC4uLy4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy90c2NvbmZpZy5qc29uI0w4KSDCtyBb5oql6ZSZ5L2N572uXSguLi8uLi8uLi8uLi9wYWNrYWdlcy9za2lsbHMvc3JjL3dvcmtmbG93L3BsdWdpbi92aXRlLXBsdWdpbi1zcGVja2l0LW1vdW50L21vdW50LXNjcmlwdC50cyNMNDMpICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8IFQwMDcg57qz5YWl5qOA5p-l5bm25L-u5q2j6L6T5YWl5pS256qE77yMVDAwOCDkv53nlZnmjILovb3miafooYzlm57lvZIgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfFxufCBgVkVSU0lPTmAg5Y-q5pyJ5rqQ56CB54mI5pysICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHwg5ZCE5qih5byP5a6e5rWL5paH5Lu25Z2H5Li6IGAwLjEuMGAg5YqgIExG44CC54mI5pys5o-S5Lu25LuO5YyF5riF5Y2V6K-7IGB2ZXJzaW9uYCDlubbnm7TmjqXnlJ_miJDkuIDooYzvvIzlvZPliY3lj5HluIPmraXpqqTkuZ_kvJrmiormlbTku73mlofku7bmlL7ov5vml6flvZLmoaPmlofku7blkI3jgIIgW-eJiOacrOaPkuS7tl0oLi4vLi4vLi4vLi4vcGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tdmVyc2lvbi9pbmRleC50cykgwrcgW-a4heWNleivu-WPll0oLi4vLi4vLi4vLi4vcGFja2FnZXMvc2tpbGxzL3V0aWxzL3JlYWQtcGFja2FnZS12ZXJzaW9uLnRzKSDCtyBb5pen5b2S5qGj5ZG95ZCNXSguLi8uLi8uLi8uLi8uZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtZGVwbG95LWNvbW1vbi55bWwjTDgxKSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfCBUMDA5IOWGu-e7k-WPkeW4g-agh-ivhuWPiueJiOacrOagvOW8j--8jFQwMTQg5pS555So5YCZ6YCJ6Lqr5Lu95ZKM5Zu65a6a5a-56LGh6ZSuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8XG4iCiAgfSwKICB7CiAgICAidHlwZSI6ICJpbnB1dF90ZXh0IiwKICAgICJ0ZXh0IjogIuWPkeW4g-adoeasvlxuXG7miavmj4_kvJjlhYjkvb_nlKjpm4blkIjphY3nva7nmoTmnInmlYggYGVuYWJsZWRg77yI5biD5bCU5YC85oiW5oyJ5b2T5YmNIG1vZGUg5rGC5YC877yJ44CC5b2T5YmNIGBkZWZpbmVDb2xsZWN0aW9uSGFuZGxlYCDpu5jorqTloavlhaUgYGVuYWJsZWQ6IHRydWVg77yb5Y-q5pyJ5omr5o-P5a6e6ZmF5pS25Yiw55qE6YWN572u5rKh5pyJIGBlbmFibGVkYCDml7bvvIzmiY3otbDml6fop4TliJnvvJpgZGV2ZWxvcG1lbnRgIOe6s-WFpembhuWQiO-8jGByZWxlYXNlYCDlkowgYHByb2R1Y3Rpb25gIOS7hee6s-WFpSBgcHVibGlzaDogdHJ1ZWAg55qE6ZuG5ZCI44CC6ZqP5ZCO5omN6YCJ5oup5oqA6IO957qnIGBlbmFibGVkYOOAgumbhuWQiOaPkuS7tuWPkeeOsOmineWkluWwiumHjeW3suaciSBwbHVnaW4g5byA5YWz77yM5Y-v5Lul6L-Q6KGM5rKh5pyJ5ZCv55So5oqA6IO95L2G5aOw5piO5LqG6YCC55So5o-S5Lu255qE5ZCv55So6ZuG5ZCI44CC57un57ut5L-d55WZ5bey5pyJ55qE57y66YWN572u44CB5a-85YWl6ZSZ6K-v44CB6ZO-5o6l5ZKM5a6J6KOF5ZCN5Yay56qB5aSE55CG77yM5bm256Gu6K6k5raI6LS56ICF6Ze05Y6f5pyJ5beu5byC55qE5a6e6ZmF5b2x5ZON44CCXG5cbuWQjOasoeW_q-eFp-S4uuaKgOiDveWkjeWItuOAgeW8leaTjuaPkuS7tuWPkeeOsOOAgemakOWMv-WIl-ihqOWSjCBTcGVjIEtpdCDmjILovb3mj5Dkvpvkvp3mja7jgILnnJ_lrp7lhpnlh7rkvb_nlKjlvZPmrKHop6PmnpDnmoTovpPlh7rnm67lvZXvvIzlronoo4XmmKDlsITkuI7mioDog73lpI3liLblhbHnlKjljIXlhoXnm7jlr7not6_lvoTjgIJUMDA4IOW3sueUqOWQq-epuuagvOeahOebuOWvueWSjOe7neWvuSBgb3V0RGlyYCDpqozor4HmmKDlsITkuI7mraPmloflnKjlkIzkuIDovpPlh7rnm67lvZXjgILlhoXlrZjmnoTlu7rov5Tlm57nlJ_miJDnmoTmjILovb3mnZDmlpnvvIzkv53mjIHno4Hnm5jovpPlh7rkuI3ooqvmlLnlhpnjgILmtYvor5Xlj5HluIPlkozmraPlvI_nlJ_kuqfnmoTmnoTlu7rliLblk4HlupTljIXlkKvlkIzmrKEgYGNvcmUvVkVSU0lPTi5KU09OYOOAgWBjb3JlL2luc3RhbGwuc2hg44CB6YCC55So55qE5byV5pOO5ZKM5oqA6IO944CB5a6J6KOF5pig5bCE44CB6K-05piO44CB6K645Y-v5ZKM5a6e6ZmF5b-F6KaB55qE6YCa55-l5paH5Lu244CC5b2S5qGj5oiQ5ZGY5p2l6IeqIGBjb3JlL3BheWxvYWQvYOOAguato-W8j-eUn-S6p-WAmemAieeahOS6pOS7mOiMg-WbtOWSjOadkOaWmeeUsSBUMDE5IOmqjOaUtu-8jOm7mOiupCBgYnVpbGRgIOe7p-e7reaMieS4iuihqOmAieaLqembhuWQiOOAgiBbVDAwOCDliIbpobnpqozor4FdKC4uL2ltcGxlbWVudGF0aW9uL1QwMDgubWQj5YiG6aG55L-u5aSN5LiO5Ymp5L2Z6aqM5pS2KVxuXG4jIyDlhaXlj6PjgIHphY3nva7kuI7liLblk4HkuqTmjqVcblxuLSDlrozmlbTlj5HluIPmjInjgIzmtYvor5Ug4oaSIOaehOW7uiDihpIg5a6a54mIIOKGkiDkuIrkvKDjgI3osIPnlKjlm5vkuKrni6znq4vnmoQgYHNraWxscy1qb2ItKi55bWxgIOaWh-S7tuOAguS6i-S7tua1geawtOe6v-S7pSBgc2tpbGxzLXBpcGVsaW5lLSoueW1sYCDlkb3lkI3vvIzmjInkuovku7bpgInmi6kgam9iIOW5tuWjsOaYjuS-nei1luOAgummlui9ruiMg-WbtOWPiuWQjue7rea1i-ivleaXtuacuuingSBb6KeE5YiSXSguLi9wbGFuLm1kKeOAglxuLSDmtYvor5XlhaXlj6Pmsr_nlKggZmVhdHVyZS9pbml0IOaOqOmAgeS4juWkjeeUqOiwg-eUqO-8jOWIoOmZpOS6i-S7tui3s-i_h-OAgueUn-S6p-WFpeWPo-mAmui_h-WPl-S_oeW3peS9nOa1geeahOaJi-WKqOinpuWPkemAieaLqeaPkOS6pO-8jOS6juS4iee7hOmXqOemgeWPiua1i-ivleahtuecn-WunuWbnuivu-mAmui_h-WQjuaOpeWFpeOAguaYvuW8j-mAieS4reeahOaPkOS6pOWcqOS7heaMgeWGheWuueivu-WPluadg-mZkOeahOa1i-ivleWSjOaehOW7uuS9nOS4muajgOWHuu-8jOinpuWPkeWPiuWItuWTgeivgeaNruS4gOiHtOOAguaJi-WKqOW3peS9nOa1geWPr-inpuWPkeaAp-aMieS7k-W6k-m7mOiupOWIhuaUr-eahOWunumZheiuvue9ruaguOmqjOOAgiBbR2l0SHViIOaJi-WKqOi_kOihjOWJjee9rl0oaHR0cHM6Ly9kb2NzLmdpdGh1Yi5jb20vZW4vYWN0aW9ucy9ob3ctdG9zL21hbmFnZS13b3JrZmxvdy1ydW5zL21hbnVhbGx5LXJ1bi1hLXdvcmtmbG93KVxuLSDkuovku7bmtYHmsLTnur_lpI3nlKjlkIzkuIDnu4Qgam9i77yM5oyJ6Zi25q615o6l5YWlIGByZWxlYXNlYCDlkowgYHByb2R1Y3Rpb25g77yM5qC45a-555uu5qCH44CBbW9kZeOAgeeOr-Wig-e7keWumuS4juWQhOiHqiBSMiDmobbjgILmsr_nlKggU0tJTExfREVQTE9ZX1JFTEVBU0VfUjIgLyBTS0lMTF9ERVBMT1lfUjIg55qE6LSm5oi35ZKM5qG25Y-Y6YeP5Lul5Y-K5YWx55So5Yet5o2u44CC6K6h5YiS57uZ55u45bqU5YmN57yA5o-Q5L6bIERPV05MT0FEX0JBU0VfVVJMIOmdnuenmOWvhumFjee9ruOAglIyIOWHreaNruWPquWcqOS4iuS8oOS9nOS4muazqOWFpeOAguS4iuS8oOS9nOS4muaJp-ihjOWPl-S_oeW3peS9nOa1geeJiOacrOeahOiEmuacrO-8jOWAmemAieWtl-iKguS9nOS4uui-k-WFpeivu-WPluOAglxuLSDmr4_mrKHmtYvor5XmiJbmiYvliqjnlJ_kuqflj5HluIPvvIzkuInnu4Tpl6jnpoHpobvmnInor6XmrKHmiYDpgIkgU0hBIOeahOWunumZhemAmui_h-iusOW9leOAgumXqOemgeWksei0peOAgei3s-i_h-OAgee7k-aenOe8uuWkseaIluWAmemAiSBTSEEg5LiO6KKr5rWLIFNIQSDkuI3nrKbml7blgZzmraLpg6jnvbLjgILmnoTlu7rkvb_nlKjkuI7pl6jnpoHkuIDoh7TnmoTplIHlrprkvp3otZblkozlt6XlhbfphY3nva7vvIznlJ_miJDnm67moIfmqKHlvI_nmoQgYGRpc3QvYCDlubbku6UgYHNraWxscy1idWlsZC1kaXN0YCBBcnRpZmFjdCDkuqTmjqXjgILooaXlj5Hml6fmj5DkuqTkuZ_pobvpgJrov4fnjrDooYzpl6jnpoHlkozlgJnpgInmoLjpqozjgILlgJnpgInmoLjlr7nojrflh4bpm4blkIjlkozlv4XopoHpmYTku7bvvIzmjpLpmaTpobnnm67kuKrkurrmnZDmlpnjgIHlt6XkvZzljLrlh63mja7kuI7njq_looPmlofku7bjgIJcbi0gVml0ZSDlkITnlJ_kuqfmj5Lku7bnm7TmjqXlhpnlhaUgYGRpc3QvY29yZS9gIOWSjCBgZGlzdC9kb2NzL2DjgIJgY29yZS9wYXlsb2FkL2Ag5bGV5byA5byV5pOO5LiO5oqA6IO944CCYHZpdGUtcGx1Z2luLXBhY2stc2hhYCDnlKggR05VIHRhciDmiZPljIXor6Xnm67lvZXlhoXnmoTmlofku7bvvIznlJ_miJAgYGNvcmUvcGF5bG9hZC5nemAg5ZCO77yM5oqK5b2S5qGj5Y6f5aeL5a2X6IqC55qEIFNIQS0yNTYg5YaZ5YWl5ZCM5qyhIGBjb3JlL1ZFUlNJT04uSlNPTmAg55qEIGBzaGEyNTZg44CCYGNvcmUvaW5zdGFsbC5zaGAg5o-Q5L6b5ZCM5qyh5YWl5Y-j77yM5b2S5qGj5LmL5aSW55qE5Y-R5biD6K-05piO44CB6K645Y-v5ZKM5oqA6IO95riF5Y2V5L2N5LqOIGBkb2NzL2DjgILlrprniYjlj6ror7vlj5blkIzmrKEgYGNvcmUvVkVSU0lPTi5KU09OYCDlkowgYGNvcmUvcGF5bG9hZC5nemAg55qE5a2X6IqC6ZW_5bqm77yM5rK_55So5pe26Ze05oiz5ZKMIFNIQS0yNTbvvIzloavlhaXkuIvovb3lnLDlnYDlkI7pgJrov4cgYHZlcnNpb25Kc29uYCDovpPlh7rljZXmnaEgSlNPTuOAglxuLSDkuIrkvKDkuIvovb3lkIzmrKEgYHNraWxscy1idWlsZC1kaXN0YO-8jOWOn-agt-S9v-eUqCBgY29yZS9wYXlsb2FkLmd6YCDlkowgYGNvcmUvaW5zdGFsbC5zaGDjgILlrprniYjpgJrov4cgYG9uLndvcmtmbG93X2NhbGwub3V0cHV0c2Ag5a-85Ye6IGB2ZXJzaW9uSnNvbmDvvIzlpJblsYLmtYHmsLTnur_pgJrov4cgYG5lZWRzYCDlj5blgLzlubbkvZzkuLogYHdpdGgudmVyc2lvbkpzb25gIOS8oOe7meS4iuS8oCBqb2LjgILkuIrkvKDpmo_lkI7pgJrov4cgUzMg5Yik5pat55uu5qCH5qG25qC5IGByZWxlYXNlLmpzb25gIOaYr-WQpuWtmOWcqOOAguaYjuehrue8uuihqOaXtuWIm-W7uuacrOWcsOepuuihqO-8jOW3suacieihqOaXtuS4i-i9veW5tuS_neeVmeWQjOasoSBHRVQg55qE5rqQIEVUYWfjgILkuKTkuKrliIbmlK_pg73kuqTmjqXmnKzlnLDniYjmnKzooajot6_lvoTvvIzkvpvlkI7nu63lsIYgYHZlcnNpb25Kc29uYCDnmoTmnaHnm67nva7pobbjgILmupAgRVRhZyDmiJbnvLrlpLHnirbmgIHnlKjkuo7mnIDlkI7kuIDmraXmnaHku7blhpnooajjgIJb5pWw5o2u5qih5Z6LXSguLi9kYXRhLW1vZGVsLm1kKVxuLSDniYjmnKzmj5Lku7blnKjmnoTlu7rlvIDlp4vml7blkJHml7bpkp_lj5blgLzkuIDmrKHvvIzlsIYgYHBhY2thZ2VWZXJzaW9uYCDlkowgYHJlbGVhc2VUaW1lc3RhbXBgIOWGmeWFpSBgY29yZS9WRVJTSU9OLkpTT05g44CC5a6a54mI5L2_55So5ZCM5qyh54mI5pys5paH5Lu255qEIGByZWxlYXNlVGltZXN0YW1wYCDnoa7lrprlm7rlrprlr7nosaHplK7lkozniYjmnKzooaggYHZlcnNpb25g77yM5bm25bCG6K-l5paH5Lu255qEIGBzaGEyNTZgIOWOn-agt-S6pOe7meeJiOacrOihqOOAgmBjb3JlL1ZFUlNJT04uSlNPTmAg57y65aSx5oiW5peg5pWI5pe25a6a54mI5aSx6LSl44CC5ZCM5qyh5b2S5qGj55qE5a6e566X5pGY6KaB5bqU5LiO5p6E5bu654mI5pys5paH5Lu25Y-K5a6a54mI6K6w5b2V55u456ym77yM55Sx54us56uL6aqM5pS25qC45a-544CC5LiK5Lyg5L2c5Lia5qC45a-55b2S5qGj5a-56LGh6ZSu44CBYHZlcnNpb25Kc29uYCDlkozniYjmnKzooajph4fnlKjlkIzkuIDniYjmnKzlgLzjgIIgW-WAmemAieWtl-autV0oLi4vZGF0YS1tb2RlbC5tZCPlj5HluIPlgJnpgIkpXG4tIOS7juiwg-W6pui_m-WFpeWIsOeJiOacrOihqOWGmeWFpeWujOaIkO-8jOaVtOadoeS6i-S7tuWPkeW4g-a1geawtOe6v-aMieW3sumqjOivgeebruagh-WIhue7hO-8jOWQr-eUqCBxdWV1ZTogbWF4IOS4lOS4jeWPlua2iOWcqOmAlOOAguWkmuasoeinpuWPkeS7peWunumZheaIkOWKn-eZu-iusOmhuuW6j-e9rumhtuOAgumYn-WIl-a7oeeUseW5s-WPsOWPlua2iO-8jOS_neeVmei_kOihjOiusOW9leOAguaXp-W3peS9nOa1gei_kOihjOeahOmHjeaWsOWwneivleS4jei_m-WFpemDqOe9su-8jOe7tOaKpOiAheWPpuihjOinpuWPkeaXtueUn-aIkOeLrOeri-WAmemAieOAgiBbR2l0SHViIOW5tuWPkemYn-WIl10oaHR0cHM6Ly9kb2NzLmdpdGh1Yi5jb20vZW4vYWN0aW9ucy9ob3ctdG9zL3dyaXRlLXdvcmtmbG93cy9jaG9vc2Utd2hlbi13b3JrZmxvd3MtcnVuL2NvbnRyb2wtd29ya2Zsb3ctY29uY3VycmVuY3kpXG5cbiMjIFIyIOWGmeWFpeS4juaguOmqjOmhuuW6j1xuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9zcGVjLm1kOjY4OjIuIOWcqOmbhuWQiOaMieW4g-WwlOWAvOWQr-eUqOaXtu-8jOWPquS6pOS7mOWFtuS4reWQr-eUqOS4lOespuWQiOeOsOacieS6pOS7mOinhOWImeeahOaKgOiDveOAgumbhuWQiOWFs-mXreaXtu-8jOe7hOWGheaKgOiDveWNs-S9v-W8gOWQr-S5n-W6lOWFqOmDqOi3s-i_h-OAglxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9zcGVjLm1kOjgzOjQuIOW9k-WQjOS4gOaPkOS6pOeahOW_hemcgOa1i-ivleWksei0peOAgeiiq-i3s-i_h-aIluWwmuacquaJp-ihjO-8jOaIluiAheW9kuaho-OAgeWFpeWPo-OAgee0ouW8leS7u-S4gOS6pOaOpeadkOaWmee8uuWkseaIluW9kuaho-aguOmqjOWksei0peaXtu-8jOWPkeW4g-S4jeW-l-WwhuacrOasoeeJiOacrOWIl-S4uuW3suS6pOS7mOOAglxuc3BlY3Mvc2tpbGxzLzAwMy1za2lsbHMtcmVsZWFzZS1waXBlbGluZS9zcGVjLm1kOjE0NzotICoqRlItMDEyKiog5rWL6K-V5ZKM55Sf5Lqn55qE5q-P5qyh5Y-R5biD5Z2H6aG755Sx5rWL6K-V5L2c5Lia6ZKI5a-55YCZ6YCJ5o-Q5Lqk6L-Q6KGM5LiJ57uE55yf5a6e5pyA5bCP55So5L6L77yM6aqM6K-B5LiJ546v5aKD6ZuG5ZCI6YCJ5oup44CB6buY6K6k5a6J6KOF6aaW5p2h5Lul5Y-K6L-e57ut5Lik5qyh5Y-R5biD44CC5LiJ57uE5YWo6YOo6YCa6L-H5LiU6KKr5rWL5o-Q5Lqk5LiO5YCZ6YCJ5o-Q5Lqk5LiA6Ie05omN5YWB6K645Y-R5biD77yM57uT5p6c6aG75Y-v6L-95rqv5Yiw6KKr5rWL5o-Q5Lqk44CCXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3NwZWMubWQ6MTQ4Oi0gKipGUi0wMTMqKiDmtYvor5Xnjq_looPpobvkv53nlZnlvZPliY0gYGZlYXR1cmUvaW5pdGAg5o6o6YCB5ZKM5Y-v5aSN55So6LCD55So44CC546w5pyJ5YWl5Y-j5Zyo5bqV5bqn6Zi25q6157un57ut5om_5o6l5Y-R5biD77yM5paw5YWl5Y-j5o6l6YCa5LiJ57uE5rWL6K-V6Zeo56aB5ZCO5YaN5o6l5pu_44CC5YiH5o2i6aG75L-d5oyB546w5pyJ6LCD55So5pa55Y-v55So77yM5ZCM5LiA5LqL5Lu25Y-q5YWB6K646Kem5Y-R5LiA5p2h5Y-R5biD6ZO-44CC5YiG5pSv5Yig6Zmk5LqL5Lu26Lez6L-H6YOo572y44CC5rWL6K-V5qG254us56uL6aqM5pS25pe26aG75oyJ5a6e6ZmF5a-56LGh6ZSu57uPIFMzIOWbnuivu-S4ieS7veadkOaWme-8jOaguOWvueWQjOasoei_kOihjOeahOW9kuahoyBTSEEtMjU244CB5YWl5Y-j5Y6f5a2X6IqC5ZKM57Si5byV6aaW5p2h5LiO5YCZ6YCJ6Lqr5Lu944CC5YWs572R5qC56KGl6b2Q5ZCO6aG755So55yf5a6e5YWs5byA5YWl5Y-j6aqM5LiL6L295a6J6KOF44CC5rWL6K-V44CB5a-56LGh5Zue6K-75ZKM5YWs572R5a6J6KOF6aG75ZCE6Ieq6K6w5b2V6YCa6L-H44CB5aSx6LSl5oiW57y65YmN572u5pyq5omn6KGM55qE6K-B5o2u44CCXG5zcGVjcy9za2lsbHMvMDAzLXNraWxscy1yZWxlYXNlLXBpcGVsaW5lL3NwZWMubWQ6MTQ5Oi0gKipGUi0wMTQqKiDnlJ_kuqflhaXlj6PmjqXlhaXmiYDpnIDnmoTmtYvor5Xnjq_looPpqozmlLbor4Hmja7kuLogRlItMDEyIOeahOS4iee7hOmXqOemgeWSjCBGUi0wMTMg55qE5rWL6K-V5qG25a-56LGh5Zue6K-75Z2H6YCa6L-H44CC5rWL6K-V5qG25YWs572R5a6J6KOF5L2c5Li65Zyw5Z2A6KGl6b2Q5ZCO55qE54us56uL6aqM5pS244CC5q2j5byP55Sf5Lqn5YCZ6YCJ5rK_55SoIFZpdGUg55qEIGBwcm9kdWN0aW9uYCDmqKHlvI_vvIznlLHnlJ_kuqflj5HluIPlhaXlj6PpgInlrprkuqTku5jojIPlm7TlubbnlJ_miJDlrozmlbTlj5HluIPmnZDmlpnvvIzkvb_nlKjnm7jlkIznmoTniYjmnKzlkozlj5HluIPlpZHnuqblhpnlhaXnlJ_kuqfmobbjgILlrp7pmYXlpJbpg6jpg6jnvbLjgIHlj5HluIPlkozotYTmupDlj5jmm7TpobvmnInpgILnlKjmjojmnYPjgIJcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvc3BlYy5tZDoxNTA6LSAqKkZSLTAxNSoqIOWujOaVtOWPkeW4g-mhu-aMieOAjOa1i-ivlSDihpIg5p6E5bu6IOKGkiDlrprniYgg4oaSIOS4iuS8oOOAjeiwg-eUqOWbm-S4queLrOeriyBqb2LjgILmr4_kuKogam9iIOWumuS5ieWcqOWNleeLrOeahCBgc2tpbGxzLWpvYi0qLnltbGAg5Y-v5aSN55So5bel5L2c5rWB5paH5Lu25Lit44CC6aaW6L2u5Lqk5LuY5Zub5LiqIGpvYiDmlofku7blj4rlkIToh6rnmoTln7rnoYDpgLvovpHvvIzpmo_lkI7pgJDmlofku7blrozmiJDkuJrliqHmk43kvZzvvIzmr4_pobnmk43kvZzlr7nlupTkuIDkuKogc3RlcO-8jOebuOWFs-a1i-ivlemajyBzdGVwIOWunuaWveOAguWbm-S4qiBqb2Ig5Z2H5a6M5oiQ5ZCO77yM5YaN6K6-6K6h5L2_55SoIGBza2lsbHMtcGlwZWxpbmUtKi55bWxgIOWRveWQjeeahOS6i-S7tua1geawtOe6v--8jOaMieS6i-S7tumcgOimgee8luaOkiBqb2LjgIJcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvc3BlYy5tZDoxNjQ6LSAqKlNDLTAwMioqIOWQjOS4gOaPkOS6pOS4iee7hOmXqOemgeeUqOS-i-WFqOmDqOacieecn-WunuaJp-ihjOe7k-aenOOAguS7u-S4gOWksei0peOAgei3s-i_h-aIluacquaJp-ihjOaXtueahOmUmeivr-aUvuihjOasoeaVsOS4uiAw44CC5YiH5o2i5YWl5Y-j5pe25qC45a-55o6o6YCB5LiO5Y-v5aSN55So6LCD55So5Z2H5Y-v55So77yM6YeN5aSN6Kem5Y-R5Y-R5biD5ZKM5Zug5YiH5o2i5a-86Ie055qE6LCD55So5aSx5pWI5Z2H5Li6IDDjgIJcbnNwZWNzL3NraWxscy8wMDMtc2tpbGxzLXJlbGVhc2UtcGlwZWxpbmUvY2hlY2tsaXN0cy9yZXF1aXJlbWVudHMubWQ6MTE6LSBbIF0g6KeE5qC85Lul6KGM5Li644CB5Lqk5LuY5ZKM5YW85a655o6l5Y-j57qm5p2f6KGo6L6-6KaB5rGC77yM546v5aKD5Lyg6YCS44CB5rWB5rC057q_57yW5o6S5ZKM5bm25Y-R5o6n5Yi255qE5a6e546w6YCJ5oup55WZ57uZ6KeE5YiS44CCXG4iCiAgfSwKICB7CiAgICAidHlwZSI6ICJpbnB1dF90ZXh0IiwKICAgICJ0ZXh0IjogIuW3peWFt-S4juW3suaPkOS6pOi-k-WFpVxubWlzZS50b21sXG5wbnBtLXdvcmtzcGFjZS55YW1sXG5wbnBtLXdvcmtzcGFjZS55YW1sOjE6bWluaW11bVJlbGVhc2VBZ2VFeGNsdWRlUHJ1bmU6IHRydWVcbiIKICB9LAogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAi5bel5L2c5rWB6LCD55So6ICF5LiO5a6J6KOF55qE6KGM5Li6XG4uZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtZGVwbG95LXJlbGVhc2UueW1sOjIzOiAgICB1c2VzOiAuLy5naXRodWIvd29ya2Zsb3dzL3NraWxscy10ZXN0LnltbFxuLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWRlcGxveS1yZWxlYXNlLnltbDozMDogICAgdXNlczogLi8uZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtZGVwbG95LWNvbW1vbi55bWxcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vcGlwZWxpbmUtd29ya2Zsb3cudGVzdC5tanM6MzI6ICBhc3NlcnQuZXF1YWwocmVsZWFzZS5qb2JzLnRlc3QudXNlcywgJy4vLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLXRlc3QueW1sJylcbnBhY2thZ2VzL3NraWxscy90ZXN0cy9kaXN0cmlidXRpb24vcGlwZWxpbmUtd29ya2Zsb3cudGVzdC5tanM6MzU6ICBhc3NlcnQuZXF1YWwocmVsZWFzZS5qb2JzLmRlcGxveS51c2VzLCAnLi8uZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtZGVwbG95LWNvbW1vbi55bWwnKVxuIyEvdXNyL2Jpbi9lbnYgYmFzaFxuc2V0IC1ldW8gcGlwZWZhaWxcblxucmVxdWVzdGVkX3ZlcnNpb249J2xhdGVzdCdcbmhpZGRlbj1mYWxzZVxuYXV0b19tb3VudD10cnVlXG5cbmZvciBhcmd1bWVudCBpbiBcIiRAXCI7IGRvXG4gIGNhc2UgXCIkYXJndW1lbnRcIiBpblxuICAgIC0taGlkZGVuKSBoaWRkZW49dHJ1ZSA7O1xuICAgIC0tbm8tbW91bnQpIGF1dG9fbW91bnQ9ZmFsc2UgOztcbiAgICAqKSByZXF1ZXN0ZWRfdmVyc2lvbj1cIiR7YXJndW1lbnQ6LWxhdGVzdH1cIiA7O1xuICBlc2FjXG5kb25lXG5cbnJlbGVhc2VfdXJsPSdodHRwczovL2Rvd25sb2Fkcy5leGFtcGxlLmNvbS9yZWxlYXNlcy8wLjEuMCdcblxuZm9yIHRvb2wgaW4gY3VybCBub2RlIG5wbSB0YXIgdXY7IGRvXG4gIGlmICEgY29tbWFuZCAtdiBcIiR0b29sXCIgPi9kZXYvbnVsbCAyPiYxOyB0aGVuXG4gICAgcHJpbnRmICfnvLrlsJHkvp3otZbvvJolc--8jOivt-WFiOWuieijheOAglxcbicgXCIkdG9vbFwiID4mMlxuICAgIGV4aXQgMlxuICBmaVxuZG9uZVxuXG5kb3dubG9hZF9yb290PVwiJEhPTUUvLmNhY2hlL2FnZW50LWZvdW5kcnkvdG1wXCJcbm1rZGlyIC1wIC0tIFwiJGRvd25sb2FkX3Jvb3RcIlxuZG93bmxvYWRfZGlyPVwiJChta3RlbXAgLWQgXCIkZG93bmxvYWRfcm9vdC9pbnN0YWxsLiQoZGF0ZSArJVklbSVkLSVIJU0lUykuWFhYWFhYXCIpXCJcblxudHJhcCAncm0gLXJmIC0tIFwiJGRvd25sb2FkX2RpclwiJyBFWElUXG5cbiMg5L6d6LWW5ZKMIG5wbSDnvJPlrZjlj6rmlL7lnKjmnKzmrKHkuLTml7bnm67lvZXvvIzpgIDlh7rml7bkuIDotbfmuIXnkIbjgIJcbm5wbSBpbnN0YWxsIC0tZ2xvYmFsPWZhbHNlIFxcXG4gIC0tcHJlZml4IFwiJGRvd25sb2FkX2Rpci9kZXBzXCIgXFxcbiAgLS1jYWNoZSBcIiRkb3dubG9hZF9kaXIvbnBtLWNhY2hlXCIgXFxcbiAgLS1uby1zYXZlIC0tbm8tcGFja2FnZS1sb2NrIC0tbm8tYXVkaXQgLS1uby1mdW5kIFxcXG4gIG5vZGUtanFcblxuanFfY2xpPVwiJGRvd25sb2FkX2Rpci9kZXBzL25vZGVfbW9kdWxlcy9ub2RlLWpxL2Jpbi9qcVwiXG52ZXJzaW9uPVwiJChcIiRqcV9jbGlcIiAtbnIgLS1hcmcgdmVyc2lvbiBcIiRyZXF1ZXN0ZWRfdmVyc2lvblwiICckdmVyc2lvbicpXCJcbnByaW50ZiAn6K-35rGC54mI5pys77yaJXNcXG4nIFwiJHZlcnNpb25cIlxuXG5jdXJsIFxcXG4gIC0tZmFpbCAtLXNpbGVudCAtLXNob3ctZXJyb3IgLS1sb2NhdGlvbiBcXFxuICAtLXByb3RvICc9aHR0cHMnIC0tcHJvdG8tcmVkaXIgJz1odHRwcycgXFxcbiAgLS1jb25uZWN0LXRpbWVvdXQgMTAgLS1tYXgtdGltZSAxMjAgXFxcbiAgLS1vdXRwdXQgXCIkZG93bmxvYWRfZGlyL3JlbGVhc2UuanNvblwiIFxcXG4gIFwiJHtyZWxlYXNlX3VybCUvfS9yZWxlYXNlLmpzb25cIlxuXG4jIOeJiOacrOihqOaYr-aVsOe7hO-8jOacgOaWsOeJiOacrOaUvuWcqOesrOS4gOadoeOAglxuaWYgISByZWxlYXNlX2VudHJ5PVwiJChcIiRqcV9jbGlcIiAtY2UgLS1hcmcgdmVyc2lvbiBcIiR2ZXJzaW9uXCIgJ1xuICBpZiB0eXBlICE9IFwiYXJyYXlcIiB0aGVuIGVycm9yKFwi54mI5pys6KGo5b-F6aG75piv5pWw57uEXCIpIGVsc2UgLiBlbmRcbiAgfCAoaWYgJHZlcnNpb24gPT0gXCJsYXRlc3RcIiB0aGVuIC5bOjFdIGVsc2UgbWFwKHNlbGVjdCgudmVyc2lvbiA9PSAkdmVyc2lvbikpIGVuZClcbiAgfCBpZiBsZW5ndGggPT0gMSB0aGVuIC5bMF0gZWxzZSBlcnJvcihcIueJiOacrOS4jeWtmOWcqOaIlumHjeWkjVwiKSBlbmRcbiAgfCBzZWxlY3QoKC52ZXJzaW9uIHwgdHlwZSkgPT0gXCJzdHJpbmdcIiBhbmQgKC52ZXJzaW9uIHwgbGVuZ3RoKSA-IDApXG4gIHwgc2VsZWN0KCgudXJsIHwgdHlwZSkgPT0gXCJzdHJpbmdcIiBhbmQgKC51cmwgfCBzdGFydHN3aXRoKFwiaHR0cHM6Ly9cIikpIGFuZCAoLnVybCB8IHRlc3QoXCJbWzpzcGFjZTpdWzpjbnRybDpdXVwiKSB8IG5vdCkpXG4gIHwgc2VsZWN0KC5zaGEyNTYgfCB0eXBlID09IFwic3RyaW5nXCIgYW5kIHRlc3QoXCJcXFxcQVswLTlhLWZdezY0fVxcXFx6XCIpKVxuICB8IHsgdmVyc2lvbiwgdXJsLCBzaGEyNTYgfVxuJyBcIiRkb3dubG9hZF9kaXIvcmVsZWFzZS5qc29uXCIpXCI7IHRoZW5cbiAgcHJpbnRmICfniYjmnKzkuI3lrZjlnKjmiJbniYjmnKzooajml6DmlYjvvIjpnIDljIXlkKvmnInmlYjnmoQgSFRUUFMgdXJsIOWSjCA2NCDkvY3lsI_lhpnljYHlha3ov5vliLYgc2hhMjU277yJ77yaJXNcXG4nIFwiJHZlcnNpb25cIiA-JjJcbiAgZXhpdCAyXG5maVxuXG52ZXJzaW9uPVwiJChcIiRqcV9jbGlcIiAtZXIgJy52ZXJzaW9uJyA8PDwgXCIkcmVsZWFzZV9lbnRyeVwiKVwiXG5kb3dubG9hZF91cmw9XCIkKFwiJGpxX2NsaVwiIC1lciAnLnVybCcgPDw8IFwiJHJlbGVhc2VfZW50cnlcIilcIlxuZXhwZWN0ZWRfc2hhMjU2PVwiJChcIiRqcV9jbGlcIiAtZXIgJy5zaGEyNTYnIDw8PCBcIiRyZWxlYXNlX2VudHJ5XCIpXCJcbmRvd25sb2FkZWRfY29udGVudD1cIiRkb3dubG9hZF9kaXIvY29udGVudFwiXG5jdXJsIFxcXG4gIC0tZmFpbCAtLXNpbGVudCAtLXNob3ctZXJyb3IgLS1sb2NhdGlvbiBcXFxuICAtLXByb3RvICc9aHR0cHMnIC0tcHJvdG8tcmVkaXIgJz1odHRwcycgXFxcbiAgLS1jb25uZWN0LXRpbWVvdXQgMTAgLS1tYXgtdGltZSAxMjAgXFxcbiAgLS1vdXRwdXQgXCIkZG93bmxvYWRlZF9jb250ZW50XCIgXFxcbiAgXCIkZG93bmxvYWRfdXJsXCJcblxuYWN0dWFsX3NoYTI1Nj1cIiQobm9kZSAtLWlucHV0LXR5cGU9Y29tbW9uanMgLWUgJ2NvbnN0IGNyeXB0byA9IHJlcXVpcmUoXCJub2RlOmNyeXB0b1wiKTsgY29uc3QgZnMgPSByZXF1aXJlKFwibm9kZTpmc1wiKTsgcHJvY2Vzcy5zdGRvdXQud3JpdGUoY3J5cHRvLmNyZWF0ZUhhc2goXCJzaGEyNTZcIikudXBkYXRlKGZzLnJlYWRGaWxlU3luYyhwcm9jZXNzLmFyZ3ZbMV0pKS5kaWdlc3QoXCJoZXhcIikpJyBcIiRkb3dubG9hZGVkX2NvbnRlbnRcIilcIlxuaWYgW1sgXCIkYWN0dWFsX3NoYTI1NlwiICE9IFwiJGV4cGVjdGVkX3NoYTI1NlwiIF1dOyB0aGVuXG4gIHByaW50ZiAn5LiL6L295YaF5a65IFNIQS0yNTYg5qCh6aqM5aSx6LSl77ya5pyf5pybICVz77yM5a6e6ZmFICVzXFxuJyBcIiRleHBlY3RlZF9zaGEyNTZcIiBcIiRhY3R1YWxfc2hhMjU2XCIgPiYyXG4gIGV4aXQgMlxuZmlcblxuZXh0cmFjdF9kaXI9XCIkZG93bmxvYWRfZGlyL2V4dHJhY3RlZFwiXG5ta2RpciAtcCAtLSBcIiRleHRyYWN0X2RpclwiXG50YXIgLXh6ZiBcIiRkb3dubG9hZGVkX2NvbnRlbnRcIiAtQyBcIiRleHRyYWN0X2RpclwiXG5cbnNraWxsc19zb3VyY2U9XCIkZXh0cmFjdF9kaXIvc2tpbGxcIlxuW1sgLWQgXCIkc2tpbGxzX3NvdXJjZVwiIF1dIHx8IHsgcHJpbnRmICfmioDog73ljIXnvLrlsJEgc2tpbGwvIOebruW9lVxcbicgPiYyOyBleGl0IDI7IH1cbnNraWxsX2RpcmVjdG9yaWVzPVwiJGRvd25sb2FkX2Rpci9za2lsbC1kaXJlY3Rvcmllc1wiXG5maW5kIFwiJHNraWxsc19zb3VyY2VcIiAtbWluZGVwdGggMiAtbWF4ZGVwdGggMiAtdHlwZSBkIC1wcmludDAgPiBcIiRza2lsbF9kaXJlY3Rvcmllc1wiXG5bWyAtcyBcIiRza2lsbF9kaXJlY3Rvcmllc1wiIF1dIHx8IHsgcHJpbnRmICfmioDog73ljIXkuK3msqHmnInmioDog73nm67lvZVcXG4nID4mMjsgZXhpdCAyOyB9XG5cbndvcmtpbmdfZGlyZWN0b3J5PVwiJFBXRFwiXG5za2lsbHNfcm9vdD1cIiR3b3JraW5nX2RpcmVjdG9yeS8uYWdlbnRzL3NraWxsc1wiXG5ta2RpciAtcCAtLSBcIiRza2lsbHNfcm9vdFwiXG5cbnN1Y2Nlc3NmdWxfc2tpbGxzPSgpXG5pbnN0YWxsX3N0YXR1cz0wXG53aGlsZSBJRlM9IHJlYWQgLXIgLWQgJycgc2tpbGxfZGlyZWN0b3J5OyBkb1xuICBza2lsbF9uYW1lPVwiJHtza2lsbF9kaXJlY3RvcnkjIyovfVwiXG4gIGluc3RhbGxlZF9wYXRoPVwiJHNraWxsc19yb290LyRza2lsbF9uYW1lXCJcbiAgaWYgW1sgLWUgXCIkaW5zdGFsbGVkX3BhdGhcIiB8fCAtTCBcIiRpbnN0YWxsZWRfcGF0aFwiIF1dOyB0aGVuXG4gICAgcHJpbnRmICfnm67moIfmioDog73lt7LlrZjlnKjvvIzmi5Lnu53opobnm5bvvJolc1xcbicgXCIkaW5zdGFsbGVkX3BhdGhcIiA-JjJcbiAgICBpbnN0YWxsX3N0YXR1cz0yXG4gICAgYnJlYWtcbiAgZmlcbiAgaWYgY3AgLVIgLS0gXCIkc2tpbGxfZGlyZWN0b3J5XCIgXCIkaW5zdGFsbGVkX3BhdGhcIjsgdGhlblxuICAgIHN1Y2Nlc3NmdWxfc2tpbGxzKz0oXCIkaW5zdGFsbGVkX3BhdGhcIilcbiAgZWxzZVxuICAgIGluc3RhbGxfc3RhdHVzPSQ_XG4gICAgYnJlYWtcbiAgZmlcbmRvbmUgPCBcIiRza2lsbF9kaXJlY3Rvcmllc1wiXG4gICAgcmVjb3JkID0ganNvbi5sb2FkcyhwcmVwYXJlZFtcInZlcnNpb25Kc29uXCJdKVxuICAgIHMzID0ge1xuICAgICAgICBcIlIyX0FDQ09VTlRfSURcIjogXCJmaXh0dXJlXCIsIFwiUjJfQlVDS0VUX05BTUVcIjogQlVDS0VULFxuICAgICAgICBcIkFXU19FTkRQT0lOVF9VUkxfUzNcIjogZlwiaHR0cDovLzEyNy4wLjAuMTp7c2VydmVyLnNlcnZlcl9wb3J0fVwiLFxuICAgICAgICBcIkFXU19BQ0NFU1NfS0VZX0lEXCI6IFwiZml4dHVyZVwiLCBcIkFXU19TRUNSRVRfQUNDRVNTX0tFWVwiOiBcImZpeHR1cmVcIixcbiAgICB9XG4gICAgc3RlcHMgPSB7c3RlcFtcImlkXCJdOiBzdGVwIGZvciBzdGVwIGluIHVwbG9hZCBpZiBcImlkXCIgaW4gc3RlcH1cbiAgICBzb3VyY2UgPSBydW4oc3RlcHNbXCJjaGVjay1yZWxlYXNlLXRhYmxlXCJdLCB1cGxvYWRfZGlyLCBzMywgc3RhdHVzPTI1NCBpZiByZWFkX2Vycm9yIGVsc2UgMClcbiAgICBpZiByZWFkX2Vycm9yOlxuICAgICAgICByZXR1cm4gcmVjb3JkXG4gICAgbWlzc2luZyA9IHNvdXJjZVtcInNvdXJjZV9taXNzaW5nXCJdXG4gICAgYnJhbmNoID0gXCJjcmVhdGUtcmVsZWFzZS10YWJsZVwiIGlmIG1pc3NpbmcgPT0gXCJ0cnVlXCIgZWxzZSBcImRvd25sb2FkLXJlbGVhc2UtdGFibGVcIlxuICAgIGFzc2VydCBzdGVwc1ticmFuY2hdW1wiaWZcIl0gPT0gZlwic3RlcHMuY2hlY2stcmVsZWFzZS10YWJsZS5vdXRwdXRzLnNvdXJjZV9taXNzaW5nID09ICd7bWlzc2luZ30nXCJcbiAgICBiYXNlID0gcnVuKHN0ZXBzW2JyYW5jaF0sIHVwbG9hZF9kaXIsIHMzKVxuICAgIHRhYmxlID0gcnVuKHN0ZXBzW1wiZ2VuZXJhdGUtcmVsZWFzZS10YWJsZVwiXSwgdXBsb2FkX2Rpciwge1xuICAgICAgICBcIlNPVVJDRV9UQUJMRV9QQVRIXCI6IGJhc2VbXCJwYXRoXCJdLCBcIlZFUlNJT05fSlNPTlwiOiBwcmVwYXJlZFtcInZlcnNpb25Kc29uXCJdLFxuICAgIH0pXG4gICAgc3RhZ2VkID0gcnVuKHN0ZXBzW1wiYXNzZW1ibGUtcmVsZWFzZS1maWxlc1wiXSwgdXBsb2FkX2Rpciwge1xuICAgICAgICBcIkFSQ0hJVkVfS0VZXCI6IGFyY2hpdmVfa2V5KHJlY29yZFtcInZlcnNpb25cIl0pLCBcIlJFTEVBU0VfVEFCTEVfUEFUSFwiOiB0YWJsZVtcInBhdGhcIl0sXG4gICAgfSwgY3dkPXVwbG9hZF9kaXIgLyBhcnRpZmFjdF9uYW1lIC8gXCJjb3JlXCIpXG4gICAgYXNzZXJ0IHN0YWdlZFtcImFyY2hpdmVfa2V5XCJdID09IGFyY2hpdmVfa2V5KHJlY29yZFtcInZlcnNpb25cIl0pXG4gICAgcnVuKHVwbG9hZFstMV0sIHVwbG9hZF9kaXIsIHtcbiAgICAgICAgKipzMywgXCJBUkNISVZFX0tFWVwiOiBzdGFnZWRbXCJhcmNoaXZlX2tleVwiXSwgXCJTT1VSQ0VfTUlTU0lOR1wiOiBtaXNzaW5nLCBcIlNPVVJDRV9FVEFHXCI6IGJhc2UuZ2V0KFwic291cmNlX2V0YWdcIiwgXCJcIiksXG4gICAgfSwgY3dkPXN0YWdlZFtcInBhdGhcIl0sIHN0YXR1cz1zdGF0dXMpXG4gICAgcmV0dXJuIHJlY29yZFxuXG5cbmRlZiBnZXQoc2VydmVyLCBrZXkpOlxuICAgIFwiXCJcIuWcqOmqjOaUtumYtuauteeLrOeri-ivu-WPluahtuWGheWvueixoeOAglwiXCJcIlxuICAgIHdpdGggdXJsb3BlbihmXCJodHRwOi8vMTI3LjAuMC4xOntzZXJ2ZXIuc2VydmVyX3BvcnR9L3tCVUNLRVR9L3trZXl9XCIsIHRpbWVvdXQ9NSkgYXMgcmVzcG9uc2U6XG4gICAgICAgIHJldHVybiByZXNwb25zZS5yZWFkKClcblxuXG5kZWYgdmVyaWZ5KCk6XG4gICAgXCJcIlwi6aqM6K-B5ZCM5LiA5qG25YWI5ZCO55m76K6w5Lik54mI5Y-K5aSx6LSl6Lev5b6E44CCXCJcIlwiXG4gICAgYXNzZXJ0IHdoaWNoKFwiYXdzXCIpLCBcIui_nue7reWPkeW4g-WbnuW9kumcgOimgSBQQVRIIOS4reeahCBBV1MgQ0xJIHYyXCJcbiAgICBwcmVwYXJlLCB1cGxvYWQgPSB3b3JrZmxvd19zdGVwcygpXG4gICAgcHJlcGFyZSA9IHByZXBhcmVbXCJqb2JzXCJdW1wicHJlcGFyZS1yZWxlYXNlXCJdW1wic3RlcHNcIl1cbiAgICB1cGxvYWQgPSB1cGxvYWRbXCJqb2JzXCJdW1widXBsb2FkXCJdW1wic3RlcHNcIl1cbiAgICB3aXRoIFRlbXBvcmFyeURpcmVjdG9yeShwcmVmaXg9XCJmb3VuZHJ5LXRlc3QtcmVsZWFzZS1cIikgYXMgc2NyYXRjaCwgVGhyZWFkaW5nSFRUUFNlcnZlcigoXCIxMjcuMC4wLjFcIiwgMCksIE9iamVjdFN0b3JlKSBhcyBzZXJ2ZXI6XG4gICAgICAgIHJvb3QgPSBQYXRoKHNjcmF0Y2gpXG4gICAgICAgIHNlcnZlci5vYmplY3RzLCBzZXJ2ZXIucmVxdWVzdHMgPSB7fSwgW11cbiAgICAgICAgc2VydmVyLnJlYWRfZXJyb3IsIHNlcnZlci5mYWlsX2tleSwgc2VydmVyLmNvbmN1cnJlbnRfdGFibGUgPSBGYWxzZSwgTm9uZSwgTm9uZVxuICAgICAgICB3b3JrZXIgPSBUaHJlYWQodGFyZ2V0PXNlcnZlci5zZXJ2ZV9mb3JldmVyLCBkYWVtb249VHJ1ZSlcbiAgICAgICAgd29ya2VyLnN0YXJ0KClcbiAgICAgICAgdHJ5OlxuICAgICAgICAgICAgZmlyc3RfYXJ0aWZhY3QgPSBmaXh0dXJlX2FydGlmYWN0KHJvb3QgLyBcImZpcnN0XCIsIFwiMjAyNjEyMDFUMDEwMDAwMDAwWlwiLCBcIjAuMi4wXCIpXG4gICAgICAgICAgICBzZWNvbmRfYXJ0aWZhY3QgPSBmaXh0dXJlX2FydGlmYWN0KHJvb3QgLyBcInNlY29uZFwiLCBcIjIwMjYxMjAxVDAyMDAwMDAwMFpcIiwgXCIwLjEuMFwiKVxuICAgICAgICAgICAgcHVibGlzaGVkID0gW11cbiAgICAgICAgICAgIGZvciBhcnRpZmFjdCBpbiAoZmlyc3RfYXJ0aWZhY3QsIHNlY29uZF9hcnRpZmFjdCk6XG4gICAgICAgICAgICAgICAgc2VydmVyLnJlcXVlc3RzLmNsZWFyKClcbiAgICAgICAgICAgICAgICByZWNvcmQgPSBwdWJsaXNoKHByZXBhcmUsIHVwbG9hZCwgc2VydmVyLCByb290IC8gZlwicHVibGlzaC17YXJ0aWZhY3QubmFtZX1cIiwgYXJ0aWZhY3QpXG4gICAgICAgICAgICAgICAga2V5ID0gYXJjaGl2ZV9rZXkocmVjb3JkW1widmVyc2lvblwiXSlcbiAgICAgICAgICAgICAgICBleHBlY3RlZF9yZWFkcyA9IFsoXCJMSVNUXCIsIFRBQkxFKV0gKyAoWyhcIkdFVFwiLCBUQUJMRSldIGlmIHB1Ymxpc2hlZCBlbHNlIFtdKVxuICAgICAgICAgICAgICAgIGFzc2VydCBzZXJ2ZXIucmVxdWVzdHMgPT0gZXhwZWN0ZWRfcmVhZHMgKyBbKFwiUFVUXCIsIGtleSksIChcIlBVVFwiLCBFTlRSWSksIChcIlBVVFwiLCBUQUJMRSldLCBzZXJ2ZXIucmVxdWVzdHNcbiAgICAgICAgICAgICAgICBhcmNoaXZlID0gZ2V0KHNlcnZlciwga2V5KVxuICAgICAgICAgICAgICAgIGFzc2VydCBhcmNoaXZlID09IChhcnRpZmFjdCAvIFwiY29yZS9wYXlsb2FkLmd6XCIpLnJlYWRfYnl0ZXMoKVxuICAgICAgICAgICAgICAgIGFzc2VydCAocmVjb3JkW1wiYnl0ZXNcIl0sIHJlY29yZFtcInNoYTI1NlwiXSwgcmVjb3JkW1widXJsXCJdKSA9PSAobGVuKGFyY2hpdmUpLCBkaWdlc3QoYXJjaGl2ZSksIGZcIntET1dOTE9BRF9CQVNFfS97a2V5fVwiKVxuICAgICAgICAgICAgICAgIGFzc2VydCBnZXQoc2VydmVyLCBFTlRSWSkgPT0gKGFydGlmYWN0IC8gXCJjb3JlXCIgLyBFTlRSWSkucmVhZF9ieXRlcygpXG4gICAgICAgICAgICAgICAgcHVibGlzaGVkLmluc2VydCgwLCByZWNvcmQpXG4gICAgICAgICAgICAgICAgYXNzZXJ0IGpzb24ubG9hZHMoZ2V0KHNlcnZlciwgVEFCTEUpKSA9PSBwdWJsaXNoZWRcbiAgICAgICAgICAgICAgICBwcmludChmXCJ7YXJ0aWZhY3QubmFtZX0g5Y-R5biD5LiO54us56uL6K-75Y-W6YCa6L-HXCIsIGZsdXNoPVRydWUpXG5cbiAgICAgICAgICAgIGZpcnN0X2tleSA9IGFyY2hpdmVfa2V5KHB1Ymxpc2hlZFsxXVtcInZlcnNpb25cIl0pXG4gICAgICAgICAgICBhc3NlcnQgZ2V0KHNlcnZlciwgZmlyc3Rfa2V5KSA9PSAoZmlyc3RfYXJ0aWZhY3QgLyBcImNvcmUvcGF5bG9hZC5nelwiKS5yZWFkX2J5dGVzKClcbiAgICAgICAgICAgIHByZXZpb3VzX3RhYmxlID0gZ2V0KHNlcnZlciwgVEFCTEUpXG5cbiAgICAgICAgICAgIHNlcnZlci5yZXF1ZXN0cy5jbGVhcigpXG4gICAgICAgICAgICBwdWJsaXNoKHByZXBhcmUsIHVwbG9hZCwgc2VydmVyLCByb290IC8gXCJkdXBsaWNhdGVcIiwgZmlyc3RfYXJ0aWZhY3QsIHN0YXR1cz0yNTQpXG4gICAgICAgICAgICBhc3NlcnQgc2VydmVyLnJlcXVlc3RzID09IFsoXCJMSVNUXCIsIFRBQkxFKSwgKFwiR0VUXCIsIFRBQkxFKSwgKFwiUFVUXCIsIGZpcnN0X2tleSldXG4gICAgICAgICAgICBhc3NlcnQgZ2V0KHNlcnZlciwgVEFCTEUpID09IHByZXZpb3VzX3RhYmxlIGFuZCBnZXQoc2VydmVyLCBmaXJzdF9rZXkpID09IChmaXJzdF9hcnRpZmFjdCAvIFwiY29yZS9wYXlsb2FkLmd6XCIpLnJlYWRfYnl0ZXMoKVxuICAgICAgICAgICAgcHJpbnQoXCLlm7rlrprlvZLmoaPlhrLnqoHnu4jmraJcIiwgZmx1c2g9VHJ1ZSlcblxuICAgICAgICAgICAgc2VydmVyLnJlcXVlc3RzLmNsZWFyKClcbiAgICAgICAgICAgIGZhaWxpbmcgPSBmaXh0dXJlX2FydGlmYWN0KHJvb3QgLyBcImZhaWxpbmdcIiwgXCIyMDI2MTIwMVQwMzAwMDAwMDBaXCIsIFwiMC4zLjBcIilcbiAgICAgICAgICAgIHNlcnZlci5mYWlsX2tleSA9IEVOVFJZXG4gICAgICAgICAgICByZWNvcmQgPSBwdWJsaXNoKHByZXBhcmUsIHVwbG9hZCwgc2VydmVyLCByb290IC8gXCJ3cml0ZS1lcnJvclwiLCBmYWlsaW5nLCBzdGF0dXM9MjU0KVxuICAgICAgICAgICAgYXNzZXJ0IHNlcnZlci5yZXF1ZXN0cyA9PSBbKFwiTElTVFwiLCBUQUJMRSksIChcIkdFVFwiLCBUQUJMRSksIChcIlBVVFwiLCBhcmNoaXZlX2tleShyZWNvcmRbXCJ2ZXJzaW9uXCJdKSksIChcIlBVVFwiLCBFTlRSWSldXG4gICAgICAgICAgICBhc3NlcnQgZ2V0KHNlcnZlciwgVEFCTEUpID09IHByZXZpb3VzX3RhYmxlXG4gICAgICAgICAgICBzZXJ2ZXIuZmFpbF9rZXkgPSBOb25lXG4gICAgICAgICAgICBwcmludChcIuS4remAlOWGmeWFpeWksei0pe-8jOeJiOacrOihqOS_neeVmeS4lOivt-axguaXoOmHjeivlVwiLCBmbHVzaD1UcnVlKVxuXG4gICAgICAgICAgICBzZXJ2ZXIucmVxdWVzdHMuY2xlYXIoKVxuICAgICAgICAgICAgc2VydmVyLmNvbmN1cnJlbnRfdGFibGUgPSBqc29uLmR1bXBzKHB1Ymxpc2hlZCwgaW5kZW50PTIpLmVuY29kZSgpXG4gICAgICAgICAgICBjb25jdXJyZW50X3RhYmxlID0gc2VydmVyLmNvbmN1cnJlbnRfdGFibGVcbiAgICAgICAgICAgIHJhY2luZyA9IGZpeHR1cmVfYXJ0aWZhY3Qocm9vdCAvIFwicmFjaW5nXCIsIFwiMjAyNjEyMDFUMDQwMDAwMDAwWlwiLCBcIjAuNC4wXCIpXG4gICAgICAgICAgICByZWNvcmQgPSBwdWJsaXNoKHByZXBhcmUsIHVwbG9hZCwgc2VydmVyLCByb290IC8gXCJyYWNlXCIsIHJhY2luZywgc3RhdHVzPTI1NClcbiAgICAgICAgICAgIGFzc2VydCBzZXJ2ZXIucmVxdWVzdHMgPT0gWyhcIkxJU1RcIiwgVEFCTEUpLCAoXCJHRVRcIiwgVEFCTEUpLCAoXCJQVVRcIiwgYXJjaGl2ZV9rZXkocmVjb3JkW1widmVyc2lvblwiXSkpLCAoXCJQVVRcIiwgRU5UUlkpLCAoXCJQVVRcIiwgVEFCTEUpXVxuICAgICAgICAgICAgYXNzZXJ0IGdldChzZXJ2ZXIsIFRBQkxFKSA9PSBjb25jdXJyZW50X3RhYmxlXG4gICAgICAgICAgICBwcmludChcIua6kCBFVGFnIOWPmOWMluaXtuS_neeVmeernuS6ieaWueWGmeWFpeeahOeJiOacrOihqFwiLCBmbHVzaD1UcnVlKVxuXG4gICAgICAgICAgICBzZXJ2ZXIucmVxdWVzdHMuY2xlYXIoKVxuICAgICAgICAgICAgc2VydmVyLnJlYWRfZXJyb3IgPSBUcnVlXG4gICAgICAgICAgICBwdWJsaXNoKHByZXBhcmUsIHVwbG9hZCwgc2VydmVyLCByb290IC8gXCJyZWFkLWVycm9yXCIsIHJhY2luZywgcmVhZF9lcnJvcj1UcnVlKVxuICAgICAgICAgICAgYXNzZXJ0IHNlcnZlci5yZXF1ZXN0cyA9PSBbKFwiTElTVFwiLCBUQUJMRSldXG4gICAgICAgICAgICBwcmludChcIuivu-ihqOWksei0peaXtuayoeacieWGmeWFpVwiLCBmbHVzaD1UcnVlKVxuICAgICAgICBmaW5hbGx5OlxuICAgICAgICAgICAgc2VydmVyLnNodXRkb3duKClcbiAgICAgICAgICAgIHdvcmtlci5qb2luKClcblxuXG5pZiBfX25hbWVfXyA9PSBcIl9fbWFpbl9fXCI6XG4gICAgdmVyaWZ5KClcbiIKICB9LAogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAiSlNEb2Mg5LiO5pei5pyJ5bel5L2c5rWB5rWL6K-V57qm5a6aXG4tLS1cbm5hbWU6IGRvY3VtZW50LWNoYW5nZWQtc3ltYm9sc1xuZGVzY3JpcHRpb246IOavj-asoee8lueggSBhZ2VudCDmiafooYwgVHlwZVNjcmlwdOOAgUphdmFTY3JpcHTjgIFWdWUg5oiW55u45YWz5YmN56uv5Luj56CB57yW6L6R5pe26YO95b-F6aG75L2_55So44CC6KaB5rGC5Li65pys5qyh5paw5aKe5oiW5L-u5pS555qE5q-P5Liq5Ye95pWw44CB5pa55rOV44CB5Y-Y6YeP44CB5bi46YeP44CBcmVm44CBY29tcHV0ZWTjgIHnsbvlrZfmrrXjgIHnsbvlnovliKvlkI3jgIHmjqXlj6PjgIHmnprkuL7jgIHlr7zlh7rnrKblj7flkozphY3nva7lo7DmmI7vvIzlnKjlo7DmmI7kuIrmlrnooaXlhYXlpJrooYwgSlNEb2Mg5rOo6YeK44CC5b2T55So5oi36KaB5rGC6KGl5YWFIEpTRG9jIOaIluaUueWKqOespuWPt-azqOmHiuaXtuS5n-W_hemhu-S9v-eUqOOAglxuZGVzdHJ1Y3RpdmU6IGZhbHNlXG4tLS1cblxuIyDmlLnliqjnrKblj7cgSlNEb2Mg5rOo6YeKXG5cbiMjIOaguOW_g-inhOWImVxuXG7mr4_mrKHnvJbovpEgVHlwZVNjcmlwdOOAgUphdmFTY3JpcHTjgIFWdWUg5oiW55u45YWz5YmN56uv5Luj56CB5pe277yM5Yeh5piv5pys5qyh5paw5aKe55qE5aOw5piO77yM5oiW5pys5qyh5L-u5pS55LqG6KGM5Li644CB562-5ZCN44CB57G75Z6L44CB5Yid5aeL5YC844CB5Lia5Yqh5ZCr5LmJ55qE5aOw5piO77yM6YO95b-F6aG75Zyo5aOw5piO5q2j5LiK5pa55re75Yqg5oiW5L-d55WZ5YeG56Gu55qE5aSa6KGMIEpTRG9jIOazqOmHiuOAglxuXG7pnIDopoHopobnm5bnmoTmlLnliqjnrKblj7fljIXmi6zvvJpcblxuLSDlh73mlbDjgIHmlrnms5XjgIHmnoTpgKDlh73mlbDjgIHotYvlgLznu5nmoIfor4bnrKbnmoTlm57osIPlh73mlbDjgIHnu4TlkIjlvI_lh73mlbDjgIFob29r44CB5LqL5Lu25aSE55CG5Ye95pWw5ZKM6K6h566X6L6F5Yqp5Ye95pWw44CCXG4tIOWPmOmHj-OAgeW4uOmHj-OAgXJlZuOAgXJlYWN0aXZlIOeKtuaAgeOAgeexu-Wtl-aute-8jOS7peWPiuaWsOWinuaIluivreS5ieWPmOWMlueahOino-aehOWIq-WQjeOAguWvueixoeWtl-mdoumHj-WxnuaAp-OAgWludGVyZmFjZS90eXBlIOWxnuaAp-OAgeaemuS4vuaIkOWRmOetieWGhemDqOaIkOWRmOS4jeWNleeLrOaMguazqOmHiu-8jOaMieS4i-aWueaJp-ihjOa1geeoi-esrCA1IOadoeaUtuaLouWIsOWkluWxguWjsOaYjuOAglxuLSDnsbvlnovjgIHmjqXlj6PjgIHmnprkuL7jgIHnsbvlnovliKvlkI3jgIHnsbvjgIHmqKHlnZfjgIHlr7zlh7rlr7nosaHlkowgc2NoZW1hIOWumuS5ieOAglxuXG7kuI3opoHkuLrkuobmu6HotrPop4TliJnljrvnu5nml6DlhbPnmoTml6fku6PnoIHmibnph4_ooaXms6jph4rvvIzpmaTpnZ7lroPku6zlsZ7kuo7lkIzkuIDkuKrooqvkv67mlLnlo7DmmI7lnZfkuJTkuI3ooaXkvJrpgKDmiJDpo47moLzmiJblkKvkuYnkuI3kuIDoh7TjgIJcblxuIyMg5omn6KGM5rWB56iLXG5cbjEuIOe8lui-keWJje-8jOWFiOivhuWIq-i_measoeWPr-iDveS8muaWsOWinuaIluS_ruaUueeahOWjsOaYjuOAglxuMi4g57yW6L6R5pe277yM5Zyo5q-P5Liq5pS55Yqo5aOw5piO55qE5q2j5LiK5pa55pS-572u5aSa6KGMIEpTRG9jIOWdl--8jOagvOW8j-W_hemhu-aYr--8mmAvKipgIOW8gOWni--8jOS4remXtOavj-ihjOS7pSBgKmAg5byA5aS077yMYCAqL2Ag57uT5p2f44CCXG4zLiBKU0RvYyDlnZfoh7PlsJHljIXlkKvkuIDlj6XogYzotKPor7TmmI7vvJvlh73mlbDjgIHmlrnms5XjgIHlm57osIPjgIHlpI3mnYLnsbvlnovmiJbmnInnuqbmnZ_nmoTlo7DmmI7vvIzlupTmjInpnIDmt7vliqAgYEBwYXJhbWDjgIFgQHJldHVybnNg44CBYEB0ZW1wbGF0ZWDjgIFgQHByb3BlcnR5YOOAgWBAdGhyb3dzYCDnrYnmoIfnrb7jgIJcbjQuIOS4jeimgeS9v-eUqOWNleihjCBgLyoqIC4uLiAqL2DjgIHmma7pgJogYC8vYOOAgeaZrumAmiBgLyogLi4uICovYOOAgVB5dGhvbiBkb2NzdHJpbmfjgIFHbyDlr7zlh7rms6jph4rnrYnmoLzlvI_mm7_ku6MgSlNEb2PjgIJcbjUuICoq5LiN5Zyo5aOw5piO5YaF6YOo5YaZ5rOo6YeKKirvvJrlr7nosaHlrZfpnaLph4_jgIFpbnRlcmZhY2UvdHlwZSDnmoTlsZ7mgKfjgIHmnprkuL7miJDlkZjjgIHms5vlnovlj4LmlbDnrYnlo7DmmI7lhoXpg6jvvIjlpoLlsZ7mgKfkuIrmlrnvvInkuI3mlL4gSlNEb2PvvJvlsZ7mgKfor63kuYnmlLbmi6LliLDlpJblsYLlo7DmmI7vvIjmjqXlj6PjgIHnsbvlnovliKvlkI3jgIHluLjph4_jgIHlh73mlbDvvInnmoQgSlNEb2Mg5Z2X6YeM57uf5LiA5o-P6L-w44CCSlNEb2Mg5Y-q5oyC5Zyo5aSW5bGC5aOw5piO5q2j5LiK5pa544CCXG42LiDms6jph4ropoHnroDnn63jgIHkuovlrp7lh4bnoa7vvIzor7TmmI7nrKblj7fnmoTogYzotKPjgIHlkKvkuYnmiJbnuqbmnZ_vvIzkuI3opoHlhpnigJzov5nmmK_mlrDlop4v5L-u5pS555qE5Ye95pWw4oCd44CCXG43LiDlrozmiJDnvJbovpHlkI7mo4Dmn6UgZGlmZu-8jOehruiupOavj-S4quaUueWKqOWjsOaYjuS4iuaWuemDveacieWHhuehrueahOWkmuihjCBKU0RvYyDms6jph4rjgIJcbjguIOS9v-eUqOS4reaWh-WGmeazqOmHilxuXG4jIyDms6jph4rotKjph49cblxu5LyY5YWI5o-P6L-w5oSP5Zu-44CB57qm5p2f5oiW5Lia5Yqh5ZCr5LmJ44CCXG5cbuaOqOiNkO-8mlxuXG5gYGB0c1xuLyoqXG4gKiDlsIbmib_ov5DllYblr7notKbljp_lp4vooYzovazmjaLkuLrooajmoLzlj6_muLLmn5PnmoTmlbDmja7jgIJcbiAqXG4gKiBAcmV0dXJucyDmoIflh4bljJblkI7nmoTlr7notKbooYzpm4blkIjjgIJcbiAqL1xuY29uc3QgcmVjb25jaWxpYXRpb25Sb3dzID0gY29tcHV0ZWQoKCkgPT4gbm9ybWFsaXplUm93cyhyYXdSb3dzLnZhbHVlKSlcblxuLyoqXG4gKiDmj5DkuqTpgInkuK3nmoTorqLljZXlj5Hotbfku5PlupPlj5bmtojmtYHnqIvjgIJcbiAqXG4gKiBAcGFyYW0gb3JkZXJJZHMg6ZyA6KaB5Y-W5raI55qE6K6i5Y2VIElEIOWIl-ihqOOAglxuICogQHJldHVybnMg5Y-W5raI5rWB56iL5o-Q5Lqk5a6M5oiQ5ZCO55qEIFByb21pc2XjgIJcbiAqL1xuZnVuY3Rpb24gc3VibWl0V2FyZWhvdXNlQ2FuY2VsKG9yZGVySWRzOiBzdHJpbmdbXSkge1xuICAvLyAuLi5cbiAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpXG59XG5gYGBcblxu6YG_5YWN77yaXG5cbmBgYHRzXG4vKiogc3VibWl0V2FyZWhvdXNlQ2FuY2VsIOWHveaVsOOAgiAqL1xuZnVuY3Rpb24gc3VibWl0V2FyZWhvdXNlQ2FuY2VsKCkge31cblxuLy8g5o-Q5Lqk6YCJ5Lit55qE6K6i5Y2V5Y-R6LW35LuT5bqT5Y-W5raI5rWB56iL44CCXG5mdW5jdGlvbiBzdWJtaXRXYXJlaG91c2VDYW5jZWwoKSB7fVxuXG4vKiog5paw5Y-Y6YeP44CCICovXG5jb25zdCB2YWx1ZSA9IDFcbmBgYFxuXG4jIyDovrnnlYzmg4XlhrVcblxuLSDlpoLmnpzljL_lkI3lhoXogZTlm57osIPml6Dms5Xoh6rnhLbmlL7nva7nm7TmjqXms6jph4rvvIzkuJTor6Xlm57osIPmnInni6znq4vkuJrliqHlkKvkuYnvvIzkvJjlhYjmj5Dlj5bkuLrluKblpJrooYwgSlNEb2Mg5rOo6YeK55qE5ZG95ZCN5bi46YeP44CCXG4tIOWmguaenOWjsOaYjuW3sue7j-acieWHhuehrueahOWkmuihjCBKU0RvYyDms6jph4rvvIzlj6rlnKjmnKzmrKHmlLnliqjlr7zoh7Tms6jph4rov4fmnJ_ml7bmm7TmlrDlroPjgIJcbi0g5Y2z5L2_6aG555uu5bmz5pe25LiN57uZ566A5Y2V5bGA6YOo5Y-Y6YeP5YaZIEpTRG9jIOazqOmHiu-8jOWPquimgeeUqOaIt-aYjuehruimgeaxguacrOasoeaUueWKqOeahOWPmOmHj-imgeacieazqOmHiu-8jOWwseaMieacrOaKgOiDveaJp-ihjOOAglxuLSDkuI3opoHnlKjljZXooYwgSlNEb2Mg5oiW5pmu6YCa6KGM5rOo6YeK5YeR5pWw77yb5qC85byP5LiN56ym5ZCI5aSa6KGMIEpTRG9jIOaXtuinhuS4uuacquWujOaIkOOAglxuLSDlr7nnlJ_miJDmlofku7bjgIHljovnvKnmlofku7bjgIFsb2NrZmlsZeOAgXNuYXBzaG90IOaIluacuuWZqOe7tOaKpOeahOS6p-eJqe-8jOS4jeS4u-WKqOa3u-WKoOaJi-WGmSBKU0RvYyDms6jph4rvvIzpmaTpnZ7nlKjmiLfmmI7noa7opoHmsYLkv67mlLnov5nkupvmlofku7blubbooaXms6jph4rjgIJcblxuIyMg6aqM6K-B5riF5Y2VXG5cbue7k-adn-WJjeajgOafpeacgOe7iCBkaWZm77yM5bm256Gu6K6k77yaXG5cbi0g5q-P5Liq5paw5aKe5aOw5piO55qE5q2j5LiK5pa56YO95pyJ5aSa6KGMIEpTRG9jIOazqOmHiuOAglxuLSDmr4_kuKrkv67mlLnkuobooYzkuLrjgIHnrb7lkI3jgIHnsbvlnovjgIHliJ3lp4vlgLzmiJbkuJrliqHlkKvkuYnnmoTlo7DmmI7vvIzpg73mnInmiJbkv53nlZnkuoblh4bnoa7nmoTlpJrooYwgSlNEb2Mg5rOo6YeK44CCXG4tIOazqOmHiueugOa0geOAgeacieeUqO-8jOW5tuespuWQiOmZhOi_keS7o-eggeeahOivreiogOWSjOmjjuagvOOAglxuLSDmlLnliqjlo7DmmI7nmoTlhoXpg6jvvIjlr7nosaHlrZfpnaLph4_jgIFpbnRlcmZhY2UvdHlwZSDlsZ7mgKfjgIHmnprkuL7miJDlkZjjgIHms5vlnovlj4LmlbDkuIrmlrnvvInmsqHmnInmlrDlop4gSlNEb2Mg5oiW6KGM5rOo6YeK77yM5bGe5oCn6K-t5LmJ5bey5pS25oui5Yiw5aSW5bGC5aOw5piO55qEIEpTRG9jIOWdl-OAglxuLSDmsqHmnInlr7nml6DlhbPml6fku6PnoIHlgZrlpKfojIPlm7Tms6jph4rooaXlhYXmiJbmoLzlvI_mibDliqjjgIJcblxu5rWL6K-V6K-N5ZKM6Kem5Y-R56S65L6L6KeBIFt0ZXN0LXByb21wdHMubWRdKHJlZmVyZW5jZXMvdGVzdC1wcm9tcHRzLm1kKeOAglxuIyBXcml0aW5nIEdvb2QgVGVzdHNcblxuKipMb2FkIHRoaXMgcmVmZXJlbmNlIHdoZW46Kiogd3JpdGluZyBvciBjaGFuZ2luZyB0ZXN0cywgYWRkaW5nIG1vY2tzLCBvclxuYWRkaW5nIGNsZWFudXAvaGVscGVyIG1ldGhvZHMgZm9yIHRlc3RzLlxuXG4jIyBPdmVydmlld1xuXG5BIHRlc3QgZXhpc3RzIHRvIGNhdGNoIGEgc3BlY2lmaWMgYnJlYWsuIFR3byBwcmluY2lwbGVzIGdvdmVybiBldmVyeXRoaW5nXG5oZXJlOlxuXG5gYGBcbjEuIEV2ZXJ5IHRlc3QgbmFtZXMgdGhlIGJyZWFrIGl0IGNhdGNoZXNcbjIuIEV2ZXJ5IHRlc3QgZXhlcmNpc2VzIHRoZSByZWFsIHRoaW5nXG5gYGBcblxuU3RyaWN0IFRERCBwcm9kdWNlcyBib3RoIG5hdHVyYWxseTogYSB0ZXN0IHdyaXR0ZW4gZmlyc3QgYW5kIHdhdGNoZWRcbmZhaWxpbmcgYWdhaW5zdCByZWFsIGNvZGUgaGFzIGFscmVhZHkgcHJvdmVuIGl0IGNhbiBmYWlsLCBhbmQgb25seSBlYXJuc1xuYSBtb2NrIHdoZW4gdGhlIHJlYWwgZGVwZW5kZW5jeSBwcm92ZXMgc2xvdyBvciBleHRlcm5hbC5cblxuIyMgUHJpbmNpcGxlIDE6IE5hbWUgdGhlIEJyZWFrXG5cbkJlZm9yZSB3cml0aW5nIHRoZSB0ZXN0IGJvZHksIGFuc3dlcjogKip3aGF0IHByb2R1Y3Rpb24gY2hhbmdlIHNob3VsZFxubWFrZSB0aGlzIHRlc3QgZmFpbCDigJQgYW5kIGlzIHRoYXQgY2hhbmdlIGEgYnVnIG9yIGEgZGVjaXNpb24_KiogQSB0ZXN0XG5lYXJucyBpdHMgcGxhY2UgYnkgY2F0Y2hpbmcgYSB3cm9uZyBicmFuY2gsIG1pc3Npbmcgc2lkZSBlZmZlY3QsIHdyb25nXG5hcmd1bWVudCwgYm91bmRhcnkgY2FzZSwgb3IgYnJva2VuIGNvbnRyYWN0LlxuXG4qKkRlcml2ZSBleHBlY3RhdGlvbnMgaW5kZXBlbmRlbnRseS4qKiBVc2UgbGl0ZXJhbHMgYW5kIGhhbmQtY2hlY2tlZFxuZml4dHVyZXM7IHRhYmxlLWRyaXZlbiB0ZXN0cyB3aXRoIGxpdGVyYWwgYHdhbnRgIHZhbHVlcyBhcmUgdGhlIHByZWZlcnJlZFxuc2hhcGUuIEFuIGV4cGVjdGF0aW9uIGNvbXB1dGVkIGJ5IHRoZSBjb2RlIHVuZGVyIHRlc3Qg4oCUIG9yIGl0cyBoZWxwZXJzIOKAlFxucGFzc2VzIG5vIG1hdHRlciB3aGF0IHRoYXQgY29kZSBkb2VzOlxuXG5gYGB0eXBlc2NyaXB0XG4vLyDinYwgTWlycm9yIGFzc2VydGlvbjogdGhlIHNhbWUgYnVpbGRlciBjb21wdXRlcyBib3RoIHNpZGVzIOKAlCBhbHdheXMgdHJ1ZVxuY29uc3QgZXhwZWN0ZWQgPSBidWlsZFNlYXJjaFF1ZXJ5KHsgdGFnOiAndXJnZW50JyB9KTtcbmV4cGVjdChidWlsZFNlYXJjaFF1ZXJ5KHsgdGFnOiAndXJnZW50JyB9KSkudG9CZShleHBlY3RlZCk7XG5cbi8vIOKchSBIYW5kLWRlcml2ZWQgbGl0ZXJhbFxuZXhwZWN0KGJ1aWxkU2VhcmNoUXVlcnkoeyB0YWc6ICd1cmdlbnQnIH0pKS50b0JlKCd0YWc6XCJ1cmdlbnRcIicpO1xuYGBgXG5cbioqTm8gY2hhbmdlIGRldGVjdG9ycy4qKiBJZiBvbmx5IGludGVudGlvbmFsIGRlY2lzaW9ucyBjYW4gZmFpbCBhIHRlc3Qg4oCUXG5hIGNvbnN0YW50J3MgdmFsdWUsIGV4YWN0IG1lc3NhZ2Ugd29yZGluZywgcHJpdmF0ZSBzdHJ1Y3R1cmUg4oCUIGl0IGZpcmVzXG5vbiByZWRlc2lnbiBhbmQgc2xlZXBzIHRocm91Z2ggYnVncy4gVGVzdCB0aGUgYmVoYXZpb3IgdGhhdCBkZXBlbmRzIG9uXG50aGUgZGVjaXNpb246IG5vdCBgZXhwZWN0KE1BWF9SRVRSSUVTKS50b0JlKDUpYCBidXQgXCJhIGZhaWxpbmcgY2FsbCBpc1xucmV0cmllZCA1IHRpbWVzIGFuZCB0aGUgNnRoIGF0dGVtcHQgbmV2ZXIgaGFwcGVucy5cIlxuXG4qKkJlaGF2aW9yLCBub3QgdGV4dC4qKiBBc3NlcnRpbmcgdGhhdCBhIHNjcmlwdCwgc2tpbGwsIG9yIGNvbmZpZ1xuY29udGFpbnMgYW4gZXhhY3QgbGluZSBwcm92ZXMgb25seSB0aGF0IHRoZSBzb3VyY2UgaXMgdGhlIHNvdXJjZS4gUnVuXG5zY3JpcHRzIGFnYWluc3QgY29udHJvbGxlZCBpbnB1dHMgYW5kIGFzc2VydCBvdXRwdXRzLCBzaWRlIGVmZmVjdHMsIG9yXG5leGl0IGNvZGVzLiBEb2N1bWVudHMgdGhhdCBpbnN0cnVjdCBhZ2VudHMgYXJlIHRlc3RlZCBieSB0aGUgY29uc3VtaW5nXG5hZ2VudCdzIGJlaGF2aW9yIChzdXBlcnBvd2Vyczp3cml0aW5nLXNraWxscyk7IHByb3NlIGZvciBodW1hbnMgZWFybnMgbm9cbnRlc3QgYXQgYWxsLlxuXG4qKllvdXIgY29kZSwgbm90IHRoZSBmcmFtZXdvcmsuKiogVGVzdCB0aGUgY29udHJhY3QgeW91ciBjb2RlIG1ha2VzIGF0XG5pdHMgYm91bmRhcmllcyDigJQgdGhlIHJvdXRlIHlvdSByZWdpc3RlciwgdGhlIHF1ZXJ5IHlvdSBlbWl0LCB0aGUgcGF5bG9hZFxueW91IHByb2R1Y2UuIFVwc3RyZWFtIG1lY2hhbmljcyBhcmUgdGhlaXIgbWFpbnRhaW5lcnMnIHRlc3RzIHRvIHdyaXRlXG4odGhlIGNsYXNzaWM6IGFzc2VydGluZyB5b3VyIHJvdXRlciBpbnZva2VzIGEgcmVnaXN0ZXJlZCBoYW5kbGVyIOKAlCB0aGF0XG5pcyB0aGUgZnJhbWV3b3JrJ3MgdGVzdCwgbm90IHlvdXJzKS4gV2hlbiB1cHN0cmVhbSBiZWhhdmlvciBnZW51aW5lbHlcbnN1cnByaXNlZCB5b3UsIHdyaXRlIG9uZSBuYXJyb3cgY2hhcmFjdGVyaXphdGlvbiB0ZXN0IG5hbWluZyB0aGVcbmFzc3VtcHRpb24uIFRoZSBzYW1lIGJvdW5kYXJ5IGFwcGxpZXMgaW5zaWRlIHlvdXIgY29kZTogY29uc3RydWN0b3JzLFxuZ2V0dGVycywgY29uc3RhbnRzLCBhbmQgdHJpdmlhbCBmb3J3YXJkaW5nIGVhcm4gdGVzdHMgb25seSB3aGVuIHRoZXlcbnZhbGlkYXRlLCBub3JtYWxpemUsIGRlZmF1bHQsIGRlcml2ZSwgZW5mb3JjZSwgb3IgY2F1c2Ugc2lkZSBlZmZlY3RzIOKAlFxub3RoZXJ3aXNlIGFzc2VydCB0aGUgZmlyc3QgY29uc3VtZXItdmlzaWJsZSByZXN1bHQgdGhhdCBkZXBlbmRzIG9uIHRoZW0uXG5cbiMjIyBHYXRlIEZ1bmN0aW9uXG5cbmBgYFxuQkVGT1JFIHdyaXRpbmcgdGhlIHRlc3QgYm9keTpcbiAgTmFtZSB0aGUgcHJvZHVjdGlvbiBjaGFuZ2UgdGhhdCB3b3VsZCBtYWtlIHRoaXMgdGVzdCBmYWlsLlxuXG4gIENhbm5vdCBuYW1lIG9uZSAgICAgICAgICAgIOKGkiByZWRlc2lnbiBhcm91bmQgYW4gb2JzZXJ2YWJsZSBiZWhhdmlvclxuICBcIlRoZSBzb3VyY2UgdGV4dCBjaGFuZ2VkXCIgIOKGkiBydW4gdGhlIGFydGlmYWN0IGFuZCBhc3NlcnQgaXRzIGVmZmVjdHNcbiAgT25seSBpbnRlbnRpb25hbCBkZWNpc2lvbnMg4oaSIGNoYW5nZSBkZXRlY3RvcjsgdGVzdCB0aGUgYmVoYXZpb3JcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGF0IGRlcGVuZHMgb24gdGhlIGRlY2lzaW9uXG5cbiAgQ29uZmlybSB0aGUgZXhwZWN0ZWQgdmFsdWUgaXMgZGVyaXZlZCB3aXRob3V0IHRoZSBjb2RlIHVuZGVyIHRlc3QuXG4gIElGIGl0IHJldXNlcyB0aGUgY29kZSdzIGxvZ2ljIG9yIGhlbHBlcnM6XG4gICAgUmVwbGFjZSBpdCB3aXRoIGEgbGl0ZXJhbCBvciBoYW5kLWNoZWNrZWQgZml4dHVyZVxuYGBgXG5cbiMjIFByaW5jaXBsZSAyOiBFeGVyY2lzZSB0aGUgUmVhbCBUaGluZ1xuXG4qKlRoZSBtb2NrIGVhcm5zIG5vIGFzc2VydGlvbnMuKiogQSBtb2NrIGFzc2VydGlvbiBwYXNzZXMgd2hlbiB0aGUgbW9ja1xuaXMgcHJlc2VudCBhbmQgZmFpbHMgd2hlbiBpdCBpcyBhYnNlbnQg4oCUIGl0IHNheXMgbm90aGluZyBhYm91dCB0aGVcbmNvbXBvbmVudC4gQXNzZXJ0IHRoZSByZWFsIGNvbXBvbmVudCdzIGJlaGF2aW9yOyBpZiB0aGUgbW9jayBpcyB3aGF0IHlvdVxuYXJlIGNoZWNraW5nLCB1bm1vY2sgaXQgb3IgZGVsZXRlIHRoZSBhc3NlcnRpb24uXG5cbmBgYHR5cGVzY3JpcHRcbi8vIOKchSBSZWFsIGJlaGF2aW9yXG5leHBlY3Qoc2NyZWVuLmdldEJ5Um9sZSgnbmF2aWdhdGlvbicpKS50b0JlSW5UaGVEb2N1bWVudCgpO1xuXG4vLyDinYwgTW9jayBleGlzdGVuY2VcbmV4cGVjdChzY3JlZW4uZ2V0QnlUZXN0SWQoJ3NpZGViYXItbW9jaycpKS50b0JlSW5UaGVEb2N1bWVudCgpO1xuYGBgXG5cbioqeW91ciBodW1hbiBwYXJ0bmVyJ3MgY29ycmVjdGlvbjoqKiBcIkFyZSB3ZSB0ZXN0aW5nIHRoZSBiZWhhdmlvciBvZiBhXG5tb2NrP1wiXG5cbioqTW9jayBhdCB0aGUgcmlnaHQgbGV2ZWwuKiogTGVhcm4gZXZlcnkgc2lkZSBlZmZlY3Qgb2YgdGhlIHJlYWwgbWV0aG9kXG5iZWZvcmUgcmVwbGFjaW5nIGl0OyBtb2NrIHRoZSBzbG93IG9yIGV4dGVybmFsIG9wZXJhdGlvbiBhbmQga2VlcCB3aGF0XG50aGUgdGVzdCBkZXBlbmRzIG9uIHJlYWwuIFdoZW4gdW5zdXJlLCBydW4gdGhlIHRlc3QgYWdhaW5zdCB0aGUgcmVhbFxuaW1wbGVtZW50YXRpb24gZmlyc3QgYW5kIG9ic2VydmUgd2hhdCBhY3R1YWxseSBuZWVkcyB0byBoYXBwZW4uXG5cbmBgYHR5cGVzY3JpcHRcbi8vIOKdjCBUaGUgbW9jayBzd2FsbG93cyB0aGUgY29uZmlnIHdyaXRlIHRoYXQgZHVwbGljYXRlIGRldGVjdGlvbiByZWFkc1xudmkubW9jaygnVG9vbENhdGFsb2cnLCAoKSA9PiAoe1xuICBkaXNjb3ZlckFuZENhY2hlVG9vbHM6IHZpLmZuKCkubW9ja1Jlc29sdmVkVmFsdWUodW5kZWZpbmVkKVxufSkpO1xuXG4vLyDinIUgTW9jayBvbmx5IHRoZSBzbG93IHNlcnZlciBzdGFydHVwOyB0aGUgY29uZmlnIHdyaXRlIHN0YXlzIHJlYWxcbiIKICB9Cl0K -->

<!-- foundry-event eca5488a3cff02573b5c5fd2460da68677f4f37bbd14ff786c033f5fcdd72b81 -->

## 宿主命令执行

- 来源定位：字节 15667761

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat specs/skills/003-skills-release-pipeline/implementation/T012.md; sed -n '\"'\"'25,53p'\"'\"' specs/skills/003-skills-release-pipeline/tasks.md; sed -n '\"'\"'89,148p'\"'\"' specs/skills/003-skills-release-pipeline/spec.md; sed -n '\"'\"'325,410p;572,608p'\"'\"' packages/skills/tests/distribution/hidden-contract.test.mjs'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event bd49f44988074447410328fe307ea5c51180bd76baa02ba843d1430fb8919609 -->

## 工具结果 `exec-51c75b68-3cee-4047-9846-ab6868797b21`

- 来源定位：字节 15667761

<!-- prettier-ignore -->
~~~text
# T012 安装入口适配

## SHA-256 子步骤

用户确认将桶根安装入口改为 SHA-256。当前入口从 `release.json` 选择默认首条或指定版本，接下来读取所选记录的 `sha256`，用现有 Node 运行时算出下载归档原字节的 SHA-256，并在解包及项目写入前完成比较。字段为 64 位小写十六进制。 [安装契约](../contracts/install.md#安装前置与结果)

使用现有隔离安装用例执行压缩后的实际入口。成功用例使用新版本表字段，失败用例修改下载归档且保留定版摘要，核对错误原因和项目原字节。下载根配置、固定归档键与长度的验收由 T012 后续步骤落实。

### SHA-256 实测

先以仅含新摘要字段的版本表触发旧入口失败，确认旧代码在读表时要求 MD5。改动后使用实际压缩入口复验，SHA-256 匹配时默认和指定版本均可安装，改动下载字节时退出 2 并报告摘要不符，项目目录及文件原字节一致。安装、归档及构建相关 Node 用例共 68 项通过，零跳过。 [安装测试](../../../../packages/skills/tests/distribution/hidden-contract.test.mjs)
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
安装者希望用测试或生产环境提供的固定入口选包，默认安装当前首条记录，也能精确选择一个历史版本。

**优先理由** 安装结果是发布契约的直接验收信号。

**独立验证** 为隔离项目提供两份内容可区分的真实归档和有序版本表，运行实际安装入口，核对下载请求和安装后的文件。

1. 在两条有效记录且第一条标识并非字面排序中最大值时，默认运行入口应下载第一条指定的归档，校验成功后安装该归档的技能。
2. 在显式指定第二条记录的标识时，入口应下载并安装第二条对应的归档。显式标识缺失或匹配多条记录时，入口应报错。
3. 当版本表或选中记录无效、下载失败，或归档 SHA-256、字节长度、下载地址与所选版本任一项不匹配时，入口应报告失败并保持项目内容不变。
4. 公网下载根可用后，在隔离项目运行真实环境的固定入口，应能获取有效索引，从实际 HTTPS 地址下载对应归档并完成安装。

### User Story 4 - 逐项评审构建代码和旧脚本 (P2)

维护者希望清楚知道现有构建插件的问题、仍在使用的脚本以及可安全清理的旧代码，并让后续改动沿用本项目用户手写代码中可复核的风格。

**优先理由** 审查结果为有调用方的构建和安装能力提供回归依据，也确定清理范围。

**独立验证** 对照插件和脚本清单抽查审查记录、调用依据、已删文件或保留决定及回归结果，核对风格说明中的实际源码示例与本功能的改动。

1. 当插件审查完成时，维护者应能逐项找到问题、受影响调用方、处理结果和可复验的验收证据。
2. 当旧脚本的直接和动态引用都得到核对时，只清理已证实无消费者的代码。仍被调用或用途未证实的代码应保留，并有调用方及用途或待复核原因。
3. 当本功能后续产生代码变更时，审查者应能在本 Spec 目录找到先行保存的项目编码风格规则及源码示例，并据此核对改动。

### User Story 5 - 依据测试环境验收接入生产 (P2)

发布维护者希望知道何时可以接入生产，并能识别测试通过、存储回读通过和公开安装通过各自的证据。

**优先理由** 生产取决于先行测试环境的实际验收，公网地址的补齐有独立的交付安排。

**独立验证** 核对测试环境的三组门禁和对象回读结果，验证测试桶公网地址尚未补齐时也能按条件接入生产。随后核对生产模式、专用目标及公网安装的独立验收记录。

1. 三组测试门禁或测试桶对象回读任一未通过时，生产入口应保持待接入。
2. 三组测试门禁与测试桶对象回读全部通过后，即可接入生产入口。每次手动生产发布须先通过本次所选提交的三组门禁，再用同一提交构建 `production` 候选并写入生产桶。测试入口继续使用 `release` 与测试桶。
3. 测试桶公网下载根尚未补齐时，公网安装记为缺前置。地址补齐后须用实际公网入口完成独立验收。

### Edge Cases

- 版本表对象明确不存在时可初始化。拒绝访问、网络故障、无法判定是否存在或已存在的版本表不可读、格式无效时，报告原因并停止本次版本登记。
- 归档已上传但入口或索引写入失败时，本次部署失败并停止。记录已写入对象和失败阶段，索引不得新增未完整交付的版本，先前登记的有效历史继续可用。
- 同一发布标识与已有归档发生内容冲突时，保留已交付内容并报告冲突。维护者另行发起发布时，按独立的新发布处理。
- 版本表已有条目但显式选择的版本不可用时，报告所选版本的失败。默认首条不可用时也应报告失败，自动回退留待后续。
- 在旧路径出现文本匹配时，区分真实调用、动态生成路径、夹具和历史说明。引用已指向不存在位置的调用方仍需记录，单次搜索结果不足以判定现存脚本可删。

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001** 集合配置 `defineCollectionHandle` 必须支持集合级布尔字段 `enabled`，可直接声明或根据当次 Vite `mode` 求值。环境值为 `development`、`release` 或 `production`。扫描先判断集合，再按 `skill` 下各项的 `enabled` 选择技能。
- **FR-002** 同次构建的集合选择必须共同约束技能复制、集合插件发现、隐匿候选和挂载脚本。技能包只保留 `build`，未传 `--mode` 时沿用 Vite 默认 `production`；显式环境由 `--mode` 选择，默认与显式 `production` 的集合选择一致。发布材料及真实部署行为仍按发布入口处理。
- **FR-003** 评审以该环节开始前的最新代码为准，必须记录实际评审输入并完整覆盖 `packages/skills/build/plugins`、`packages/skills/script` 及其构建、安装和测试调用链。对构建插件逐项记录问题和调用影响，实施评审确定的范围内优化，并附可复验的验收证据。历史结果只证明所评快照，不代替对后续改动的核对。
- **FR-004** 清理旧脚本前必须核对直接引用、导出与配置、动态路径、工作流、安装入口、测试和历史使用依据。确认无引用后清理对应旧代码，并记录实删项。仍被引用的代码须记录调用方与用途，证据不足时须说明保留依据。
- **FR-005** 本功能后续新增或修改代码前，须在本 Spec 目录保存从用户手写代码中提炼的规则与可定位源码示例，并依该记录编写和审查改动。
- **FR-006** 测试和生产必须使用各自的 R2 桶，沿用共用访问凭据配置。各桶的发布对象为根 `install.sh`、根 `release.json` 和 `release/<时间戳>/skills.tar.gz`。旧 SHA 目录由维护者手动处理。
- **FR-007** 技能包每次构建开始时必须取一次当前 UTC 毫秒时间，在 `core/VERSION.JSON` 写入该时间戳和源码包版本。准备发布候选时，直接采用同次构建的 `core/VERSION.JSON` 中的时间戳，候选发布标识、固定归档目录和版本表 `version` 均取该值。源码包版本以 `package.json.version` 为准。本地构建可在无线上版本表和凭据的情况下完成。
- **FR-008** Vite 写盘构建须在 `dist/core/` 交付 `payload/engine/`、`payload/skill/`、`install.sh`、`VERSION.JSON` 和 `payload.gz`，将已生成的说明、许可和技能清单汇入 `dist/docs/`。`vite-plugin-pack-sha` 以 `core/payload/` 为根打包其中的普通文件，生成 `core/payload.gz` 后将归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON` 的 `sha256` 字段。构建 job 将 `dist/` 作为 `skills-build-dist` Artifact 交接给定版和上传。定版读取 `core/VERSION.JSON` 的时间戳和 SHA-256、`core/payload.gz` 的字节长度，并填入目标下载地址，通过 `versionJson` 输出单条版本 JSON。定版 step 先用隔离 `dist/` 夹具验收，接通发布链路后再核对同次构建制品和定版输出的跨 job 交接。
- **FR-009** 上传作业下载同次构建制品并接收 `versionJson` 后，经目标桶的 S3 接口读取现有根 `release.json`。将本次版本条目放到有序数组首位，保留原记录及顺序，只在明确对象缺失时新建版本表。先将 `core/payload.gz` 上传到固定归档键，再将 `core/install.sh` 写为桶根入口，最后按源 ETag 或缺失状态条件写入版本表。补发旧提交遵循当次成功发布顺序。同目标串行边界覆盖读表至版本表写入完成，后续请求排队，已开始的发布继续执行直至成功或失败。部署步骤失败时，本次运行标记失败并终止，不重试。若维护者另行发起发布，使用该次发布自己的时间戳，并读取当时的版本表。
- **FR-010** 本期默认版本由首条记录表达。正式版本工具接管和故障后的回退机制留待后续。
- **FR-011** 桶根安装入口运行时须从对应环境的下载根读取 `release.json`。默认使用数组首条，显式版本按 `version` 精确匹配一条记录，按记录的 `url` 获取归档。安装新发布的时间戳版本时，入口必须确认下载 URL 对应记录 `version` 的固定归档键，并核对下载归档的 SHA-256 和字节长度。三项均通过后才可写入项目，字段缺失或核对失败时须报告原因。项目级技能安装及适用的挂载和隐匿接口纳入兼容核对。面向公网的版本表须使用实际 HTTPS 归档地址。
- **FR-012** 测试和生产的每次发布均须由测试作业针对候选提交运行三组真实最小用例，验证三环境集合选择、默认安装首条以及连续两次发布。三组全部通过且被测提交与候选提交一致才允许发布，结果须可追溯到被测提交。
- **FR-013** 测试环境须保留当前 `feature/init` 推送和可复用调用。现有入口在底座阶段继续承接发布，新入口接通三组测试门禁后再接替。切换须保持现有调用方可用，同一事件只允许触发一条发布链。分支删除事件跳过部署。测试桶独立验收时须按实际对象键经 S3 回读三份材料，核对同次运行的归档 SHA-256、入口原字节和索引首条与候选身份。公网根补齐后须用真实公开入口验下载安装。测试、对象回读和公网安装须各自记录通过、失败或缺前置未执行的证据。
    PATH: `${join(sandbox.root, 'bin')}:${process.env.PATH}`,
  })
}

/**
 * 打包真实隐匿及引擎模板和普通技能，替换远端下载及 npm 下载 jq 的外部步骤。
 *
 * @param t 测试生命周期，负责清理独占项目。
 * @param names 本次安装的技能名。
 * @param options 夹具可替换同包路径及脚本正文，默认使用当前产物布局。
 * @param options.hiddenPath 包内的隐匿脚本路径。
 * @param options.hiddenScript 用于协议或运行异常的脚本正文。
 * @param options.mountPath 包内的挂载脚本路径。
 * @param options.mountSource 用于观察挂载结果的脚本正文。
 * @param options.engineSource 用于观察安装器实际调用的自定义入口。
 */
function installerFixture(t, names, {
  hiddenPath = 'engine/script/hidden-install.sh',
  hiddenScript,
  mountPath = 'engine/script/speckit-mount.sh',
  mountSource = 'printf "mounted\\n" > mount-result\n',
  engineSource,
} = {}) {
  /**
   * 离线测试用系统 jq 提供与 node-jq 相同的 CLI，uv 仅供入口前置探测。
   */
  const jq = spawnSync('sh', ['-c', 'command -v jq && command -v uv >/dev/null'], { encoding: 'utf8' })
  if (jq.status !== 0) {
    t.skip('隔离安装入口需要 jq 和 uv')
    return
  }
  /**
   * 安装项目与下载源均独享同一个临时沙箱。
   */
  const sandbox = repository(t)
  /**
   * 把技能与模板产物放进同版 tar 的根目录。
   */
  const source = join(sandbox.root, 'bundle')
  /**
   * 下载替身交付真实 tar，入口仍执行摘要校验和解包。
   */
  const archive = join(sandbox.root, 'content.tar.gz')
  for (const name of names)
    write(source, `skill/coding/${name}/SKILL.md`, name)
  write(source, hiddenPath, hiddenScript ?? createHiddenInstallScript([...names, 'historical'].map(name => ({ name }))))
  write(source, mountPath, mountSource)
  if (mountPath.startsWith('engine/'))
    write(source, 'engine/install.sh', engineSource ?? createEngineInstallScript([mountPath.slice('engine/'.length)]))
  assert.equal(run(sandbox, 'tar', ['-czf', archive, '-C', source, '.']).status, 0)
  write(sandbox.root, 'release.json', JSON.stringify([
    { version: '0.1.0', url: 'https://fixture.invalid/content.tar.gz', sha256: createHash('sha256').update(readFileSync(archive)).digest('hex') },
  ]))
  write(sandbox.root, 'bin/curl', `#!/usr/bin/env bash
set -eu
while [[ "$1" != --output ]]; do shift; done
case "$3" in
  */release.json) cp -- "$FOUNDRY_FIXTURE/release.json" "$2" ;;
  https://fixture.invalid/content.tar.gz) cp -- "$FOUNDRY_FIXTURE/content.tar.gz" "$2" ;;
  *) exit 7 ;;
esac
`, 0o755)
  sandbox.env.FOUNDRY_FIXTURE = sandbox.root
  prepareInstallerJq(sandbox, jq.stdout.trim())
  return sandbox
}

/**
 * 执行压缩后的安装入口并透传本次安装选项。
 */
function install(sandbox, ...options) {
  /**
   * 以真实安装源作为压缩工具的输入。
   */
  const source = readFileSync(installerSource, 'utf8')
  /**
   * 在隔离目录执行与构建产物同样的 Bash 内容。
   */
  const script = write(sandbox.root, 'install.sh', minifyShellScript(source))
  return run(sandbox, 'bash', [script, ...options])
}

/**
 * T011 用于生成和核验真实归档的测试专用工具。
 */
const archiveProbe = fileURLToPath(new URL('./helpers/release-archive-probe.py', import.meta.url))
test('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {
  await expectArchiveRejection(t, releaseMembers('mismatch', releaseVersions.previous), /VERSION.*不匹配/u)
})

test('T011 从真实 HTTPS 安装默认与显式版本', async (t) => {
  /**
   * 正常路径分别消费 PAX 和 GNU 格式的实际长名称。
   */
  const selections = [
    { name: 'latest', args: [] },
    { name: 'previous', args: [releaseVersions.previous] },
  ]
  /**
   * 分别用默认和显式参数检验各自选中的归档。
   */
  for (const { name, args } of selections) {
    await t.test(name, async (scenario) => {
      /**
       * 在同一版本表内同时发布两个可区分的包。
       */
      const fixture = await httpsInstallerFixture(scenario)
      fixture.source.files.set('/release.json', Buffer.from(JSON.stringify([
        publishArchive(fixture, 'latest', releaseVersions.latest, releaseMembers('latest')),
        publishArchive(fixture, 'previous', releaseVersions.previous, releaseMembers('previous', releaseVersions.previous), 'gnu'),
      ])))
      /**
       * 项目文件、实际附件字节和引擎标记对应同一个选中包。
       */
      const result = await installFromHttps(fixture, ...args)
      assert.equal(result.status, 0, result.stderr)
      assert.deepEqual(readdirSync(join(fixture.sandbox.project, '.agents/skills')), [name])
      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', name, 'SKILL.md'), 'utf8'), name)
      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', name, archiveAttachment), 'utf8'), `${name} 附件`)
      assert.equal(readFileSync(join(fixture.sandbox.project, 'mount-result'), 'utf8'), `${name}\n`)
    })
  }
})

~~~

<!-- foundry-event 6e56e943473e22ed49c462bd107b7f01ef7b9aef2ae81d701aef195639481301 -->

## 工具调用 `Bash` · `exec-51c75b68-3cee-4047-9846-ab6868797b21`

- 来源定位：工具事件 exec-51c75b68-3cee-4047-9846-ab6868797b21

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat specs/skills/003-skills-release-pipeline/implementation/T012.md; sed -n '25,53p' specs/skills/003-skills-release-pipeline/tasks.md; sed -n '89,148p' specs/skills/003-skills-release-pipeline/spec.md; sed -n '325,410p;572,608p' packages/skills/tests/distribution/hidden-contract.test.mjs"
}
~~~

<!-- foundry-event 76929e43b65ea653bed3879883a64da4b9a4e40e8a048a651859ed3f31caae8c -->

## 宿主命令执行

- 来源定位：字节 15692135

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'cat mise.toml; git ls-files -- pnpm-lock.yaml; rg -n '\"'\"'pnpm-lock'\"'\"' --hidden .gitignore .git/info/exclude; node --version; pnpm --version; mise --version; command -v uv; ls -d /tmp/foundry-003-s3.*/aws/dist/aws /tmp/foundry-*/actionlint 2>/dev/null'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 2,
  "status": "failed"
}
~~~

<!-- foundry-event 5a28ff8e21bbdb2430798cdc0a05825e571a0fdac3d065ce24ffd3bcf9ea9145 -->

## 工具结果 `exec-1039f86a-0841-4cd8-9293-0f912bb07d4e`

- 来源定位：字节 15692135

<!-- prettier-ignore -->
~~~text
[tools]
node = "latest"
pnpm = "latest"
python = "latest"
uv = "latest"
.gitignore:14:pnpm-lock.yaml
v24.22.2
12.16.1
2026.10.25 linux-x64 (2026-10-31)
mise WARN  mise version 2026.11.16 available
mise WARN  To update, run mise self-update
/home/ena/.local/share/mise/installs/uv/latest/.mise-bins/uv
/tmp/foundry-003-s3.zlc01N/aws/dist/aws

~~~

<!-- foundry-event 2585e485866d33799766d765ba87ce3af067cae92ffaf0a1d4128fc3b0127378 -->

## 工具调用 `Bash` · `exec-1039f86a-0841-4cd8-9293-0f912bb07d4e`

- 来源定位：工具事件 exec-1039f86a-0841-4cd8-9293-0f912bb07d4e

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "cat mise.toml; git ls-files -- pnpm-lock.yaml; rg -n 'pnpm-lock' --hidden .gitignore .git/info/exclude; node --version; pnpm --version; mise --version; command -v uv; ls -d /tmp/foundry-003-s3.*/aws/dist/aws /tmp/foundry-*/actionlint 2>/dev/null"
}
~~~

<!-- foundry-event ed3823da869d20dd81f1267dcee337fb7826e1ec0a69a537cb1c058909f0d140 -->

## 工具调用 `webrun` · `exec-c771a53f-e3f6-4e24-8b11-0d497147e0ba`

- 来源定位：工具事件 exec-c771a53f-e3f6-4e24-8b11-0d497147e0ba

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "find": [
    {
      "ref_id": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency",
      "pattern": "queue: max"
    },
    {
      "ref_id": "https://docs.github.com/en/actions/how-tos/sharing-automations/reuse-workflows",
      "pattern": "Environment secrets cannot be passed"
    },
    {
      "ref_id": "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts",
      "pattern": "Configuration variables at the environment level"
    }
  ],
  "response_length": "short"
}
~~~

<!-- foundry-pending 13f170eab257d1107391b6457ef65987958e47f64592e06d9057f2e6103bd842 -->

## 工具结果 `exec-c771a53f-e3f6-4e24-8b11-0d497147e0ba`

- 来源定位：工具事件 exec-c771a53f-e3f6-4e24-8b11-0d497147e0ba

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Control the concurrency of workflows and jobs - GitHub Docs (https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)\nciteturn11view0 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\"ref_id\":\"https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency\",\"pattern\":\"queue: max\"}); Total lines: 159\nL37:   * `single` (default): At most one job or workflow run can be `pending` in the concurrency group. When a new job or workflow run is queued, any existing `pending` job or workflow run in the same group is canceled and replaced.\nL38:   * `max`: Up to 100 jobs or workflow runs can be `pending` in the concurrency group. When the queue is full, any additional jobs or workflow runs are canceled.\nL39: The combination of `queue: max` and `cancel-in-progress: true` is not allowed and will result in a workflow validation error.\nL40: \nL41: Note\nL42:   * The concurrency group name is case insensitive. For example, `prod` and `Prod` will be treated as the same concurrency group.\nL43:   * Jobs or workflow runs in the same concurrency group are processed in first-in-first-out (FIFO) order according to the time each one started waiting on the concurrency group, not the time each workflow was dispatched. Since the actual start time of a job or run may vary, ordering is not guaranteed.\nL44: ### 【15†Example: Using concurrency and the default behavior】\nL45: \nL46: The default behavior of GitHub Actions is to allow multiple jobs or workflow runs to run concurrently. The `concurrency` keyword allows you to control the concurrency of workflow runs.\nL47: For example, you can use the `concurrency` keyword immediately after where trigger conditions are defined to limit the concurrency of entire workflow runs for a specific branch:\nL48: \nL49:     `on:\nL50:       push:\nL51:         branches:\nL52:           - main\nL53: \nL54:     concurrency:\nL55:       group: ${{ github.workflow }}-${{ github.ref }}\nL56:       cancel-in-progress: true\nL57:     `\nL77: This means that when a workflow run or job starts, GitHub will cancel any workflow runs or jobs that are already in progress in the same concurrency group. This is useful in scenarios where you want to prevent parallel runs for a certain set of a workflows or jobs, such as the ones used for deployments to a staging environment, in order to prevent actions that could cause conflicts or consume more resources than necessary.\nL78: In this example, `job-1` is part of a concurrency group named `staging_environment`. This means that if a new run of `job-1` is triggered, any runs of the same job in the `staging_environment` concurrency group that are already in progress will be cancelled.\nL79: \nL80:     `jobs:\nL81:       job-1:\nL82:         runs-on: ubuntu-latest\nL83:         concurrency:\nL84:           group: staging_environment\nL85:           cancel-in-progress: true\nL86:     `\nL87: Alternatively, using a dynamic expression such as `concurrency: ci-${{ github.ref }}` in your workflow means that the workflow or job would be part of a concurrency group named `ci-` followed by the reference of the branch or tag that triggered the workflow. In this example, if a new commit is pushed to the main branch while a previous run is still in progress, the previous run will be cancelled and the new one will start:\nL88: \nL89:     `on:\nL90:       push:\nL91:         branches:\nL92:           - main\nL93: \nL94:     concurrency:\nL95:       group: ci-${{ github.ref }}\nL96:       cancel-in-progress: true\nL97:     `\nL98: ### 【17†Example: Queueing multiple pending runs】\nL99: \nL100: By default, only one job or workflow run can be `pending` in a concurrency group at a time. To allow multiple runs to queue instead of being canceled, set `queue: max`. With `queue: max`, up to 100 jobs or workflow runs can wait in the concurrency group; once the queue is full, any additional runs are canceled.\nL101: For example, the following workflow queues deployments to the `production` environment, processing them one at a time in order based on when each run started waiting on the concurrency group:\nL102: \nL103:     `on:\nL104:       push:\nL105:         branches:\nL106:           - main\nL107: \nL108:     concurrency:\nL109:       group: production-deploy\nL110:       queue: max\nL111:     `\nL112: \nL113: Note that `queue: max` cannot be combined with `cancel-in-progress: true`, because the two options describe conflicting behaviors for handling in-progress runs.\nL114: ### 【18†Example: Using concurrency to cancel any in-progress job or run】\nL115: \nL116: To use concurrency to cancel any in-progress job or run in GitHub Actions, you can use the `concurrency` key with the `cancel-in-progress` option set to `true`:\nL117: \nL118:     `concurrency:\nL119:       group: ${{ github.ref }}\nL120:       cancel-in-progress: true\nL121:     `\nL122: \nL123: Note that in this example, without defining a particular concurrency group, GitHub Actions will cancel any in-progress run of the job or workflow.\nL124: ### 【19†Example: Using a fallback value】\nL125: If you build the group name with a property that is only defined for specific events, you can use a fallback value. For example, `github.head_ref` is only defined on `pull_request` events. If your workflow responds to other events in addition to `pull_request` events, you will need to provide a fallback to avoid a syntax error.\nL126: The following concurrency group cancels in-progress jobs or runs on `pull_request` events only; if `github.head_ref` is undefined, the concurrency group will fallback to the run ID, which is guaranteed to be both unique and defined for the run.\nL127: \nL128:     `concurrency:\nL129:       group: ${{ github.head_ref || github.run_id }}\nL130:       cancel-in-progress: true\nL131:     `\nL132: ### 【20†Example: Only cancel in-progress jobs or runs for the current workflow】\nL133: \nL134: If you have multiple workflows in the same repository, concurrency group names must be unique across workflows to avoid canceling in-progress jobs or runs from other workflows. Otherwise, any previously in-progress or pending job will be canceled, regardless of the workflow.\n--------------------------------------------------------------------------------\nReuse workflows - GitHub Docs (https://docs.github.com/en/actions/how-tos/sharing-automations/reuse-workflows ; rewritten summary of https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)\nciteturn11view1 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\"ref_id\":\"https://docs.github.com/en/actions/how-tos/sharing-automations/reuse-workflows\",\"pattern\":\"Environment secrets cannot be passed\"}); Redirected to URL: https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows; Total lines: 448\nL23: ## In this article\nL24: \nL25:   * 【4†Creating a reusable workflow】\nL26: \nL27:   * 【5†Using inputs and secrets in a reusable workflow】\nL28: \nL29:   * 【6†Calling a reusable workflow】\nL30: \nL31:   * 【7†Passing inputs and secrets to a reusable workflow】\nL32: \nL33:   * 【8†Using a matrix strategy with a reusable workflow】\nL34: \nL35:   * 【9†Nesting reusable workflows】\nL36: \nL37:   * 【10†Passing secrets to nested workflows】\nL38: \nL39:   * 【11†Using outputs from a reusable workflow】\nL40: \nL41:   * 【12†Controlling cache access in reusable workflows】\nL42: \nL43:   * 【13†Monitoring which workflows are being used】\nL44:   * 【14†Next steps】\nL45: ## 【4†Creating a reusable workflow】\nL46: \nL47: Reusable workflows are YAML-formatted files, very similar to any other workflow file. As with other workflow files, you locate reusable workflows in the `.github/workflows` directory of a repository. Subdirectories of the `workflows` directory are not supported.\nL48: \nL49: For a workflow to be reusable, the values for `on` must include `workflow_call`:\nL50: \nL51:     `on:\nL52:       workflow_call:\nL53:     `\nL54: ## 【5†Using inputs and secrets in a reusable workflow】\nL55: \nL56: You can define inputs and secrets, which can be passed from the caller workflow and then used within the called workflow. There are three stages to using an input or a secret in a reusable workflow.\nL57:   1. In the reusable workflow, use the `inputs` and `secrets` keywords to define inputs or secrets that will be passed from a caller workflow.\nL58: \nL59:     `on:\nL60:       workflow_call:\nL61:         inputs:\nL62:           config-path:\nL63:             required: true\nL64:             type: string\nL65:         secrets:\nL66:           personal_access_token:\nL67:             required: true\nL68:     `\nL69: \nL70: For details of the syntax for defining inputs and secrets, see 【15†`on.workflow_call.inputs`】 and 【16†`on.workflow_call.secrets`】.\nL71:   2. In the reusable workflow, reference the input or secret that you defined in the `on` key in the previous step.\nL72: \nL73: Note\nL74: If the secrets are inherited by using `secrets: inherit` in the calling workflow, you can reference them even if they are not explicitly defined in the `on` key. For more information, see 【17†Workflow syntax for GitHub Actions】.\nL75: \nL76:     `jobs:\nL77:       reusable_workflow_job:\nL78:         runs-on: ubuntu-latest\nL79:         steps:\nL80:         - uses: actions/labeler@v6\nL81:           with:\nL82:             repo-token: ${{ secrets.personal_access_token }}\nL83:             configuration-path: ${{ inputs.config-path }}\nL84:     `\nL85: In the example above, `personal_access_token` is a secret that's defined at the repository or organization level.\nL86: \nL87: To use an environment secret in a reusable workflow, set `environment` on the job in the reusable workflow. The job that calls the reusable workflow can't use the `environment` keyword. For more information, see 【18†Managing environments for deployment】.\nL88: The caller workflow must still pass the secret. Use `secrets: inherit` or pass the secret by name, for example `MY_SECRET: ${{ secrets.MY_SECRET }}`. You can pass a secret by name even if it only exists in the environment.\nL89: If an environment secret has the same name as a repository or organization secret, the environment secret takes precedence. This applies when the caller uses either `secrets: inherit` or `${{ secrets.MY_SECRET }}`. The job that sets `environment` receives the environment secret's value.\nL90: \nL91: Warning\n--------------------------------------------------------------------------------\nContexts reference - GitHub Docs (https://docs.github.com/en/actions/reference/workflows-and-actions/contexts)\nciteturn11view2 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\"ref_id\":\"https://docs.github.com/en/actions/reference/workflows-and-actions/contexts\",\"pattern\":\"Configuration variables at the environment level\"}); Total lines: 1247\nL407: \nL408:     `name: Hi Mascot\nL409:     on: push\nL410:     env:\nL411:       mascot: Mona\nL412:       super_duper_var: totally_awesome\nL413: \nL414:     jobs:\nL415:       windows_job:\nL416:         runs-on: windows-latest\nL417:         steps:\nL418:           - run: echo 'Hi ${{ env.mascot }}'  # Hi Mona\nL419:           - run: echo 'Hi ${{ env.mascot }}'  # Hi Octocat\nL420:             env:\nL421:               mascot: Octocat\nL422:       linux_job:\nL423:         runs-on: ubuntu-latest\nL424:         env:\nL425:           mascot: Tux\nL426:         steps:\nL427:           - run: echo 'Hi ${{ env.mascot }}'  # Hi Tux\nL428:     `\nL429: ## 【7†`vars` context】\nL430: \nL431: The `vars` context contains custom configuration variables set at the organization, repository, and environment levels. For more information about defining configuration variables for use in multiple workflows, see 【46†Store information in variables】.\nL432: \nL433: ### 【47†Example contents of the `vars` context】\nL434: \nL435: The contents of the `vars` context is a mapping of configuration variable names to their values.\nL436: \nL437:     `{\nL438:       \"mascot\": \"Mona\"\nL439:     }\nL440:     `\nL441: ### 【48†Example usage of the `vars` context】\nL442: \nL443: This example workflow shows how configuration variables set at the repository, environment, or organization levels are automatically available using the `vars` context.\nL444: \nL445: Note\nL446: \nL447: Configuration variables at the environment level are automatically available after their environment is declared by the runner.\nL448: \nL449: If a configuration variable has not been set, the return value of a context referencing the variable will be an empty string.\nL450: The following example shows using configuration variables with the `vars` context across a workflow. Each of the following configuration variables have been defined at the repository, organization, or environment levels.\nL451: YAML\nL452: \nL453:     on:\nL454:       workflow_dispatch:\nL455:     env:\nL456:       # Setting an environment variable with the value of a configuration variable\nL457:       env_var: ${{ vars.ENV_CONTEXT_VAR }}\nL458: \nL459:     jobs:\nL460:       display-variables:\nL461:         name: ${{ vars.JOB_NAME }}\nL462:         # You can use configuration variables with the `vars` context for dynamic jobs\nL463:         if: ${{ vars.USE_VARIABLES == 'true' }}\nL464:         runs-on: ${{ vars.RUNNER }}\nL465:         environment: ${{ vars.ENVIRONMENT_STAGE }}\nL466:         steps:\nL467:         - name: Use variables\nL468:           run: |\nL469:             echo \"repository variable : $REPOSITORY_VAR\"\nL470:             echo \"organization variable : $ORGANIZATION_VAR\"\nL471:             echo \"overridden variable : $OVERRIDE_VAR\"\nL472:             echo \"variable from shell environment : $env_var\"\nL473:           env:\nL474:             REPOSITORY_VAR: ${{ vars.REPOSITORY_VAR }}\nL475:             ORGANIZATION_VAR: ${{ vars.ORGANIZATION_VAR }}\nL476:             OVERRIDE_VAR: ${{ vars.OVERRIDE_VAR }}\nL477:         - name: ${{ vars.HELLO_WORLD_STEP }}\nL478:           if: ${{ vars.HELLO_WORLD_ENABLED == 'true' }}\nL479:           uses: actions/hello-world-javascript-action@main\nL480:           with:\nL481:             who-to-greet: ${{ vars.GREET_NAME }}\nL482: \nL483: \nL484:     `on:\nL485:       workflow_dispatch:\nL486:     env:\nL487:       # Setting an environment variable with the value of a configuration variable\nL488:       env_var: ${{ vars.ENV_CONTEXT_VAR }}\nL489: \nL490:     jobs:\nL491:       display-variables:\nL492:         name: ${{ vars.JOB_NAME }}\nL493:         # You can use configuration variables with the `vars` context for dynamic jobs\nL494:         if: ${{ vars.USE_VARIABLES == 'true' }}\nL495:         runs-on: ${{ vars.RUNNER }}\nL496:         environment: ${{ vars.ENVIRONMENT_STAGE }}\nL497:         steps:\nL498:         - name: Use variables\nL499:           run: |\nL500:             echo \"repository variable : $REPOSITORY_VAR\"\nL501:             echo \"organization variable : $ORGANIZATION_VAR\"\nL502:             echo \"overridden variable : $OVERRIDE_VAR\"\nL503:             echo \"variable from shell environment : $env_var\"\nL504:           env:\nL505:             REPOSITORY_VAR: ${{ vars.REPOSITORY_VAR }}\nL506:             ORGANIZATION_VAR: ${{ vars.ORGANIZATION_VAR }}\nL507:             OVERRIDE_VAR: ${{ vars.OVERRIDE_VAR }}\nL508: \nL509:         - name: ${{ vars.HELLO_WORLD_STEP }}\nL510:           if: ${{ vars.HELLO_WORLD_ENABLED == 'true' }}\nL511:           uses: actions/hello-world-javascript-action@main\nL512:           with:\nL513:             who-to-greet: ${{ vars.GREET_NAME }}\nL514:     `\n"
  }
]
~~~

<!-- foundry-event c0dfc28b0986424e4b322011f5fe06ce65c8b5337036175607bf0417e8c92478 -->

## 工具调用 `exec` · `call_8fdf1642629941bf82733b68db8770a8`

- 来源定位：字节 15664784

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p = "specs/skills/003-skills-release-pipeline";
const commands = [
  ["工具链", "cat mise.toml; git ls-files -- pnpm-lock.yaml; rg -n 'pnpm-lock' --hidden .gitignore .git/info/exclude; node --version; pnpm --version; mise --version; command -v uv; ls -d /tmp/foundry-003-s3.*/aws/dist/aws /tmp/foundry-*/actionlint 2>/dev/null"],
  ["安装与门禁范围", `cat ${p}/implementation/T012.md; sed -n '25,53p' ${p}/tasks.md; sed -n '89,148p' ${p}/spec.md; sed -n '325,410p;572,608p' packages/skills/tests/distribution/hidden-contract.test.mjs`],
  ["Actions 官方语法", null],
];
const results = await Promise.allSettled(commands.map(async ([key,cmd]) => {
  const result = cmd ? await tools.exec_command({cmd,max_output_tokens:5400}) : await tools.web__run({
    find: [
      {ref_id:"https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency",pattern:"queue: max"},
      {ref_id:"https://docs.github.com/en/actions/how-tos/sharing-automations/reuse-workflows",pattern:"Environment secrets cannot be passed"},
      {ref_id:"https://docs.github.com/en/actions/reference/workflows-and-actions/contexts",pattern:"Configuration variables at the environment level"},
    ], response_length:"short",
  });
  store(`skills-test-pipeline:${key}`,result);
  return [key,result];
}));
results.forEach(r=>text(r.status === "fulfilled" ? `${r.value[0]}\n${r.value[1].output ?? JSON.stringify(r.value[1])}` : r));

~~~

<!-- foundry-event 2cb0ed778b92f3942f21505b86816a313245b5f982ec9bde621e962a9a2a1702 -->

## 工具结果 `call_8fdf1642629941bf82733b68db8770a8`

- 来源定位：字节 15690682

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:178
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 112ba92ef7a7bb77c208b4efd3a4105a05bef08751ffcf94e269d65a68e42954 -->

## 工具调用 `wait` · `call_6c3e5bc2528a4e6aa105ae1974c9fa22`

- 来源定位：字节 15747762

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:178","yield_time_ms":10000,"max_tokens":9500}
~~~

<!-- foundry-event 476b781f724a813185a87c17e3174009f5e42734a0fbba5d83d1623fa8aed6b4 -->

## 工具结果 `call_6c3e5bc2528a4e6aa105ae1974c9fa22`

- 来源定位：字节 15749280

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "工具链\n[tools]\nnode = \"latest\"\npnpm = \"latest\"\npython = \"latest\"\nuv = \"latest\"\n.gitignore:14:pnpm-lock.yaml\nv24.22.2\n12.16.1\n2026.10.25 linux-x64 (2026-10-31)\nmise WARN  mise version 2026.11.16 available\nmise WARN  To update, run mise self-update\n/home/ena/.local/share/mise/installs/uv/latest/.mise-bins/uv\n/tmp/foundry-003-s3.zlc01N/aws/dist/aws\n"
  },
  {
    "type": "input_text",
    "text": "安装与门禁范围\n# T012 安装入口适配\n\n## SHA-256 子步骤\n\n用户确认将桶根安装入口改为 SHA-256。当前入口从 `release.json` 选择默认首条或指定版本，接下来读取所选记录的 `sha256`，用现有 Node 运行时算出下载归档原字节的 SHA-256，并在解包及项目写入前完成比较。字段为 64 位小写十六进制。 [安装契约](../contracts/install.md#安装前置与结果)\n\n使用现有隔离安装用例执行压缩后的实际入口。成功用例使用新版本表字段，失败用例修改下载归档且保留定版摘要，核对错误原因和项目原字节。下载根配置、固定归档键与长度的验收由 T012 后续步骤落实。\n\n### SHA-256 实测\n\n先以仅含新摘要字段的版本表触发旧入口失败，确认旧代码在读表时要求 MD5。改动后使用实际压缩入口复验，SHA-256 匹配时默认和指定版本均可安装，改动下载字节时退出 2 并报告摘要不符，项目目录及文件原字节一致。安装、归档及构建相关 Node 用例共 68 项通过，零跳过。 [安装测试](../../../../packages/skills/tests/distribution/hidden-contract.test.mjs)\n- [ ] T005 [US4] 在 T001 和 T004 后，仅清理 packages/skills/script 内已证实无消费者的旧代码，用受影响的调用及回归核对删除结果，在 analysis/legacy-script-review.md 逐项记录保留理由。\n\n## 环境机制\n\nT007 保留实施当时的任务与证据；当前构建入口和集合矩阵按 [T008 验收口径](implementation/T008.md)，不再要求 T007 当时的三个独立构建脚本。\n\n- [x] T006 [US1] 在 T001 和 T002 后，用隔离 Vite 构建验证配置回调和插件上下文能取得实际 `mode`：默认 build 为 `production`，显式 development、release、production 分别保持原值；在同一进程连续构建时不得串用上次 mode。记录命令、观察值和失败边界，形成 T007 的 mode 传递验证依据；不改工作流或直接调用 Vite 的脚本。 [实施方案与实测](implementation/T006.md)\n- [x] T007 [US1] 在 T006 验证通过后，为集合配置增加布尔值或按 Vite mode 求值的 `enabled`，由共享扫描函数接收并校验当次 mode，先过滤集合再扫描技能；显式 `enabled` 优先，缺省时兼容旧 `publish`。移除扫描调用方各自传入的 `publishOnly` 环境判断，避免与统一 mode 来源冲突。在 packages/skills/package.json 增加 `build:development`、`build:release`、`build:prod`，令既有 `build` 保持 Vite 默认 production。更新集合配置与分发回归，确认环境选择及 `build`/`build:prod` 一致；暂不改工作流、scripts/dev/mount-speckit.sh 和其他直接调用 Vite 的脚本。 [实施方案与实测](implementation/T007.md)\n- [x] T008 [US1] 在 T007 后复验技能复制、集合插件、隐匿及包内挂载产物均采用同次选择。通过同一 `build` 覆盖默认 `production` 和显式 `--mode production`、`development`、`release`，按当前配置保留 `profile`，用隔离夹具验证禁用集合及技能级禁用项，并确认 `release` 保留测试发布材料。用隔离 Vite 构建验证 `outDir`、`write: false`，并验证默认容器导出及归档。不修改或执行临时脚本 `scripts/dev/mount-speckit.sh`，不改工作流；生产发布要求仍由 T019 验收。 [验收方案与实测](implementation/T008.md) · [复验证据](implementation/T008.md#2026-11-27-续接验收) · [范围确认](requirements/raw/2026-11-26-temporary-mount-script-scope.md)\n\n## 临时版本管理\n\n构建 job 验收后，定版读取同次 `dist/` 并输出版本记录。 [T010 定版 job](#定版-job)\n\n- [x] T009 [US2] 在 T001、T002 和 T008 后更新 packages/skills/build/plugins/vite-plugin-version/index.ts，每次构建开始时取一次当前 UTC 毫秒时间并写进 VERSION。验证两字段、固定测试时钟的同源构建字节一致，以及从隔离归档读取的时间戳与候选标识对齐。按 [数据模型](data-model.md) 核对包版本来自 package.json，UTC 毫秒时间戳采用固定宽度 YYYYMMDDTHHmmssSSSZ。 [实施方案与验收](implementation/T009.md)\n- [x] T011 [US3] 在 T001、T002 后用 packages/skills/tests/distribution/hidden-contract.test.mjs 的真实归档和隔离 HTTPS 夹具验证包内 VERSION 读取、归档成员检查及项目写入边界，保留通过的测试骨架。 [验证方案与结果](implementation/T011.md)\n- [ ] T012 [US3] 在 T009 和 T011 后调整 packages/skills/build/core/vite-plugin-curl/install.source.sh 与入口生成。实际验收默认首条和显式版本，分别验证归档 SHA-256、长度、下载地址与选中版本不匹配时零项目写入，并复验包内引擎及适用选项。同步 packages/skills/README.md 中安装契约与参数。 [SHA-256 实测](implementation/T012.md#sha-256-实测)\n\nT009 和 T011 的包内 `VERSION` 取证对应原归档布局。当前发布标识取自构建输出的 `core/VERSION.JSON`。T012 沿用 T011 的归档成员和项目写入边界验证，用当前归档及版本记录按安装契约复验。 [构建复验](implementation/T024.md#2026-12-01-构建版本文件复验) · [安装契约](contracts/install.md#安装前置与结果)\n\n## 专项改动后的构建评审与优化\n\n- [ ] T003 [US4] 在 T002、T009 和 T012 完成后、T017 正式候选验收前，先评审本轮评审开始前的最新 `packages/skills/build/plugins` 及相关调用链，记录评审快照和纳入的相关未提交改动。对照 T002 历史结果确认仍成立的问题和新发现，再实施确认范围内的优化。专项问题保留原任务归属，用正常入口和分发回归核对处理结果。 [评审输入确认](requirements/raw/2026-11-26-review-current-code.md)\n\n## R2 目录结构修改\n\n### 构建 job\n\n- [x] T024 [US2] 在 T023 后逐个补齐 `.github/workflows/skills-job-build.yml` 的业务 step。用 mise 准备环境，执行 `build --mode release`，由原构建插件直接写入 `dist/core/` 和 `dist/docs/`，由 `vite-plugin-pack-sha` 从 `core/payload/` 生成 `core/payload.gz` 并将归档摘要写入同次 `core/VERSION.JSON`。将 `dist/` 作为 `skills-build-dist` Artifact 交接给定版和上传。验收干净检出的实际构建与上传配置，检出步骤提供实际源码版本。 [构建方案](implementation/T024.md) · [独立构建验证结果](implementation/T024.md#独立构建验证结果)\n安装者希望用测试或生产环境提供的固定入口选包，默认安装当前首条记录，也能精确选择一个历史版本。\n\n**优先理由** 安装结果是发布契约的直接验收信号。\n\n**独立验证** 为隔离项目提供两份内容可区分的真实归档和有序版本表，运行实际安装入口，核对下载请求和安装后的文件。\n\n1. 在两条有效记录且第一条标识并非字面排序中最大值时，默认运行入口应下载第一条指定的归档，校验成功后安装该归档的技能。\n2. 在显式指定第二条记录的标识时，入口应下载并安装第二条对应的归档。显式标识缺失或匹配多条记录时，入口应报错。\n3. 当版本表或选中记录无效、下载失败，或归档 SHA-256、字节长度、下载地址与所选版本任一项不匹配时，入口应报告失败并保持项目内容不变。\n4. 公网下载根可用后，在隔离项目运行真实环境的固定入口，应能获取有效索引，从实际 HTTPS 地址下载对应归档并完成安装。\n\n### User Story 4 - 逐项评审构建代码和旧脚本 (P2)\n\n维护者希望清楚知道现有构建插件的问题、仍在使用的脚本以及可安全清理的旧代码，并让后续改动沿用本项目用户手写代码中可复核的风格。\n\n**优先理由** 审查结果为有调用方的构建和安装能力提供回归依据，也确定清理范围。\n\n**独立验证** 对照插件和脚本清单抽查审查记录、调用依据、已删文件或保留决定及回归结果，核对风格说明中的实际源码示例与本功能的改动。\n\n1. 当插件审查完成时，维护者应能逐项找到问题、受影响调用方、处理结果和可复验的验收证据。\n2. 当旧脚本的直接和动态引用都得到核对时，只清理已证实无消费者的代码。仍被调用或用途未证实的代码应保留，并有调用方及用途或待复核原因。\n3. 当本功能后续产生代码变更时，审查者应能在本 Spec 目录找到先行保存的项目编码风格规则及源码示例，并据此核对改动。\n\n### User Story 5 - 依据测试环境验收接入生产 (P2)\n\n发布维护者希望知道何时可以接入生产，并能识别测试通过、存储回读通过和公开安装通过各自的证据。\n\n**优先理由** 生产取决于先行测试环境的实际验收，公网地址的补齐有独立的交付安排。\n\n**独立验证** 核对测试环境的三组门禁和对象回读结果，验证测试桶公网地址尚未补齐时也能按条件接入生产。随后核对生产模式、专用目标及公网安装的独立验收记录。\n\n1. 三组测试门禁或测试桶对象回读任一未通过时，生产入口应保持待接入。\n2. 三组测试门禁与测试桶对象回读全部通过后，即可接入生产入口。每次手动生产发布须先通过本次所选提交的三组门禁，再用同一提交构建 `production` 候选并写入生产桶。测试入口继续使用 `release` 与测试桶。\n3. 测试桶公网下载根尚未补齐时，公网安装记为缺前置。地址补齐后须用实际公网入口完成独立验收。\n\n### Edge Cases\n\n- 版本表对象明确不存在时可初始化。拒绝访问、网络故障、无法判定是否存在或已存在的版本表不可读、格式无效时，报告原因并停止本次版本登记。\n- 归档已上传但入口或索引写入失败时，本次部署失败并停止。记录已写入对象和失败阶段，索引不得新增未完整交付的版本，先前登记的有效历史继续可用。\n- 同一发布标识与已有归档发生内容冲突时，保留已交付内容并报告冲突。维护者另行发起发布时，按独立的新发布处理。\n- 版本表已有条目但显式选择的版本不可用时，报告所选版本的失败。默认首条不可用时也应报告失败，自动回退留待后续。\n- 在旧路径出现文本匹配时，区分真实调用、动态生成路径、夹具和历史说明。引用已指向不存在位置的调用方仍需记录，单次搜索结果不足以判定现存脚本可删。\n\n## Requirements _(mandatory)_\n\n### Functional Requirements\n\n- **FR-001** 集合配置 `defineCollectionHandle` 必须支持集合级布尔字段 `enabled`，可直接声明或根据当次 Vite `mode` 求值。环境值为 `development`、`release` 或 `production`。扫描先判断集合，再按 `skill` 下各项的 `enabled` 选择技能。\n- **FR-002** 同次构建的集合选择必须共同约束技能复制、集合插件发现、隐匿候选和挂载脚本。技能包只保留 `build`，未传 `--mode` 时沿用 Vite 默认 `production`；显式环境由 `--mode` 选择，默认与显式 `production` 的集合选择一致。发布材料及真实部署行为仍按发布入口处理。\n- **FR-003** 评审以该环节开始前的最新代码为准，必须记录实际评审输入并完整覆盖 `packages/skills/build/plugins`、`packages/skills/script` 及其构建、安装和测试调用链。对构建插件逐项记录问题和调用影响，实施评审确定的范围内优化，并附可复验的验收证据。历史结果只证明所评快照，不代替对后续改动的核对。\n- **FR-004** 清理旧脚本前必须核对直接引用、导出与配置、动态路径、工作流、安装入口、测试和历史使用依据。确认无引用后清理对应旧代码，并记录实删项。仍被引用的代码须记录调用方与用途，证据不足时须说明保留依据。\n- **FR-005** 本功能后续新增或修改代码前，须在本 Spec 目录保存从用户手写代码中提炼的规则与可定位源码示例，并依该记录编写和审查改动。\n- **FR-006** 测试和生产必须使用各自的 R2 桶，沿用共用访问凭据配置。各桶的发布对象为根 `install.sh`、根 `release.json` 和 `release/<时间戳>/skills.tar.gz`。旧 SHA 目录由维护者手动处理。\n- **FR-007** 技能包每次构建开始时必须取一次当前 UTC 毫秒时间，在 `core/VERSION.JSON` 写入该时间戳和源码包版本。准备发布候选时，直接采用同次构建的 `core/VERSION.JSON` 中的时间戳，候选发布标识、固定归档目录和版本表 `version` 均取该值。源码包版本以 `package.json.version` 为准。本地构建可在无线上版本表和凭据的情况下完成。\n- **FR-008** Vite 写盘构建须在 `dist/core/` 交付 `payload/engine/`、`payload/skill/`、`install.sh`、`VERSION.JSON` 和 `payload.gz`，将已生成的说明、许可和技能清单汇入 `dist/docs/`。`vite-plugin-pack-sha` 以 `core/payload/` 为根打包其中的普通文件，生成 `core/payload.gz` 后将归档原始字节的 SHA-256 写入同次 `core/VERSION.JSON` 的 `sha256` 字段。构建 job 将 `dist/` 作为 `skills-build-dist` Artifact 交接给定版和上传。定版读取 `core/VERSION.JSON` 的时间戳和 SHA-256、`core/payload.gz` 的字节长度，并填入目标下载地址，通过 `versionJson` 输出单条版本 JSON。定版 step 先用隔离 `dist/` 夹具验收，接通发布链路后再核对同次构建制品和定版输出的跨 job 交接。\n- **FR-009** 上传作业下载同次构建制品并接收 `versionJson` 后，经目标桶的 S3 接口读取现有根 `release.json`。将本次版本条目放到有序数组首位，保留原记录及顺序，只在明确对象缺失时新建版本表。先将 `core/payload.gz` 上传到固定归档键，再将 `core/install.sh` 写为桶根入口，最后按源 ETag 或缺失状态条件写入版本表。补发旧提交遵循当次成功发布顺序。同目标串行边界覆盖读表至版本表写入完成，后续请求排队，已开始的发布继续执行直至成功或失败。部署步骤失败时，本次运行标记失败并终止，不重试。若维护者另行发起发布，使用该次发布自己的时间戳，并读取当时的版本表。\n- **FR-010** 本期默认版本由首条记录表达。正式版本工具接管和故障后的回退机制留待后续。\n- **FR-011** 桶根安装入口运行时须从对应环境的下载根读取 `release.json`。默认使用数组首条，显式版本按 `version` 精确匹配一条记录，按记录的 `url` 获取归档。安装新发布的时间戳版本时，入口必须确认下载 URL 对应记录 `version` 的固定归档键，并核对下载归档的 SHA-256 和字节长度。三项均通过后才可写入项目，字段缺失或核对失败时须报告原因。项目级技能安装及适用的挂载和隐匿接口纳入兼容核对。面向公网的版本表须使用实际 HTTPS 归档地址。\n- **FR-012** 测试和生产的每次发布均须由测试作业针对候选提交运行三组真实最小用例，验证三环境集合选择、默认安装首条以及连续两次发布。三组全部通过且被测提交与候选提交一致才允许发布，结果须可追溯到被测提交。\n- **FR-013** 测试环境须保留当前 `feature/init` 推送和可复用调用。现有入口在底座阶段继续承接发布，新入口接通三组测试门禁后再接替。切换须保持现有调用方可用，同一事件只允许触发一条发布链。分支删除事件跳过部署。测试桶独立验收时须按实际对象键经 S3 回读三份材料，核对同次运行的归档 SHA-256、入口原字节和索引首条与候选身份。公网根补齐后须用真实公开入口验下载安装。测试、对象回读和公网安装须各自记录通过、失败或缺前置未执行的证据。\n    PATH: `${join(sandbox.root, 'bin')}:${process.env.PATH}`,\n  })\n}\n\n/**\n * 打包真实隐匿及引擎模板和普通技能，替换远端下载及 npm 下载 jq 的外部步骤。\n *\n * @param t 测试生命周期，负责清理独占项目。\n * @param names 本次安装的技能名。\n * @param options 夹具可替换同包路径及脚本正文，默认使用当前产物布局。\n * @param options.hiddenPath 包内的隐匿脚本路径。\n * @param options.hiddenScript 用于协议或运行异常的脚本正文。\n * @param options.mountPath 包内的挂载脚本路径。\n * @param options.mountSource 用于观察挂载结果的脚本正文。\n * @param options.engineSource 用于观察安装器实际调用的自定义入口。\n */\nfunction installerFixture(t, names, {\n  hiddenPath = 'engine/script/hidden-install.sh',\n  hiddenScript,\n  mountPath = 'engine/script/speckit-mount.sh',\n  mountSource = 'printf \"mounted\\\\n\" > mount-result\\n',\n  engineSource,\n} = {}) {\n  /**\n   * 离线测试用系统 jq 提供与 node-jq 相同的 CLI，uv 仅供入口前置探测。\n   */\n  const jq = spawnSync('sh', ['-c', 'command -v jq && command -v uv >/dev/null'], { encoding: 'utf8' })\n  if (jq.status !== 0) {\n    t.skip('隔离安装入口需要 jq 和 uv')\n    return\n  }\n  /**\n   * 安装项目与下载源均独享同一个临时沙箱。\n   */\n  const sandbox = repository(t)\n  /**\n   * 把技能与模板产物放进同版 tar 的根目录。\n   */\n  const source = join(sandbox.root, 'bundle')\n  /**\n   * 下载替身交付真实 tar，入口仍执行摘要校验和解包。\n   */\n  const archive = join(sandbox.root, 'content.tar.gz')\n  for (const name of names)\n    write(source, `skill/coding/${name}/SKILL.md`, name)\n  write(source, hiddenPath, hiddenScript ?? createHiddenInstallScript([...names, 'historical'].map(name => ({ name }))))\n  write(source, mountPath, mountSource)\n  if (mountPath.startsWith('engine/'))\n    write(source, 'engine/install.sh', engineSource ?? createEngineInstallScript([mountPath.slice('engine/'.length)]))\n  assert.equal(run(sandbox, 'tar', ['-czf', archive, '-C', source, '.']).status, 0)\n  write(sandbox.root, 'release.json', JSON.stringify([\n    { version: '0.1.0', url: 'https://fixture.invalid/content.tar.gz', sha256: createHash('sha256').update(readFileSync(archive)).digest('hex') },\n  ]))\n  write(sandbox.root, 'bin/curl', `#!/usr/bin/env bash\nset -eu\nwhile [[ \"$1\" != --output ]]; do shift; done\ncase \"$3\" in\n  */release.json) cp -- \"$FOUNDRY_FIXTURE/release.json\" \"$2\" ;;\n  https://fixture.invalid/content.tar.gz) cp -- \"$FOUNDRY_FIXTURE/content.tar.gz\" \"$2\" ;;\n  *) exit 7 ;;\nesac\n`, 0o755)\n  sandbox.env.FOUNDRY_FIXTURE = sandbox.root\n  prepareInstallerJq(sandbox, jq.stdout.trim())\n  return sandbox\n}\n\n/**\n * 执行压缩后的安装入口并透传本次安装选项。\n */\nfunction install(sandbox, ...options) {\n  /**\n   * 以真实安装源作为压缩工具的输入。\n   */\n  const source = readFileSync(installerSource, 'utf8')\n  /**\n   * 在隔离目录执行与构建产物同样的 Bash 内容。\n   */\n  const script = write(sandbox.root, 'install.sh', minifyShellScript(source))\n  return run(sandbox, 'bash', [script, ...options])\n}\n\n/**\n * T011 用于生成和核验真实归档的测试专用工具。\n */\nconst archiveProbe = fileURLToPath(new URL('./helpers/release-archive-probe.py', import.meta.url))\ntest('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {\n  await expectArchiveRejection(t, releaseMembers('mismatch', releaseVersions.previous), /VERSION.*不匹配/u)\n})\n\ntest('T011 从真实 HTTPS 安装默认与显式版本', async (t) => {\n  /**\n   * 正常路径分别消费 PAX 和 GNU 格式的实际长名称。\n   */\n  const selections = [\n    { name: 'latest', args: [] },\n    { name: 'previous', args: [releaseVersions.previous] },\n  ]\n  /**\n   * 分别用默认和显式参数检验各自选中的归档。\n   */\n  for (const { name, args } of selections) {\n    await t.test(name, async (scenario) => {\n      /**\n       * 在同一版本表内同时发布两个可区分的包。\n       */\n      const fixture = await httpsInstallerFixture(scenario)\n      fixture.source.files.set('/release.json', Buffer.from(JSON.stringify([\n        publishArchive(fixture, 'latest', releaseVersions.latest, releaseMembers('latest')),\n        publishArchive(fixture, 'previous', releaseVersions.previous, releaseMembers('previous', releaseVersions.previous), 'gnu'),\n      ])))\n      /**\n       * 项目文件、实际附件字节和引擎标记对应同一个选中包。\n       */\n      const result = await installFromHttps(fixture, ...args)\n      assert.equal(result.status, 0, result.stderr)\n      assert.deepEqual(readdirSync(join(fixture.sandbox.project, '.agents/skills')), [name])\n      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', name, 'SKILL.md'), 'utf8'), name)\n      assert.equal(readFileSync(join(fixture.sandbox.project, '.agents/skills', name, archiveAttachment), 'utf8'), `${name} 附件`)\n      assert.equal(readFileSync(join(fixture.sandbox.project, 'mount-result'), 'utf8'), `${name}\\n`)\n    })\n  }\n})\n"
  },
  {
    "type": "input_text",
    "text": "Actions 官方语法\n\"Control the concurrency of workflows and jobs - GitHub Docs (https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)\\nciteturn11view0 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\\\"ref_id\\\":\\\"https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency\\\",\\\"pattern\\\":\\\"queue: max\\\"}); Total lines: 159\\nL37:   * `single` (default): At most one job or workflow run can be `pending` in the concurrency group. When a new job or workflow run is queued, any existing `pending` job or workflow run in the same group is canceled and replaced.\\nL38:   * `max`: Up to 100 jobs or workflow runs can be `pending` in the concurrency group. When the queue is full, any additional jobs or workflow runs are canceled.\\nL39: The combination of `queue: max` and `cancel-in-progress: true` is not allowed and will result in a workflow validation error.\\nL40: \\nL41: Note\\nL42:   * The concurrency group name is case insensitive. For example, `prod` and `Prod` will be treated as the same concurrency group.\\nL43:   * Jobs or workflow runs in the same concurrency group are processed in first-in-first-out (FIFO) order according to the time each one started waiting on the concurrency group, not the time each workflow was dispatched. Since the actual start time of a job or run may vary, ordering is not guaranteed.\\nL44: ### 【15†Example: Using concurrency and the default behavior】\\nL45: \\nL46: The default behavior of GitHub Actions is to allow multiple jobs or workflow runs to run concurrently. The `concurrency` keyword allows you to control the concurrency of workflow runs.\\nL47: For example, you can use the `concurrency` keyword immediately after where trigger conditions are defined to limit the concurrency of entire workflow runs for a specific branch:\\nL48: \\nL49:     `on:\\nL50:       push:\\nL51:         branches:\\nL52:           - main\\nL53: \\nL54:     concurrency:\\nL55:       group: ${{ github.workflow }}-${{ github.ref }}\\nL56:       cancel-in-progress: true\\nL57:     `\\nL77: This means that when a workflow run or job starts, GitHub will cancel any workflow runs or jobs that are already in progress in the same concurrency group. This is useful in scenarios where you want to prevent parallel runs for a certain set of a workflows or jobs, such as the ones used for deployments to a staging environment, in order to prevent actions that could cause conflicts or consume more resources than necessary.\\nL78: In this example, `job-1` is part of a concurrency group named `staging_environment`. This means that if a new run of `job-1` is triggered, any runs of the same job in the `staging_environment` concurrency group that are already in progress will be cancelled.\\nL79: \\nL80:     `jobs:\\nL81:       job-1:\\nL82:         runs-on: ubuntu-latest\\nL83:         concurrency:\\nL84:           group: staging_environment\\nL85:           cancel-in-progress: true\\nL86:     `\\nL87: Alternatively, using a dynamic expression such as `concurrency: ci-${{ github.ref }}` in your workflow means that the workflow or job would be part of a concurrency group named `ci-` followed by the reference of the branch or tag that triggered the workflow. In this example, if a new commit is pushed to the main branch while a previous run is still in progress, the previous run will be cancelled and the new one will start:\\nL88: \\nL89:     `on:\\nL90:       push:\\nL91:         branches:\\nL92:           - main\\nL93: \\nL94:     concurrency:\\nL95:       group: ci-${{ github.ref }}\\nL96:       cancel-in-progress: true\\nL97:     `\\nL98: ### 【17†Example: Queueing multiple pending runs】\\nL99: \\nL100: By default, only one job or workflow run can be `pending` in a concurrency group at a time. To allow multiple runs to queue instead of being canceled, set `queue: max`. With `queue: max`, up to 100 jobs or workflow runs can wait in the concurrency group; once the queue is full, any additional runs are canceled.\\nL101: For example, the following workflow queues deployments to the `production` environment, processing them one at a time in order based on when each run started waiting on the concurrency group:\\nL102: \\nL103:     `on:\\nL104:       push:\\nL105:         branches:\\nL106:           - main\\nL107: \\nL108:     concurrency:\\nL109:       group: production-deploy\\nL110:       queue: max\\nL111:     `\\nL112: \\nL113: Note that `queue: max` cannot be combined with `cancel-in-progress: true`, because the two options describe conflicting behaviors for handling in-progress runs.\\nL114: ### 【18†Example: Using concurrency to cancel any in-progress job or run】\\nL115: \\nL116: To use concurrency to cancel any in-progress job or run in GitHub Actions, you can use the `concurrency` key with the `cancel-in-progress` option set to `true`:\\nL117: \\nL118:     `concurrency:\\nL119:       group: ${{ github.ref }}\\nL120:       cancel-in-progress: true\\nL121:     `\\nL122: \\nL123: Note that in this example, without defining a particular concurrency group, GitHub Actions will cancel any in-progress run of the job or workflow.\\nL124: ### 【19†Example: Using a fallback value】\\nL125: If you build the group name with a property that is only defined for specific events, you can use a fallback value. For example, `github.head_ref` is only defined on `pull_request` events. If your workflow responds to other events in addition to `pull_request` events, you will need to provide a fallback to avoid a syntax error.\\nL126: The following concurrency group cancels in-progress jobs or runs on `pull_request` events only; if `github.head_ref` is undefined, the concurrency group will fallback to the run ID, which is guaranteed to be both unique and defined for the run.\\nL127: \\nL128:     `concurrency:\\nL129:       group: ${{ github.head_ref || github.run_id }}\\nL130:       cancel-in-progress: true\\nL131:     `\\nL132: ### 【20†Example: Only cancel in-progress jobs or runs for the current workflow】\\nL133: \\nL134: If you have multiple workflows in the same repository, concurrency group names must be unique across workflows to avoid canceling in-progress jobs or runs from other workflows. Otherwise, any previously in-progress or pending job will be canceled, regardless of the workflow.\\n--------------------------------------------------------------------------------\\nReuse workflows - GitHub Docs (https://docs.github.com/en/actions/how-tos/sharing-automations/reuse-workflows ; rewritten summary of https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)\\nciteturn11view1 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\\\"ref_id\\\":\\\"https://docs.github.com/en/actions/how-tos/sharing-automations/reuse-workflows\\\",\\\"pattern\\\":\\\"Environment secrets cannot be passed\\\"}); Redirected to URL: https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows; Total lines: 448\\nL23: ## In this article\\nL24: \\nL25:   * 【4†Creating a reusable workflow】\\nL26: \\nL27:   * 【5†Using inputs and secrets in a reusable workflow】\\nL28: \\nL29:   * 【6†Calling a reusable workflow】\\nL30: \\nL31:   * 【7†Passing inputs and secrets to a reusable workflow】\\nL32: \\nL33:   * 【8†Using a matrix strategy with a reusable workflow】\\nL34: \\nL35:   * 【9†Nesting reusable workflows】\\nL36: \\nL37:   * 【10†Passing secrets to nested workflows】\\nL38: \\nL39:   * 【11†Using outputs from a reusable workflow】\\nL40: \\nL41:   * 【12†Controlling cache access in reusable workflows】\\nL42: \\nL43:   * 【13†Monitoring which workflows are being used】\\nL44:   * 【14†Next steps】\\nL45: ## 【4†Creating a reusable workflow】\\nL46: \\nL47: Reusable workflows are YAML-formatted files, very similar to any other workflow file. As with other workflow files, you locate reusable workflows in the `.github/workflows` directory of a repository. Subdirectories of the `workflows` directory are not supported.\\nL48: \\nL49: For a workflow to be reusable, the values for `on` must include `workflow_call`:\\nL50: \\nL51:     `on:\\nL52:       workflow_call:\\nL53:     `\\nL54: ## 【5†Using inputs and secrets in a reusable workflow】\\nL55: \\nL56: You can define inputs and secrets, which can be passed from the caller workflow and then used within the called workflow. There are three stages to using an input or a secret in a reusable workflow.\\nL57:   1. In the reusable workflow, use the `inputs` and `secrets` keywords to define inputs or secrets that will be passed from a caller workflow.\\nL58: \\nL59:     `on:\\nL60:       workflow_call:\\nL61:         inputs:\\nL62:           config-path:\\nL63:             required: true\\nL64:             type: string\\nL65:         secrets:\\nL66:           personal_access_token:\\nL67:             required: true\\nL68:     `\\nL69: \\nL70: For details of the syntax for defining inputs and secrets, see 【15†`on.workflow_call.inputs`】 and 【16†`on.workflow_call.secrets`】.\\nL71:   2. In the reusable workflow, reference the input or secret that you defined in the `on` key in the previous step.\\nL72: \\nL73: Note\\nL74: If the secrets are inherited by using `secrets: inherit` in the calling workflow, you can reference them even if they are not explicitly defined in the `on` key. For more information, see 【17†Workflow syntax for GitHub Actions】.\\nL75: \\nL76:     `jobs:\\nL77:       reusable_workflow_job:\\nL78:         runs-on: ubuntu-latest\\nL79:         steps:\\nL80:         - uses: actions/labeler@v6\\nL81:           with:\\nL82:             repo-token: ${{ secrets.personal_access_token }}\\nL83:             configuration-path: ${{ inputs.config-path }}\\nL84:     `\\nL85: In the example above, `personal_access_token` is a secret that's defined at the repository or organization level.\\nL86: \\nL87: To use an environment secret in a reusable workflow, set `environment` on the job in the reusable workflow. The job that calls the reusable workflow can't use the `environment` keyword. For more information, see 【18†Managing environments for deployment】.\\nL88: The caller workflow must still pass the secret. Use `secrets: inherit` or pass the secret by name, for example `MY_SECRET: ${{ secrets.MY_SECRET }}`. You can pass a secret by name even if it only exists in the environment.\\nL89: If an environment secret has the same name as a repository or organization secret, the environment secret takes precedence. This applies when the caller uses either `secrets: inherit` or `${{ secrets.MY_SECRET }}`. The job that sets `environment` receives the environment secret's value.\\nL90: \\nL91: Warning\\n--------------------------------------------------------------------------------\\nContexts reference - GitHub Docs (https://docs.github.com/en/actions/reference/workflows-and-actions/contexts)\\nciteturn11view2 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\\\"ref_id\\\":\\\"https://docs.github.com/en/actions/reference/workflows-and-actions/contexts\\\",\\\"pattern\\\":\\\"Configuration variables at the environment level\\\"}); Total lines: 1247\\nL407: \\nL408:     `name: Hi Mascot\\nL409:     on: push\\nL410:     env:\\nL411:       mascot: Mona\\nL412:       super_duper_var: totally_awesome\\nL413: \\nL414:     jobs:\\nL415:       windows_job:\\nL416:         runs-on: windows-latest\\nL417:         steps:\\nL418:           - run: echo 'Hi ${{ env.mascot }}'  # Hi Mona\\nL419:           - run: echo 'Hi ${{ env.mascot }}'  # Hi Octocat\\nL420:             env:\\nL421:               mascot: Octocat\\nL422:       linux_job:\\nL423:         runs-on: ubuntu-latest\\nL424:         env:\\nL425:           mascot: Tux\\nL426:         steps:\\nL427:           - run: echo 'Hi ${{ env.mascot }}'  # Hi Tux\\nL428:     `\\nL429: ## 【7†`vars` context】\\nL430: \\nL431: The `vars` context contains custom configuration variables set at the organization, repository, and environment levels. For more information about defining configuration variables for use in multiple workflows, see 【46†Store information in variables】.\\nL432: \\nL433: ### 【47†Example contents of the `vars` context】\\nL434: \\nL435: The contents of the `vars` context is a mapping of configuration variable names to their values.\\nL436: \\nL437:     `{\\nL438:       \\\"mascot\\\": \\\"Mona\\\"\\nL439:     }\\nL440:     `\\nL441: ### 【48†Example usage of the `vars` context】\\nL442: \\nL443: This example workflow shows how configuration variables set at the repository, environment, or organization levels are automatically available using the `vars` context.\\nL444: \\nL445: Note\\nL446: \\nL447: Configuration variables at the environment level are automatically available after their environment is declared by the runner.\\nL448: \\nL449: If a configuration variable has not been set, the return value of a context referencing the variable will be an empty string.\\nL450: The following example shows using configuration variables with the `vars` context across a workflow. Each of the following configuration variables have been defined at the repository, organization, or environment levels.\\nL451: YAML\\nL452: \\nL453:     on:\\nL454:       workflow_dispatch:\\nL455:     env:\\nL456:       # Setting an environment variable with the value of a configuration variable\\nL457:       env_var: ${{ vars.ENV_CONTEXT_VAR }}\\nL458: \\nL459:     jobs:\\nL460:       display-variables:\\nL461:         name: ${{ vars.JOB_NAME }}\\nL462:         # You can use configuration variables with the `vars` context for dynamic jobs\\nL463:         if: ${{ vars.USE_VARIABLES == 'true' }}\\nL464:         runs-on: ${{ vars.RUNNER }}\\nL465:         environment: ${{ vars.ENVIRONMENT_STAGE }}\\nL466:         steps:\\nL467:         - name: Use variables\\nL468:           run: |\\nL469:             echo \\\"repository variable : $REPOSITORY_VAR\\\"\\nL470:             echo \\\"organization variable : $ORGANIZATION_VAR\\\"\\nL471:             echo \\\"overridden variable : $OVERRIDE_VAR\\\"\\nL472:             echo \\\"variable from shell environment : $env_var\\\"\\nL473:           env:\\nL474:             REPOSITORY_VAR: ${{ vars.REPOSITORY_VAR }}\\nL475:             ORGANIZATION_VAR: ${{ vars.ORGANIZATION_VAR }}\\nL476:             OVERRIDE_VAR: ${{ vars.OVERRIDE_VAR }}\\nL477:         - name: ${{ vars.HELLO_WORLD_STEP }}\\nL478:           if: ${{ vars.HELLO_WORLD_ENABLED == 'true' }}\\nL479:           uses: actions/hello-world-javascript-action@main\\nL480:           with:\\nL481:             who-to-greet: ${{ vars.GREET_NAME }}\\nL482: \\nL483: \\nL484:     `on:\\nL485:       workflow_dispatch:\\nL486:     env:\\nL487:       # Setting an environment variable with the value of a configuration variable\\nL488:       env_var: ${{ vars.ENV_CONTEXT_VAR }}\\nL489: \\nL490:     jobs:\\nL491:       display-variables:\\nL492:         name: ${{ vars.JOB_NAME }}\\nL493:         # You can use configuration variables with the `vars` context for dynamic jobs\\nL494:         if: ${{ vars.USE_VARIABLES == 'true' }}\\nL495:         runs-on: ${{ vars.RUNNER }}\\nL496:         environment: ${{ vars.ENVIRONMENT_STAGE }}\\nL497:         steps:\\nL498:         - name: Use variables\\nL499:           run: |\\nL500:             echo \\\"repository variable : $REPOSITORY_VAR\\\"\\nL501:             echo \\\"organization variable : $ORGANIZATION_VAR\\\"\\nL502:             echo \\\"overridden variable : $OVERRIDE_VAR\\\"\\nL503:             echo \\\"variable from shell environment : $env_var\\\"\\nL504:           env:\\nL505:             REPOSITORY_VAR: ${{ vars.REPOSITORY_VAR }}\\nL506:             ORGANIZATION_VAR: ${{ vars.ORGANIZATION_VAR }}\\nL507:             OVERRIDE_VAR: ${{ vars.OVERRIDE_VAR }}\\nL508: \\nL509:         - name: ${{ vars.HELLO_WORLD_STEP }}\\nL510:           if: ${{ vars.HELLO_WORLD_ENABLED == 'true' }}\\nL511:           uses: actions/hello-world-javascript-action@main\\nL512:           with:\\nL513:             who-to-greet: ${{ vars.GREET_NAME }}\\nL514:     `\\n\""
  }
]
~~~

<!-- foundry-event 16bbcb3c5e10ae758b16f63ba002e7e96001d97bc22b19a9678946151c2056fc -->

## 进度原话

- 来源定位：字节 15800527

<!-- prettier-ignore -->
~~~text
现有安装测试能用本地 HTTPS 夹具验证默认选包。三组测试都通过后，新入口才会构建并上传到测试桶，公网地址仍按之前约定后补。
~~~

<!-- foundry-event e56c607327fca92a13ea6ed398f43a09ee326571484bfd79c56a43dbb4d95d8f -->

## 工具调用 `apply_patch` · `exec-b6e9f7f1-31ab-4b6f-a1df-c0972786c930`

- 来源定位：工具事件 exec-b6e9f7f1-31ab-4b6f-a1df-c0972786c930

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "*** Begin Patch\n*** Update File: packages/skills/tests/distribution/pipeline-workflow.test.mjs\n@@\n-test('现有测试环境入口响应 feature/init 推送和复用调用，删除事件跳过部署', () => {\n+test('测试环境入口沿同次提交执行测试、构建、定版和上传', () => {\n   /**\n-   * 测试环境迁移前实际承接推送和复用调用的入口。\n+   * 承接推送和复用调用的新发布流水线。\n    */\n-  const release = readWorkflow('skills-deploy-release')\n+  const release = readWorkflow('skills-pipeline-release')\n+  /**\n+   * 现有复用调用通过旧入口进入同一条发布流水线。\n+   */\n+  const previous = readWorkflow('skills-deploy-release')\n+  /**\n+   * 发布链的四个可复用作业。\n+   */\n+  const { test: gate, build, 'prepare-release': prepare, upload } = release.jobs\n+\n   assert.deepEqual(release.on.push.branches, ['feature/init'])\n   assert.ok(release.on.workflow_call)\n-  assert.match(release.jobs.test.if, /!github\\.event\\.deleted/u)\n-  assert.equal(release.jobs.test.uses, './.github/workflows/skills-test.yml')\n-  assert.equal(release.jobs.deploy.needs, 'test')\n-  assert.match(release.jobs.deploy.if, /needs\\.test\\.outputs\\.passed == 'true'/u)\n-  assert.equal(release.jobs.deploy.uses, './.github/workflows/skills-deploy-common.yml')\n-  assert.equal(release.jobs.deploy.with.target, 'release')\n+  assert.equal(release.concurrency.queue, 'max')\n+  assert.match(gate.if, /!github\\.event\\.deleted/u)\n+  assert.equal(gate.uses, './.github/workflows/skills-job-test.yml')\n+  assert.equal(gate.with.sourceRevision, actionsExpression('github.sha'))\n+  assert.equal(build.needs, 'test')\n+  assert.equal(build.uses, './.github/workflows/skills-job-build.yml')\n+  assert.match(build.if, /needs\\.test\\.outputs\\.passed == 'true'/u)\n+  assert.match(build.if, /needs\\.test\\.outputs\\.sourceRevision == github\\.sha/u)\n+  assert.equal(build.with.sourceRevision, actionsExpression('needs.test.outputs.sourceRevision'))\n+  assert.equal(prepare.needs, 'build')\n+  assert.match(prepare.if, /needs\\.build\\.outputs\\.sourceRevision == github\\.sha/u)\n+  assert.equal(prepare.uses, './.github/workflows/skills-job-prepare-release.yml')\n+  assert.equal(upload.needs, 'prepare-release')\n+  assert.match(upload.if, /github\\.run_attempt == 1/u)\n+  assert.equal(upload.uses, './.github/workflows/skills-job-upload.yml')\n+  assert.equal(upload.with.versionJson, actionsExpression('needs.prepare-release.outputs.versionJson'))\n+  assert.ok(previous.on.workflow_call)\n+  assert.equal(previous.on.push, undefined)\n+  assert.equal(previous.jobs.release.uses, './.github/workflows/skills-pipeline-release.yml')\n })\n@@\n   assert.equal(build.outputs.sourceRevision, actionsExpression('steps.checkout.outputs.commit'))\n   assert.equal(workflow.on.workflow_call.outputs.sourceRevision.value, actionsExpression('jobs.build.outputs.sourceRevision'))\n+  assert.ok(build.steps.some(step => step.with?.name === 'skills-release-lock' && step.uses?.startsWith('actions/download-artifact@')))\n+  assert.ok(build.steps.some(step => step.run === 'pnpm install --frozen-lockfile --ignore-scripts'))\n@@\n   assert.equal(prepare.jobs['prepare-release'].steps.length, 2)\n+  assert.equal(prepare.jobs['prepare-release'].environment, 'release')\n+  assert.equal(upload.jobs.upload.environment, 'release')\n*** End Patch"
}
~~~

<!-- foundry-pending fc35e35e40ca955598813d3e4807d018a6e69edded5836291349b1ac7325038a -->

## 工具结果 `exec-b6e9f7f1-31ab-4b6f-a1df-c0972786c930`

- 来源定位：工具事件 exec-b6e9f7f1-31ab-4b6f-a1df-c0972786c930

<!-- prettier-ignore -->
~~~text
Exit code: 0
Wall time: 0 seconds
Output:
Success. Updated the following files:
M packages/skills/tests/distribution/pipeline-workflow.test.mjs

~~~

<!-- foundry-event 7a7920604c700be4fd6b3fe5eda8fa4ea86023acb9f6702ca491344d5d919e84 -->

## 宿主命令执行

- 来源定位：字节 15812781

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'SPECIFY_FEATURE_DIRECTORY=specs/skills/003-skills-release-pipeline .specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event bc3c0dd617e1d7a92c9a1743a2f95738c9ff3094a68d3c5f436b161a6a80d070 -->

## 工具结果 `exec-6f8ced83-1538-43ef-935f-a8e57c29524e`

- 来源定位：字节 15812781

<!-- prettier-ignore -->
~~~text
{"FEATURE_DIR":"/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline","AVAILABLE_DOCS":["research.md","data-model.md","contracts/","quickstart.md","tasks.md"]}

~~~

<!-- foundry-event 56334d8b65e829a9ce93c53f88fcea39148f161d8a0a976493725d136d3d42ff -->

## 宿主命令执行

- 来源定位：字节 15813947

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'PATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event 8acb5df45e47aac3c69f7c125097826ce8ab6b44dc884b047500c836de94f8d1 -->

## 工具结果 `exec-5be3a4a9-31b3-4b81-b632-1004d1aa244e`

- 来源定位：字节 15813947

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 1cf5da56561b7b36946fa76448975011c92141469fddce926b9bd2b8efea3e15 -->

## 宿主命令执行

- 来源定位：字节 15814899

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event 71dafa0567d29d6a99ec79cd053984f022bf65118bc31dfa76993e3b07e7ff36 -->

## 工具结果 `exec-903e3eef-4012-4a39-84f0-de024b7f5862`

- 来源定位：字节 15814899

<!-- prettier-ignore -->
~~~text
✖ 测试环境入口沿同次提交执行测试、构建、定版和上传 (3.716297ms)
✖ 构建 job 检出指定提交并在同次构建完成后上传 dist (66.40154ms)
✖ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (29.923828ms)
ℹ tests 3
ℹ suites 0
ℹ pass 0
ℹ fail 3
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 360.444069

✖ failing tests:

test at packages/skills/tests/distribution/pipeline-workflow.test.mjs:24:1
✖ 测试环境入口沿同次提交执行测试、构建、定版和上传 (3.716297ms)
  Error: ENOENT: no such file or directory, open '/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml'
      at readFileSync (node:fs:483:20)
      at readWorkflow (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:12:16)
      at TestContext.<anonymous> (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:28:19)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'open',
    path: '/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml'
  }

test at packages/skills/tests/distribution/pipeline-workflow.test.mjs:61:1
✖ 构建 job 检出指定提交并在同次构建完成后上传 dist (66.40154ms)
  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
  
    assert.ok(build.steps.some(step => step.with?.name === 'skills-release-lock' && step.uses?.startsWith('actions/download-artifact@')))
  
      at TestContext.<anonymous> (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:86:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at packages/skills/tests/distribution/pipeline-workflow.test.mjs:98:1
✖ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (29.923828ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  + actual - expected
  
  + undefined
  - 'release'
  
      at TestContext.<anonymous> (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:120:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: 'release',
    operator: 'strictEqual',
    diff: 'simple'
  }

~~~

<!-- foundry-event 0a5da64bc7911fbb92cbd26c0bd283ff5e498bb894c1f2cf0df7d229b67c70d1 -->

## 工具调用 `Bash` · `exec-6f8ced83-1538-43ef-935f-a8e57c29524e`

- 来源定位：工具事件 exec-6f8ced83-1538-43ef-935f-a8e57c29524e

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "SPECIFY_FEATURE_DIRECTORY=specs/skills/003-skills-release-pipeline .specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks"
}
~~~

<!-- foundry-event 25e2c8ca8bd952be94ee5a1a06b72c77436c1ccae7b9bb2a6489465b6dfaa379 -->

## 工具调用 `Bash` · `exec-5be3a4a9-31b3-4b81-b632-1004d1aa244e`

- 来源定位：工具事件 exec-5be3a4a9-31b3-4b81-b632-1004d1aa244e

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "PATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release"
}
~~~

<!-- foundry-event af50e0a4115c5606438d9d3b5e99b1dbd608cb023dab1cf71ebb7618ec01a1a6 -->

## 工具调用 `Bash` · `exec-903e3eef-4012-4a39-84f0-de024b7f5862`

- 来源定位：工具事件 exec-903e3eef-4012-4a39-84f0-de024b7f5862

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs"
}
~~~

<!-- foundry-event 43b12fce1e644a8954bcf04705d7939462c53636c054aa2a6959907ac63b23e3 -->

## 工具调用 `exec` · `call_2c049aaa40cc429d8f355572f37008d4`

- 来源定位：字节 15801556

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
text(await tools.apply_patch("*** Begin Patch\n*** Update File: packages/skills/tests/distribution/pipeline-workflow.test.mjs\n@@\n-test('现有测试环境入口响应 feature/init 推送和复用调用，删除事件跳过部署', () => {\n+test('测试环境入口沿同次提交执行测试、构建、定版和上传', () => {\n   /**\n-   * 测试环境迁移前实际承接推送和复用调用的入口。\n+   * 承接推送和复用调用的新发布流水线。\n    */\n-  const release = readWorkflow('skills-deploy-release')\n+  const release = readWorkflow('skills-pipeline-release')\n+  /**\n+   * 现有复用调用通过旧入口进入同一条发布流水线。\n+   */\n+  const previous = readWorkflow('skills-deploy-release')\n+  /**\n+   * 发布链的四个可复用作业。\n+   */\n+  const { test: gate, build, 'prepare-release': prepare, upload } = release.jobs\n+\n   assert.deepEqual(release.on.push.branches, ['feature/init'])\n   assert.ok(release.on.workflow_call)\n-  assert.match(release.jobs.test.if, /!github\\.event\\.deleted/u)\n-  assert.equal(release.jobs.test.uses, './.github/workflows/skills-test.yml')\n-  assert.equal(release.jobs.deploy.needs, 'test')\n-  assert.match(release.jobs.deploy.if, /needs\\.test\\.outputs\\.passed == 'true'/u)\n-  assert.equal(release.jobs.deploy.uses, './.github/workflows/skills-deploy-common.yml')\n-  assert.equal(release.jobs.deploy.with.target, 'release')\n+  assert.equal(release.concurrency.queue, 'max')\n+  assert.match(gate.if, /!github\\.event\\.deleted/u)\n+  assert.equal(gate.uses, './.github/workflows/skills-job-test.yml')\n+  assert.equal(gate.with.sourceRevision, actionsExpression('github.sha'))\n+  assert.equal(build.needs, 'test')\n+  assert.equal(build.uses, './.github/workflows/skills-job-build.yml')\n+  assert.match(build.if, /needs\\.test\\.outputs\\.passed == 'true'/u)\n+  assert.match(build.if, /needs\\.test\\.outputs\\.sourceRevision == github\\.sha/u)\n+  assert.equal(build.with.sourceRevision, actionsExpression('needs.test.outputs.sourceRevision'))\n+  assert.equal(prepare.needs, 'build')\n+  assert.match(prepare.if, /needs\\.build\\.outputs\\.sourceRevision == github\\.sha/u)\n+  assert.equal(prepare.uses, './.github/workflows/skills-job-prepare-release.yml')\n+  assert.equal(upload.needs, 'prepare-release')\n+  assert.match(upload.if, /github\\.run_attempt == 1/u)\n+  assert.equal(upload.uses, './.github/workflows/skills-job-upload.yml')\n+  assert.equal(upload.with.versionJson, actionsExpression('needs.prepare-release.outputs.versionJson'))\n+  assert.ok(previous.on.workflow_call)\n+  assert.equal(previous.on.push, undefined)\n+  assert.equal(previous.jobs.release.uses, './.github/workflows/skills-pipeline-release.yml')\n })\n@@\n   assert.equal(build.outputs.sourceRevision, actionsExpression('steps.checkout.outputs.commit'))\n   assert.equal(workflow.on.workflow_call.outputs.sourceRevision.value, actionsExpression('jobs.build.outputs.sourceRevision'))\n+  assert.ok(build.steps.some(step => step.with?.name === 'skills-release-lock' && step.uses?.startsWith('actions/download-artifact@')))\n+  assert.ok(build.steps.some(step => step.run === 'pnpm install --frozen-lockfile --ignore-scripts'))\n@@\n   assert.equal(prepare.jobs['prepare-release'].steps.length, 2)\n+  assert.equal(prepare.jobs['prepare-release'].environment, 'release')\n+  assert.equal(upload.jobs.upload.environment, 'release')\n*** End Patch"));
const out = await Promise.allSettled([
  tools.exec_command({cmd:"node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs",max_output_tokens:1800}),
  tools.exec_command({cmd:"PATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release",max_output_tokens:400}),
  tools.exec_command({cmd:"SPECIFY_FEATURE_DIRECTORY=specs/skills/003-skills-release-pipeline .specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks",max_output_tokens:800}),
]);
out.forEach(r=>text(r));

~~~

<!-- foundry-event 35b5f3bb8d049595c2869a8aa073789a5052f0e45b1ccaf1ab1af626ca7588af -->

## 工具结果 `call_2c049aaa40cc429d8f355572f37008d4`

- 来源定位：字节 15811327

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 1d909e7268ec8322b2879de3a496f5f41ee70ff750ecfef6bb785837065cb54d -->

## 工具调用 `wait` · `call_8f948590f29d4a7fbab4423c00fc352b`

- 来源定位：字节 15853681

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:179","yield_time_ms":10000,"max_tokens":3600}
~~~

<!-- foundry-event e80a7aacdb8215e90e927ce94b67f72b422455743b691bd19e0e22e8104dfc4b -->

## 工具结果 `call_8f948590f29d4a7fbab4423c00fc352b`

- 来源定位：字节 15855203

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":{\"chunk_id\":\"da3002\",\"wall_time_seconds\":0.658865253,\"exit_code\":1,\"original_token_count\":900,\"output\":\"✖ 测试环境入口沿同次提交执行测试、构建、定版和上传 (3.716297ms)\\n✖ 构建 job 检出指定提交并在同次构建完成后上传 dist (66.40154ms)\\n✖ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (29.923828ms)\\nℹ tests 3\\nℹ suites 0\\nℹ pass 0\\nℹ fail 3\\nℹ cancelled 0\\nℹ skipped 0\\nℹ todo 0\\nℹ duration_ms 360.444069\\n\\n✖ failing tests:\\n\\ntest at packages/skills/tests/distribution/pipeline-workflow.test.mjs:24:1\\n✖ 测试环境入口沿同次提交执行测试、构建、定版和上传 (3.716297ms)\\n  Error: ENOENT: no such file or directory, open '/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml'\\n      at readFileSync (node:fs:483:20)\\n      at readWorkflow (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:12:16)\\n      at TestContext.<anonymous> (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:28:19)\\n      at Test.runInAsyncScope (node:async_hooks:227:14)\\n      at Test.run (node:internal/test_runner/test:1402:25)\\n      at Test.start (node:internal/test_runner/test:1262:17)\\n      at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {\\n    errno: -2,\\n    code: 'ENOENT',\\n    syscall: 'open',\\n    path: '/home/ena/workspace/ena/agent-foundry/feature/init/.github/workflows/skills-pipeline-release.yml'\\n  }\\n\\ntest at packages/skills/tests/distribution/pipeline-workflow.test.mjs:61:1\\n✖ 构建 job 检出指定提交并在同次构建完成后上传 dist (66.40154ms)\\n  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:\\n  \\n    assert.ok(build.steps.some(step => step.with?.name === 'skills-release-lock' && step.uses?.startsWith('actions/download-artifact@')))\\n  \\n      at TestContext.<anonymous> (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:86:10)\\n      at Test.runInAsyncScope (node:async_hooks:227:14)\\n      at Test.run (node:internal/test_runner/test:1402:25)\\n      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)\\n      at Test.postRun (node:internal/test_runner/test:1542:19)\\n      at Test.run (node:internal/test_runner/test:1467:12)\\n      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {\\n    generatedMessage: true,\\n    code: 'ERR_ASSERTION',\\n    actual: false,\\n    expected: true,\\n    operator: '==',\\n    diff: 'simple'\\n  }\\n\\ntest at packages/skills/tests/distribution/pipeline-workflow.test.mjs:98:1\\n✖ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (29.923828ms)\\n  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:\\n  + actual - expected\\n  \\n  + undefined\\n  - 'release'\\n  \\n      at TestContext.<anonymous> (file:///home/ena/workspace/ena/agent-foundry/feature/init/packages/skills/tests/distribution/pipeline-workflow.test.mjs:120:10)\\n      at Test.runInAsyncScope (node:async_hooks:227:14)\\n      at Test.run (node:internal/test_runner/test:1402:25)\\n      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)\\n      at Test.postRun (node:internal/test_runner/test:1542:19)\\n      at Test.run (node:internal/test_runner/test:1467:12)\\n      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {\\n    generatedMessage: true,\\n    code: 'ERR_ASSERTION',\\n    actual: undefined,\\n    expected: 'release',\\n    operator: 'strictEqual',\\n    diff: 'simple'\\n  }\\n\"}}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":{\"chunk_id\":\"f297de\",\"wall_time_seconds\":0.32398653,\"exit_code\":1,\"original_token_count\":27,\"output\":\"Error: ERR_PNPM_RECURSIVE_RUN_NO_SCRIPT\\n\\n  × None of the selected packages has a \\\"test:release\\\" script\\n\\n\"}}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":{\"chunk_id\":\"23ee23\",\"wall_time_seconds\":0.228746127,\"exit_code\":0,\"original_token_count\":50,\"output\":\"{\\\"FEATURE_DIR\\\":\\\"/home/ena/workspace/ena/agent-foundry/feature/init/specs/skills/003-skills-release-pipeline\\\",\\\"AVAILABLE_DOCS\\\":[\\\"research.md\\\",\\\"data-model.md\\\",\\\"contracts/\\\",\\\"quickstart.md\\\",\\\"tasks.md\\\"]}\\n\"}}"
  }
]
~~~

<!-- foundry-event 16690767f46295e42769c17abccafb30416dcde08b7e73e349781317e856b5d2 -->

## 工具调用 `apply_patch` · `exec-bb2d7155-3e9c-49f2-94d8-51d80588b4f2`

- 来源定位：工具事件 exec-bb2d7155-3e9c-49f2-94d8-51d80588b4f2

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "*** Begin Patch\n*** Add File: .github/workflows/skills-pipeline-release.yml\n+name: skills-pipeline-release\n+\n+on:\n+  push:\n+    branches:\n+      - feature/init\n+  workflow_call:\n+    secrets:\n+      SKILL_DEPLOY_R2_ACCESS_KEY_ID:\n+        required: false\n+      SKILL_DEPLOY_R2_SECRET_ACCESS_KEY:\n+        required: false\n+    outputs:\n+      passed:\n+        description: 本次测试的放行结果\n+        value: ${{ jobs.test.outputs.passed }}\n+\n+permissions: {}\n+\n+concurrency:\n+  group: skills-publish-release\n+  queue: max\n+\n+jobs:\n+  test:\n+    if: ${{ github.run_attempt == 1 && (github.event_name != 'push' || !github.event.deleted) }}\n+    permissions:\n+      contents: read\n+    uses: ./.github/workflows/skills-job-test.yml\n+    with:\n+      sourceRevision: ${{ github.sha }}\n+\n+  build:\n+    needs: test\n+    if: ${{ needs.test.outputs.passed == 'true' && needs.test.outputs.sourceRevision == github.sha }}\n+    permissions:\n+      contents: read\n+    uses: ./.github/workflows/skills-job-build.yml\n+    with:\n+      sourceRevision: ${{ needs.test.outputs.sourceRevision }}\n+\n+  prepare-release:\n+    needs: build\n+    if: ${{ needs.build.outputs.sourceRevision == github.sha }}\n+    uses: ./.github/workflows/skills-job-prepare-release.yml\n+\n+  upload:\n+    needs: prepare-release\n+    if: ${{ github.run_attempt == 1 && needs.prepare-release.outputs.versionJson != '' }}\n+    uses: ./.github/workflows/skills-job-upload.yml\n+    with:\n+      versionJson: ${{ needs.prepare-release.outputs.versionJson }}\n+    secrets:\n+      SKILL_DEPLOY_R2_ACCESS_KEY_ID: ${{ secrets.SKILL_DEPLOY_R2_ACCESS_KEY_ID }}\n+      SKILL_DEPLOY_R2_SECRET_ACCESS_KEY: ${{ secrets.SKILL_DEPLOY_R2_SECRET_ACCESS_KEY }}\n*** Update File: .github/workflows/skills-deploy-release.yml\n@@\n-on:\n-  push:\n-    branches:\n-      - feature/init\n+on:\n   workflow_call:\n@@\n-        required: true\n+        required: false\n@@\n-        required: true\n+        required: false\n@@\n-        value: ${{ jobs.test.outputs.passed }}\n+        value: ${{ jobs.release.outputs.passed }}\n@@\n jobs:\n-  test:\n-    if: ${{ github.event_name != 'push' || !github.event.deleted }}\n-    uses: ./.github/workflows/skills-test.yml\n-\n-  deploy:\n-    needs: test\n-    if: ${{ needs.test.outputs.passed == 'true' }}\n+  release:\n     permissions:\n       contents: read\n-    uses: ./.github/workflows/skills-deploy-common.yml\n-    with:\n-      target: release\n+    uses: ./.github/workflows/skills-pipeline-release.yml\n*** Update File: .github/workflows/skills-job-test.yml\n@@\n on:\n   workflow_call:\n+    inputs:\n+      sourceRevision:\n+        description: 待测试的提交\n+        type: string\n+        required: true\n     outputs:\n       passed:\n-        description: 测试占位结果\n+        description: 三组发布测试的放行结果\n         value: ${{ jobs.test.outputs.passed }}\n+      sourceRevision:\n+        description: 实际通过测试的提交\n+        value: ${{ jobs.test.outputs.sourceRevision }}\n \n-permissions: {}\n+permissions:\n+  contents: read\n@@\n     outputs:\n       passed: ${{ steps.gate.outputs.passed }}\n+      sourceRevision: ${{ steps.gate.outputs.sourceRevision }}\n     steps:\n-      - name: 生成测试占位结果\n+      - name: 检出指定提交\n+        uses: actions/checkout@v4\n+        with:\n+          ref: ${{ inputs.sourceRevision }}\n+          persist-credentials: false\n+\n+      - name: 核对待测提交\n+        env:\n+          SOURCE_REVISION: ${{ inputs.sourceRevision }}\n+        run: test \"$(git rev-parse HEAD)\" = \"$SOURCE_REVISION\"\n+\n+      - name: 准备 mise 工具链\n+        uses: jdx/mise-action@v5\n+        with:\n+          cache: 'false'\n+\n+      - name: 生成依赖锁文件\n+        run: pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts\n+\n+      - name: 安装锁定的工作区依赖\n+        run: pnpm install --frozen-lockfile --ignore-scripts\n+\n+      - name: 构建技能包依赖\n+        run: pnpm --filter '@foundry/skills^...' run build\n+\n+      - name: 运行三组发布测试\n+        run: pnpm --filter @foundry/skills run test:release\n+\n+      - name: 上传本次依赖锁文件\n+        uses: actions/upload-artifact@v4\n+        with:\n+          name: skills-release-lock\n+          path: pnpm-lock.yaml\n+          if-no-files-found: error\n+\n+      - name: 输出放行结果\n         id: gate\n         shell: bash\n         run: |\n-          printf '%s\\n' 'passed=true' >> \"$GITHUB_OUTPUT\"\n-          printf '%s\\n' '测试占位通过，三组门禁待接入。' >> \"$GITHUB_STEP_SUMMARY\"\n+          revision=\"$(git rev-parse HEAD)\"\n+          printf 'passed=true\\nsourceRevision=%s\\n' \"$revision\" >> \"$GITHUB_OUTPUT\"\n+          printf '三组发布测试通过，提交 `%s`。\\n' \"$revision\" >> \"$GITHUB_STEP_SUMMARY\"\n*** Update File: .github/workflows/skills-job-build.yml\n@@\n-    env:\n-      pnpm_config_lockfile: 'false'\n-      pnpm_config_verify_deps_before_run: 'false'\n     steps:\n@@\n-      - name: 安装工作区依赖\n-        run: pnpm install --no-lockfile --ignore-scripts\n+      - name: 下载同次测试的依赖锁文件\n+        uses: actions/download-artifact@v4\n+        with:\n+          name: skills-release-lock\n+\n+      - name: 安装锁定的工作区依赖\n+        run: pnpm install --frozen-lockfile --ignore-scripts\n*** Update File: .github/workflows/skills-job-prepare-release.yml\n@@\n-        required: true\n+        required: false\n@@\n   prepare-release:\n     runs-on: ubuntu-24.04\n+    environment: release\n@@\n-          DOWNLOAD_BASE: ${{ inputs.downloadBase }}\n+          DOWNLOAD_BASE: ${{ inputs.downloadBase || vars.SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL }}\n+          R2_ACCOUNT_ID: ${{ vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}\n+          R2_BUCKET_NAME: ${{ vars.SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME }}\n         run: |\n+          if [[ -z \"$DOWNLOAD_BASE\" ]]; then\n+            DOWNLOAD_BASE=\"https://${R2_ACCOUNT_ID:?缺少 R2 账号 ID}.r2.cloudflarestorage.com/${R2_BUCKET_NAME:?缺少 R2 桶名}\"\n+          fi\n           archive_bytes=\"$(wc -c < payload.gz)\"\n*** Update File: .github/workflows/skills-job-upload.yml\n@@\n       r2AccountId:\n         description: 目标 R2 账号 ID\n-        required: true\n+        required: false\n@@\n       r2BucketName:\n         description: 目标 R2 桶名\n-        required: true\n+        required: false\n@@\n       SKILL_DEPLOY_R2_ACCESS_KEY_ID:\n-        required: true\n+        required: false\n       SKILL_DEPLOY_R2_SECRET_ACCESS_KEY:\n-        required: true\n+        required: false\n@@\n   upload:\n     runs-on: ubuntu-24.04\n+    environment: release\n@@\n-          R2_ACCOUNT_ID: ${{ inputs.r2AccountId }}\n-          R2_BUCKET_NAME: ${{ inputs.r2BucketName }}\n-          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId }}.r2.cloudflarestorage.com\n+          R2_ACCOUNT_ID: ${{ inputs.r2AccountId || vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}\n+          R2_BUCKET_NAME: ${{ inputs.r2BucketName || vars.SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME }}\n+          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId || vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}.r2.cloudflarestorage.com\n@@\n-          R2_BUCKET_NAME: ${{ inputs.r2BucketName }}\n-          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId }}.r2.cloudflarestorage.com\n+          R2_BUCKET_NAME: ${{ inputs.r2BucketName || vars.SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME }}\n+          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId || vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}.r2.cloudflarestorage.com\n*** Update File: packages/skills/package.json\n@@\n-    \"test:distribution\": \"node tests/distribution/test-distribution.mjs\"\n+    \"test:distribution\": \"node tests/distribution/test-distribution.mjs\",\n+    \"test:release\": \"bash tests/distribution/test-release.sh\"\n*** Add File: packages/skills/tests/distribution/test-release.sh\n+#!/usr/bin/env bash\n+set -euo pipefail\n+\n+report=\"$(mktemp)\"\n+trap 'rm -f -- \"$report\"' EXIT\n+\n+run_node_tests() {\n+  node --test --test-reporter=tap \"$@\" | tee \"$report\"\n+  grep -Eq '^# pass [1-9][0-9]*$' \"$report\"\n+  grep -qx '# skipped 0' \"$report\"\n+  grep -qx '# todo 0' \"$report\"\n+}\n+\n+printf '%s\\n' '按环境选择与构建归档'\n+run_node_tests tests/distribution/{collection-mode,vite-mode,runner-archive}.test.mjs\n+\n+printf '%s\\n' '安装器选包'\n+run_node_tests tests/distribution/hidden-contract.test.mjs\n+\n+printf '%s\\n' '隔离连续发布'\n+python3 -B tests/distribution/test_release_upload.py\n*** End Patch"
}
~~~

<!-- foundry-event b48cc642cb562e88657179a9d3cbf09542ccb18130fb4b7a664d5b5ef9f8091f -->

## 工具结果 `exec-bb2d7155-3e9c-49f2-94d8-51d80588b4f2`

- 来源定位：工具事件 exec-bb2d7155-3e9c-49f2-94d8-51d80588b4f2

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event dfa426dfae21b010ee9c5766978301e63a6f3889e323157ec6117cecfaae8fec -->

## 工具调用 `exec` · `call_be652137996743c8a8856057b788e77a`

- 来源定位：字节 15879585

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const patch = "*** Begin Patch\n*** Add File: .github/workflows/skills-pipeline-release.yml\n+name: skills-pipeline-release\n+\n+on:\n+  push:\n+    branches:\n+      - feature/init\n+  workflow_call:\n+    secrets:\n+      SKILL_DEPLOY_R2_ACCESS_KEY_ID:\n+        required: false\n+      SKILL_DEPLOY_R2_SECRET_ACCESS_KEY:\n+        required: false\n+    outputs:\n+      passed:\n+        description: 本次测试的放行结果\n+        value: ${{ jobs.test.outputs.passed }}\n+\n+permissions: {}\n+\n+concurrency:\n+  group: skills-publish-release\n+  queue: max\n+\n+jobs:\n+  test:\n+    if: ${{ github.run_attempt == 1 && (github.event_name != 'push' || !github.event.deleted) }}\n+    permissions:\n+      contents: read\n+    uses: ./.github/workflows/skills-job-test.yml\n+    with:\n+      sourceRevision: ${{ github.sha }}\n+\n+  build:\n+    needs: test\n+    if: ${{ needs.test.outputs.passed == 'true' && needs.test.outputs.sourceRevision == github.sha }}\n+    permissions:\n+      contents: read\n+    uses: ./.github/workflows/skills-job-build.yml\n+    with:\n+      sourceRevision: ${{ needs.test.outputs.sourceRevision }}\n+\n+  prepare-release:\n+    needs: build\n+    if: ${{ needs.build.outputs.sourceRevision == github.sha }}\n+    uses: ./.github/workflows/skills-job-prepare-release.yml\n+\n+  upload:\n+    needs: prepare-release\n+    if: ${{ github.run_attempt == 1 && needs.prepare-release.outputs.versionJson != '' }}\n+    uses: ./.github/workflows/skills-job-upload.yml\n+    with:\n+      versionJson: ${{ needs.prepare-release.outputs.versionJson }}\n+    secrets:\n+      SKILL_DEPLOY_R2_ACCESS_KEY_ID: ${{ secrets.SKILL_DEPLOY_R2_ACCESS_KEY_ID }}\n+      SKILL_DEPLOY_R2_SECRET_ACCESS_KEY: ${{ secrets.SKILL_DEPLOY_R2_SECRET_ACCESS_KEY }}\n*** Update File: .github/workflows/skills-deploy-release.yml\n@@\n-on:\n-  push:\n-    branches:\n-      - feature/init\n+on:\n   workflow_call:\n@@\n-        required: true\n+        required: false\n@@\n-        required: true\n+        required: false\n@@\n-        value: ${{ jobs.test.outputs.passed }}\n+        value: ${{ jobs.release.outputs.passed }}\n@@\n jobs:\n-  test:\n-    if: ${{ github.event_name != 'push' || !github.event.deleted }}\n-    uses: ./.github/workflows/skills-test.yml\n-\n-  deploy:\n-    needs: test\n-    if: ${{ needs.test.outputs.passed == 'true' }}\n+  release:\n     permissions:\n       contents: read\n-    uses: ./.github/workflows/skills-deploy-common.yml\n-    with:\n-      target: release\n+    uses: ./.github/workflows/skills-pipeline-release.yml\n*** Update File: .github/workflows/skills-job-test.yml\n@@\n on:\n   workflow_call:\n+    inputs:\n+      sourceRevision:\n+        description: 待测试的提交\n+        type: string\n+        required: true\n     outputs:\n       passed:\n-        description: 测试占位结果\n+        description: 三组发布测试的放行结果\n         value: ${{ jobs.test.outputs.passed }}\n+      sourceRevision:\n+        description: 实际通过测试的提交\n+        value: ${{ jobs.test.outputs.sourceRevision }}\n \n-permissions: {}\n+permissions:\n+  contents: read\n@@\n     outputs:\n       passed: ${{ steps.gate.outputs.passed }}\n+      sourceRevision: ${{ steps.gate.outputs.sourceRevision }}\n     steps:\n-      - name: 生成测试占位结果\n+      - name: 检出指定提交\n+        uses: actions/checkout@v4\n+        with:\n+          ref: ${{ inputs.sourceRevision }}\n+          persist-credentials: false\n+\n+      - name: 核对待测提交\n+        env:\n+          SOURCE_REVISION: ${{ inputs.sourceRevision }}\n+        run: test \"$(git rev-parse HEAD)\" = \"$SOURCE_REVISION\"\n+\n+      - name: 准备 mise 工具链\n+        uses: jdx/mise-action@v5\n+        with:\n+          cache: 'false'\n+\n+      - name: 生成依赖锁文件\n+        run: pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts\n+\n+      - name: 安装锁定的工作区依赖\n+        run: pnpm install --frozen-lockfile --ignore-scripts\n+\n+      - name: 构建技能包依赖\n+        run: pnpm --filter '@foundry/skills^...' run build\n+\n+      - name: 运行三组发布测试\n+        run: pnpm --filter @foundry/skills run test:release\n+\n+      - name: 上传本次依赖锁文件\n+        uses: actions/upload-artifact@v4\n+        with:\n+          name: skills-release-lock\n+          path: pnpm-lock.yaml\n+          if-no-files-found: error\n+\n+      - name: 输出放行结果\n         id: gate\n         shell: bash\n         run: |\n-          printf '%s\\n' 'passed=true' >> \"$GITHUB_OUTPUT\"\n-          printf '%s\\n' '测试占位通过，三组门禁待接入。' >> \"$GITHUB_STEP_SUMMARY\"\n+          revision=\"$(git rev-parse HEAD)\"\n+          printf 'passed=true\\nsourceRevision=%s\\n' \"$revision\" >> \"$GITHUB_OUTPUT\"\n+          printf '三组发布测试通过，提交 `%s`。\\n' \"$revision\" >> \"$GITHUB_STEP_SUMMARY\"\n*** Update File: .github/workflows/skills-job-build.yml\n@@\n-    env:\n-      pnpm_config_lockfile: 'false'\n-      pnpm_config_verify_deps_before_run: 'false'\n     steps:\n@@\n-      - name: 安装工作区依赖\n-        run: pnpm install --no-lockfile --ignore-scripts\n+      - name: 下载同次测试的依赖锁文件\n+        uses: actions/download-artifact@v4\n+        with:\n+          name: skills-release-lock\n+\n+      - name: 安装锁定的工作区依赖\n+        run: pnpm install --frozen-lockfile --ignore-scripts\n*** Update File: .github/workflows/skills-job-prepare-release.yml\n@@\n-        required: true\n+        required: false\n@@\n   prepare-release:\n     runs-on: ubuntu-24.04\n+    environment: release\n@@\n-          DOWNLOAD_BASE: ${{ inputs.downloadBase }}\n+          DOWNLOAD_BASE: ${{ inputs.downloadBase || vars.SKILL_DEPLOY_RELEASE_R2_DOWNLOAD_BASE_URL }}\n+          R2_ACCOUNT_ID: ${{ vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}\n+          R2_BUCKET_NAME: ${{ vars.SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME }}\n         run: |\n+          if [[ -z \"$DOWNLOAD_BASE\" ]]; then\n+            DOWNLOAD_BASE=\"https://${R2_ACCOUNT_ID:?缺少 R2 账号 ID}.r2.cloudflarestorage.com/${R2_BUCKET_NAME:?缺少 R2 桶名}\"\n+          fi\n           archive_bytes=\"$(wc -c < payload.gz)\"\n*** Update File: .github/workflows/skills-job-upload.yml\n@@\n       r2AccountId:\n         description: 目标 R2 账号 ID\n-        required: true\n+        required: false\n@@\n       r2BucketName:\n         description: 目标 R2 桶名\n-        required: true\n+        required: false\n@@\n       SKILL_DEPLOY_R2_ACCESS_KEY_ID:\n-        required: true\n+        required: false\n       SKILL_DEPLOY_R2_SECRET_ACCESS_KEY:\n-        required: true\n+        required: false\n@@\n   upload:\n     runs-on: ubuntu-24.04\n+    environment: release\n@@\n-          R2_ACCOUNT_ID: ${{ inputs.r2AccountId }}\n-          R2_BUCKET_NAME: ${{ inputs.r2BucketName }}\n-          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId }}.r2.cloudflarestorage.com\n+          R2_ACCOUNT_ID: ${{ inputs.r2AccountId || vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}\n+          R2_BUCKET_NAME: ${{ inputs.r2BucketName || vars.SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME }}\n+          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId || vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}.r2.cloudflarestorage.com\n@@\n-          R2_BUCKET_NAME: ${{ inputs.r2BucketName }}\n-          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId }}.r2.cloudflarestorage.com\n+          R2_BUCKET_NAME: ${{ inputs.r2BucketName || vars.SKILL_DEPLOY_RELEASE_R2_BUCKET_NAME }}\n+          AWS_ENDPOINT_URL_S3: https://${{ inputs.r2AccountId || vars.SKILL_DEPLOY_RELEASE_R2_ACCOUNT_ID }}.r2.cloudflarestorage.com\n*** Update File: packages/skills/package.json\n@@\n-    \"test:distribution\": \"node tests/distribution/test-distribution.mjs\"\n+    \"test:distribution\": \"node tests/distribution/test-distribution.mjs\",\n+    \"test:release\": \"bash tests/distribution/test-release.sh\"\n*** Add File: packages/skills/tests/distribution/test-release.sh\n+#!/usr/bin/env bash\n+set -euo pipefail\n+\n+report=\"$(mktemp)\"\n+trap 'rm -f -- \"$report\"' EXIT\n+\n+run_node_tests() {\n+  node --test --test-reporter=tap \"$@\" | tee \"$report\"\n+  grep -Eq '^# pass [1-9][0-9]*$' \"$report\"\n+  grep -qx '# skipped 0' \"$report\"\n+  grep -qx '# todo 0' \"$report\"\n+}\n+\n+printf '%s\\n' '按环境选择与构建归档'\n+run_node_tests tests/distribution/{collection-mode,vite-mode,runner-archive}.test.mjs\n+\n+printf '%s\\n' '安装器选包'\n+run_node_tests tests/distribution/hidden-contract.test.mjs\n+\n+printf '%s\\n' '隔离连续发布'\n+python3 -B tests/distribution/test_release_upload.py\n*** End Patch";
text(await tools.apply_patch(patch));

~~~

<!-- foundry-event 68f5a2f09ab282a7890558a39008d8b59b646552900f5447559d63fcf0bf6df8 -->

## 工具结果 `call_be652137996743c8a8856057b788e77a`

- 来源定位：字节 15901231

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:180
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 6b998d06a0ca49c82eaf9f1576fe4392942d46aec80867e32b8e8046f5c05270 -->

## 工具调用 `wait` · `call_c83d687301f84f978bf146405eaeb959`

- 来源定位：字节 15921299

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:180","yield_time_ms":10000,"max_tokens":2500}
~~~

<!-- foundry-event fbdd8ad866e26778e48d0b87fe5b9aa1b625dd1685f976ca42e1420dfa996ba1 -->

## 工具结果 `call_c83d687301f84f978bf146405eaeb959`

- 来源定位：字节 15922822

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{}"
  }
]
~~~

<!-- foundry-event e14f75dc7f712ff38eeda143e2f533fbc9b229d759103a0edbca538710811f09 -->

## 宿主命令执行

- 来源定位：字节 15941041

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs && bash -n packages/skills/tests/distribution/test-release.sh && git diff --check'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event ff288ac4fec0905ea31e90daaff5ee4b02b948e5cd874442fc1dd86467e1d6aa -->

## 工具结果 `exec-91729a33-e8e0-4c50-ab2a-0a0cb57aa013`

- 来源定位：字节 15941041

<!-- prettier-ignore -->
~~~text
✔ 测试环境入口沿同次提交执行测试、构建、定版和上传 (37.863381ms)
✔ 构建 job 检出指定提交并在同次构建完成后上传 dist (9.786192ms)
✔ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (34.640627ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 349.162511

~~~

<!-- foundry-event 5c6a66b0f8abf02d9d9765c0cf828b256bce16d5fc278ff14788abdd23ceed24 -->

## 工具调用 `Bash` · `exec-91729a33-e8e0-4c50-ab2a-0a0cb57aa013`

- 来源定位：工具事件 exec-91729a33-e8e0-4c50-ab2a-0a0cb57aa013

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs && bash -n packages/skills/tests/distribution/test-release.sh && git diff --check"
}
~~~

<!-- foundry-event 090d4d1e67c0a81ab64b290bcf13a7d97b084a6990803bb3ff0017cd472a5bd0 -->

## 工具调用 `exec` · `call_9cedafdeb2a4408f924ca90342099517`

- 来源定位：字节 15935740

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const commands = [
  ["三组真实门禁", `set -o pipefail
release_gate_log="$(mktemp -t skills-release-gate.XXXXXX)"
PATH="/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH" pnpm --filter @foundry/skills run test:release >"$release_gate_log" 2>&1
release_gate_status="$?"
if test "$release_gate_status" -eq 0; then
  rg '^# (tests|pass|fail|skipped|todo) |通过$|终止$|保留.*版本表$|没有写入$' "$release_gate_log"
else
  tail -n 65 "$release_gate_log"
fi
printf '验收日志 %s\\n' "$release_gate_log"
exit "$release_gate_status"`],
  ["工作流回归", "node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs && bash -n packages/skills/tests/distribution/test-release.sh && git diff --check"],
  ["发布文件检查", "pnpm exec eslint --no-ignore --max-warnings 0 .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml packages/skills/package.json packages/skills/tests/distribution/pipeline-workflow.test.mjs"],
  ["干净目录锁定构建", `set -euo pipefail
release_snapshot="$(mktemp -d /tmp/foundry-release-workflow.XXXXXX)"
printf '隔离目录 %s\\n' "$release_snapshot"
mkdir "$release_snapshot/test" "$release_snapshot/build"
git ls-files -z -- package.json pnpm-workspace.yaml mise.toml .gitignore .github/workflows packages apps tooling |
  tar --null --files-from=- -cf "$release_snapshot/source.tar"
tar -xf "$release_snapshot/source.tar" -C "$release_snapshot/test"
tar -xf "$release_snapshot/source.tar" -C "$release_snapshot/build"
for release_phase in test build; do
  cp .github/workflows/skills-pipeline-release.yml "$release_snapshot/$release_phase/.github/workflows/"
  cp packages/skills/tests/distribution/test-release.sh "$release_snapshot/$release_phase/packages/skills/tests/distribution/"
done
export CI=true
cd "$release_snapshot/test"
pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts >"$release_snapshot/resolve.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/resolve.log"; exit 1; }
test -s pnpm-lock.yaml
pnpm install --frozen-lockfile --ignore-scripts >"$release_snapshot/test-install.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/test-install.log"; exit 1; }
pnpm --filter '@foundry/skills^...' run build >"$release_snapshot/test-deps.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/test-deps.log"; exit 1; }
PATH="/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH" pnpm --filter @foundry/skills run test:release >"$release_snapshot/gate.log" 2>&1 ||
  { tail -n 55 "$release_snapshot/gate.log"; exit 1; }
rg '^# (tests|pass|fail|skipped) ' "$release_snapshot/gate.log"
cd "$release_snapshot/build"
cp "$release_snapshot/test/pnpm-lock.yaml" .
pnpm install --frozen-lockfile --ignore-scripts >"$release_snapshot/build-install.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/build-install.log"; exit 1; }
pnpm --filter '@foundry/skills^...' run build >"$release_snapshot/build-deps.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/build-deps.log"; exit 1; }
pnpm --filter @foundry/skills run build --mode release >"$release_snapshot/build.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/build.log"; exit 1; }
cmp "$release_snapshot/test/pnpm-lock.yaml" pnpm-lock.yaml
jq '{ packageVersion, releaseTimestamp, sha256 }' packages/skills/dist/core/VERSION.JSON
test -s packages/skills/dist/core/payload.gz
test -s packages/skills/dist/core/install.sh`],
];
(await Promise.allSettled(commands.map(async ([key,cmd]) => {
  const result = await tools.exec_command({cmd,yield_time_ms:1000,max_output_tokens:1700});
  store(`skills-test-pipeline:${key}`,result);
  return [key,result];
}))).forEach(r => text(r));

~~~

<!-- foundry-event 4b5796a319558031fc5ff92dbde937e002eea075778bb111852c2fc032de4c98 -->

## 工具结果 `call_9cedafdeb2a4408f924ca90342099517`

- 来源定位：字节 15942403

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:181
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 37a64c8c4637accb0ad5e12dcce7a67e31048181e193dc509e4ad08eeaefa046 -->

## 宿主命令执行

- 来源定位：字节 15953360

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'pnpm exec eslint --no-ignore --max-warnings 0 .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml packages/skills/package.json packages/skills/tests/distribution/pipeline-workflow.test.mjs'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event e60b480fd47a99d15702f782e918c7d74b302bcde29a18b411c6c8cf32f7d710 -->

## 工具结果 `exec-fbd9fa96-c86d-4c0c-a545-40599467777e`

- 来源定位：字节 15953360

<!-- prettier-ignore -->
~~~text

~~~

<!-- foundry-event 7daa5121ae1bf1a5deee1b5fca8089df9ce1c4ce897f1a1d9bc1e04d48b674af -->

## 工具调用 `wait` · `call_1a80c58d61e246b8aa90b72d06c7415a`

- 来源定位：字节 15954601

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:181","yield_time_ms":10000,"max_tokens":4200}
~~~

<!-- foundry-event 0c0135eed9899d81ef484358c55590e02971570d0cac24668bdb16f54a5710a0 -->

## 工具结果 `call_1a80c58d61e246b8aa90b72d06c7415a`

- 来源定位：字节 15956125

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 1.2 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"三组真实门禁\",{\"chunk_id\":\"41ba55\",\"wall_time_seconds\":1.001247658,\"session_id\":12325,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"工作流回归\",{\"chunk_id\":\"a7f8ac\",\"wall_time_seconds\":0.593332738,\"exit_code\":0,\"original_token_count\":98,\"output\":\"✔ 测试环境入口沿同次提交执行测试、构建、定版和上传 (37.863381ms)\\n✔ 构建 job 检出指定提交并在同次构建完成后上传 dist (9.786192ms)\\n✔ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (34.640627ms)\\nℹ tests 3\\nℹ suites 0\\nℹ pass 3\\nℹ fail 0\\nℹ cancelled 0\\nℹ skipped 0\\nℹ todo 0\\nℹ duration_ms 349.162511\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"发布文件检查\",{\"chunk_id\":\"3ae01c\",\"wall_time_seconds\":1.000645373,\"session_id\":53690,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"干净目录锁定构建\",{\"chunk_id\":\"4bc306\",\"wall_time_seconds\":1.002063238,\"session_id\":27074,\"original_token_count\":13,\"output\":\"隔离目录 /tmp/foundry-release-workflow.lxYbT5\\n\"}]}"
  }
]
~~~

<!-- foundry-event c72fa8e57b54b08b213a4640dfc0cb430699df78f268485c7a5e933192f0d93b -->

## 进度原话

- 来源定位：字节 15966691

<!-- prettier-ignore -->
~~~text
新推送入口已经接上四个 job，旧入口现在转发复用调用。工作流接线的 3 项回归已通过，我正在用隔离目录验证三组测试和锁定依赖的构建。
~~~

<!-- foundry-event b44f17c018346cf3b22177208772538bde4cf95e86d59abb7842c7c6ad9f8ec3 -->

## 工具调用 `Bash` · `exec-fbd9fa96-c86d-4c0c-a545-40599467777e`

- 来源定位：工具事件 exec-fbd9fa96-c86d-4c0c-a545-40599467777e

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "pnpm exec eslint --no-ignore --max-warnings 0 .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml packages/skills/package.json packages/skills/tests/distribution/pipeline-workflow.test.mjs"
}
~~~

<!-- foundry-event 6d4a68bd8f0df5b3df8f47ca63b5da49d4f118275db82febc7149eee688e0bd9 -->

## 工具调用 `exec` · `call_5f8bdf4b6a20440e9a49859b77c63302`

- 来源定位：字节 15967733

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const rates = [
  ["三组真实门禁",12325],
  ["发布文件检查",53690],
  ["干净目录锁定构建",27074],
];
const p = "specs/skills/003-skills-release-pipeline";
const pending = rates.map(async ([key,session_id])=>{
  const r=await tools.write_stdin({session_id,chars:"",yield_time_ms:1000,max_output_tokens:2600});
  store(`skills-test-pipeline:${key}:result`,r);
  return [key,r];
});
pending.push((async()=>{
  const r=await tools.exec_command({
    cmd:`rg -n '待接入|旧触发|现在|承接|公网下载|锁定依赖' ${p}/quickstart.md ${p}/plan.md ${p}/mvu.md ${p}/implementation/T025.md packages/skills/README.md | head -n 55
command -v go || true
command -v shellcheck || true
command -v docker || true
command -v act || true
ls -al /tmp/foundry-release-workflow.lxYbT5 | sed -n '1,22p'`,
    max_output_tokens:3200,
  });
  return ["验收和工具",r];
})());
(await Promise.allSettled(pending)).forEach(r=>text(r));

~~~

<!-- foundry-event 5bdab8651806bafb06b3d16b405e9024709a1522a9a3eba837e3a325e9281912 -->

## 工具结果 `call_5f8bdf4b6a20440e9a49859b77c63302`

- 来源定位：字节 15970182

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:182
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event b37a82871e9c365e04132715a8fda5132dcf442b82a43c67c2734b9fba8c2b57 -->

## 宿主命令执行

- 来源定位：字节 15971638

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'rg -n '\"'\"'待接入|旧触发|现在|承接|公网下载|锁定依赖'\"'\"' specs/skills/003-skills-release-pipeline/quickstart.md specs/skills/003-skills-release-pipeline/plan.md specs/skills/003-skills-release-pipeline/mvu.md specs/skills/003-skills-release-pipeline/implementation/T025.md packages/skills/README.md | head -n 55\ncommand -v go || true\ncommand -v shellcheck || true\ncommand -v docker || true\ncommand -v act || true\nls -al /tmp/foundry-release-workflow.lxYbT5 | sed -n '\"'\"'1,22p'\"'\"''",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 0e78cf9feaf714a5601babf3e15634618ee035bbee0c6f46f9dd0bed4c7a7704 -->

## 工具结果 `exec-7c4071fc-19f0-49c7-aec5-2f61ced77425`

- 来源定位：字节 15971638

<!-- prettier-ignore -->
~~~text
specs/skills/003-skills-release-pipeline/plan.md:12:按两份原始需求为每个功能点设置一个里程碑。先记录手写风格和插件评审基线，旧脚本调用可独立核查。环境选择、版本准备与安装器逐步接上隔离发布链，真实门禁通过后才进行测试桶部署与同次回读。同目标从读表到版本表写入完成串行，部署失败终止并记录现场。门禁和实际测试桶回读通过后接入生产，测试桶公网下载安装随真实地址具备单独验收。闭环详情见 [mvu.md](mvu.md)。
specs/skills/003-skills-release-pipeline/plan.md:16:首轮交付测试、构建、定版、上传四个 `skills-job-*.yml` 可复用文件及各自的基础逻辑。测试占位输出完成后，逐文件实现构建、定版和上传，每项业务操作对应一个 step，相关测试随 step 开展。Vite 各构建插件直接写入 `dist/core/` 和 `dist/docs/`。构建 job 交接 `dist/`，其中 `core/VERSION.JSON` 记录 `core/payload.gz` 的 SHA-256。定版沿用构建提供的发布时间戳和归档 SHA-256，补齐下载地址与归档字节长度，通过 `versionJson` 输出单条版本记录。上传用同次 `dist/` 和定版输出验收合并和写表，再以实际步骤的隔离连续发布结果补齐测试 job 的三组门禁。四个 job 均完成后再设计测试环境事件流水线，核对实际制品交接、同目标排队及门禁所用的提交。现有测试环境入口持续承接发布，新入口通过验收后接替推送和可复用调用。生产入口留到测试桶验收通过后。 [规格澄清](spec.md#session-2026-11-30) · [实施顺序](tasks.md#依赖与推荐顺序)
specs/skills/003-skills-release-pipeline/quickstart.md:9:以待验证的明确提交建立干净工作区。安装仓库锁定依赖及 mise 工具链。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。
specs/skills/003-skills-release-pipeline/quickstart.md:142:测试桶公网下载安装在实际 HTTPS 根和授权具备后独立执行。先核对该次候选入口绑定的真实下载根和实际版本表。历史条目若存认证 S3 地址，备份版本表并按对象键逐项核对归档长度和摘要。取得维护者授权后迁移必要 URL，确认回读只改变下载地址，版本、顺序和固定归档保持一致。记录迁移及缓存核对结果。 [下载根与切换](contracts/build-and-publish.md#下载根与切换)
/usr/sbin/docker
total 2928
drwx------   4 ena  ena      140 Dec  1 22:01 .
drwxrwxrwt 137 root root    2940 Dec  1 22:01 ..
drwxr-xr-x   5 ena  ena      180 Dec  1 22:00 build
-rw-r--r--   1 ena  ena      285 Dec  1 22:01 resolve.log
-rw-r--r--   1 ena  ena  2959360 Dec  1 22:00 source.tar
drwxr-xr-x   6 ena  ena      220 Dec  1 22:01 test
-rw-r--r--   1 ena  ena    32033 Dec  1 22:01 test-install.log

~~~

<!-- foundry-event ea16b47194c6d0372e7a7caf1f20d0d192b8aeb9a3da12b3efa4c4020f47f709 -->

## 工具调用 `wait` · `call_5a171bea8e0840568f370071a73da27b`

- 来源定位：字节 15983820

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:182","yield_time_ms":10000,"max_tokens":6400}
~~~

<!-- foundry-event 4ec403b5dd28d531b0b262ceaac97d98f8276cfac83bc76eb1264fcc75b4eac2 -->

## 宿主命令执行

- 来源定位：字节 15985344

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -o pipefail\nrelease_gate_log=\"$(mktemp -t skills-release-gate.XXXXXX)\"\nPATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release >\"$release_gate_log\" 2>&1\nrelease_gate_status=\"$?\"\nif test \"$release_gate_status\" -eq 0; then\n  rg '\"'\"'^# (tests|pass|fail|skipped|todo) |通过$|终止$|保留.*版本表$|没有写入$'\"'\"' \"$release_gate_log\"\nelse\n  tail -n 65 \"$release_gate_log\"\nfi\nprintf '\"'\"'验收日志 %s\\n'\"'\"' \"$release_gate_log\"\nexit \"$release_gate_status\"'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 6357932427e93294e64ca12428288a19ac863f369eb03056403e7441dc512c8c -->

## 工具结果 `exec-dcdeb491-a042-4c3d-8a23-6c6e569dda8b`

- 来源定位：字节 15985344

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event f1a0842c9814a71c731518a2a6dff8d672e5949b733ebee39abc3598193a2fc0 -->

## 工具结果 `call_5a171bea8e0840568f370071a73da27b`

- 来源定位：字节 15987370

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:182
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event 5f6574f01bec4831c41be1deacff2c56ca6e982ae54496e4e7fd6af1975ce250 -->

## 工具调用 `wait` · `call_45422d78c4fc4d60a4e8fea1b57cb528`

- 来源定位：字节 16005729

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:182","yield_time_ms":10000,"max_tokens":9000}
~~~

<!-- foundry-event ac29f0a784c8e4bdc8c5d35a783b21c97783c83b386dac42bf855ed28d0b1208 -->

## 工具结果 `call_45422d78c4fc4d60a4e8fea1b57cb528`

- 来源定位：字节 16007253

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"三组真实门禁\",{\"chunk_id\":\"8c875f\",\"wall_time_seconds\":5.000939681,\"session_id\":12325,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"发布文件检查\",{\"chunk_id\":\"b39193\",\"wall_time_seconds\":0.000034368,\"exit_code\":0,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"干净目录锁定构建\",{\"chunk_id\":\"fbe11c\",\"wall_time_seconds\":5.001171164,\"session_id\":27074,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"验收和工具\",{\"chunk_id\":\"46b268\",\"wall_time_seconds\":1.74976959,\"exit_code\":0,\"original_token_count\":779,\"output\":\"specs/skills/003-skills-release-pipeline/plan.md:12:按两份原始需求为每个功能点设置一个里程碑。先记录手写风格和插件评审基线，旧脚本调用可独立核查。环境选择、版本准备与安装器逐步接上隔离发布链，真实门禁通过后才进行测试桶部署与同次回读。同目标从读表到版本表写入完成串行，部署失败终止并记录现场。门禁和实际测试桶回读通过后接入生产，测试桶公网下载安装随真实地址具备单独验收。闭环详情见 [mvu.md](mvu.md)。\\nspecs/skills/003-skills-release-pipeline/plan.md:16:首轮交付测试、构建、定版、上传四个 `skills-job-*.yml` 可复用文件及各自的基础逻辑。测试占位输出完成后，逐文件实现构建、定版和上传，每项业务操作对应一个 step，相关测试随 step 开展。Vite 各构建插件直接写入 `dist/core/` 和 `dist/docs/`。构建 job 交接 `dist/`，其中 `core/VERSION.JSON` 记录 `core/payload.gz` 的 SHA-256。定版沿用构建提供的发布时间戳和归档 SHA-256，补齐下载地址与归档字节长度，通过 `versionJson` 输出单条版本记录。上传用同次 `dist/` 和定版输出验收合并和写表，再以实际步骤的隔离连续发布结果补齐测试 job 的三组门禁。四个 job 均完成后再设计测试环境事件流水线，核对实际制品交接、同目标排队及门禁所用的提交。现有测试环境入口持续承接发布，新入口通过验收后接替推送和可复用调用。生产入口留到测试桶验收通过后。 [规格澄清](spec.md#session-2026-11-30) · [实施顺序](tasks.md#依赖与推荐顺序)\\nspecs/skills/003-skills-release-pipeline/quickstart.md:9:以待验证的明确提交建立干净工作区。安装仓库锁定依赖及 mise 工具链。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。\\nspecs/skills/003-skills-release-pipeline/quickstart.md:142:测试桶公网下载安装在实际 HTTPS 根和授权具备后独立执行。先核对该次候选入口绑定的真实下载根和实际版本表。历史条目若存认证 S3 地址，备份版本表并按对象键逐项核对归档长度和摘要。取得维护者授权后迁移必要 URL，确认回读只改变下载地址，版本、顺序和固定归档保持一致。记录迁移及缓存核对结果。 [下载根与切换](contracts/build-and-publish.md#下载根与切换)\\n/usr/sbin/docker\\ntotal 2928\\ndrwx------   4 ena  ena      140 Dec  1 22:01 .\\ndrwxrwxrwt 137 root root    2940 Dec  1 22:01 ..\\ndrwxr-xr-x   5 ena  ena      180 Dec  1 22:00 build\\n-rw-r--r--   1 ena  ena      285 Dec  1 22:01 resolve.log\\n-rw-r--r--   1 ena  ena  2959360 Dec  1 22:00 source.tar\\ndrwxr-xr-x   6 ena  ena      220 Dec  1 22:01 test\\n-rw-r--r--   1 ena  ena    32033 Dec  1 22:01 test-install.log\\n\"}]}"
  }
]
~~~

<!-- foundry-event e0b15c51578e549baf26835cad7527bb6e4b603568469a24300e9a4d41dc8e06 -->

## 宿主命令执行

- 来源定位：字节 16024862

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'for phase in resolve test-install test-deps gate build-install build-deps build; do if test -f \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; then printf '\"'\"'%s\\n'\"'\"' \"$phase\"; tail -n 5 \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; fi; done; rg -n '\"'\"'t\\.skip\\('\"'\"' packages/skills/tests/distribution/{hidden-contract,vite-mode,collection-mode,runner-archive}.test.mjs'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event c8e3cedfee03ecc324efb38a7c4851571e14a25f0c02919ecab9c9d58d862161 -->

## 工具结果 `exec-a611a7d1-1214-40c3-9749-0f70fc8a0d49`

- 来源定位：字节 16024862

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 419f909af5757f0e921dc7644d38e989edf9f652c2bc6066aa2a1d6a6b10210e -->

## 宿主命令执行

- 来源定位：字节 16027231

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git diff --name-status && git status --short -- .github/workflows packages/skills/package.json packages/skills/tests/distribution/test-release.sh packages/skills/tests/distribution/pipeline-workflow.test.mjs'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 86b0be4eaf0f4c2b8123fbac15571a1b547e2dad5d02eb01da92e9458e5fa286 -->

## 工具结果 `exec-798959b1-c0df-4be0-a6a3-169dbf9fd58a`

- 来源定位：字节 16027231

<!-- prettier-ignore -->
~~~text
M	.github/workflows/skills-deploy-release.yml
M	.github/workflows/skills-job-build.yml
M	.github/workflows/skills-job-prepare-release.yml
M	.github/workflows/skills-job-test.yml
M	.github/workflows/skills-job-upload.yml
M	".specify/memory/conversation-recording/records/2026-12-01/\345\233\236\351\241\276\345\201\217\347\246\273\345\216\237\344\273\273\345\212\241\347\232\204\350\256\276\350\256\241\346\224\271\345\212\250/record.md"
M	packages/skills/package.json
M	packages/skills/tests/distribution/pipeline-workflow.test.mjs
M  .github/workflows/skills-deploy-common.yml
D  .github/workflows/skills-deploy-prod.yml.example
 M .github/workflows/skills-deploy-release.yml
 M .github/workflows/skills-job-build.yml
MM .github/workflows/skills-job-prepare-release.yml
 M .github/workflows/skills-job-test.yml
MM .github/workflows/skills-job-upload.yml
MM packages/skills/package.json
MM packages/skills/tests/distribution/pipeline-workflow.test.mjs
?? .github/workflows/skills-pipeline-release.yml
?? packages/skills/tests/distribution/test-release.sh

~~~

<!-- foundry-event a51dc73f09973442fdf75be9e50649560db05fc25961f2e9ec23f0b0cf501289 -->

## 宿主命令执行

- 来源定位：字节 16029415

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'sed -n '\"'\"'418,573p;640,665p'\"'\"' packages/skills/tests/distribution/hidden-contract.test.mjs && sed -n '\"'\"'1,105p'\"'\"' specs/skills/003-skills-release-pipeline/coding-style.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 7415056308ebe9c024bd997d5d57cffa6ff62d9140a35b5c372662e6db64906e -->

## 工具结果 `exec-11c6e89a-3da9-468b-ab1e-c97becd267b9`

- 来源定位：字节 16029415

<!-- prettier-ignore -->
~~~text
const archiveAttachment = `references/${'长'.repeat(40)} guide.md`

/**
 * 创建隔离项目和本地 HTTPS 服务，证书信任只传给安装子进程。
 */
async function httpsInstallerFixture(t) {
  /**
   * 每个版本与失败用例都使用独立项目、用户目录和下载源。
   */
  const sandbox = repository(t)
  /**
   * 用本机 jq 支持现行入口的版本表解析，固定其调用位置。
   */
  const jq = run(sandbox, 'sh', ['-c', 'command -v jq'])
  assert.equal(jq.status, 0, 'T011 需要本地 jq')
  prepareInstallerJq(sandbox, jq.stdout.trim())
  /**
   * 每组实验只信任该环回 HTTPS 服务的测试证书。
   */
  const source = await createHttpsSource(sandbox.root)
  t.after(source.close)
  Object.assign(sandbox.env, {
    CURL_CA_BUNDLE: source.ca,
    CURL_HOME: sandbox.userHome,
    NO_PROXY: '127.0.0.1',
    no_proxy: '127.0.0.1',
  })
  return { sandbox, source }
}

/**
 * 构建两份版本可区分的最小技能包，包括会留下执行结果的同包引擎。
 */
function releaseMembers(name, timestamp = releaseVersions.latest) {
  return [
    { name: './VERSION', text: `${JSON.stringify({ packageVersion: '0.1.0', releaseTimestamp: timestamp })}\n` },
    { name: `skill/coding/${name}/SKILL.md`, text: name },
    { name: `skill/coding/${name}/${archiveAttachment}`, text: `${name} 附件` },
    { name: 'engine/install.sh', text: createEngineInstallScript(['script/speckit-mount.sh']) },
    { name: 'engine/script/speckit-mount.sh', text: `printf '%s\\n' '${name}' > mount-result\n` },
  ]
}

/**
 * 把实际 gzip tar 原始字节提供给 HTTPS 源，并生成同一份字节的版本记录。
 */
function publishArchive({ sandbox, source }, key, version, members, format = 'pax') {
  /**
   * 以手写成员描述独立生成归档，可保留重复路径及扩展头。
   */
  const description = write(sandbox.root, `${key}.json`, JSON.stringify(members))
  /**
   * 对外资源和测试输出都以本次生成的真实归档为准。
   */
  const path = `/${key}.tar.gz`
  /**
   * 归档位于测试根目录，安装器仍从 HTTPS 实际下载。
   */
  const archive = join(sandbox.root, `${key}.tar.gz`)
  /**
   * Python 标准库仅用于准备测试归档。
   */
  const created = run(sandbox, 'python3', [archiveProbe, 'create', archive, description, format])
  assert.equal(created.status, 0, created.stderr)
  /**
   * 版本表记录归档原字节的 SHA-256 和长度。
   */
  const bytes = readFileSync(archive)
  source.files.set(path, bytes)
  return {
    version,
    url: `${source.url}${path}`,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    bytes: bytes.length,
  }
}

/**
 * 异步运行绑定到夹具的安装入口，让同进程 HTTPS 服务可响应实际下载。
 */
function installFromHttps({ sandbox, source }, ...args) {
  /**
   * 仅在测试副本中替换下载根和解包点，复制和引擎调用沿用实际入口。
   */
  const original = readFileSync(installerSource, 'utf8')
  assert.match(original, /^release_url='[^']+'$/mu)
  /**
   * 挂接在项目目录首次写入前的现有解包语句。
   */
  const extraction = 'tar -xzf "$downloaded_content" -C "$extract_dir"'
  assert.ok(original.includes(extraction), '现有安装入口应保留可识别的隔离解包点')
  /**
   * 与正式构建相同的压缩方式生成测试入口。
   */
  const script = write(sandbox.root, 'tls-install.sh', minifyShellScript(
    original
      .replace(/^release_url='[^']+'$/mu, `release_url='${source.url}'`)
      .replace(extraction, 'python3 "$FOUNDRY_T011_ARCHIVE_PROBE" preflight "$downloaded_content" "$version" "$extract_dir"'),
  ))
  return new Promise((resolve, reject) => {
    execFile('bash', [script, ...args], {
      cwd: sandbox.project,
      env: { ...sandbox.env, FOUNDRY_T011_ARCHIVE_PROBE: archiveProbe },
      encoding: 'utf8',
      timeout: 15_000,
    }, (error, stdout, stderr) => {
      if (error && typeof error.code !== 'number') {
        reject(error)
        return
      }
      resolve({ status: error?.code ?? 0, stdout, stderr })
    })
  })
}

/**
 * 记录项目中的路径及文件字节，包括已有技能和 Git 排除规则。
 */
function snapshotProject(project) {
  return new Map(readdirSync(project, { recursive: true, withFileTypes: true }).map((entry) => {
    /**
     * 用完整路径读取原字节，以相对路径比较目录结构。
     */
    const path = join(entry.parentPath, entry.name)
    return [relative(project, path), entry.isFile() ? readFileSync(path) : entry.isDirectory()]
  }))
}

/**
 * 断言实际下载后在任何项目写入或同包引擎调用之前拒绝该归档。
 */
async function expectArchiveRejection(t, members, reason, format) {
  /**
   * 既有文件可捕获意外覆盖，独立路径快照同时捕获新文件。
   */
  const fixture = await httpsInstallerFixture(t)
  write(fixture.sandbox.project, '.agents/skills/existing/SKILL.md', '保留原技能\n')
  /**
   * 安装前记录实际项目字节，不依赖归档校验的实现。
   */
  const before = snapshotProject(fixture.sandbox.project)
  fixture.source.files.set('/release.json', Buffer.from(JSON.stringify([
    publishArchive(fixture, 'invalid', releaseVersions.latest, members, format),
  ])))
  /**
   * 先核对特定错误，再确认失败过程没有改动项目。
   */
  const result = await installFromHttps(fixture)
  assert.equal(result.status, 2, result.stderr)
  assert.match(result.stderr, reason)
  assert.deepEqual(snapshotProject(fixture.sandbox.project), before)
  assert.equal(existsSync(join(fixture.sandbox.project, 'mount-result')), false)
}

test('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {
  await expectArchiveRejection(t, releaseMembers('mismatch', releaseVersions.previous), /VERSION.*不匹配/u)
test('归档 SHA-256 不符时安装入口拒绝写入项目', (t) => {
  /**
   * 保留原发布记录，只替换下载服务提供的归档字节。
   */
  const sandbox = installerFixture(t, ['current'])
  if (!sandbox)
    return
  /**
   * 将一个额外字节写进隔离下载源。
   */
  const archive = readFileSync(join(sandbox.root, 'content.tar.gz'))
  write(sandbox.root, 'content.tar.gz', Buffer.concat([archive, Buffer.from([0])]))
  /**
   * 记录安装前的项目目录与文件原字节。
   */
  const before = snapshotProject(sandbox.project)
  /**
   * 实际入口应在解包和安装之前报告摘要不符。
   */
  const result = install(sandbox, '--no-mount')
  assert.equal(result.status, 2, result.stderr)
  assert.match(result.stderr, /SHA-256 校验失败/u)
  assert.deepEqual(snapshotProject(sandbox.project), before)
})

test('安装入口仅在 --hidden 时隐匿本次复制的技能', (t) => {
# 仓库代码风格

本文记录仓库各工作区的工程约定、源码惯例和可追溯的手写样本。发布功能的 T001 于 2026-11-25 核对主线技能样本，同日扩展为全仓代码风格扫描。 [全仓扫描](#仓库全量扫描) · [T001 实施记录](implementation/T001.md)

## 按改动位置查阅

| 改动位置                      | 优先查阅                                                                                                                    |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 主线技能、Vite 插件、共享配置 | [工程约定](#当前工程约定)、[TS 与模块边界](#typescriptjavascript-和共享配置)、[构建插件与脚本模板](#主线构建插件与脚本模板) |
| 文档站                        | [Nuxt、Vue 和样式](#nuxtvue-和样式)                                                                                         |
| MCP 服务或 Python 工具        | [Python](#python)                                                                                                           |
| 安装、开发脚本、CI            | [Bash 与 PowerShell](#bashpowershell-和文件副作用)、[工作流和容器构建](#工作流和容器构建)                                   |
| 构建和安装验证                | [测试和夹具](#测试和夹具)                                                                                                   |

## 手写风格样本

用户手写分工由原始记录和迁移清单确认。下列源码片段取自迁移提交 `1a72446`，可用 `git show 1a72446:<路径>` 回查。后面的工程约定来自当前仓库。 [手写分工原始记录](../001-skills-distribution/requirements/raw/2026-11-12-track-ownership-and-repository.md) · [迁移清单](../001-skills-distribution/implementation/repository-migration-files.md)

### 配置声明与类型推导

集合配置用一个默认导出描述包名、MCP 标记和技能开关。同一技能的开关留在对应技能对象中。像 `coding` 这样的集合可直接从配置看出哪些技能启用。

```ts
import { defineCollectionHandle } from '#utils/define-collection-handle'

export default defineCollectionHandle({
  packageName: 'coding',
  mcp: false,
  skill: {
    'business-node-delivery': {
      enabled: false,
    },
    'document-changed-symbols': {
      enabled: true,
    },
  },
})
```

样本为 `1a72446:packages/skills/src/coding/collection.config.ts` 第 1–14 行。 [现行 coding 集合](../../../packages/skills/src/coding/collection.config.ts)

配置工厂接受有明确形状约束的对象，使用 `const T` 保留调用方的字面量类型。配置需要默认值时集中在工厂合并，让各集合直接声明自己的差异。

```ts
export function defineCollectionHandle<const T extends CollectionOption>(options: T): T {
  return options
}
```

样本为 `1a72446:packages/skills/utils/define-collection-handle.ts` 第 3–5 行。现行 `defineCollectionHandle` 用 `defu` 合并 `plugin` 和 `script` 默认值。 [现行配置工厂](../../../packages/skills/utils/define-collection-handle.ts)

### 模块边界与导入

模块以 ESM 写法组织。纯类型依赖用 `import type`，运行时读取文件的依赖用普通导入。Node 内置模块使用 `node:` 前缀。包内路径使用在 `package.json` 的 `imports` 中声明的别名。

```ts
import type { Plugin } from 'vite'
import type { CollectionOption } from '#utils/define-collection-handle'
import { globSync, readdirSync } from 'node:fs'
import { cp } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'
```

样本为 `1a72446:packages/skills/build/plugins/vite-plugin-skill.plugin.ts` 第 1–7 行。Vite 入口通过 `#build` 引入并组装插件。 [现行包内导入映射](../../../packages/skills/package.json) · [现行 Vite 入口](../../../packages/skills/vite.config.ts)

### 插件职责与生命周期

配置层负责组装具名插件。现行插件工厂示例用 `Plugin` 返回类型声明接口，通过 `name` 和 `apply` 声明生效场景。将需要参与产物生成的逻辑放在 `generateBundle`，磁盘复制放在 `writeBundle`。历史技能插件在 `generateBundle` 清理虚拟入口的占位产物，再于 `writeBundle` 处理技能复制。插件组织形式按用户已确认的约定和现有加载协议选择。 [现行技能插件](../../../packages/skills/build/core/vite-plugin-skill/index.ts) · [用户确认的写法](#用户已确认的写法)

下面是现行入口插件的单一职责示例。读取安装模板、压缩并交付一个已知路径的资产。

```ts
export default function vitePluginCurl(): Plugin {
  return {
    name: 'vite-plugin-curl',
    apply: 'build',

    async generateBundle() {
      const source = await readFile(new URL(import.meta.resolve('#install.source.sh')), 'utf8')
      this.emitFile({ type: 'asset', fileName: 'curl/install.sh', source: minifyShellScript(source) })
    },
  }
}
```

样本为 `1bcc1bd:packages/skills/build/plugins/vite-plugin-curl/index.ts` 第 5–15 行的 `vitePluginCurl`。中文 JSDoc 覆盖以现行工程约定为准。

### 文件扫描、筛选与写出

扫描时先识别目录，再转换成后续需要的名字和路径，并显式排序。`availableSkills` 表示具备正文的来源目录。`enabledSkills` 表示配置中打开的技能。最终 `selectedSkills` 将两者合并为交付清单，分别记录 `source` 和 `target`。

```ts
const sourceDir = join(process.cwd(), 'src')
const entity = readdirSync(sourceDir, { withFileTypes: true })
  .filter(entry => !entry.isSymbolicLink())
  .filter(entry => entry.isDirectory())
  .map(entry => ({ name: entry.name, path: join(sourceDir, entry.name) }))
  .sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0)

const availableSkills = new Set(globSync('*/*/SKILL.md', { cwd: sourceDir })
  .map(file => dirname(join(sourceDir, file))),
)
```

~~~

<!-- foundry-event 842ddeeb2a683b847ccd08221da48994b36cc709f9fa42c23a1d3b14dae20271 -->

## 工具调用 `Bash` · `exec-a611a7d1-1214-40c3-9749-0f70fc8a0d49`

- 来源定位：工具事件 exec-a611a7d1-1214-40c3-9749-0f70fc8a0d49

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "for phase in resolve test-install test-deps gate build-install build-deps build; do if test -f \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; then printf '%s\\n' \"$phase\"; tail -n 5 \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; fi; done; rg -n 't\\.skip\\(' packages/skills/tests/distribution/{hidden-contract,vite-mode,collection-mode,runner-archive}.test.mjs"
}
~~~

<!-- foundry-event 8345f6fdca8fbe4092e53e18481c2d62326ea3cc1abd2675a5bc6e3fcce1d0d5 -->

## 工具调用 `Bash` · `exec-11c6e89a-3da9-468b-ab1e-c97becd267b9`

- 来源定位：工具事件 exec-11c6e89a-3da9-468b-ab1e-c97becd267b9

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "sed -n '418,573p;640,665p' packages/skills/tests/distribution/hidden-contract.test.mjs && sed -n '1,105p' specs/skills/003-skills-release-pipeline/coding-style.md"
}
~~~

<!-- foundry-event f28640d5c425fef63f82c11eb585259298e3f3f744618af5a1d81d91cf521ae7 -->

## 工具调用 `webrun` · `exec-03659a2e-3108-40db-a6d3-da07744c1912`

- 来源定位：工具事件 exec-03659a2e-3108-40db-a6d3-da07744c1912

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "open": [
    {
      "ref_id": "https://github.com/rhysd/actionlint/releases/latest"
    }
  ],
  "find": [
    {
      "ref_id": "https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md",
      "pattern": "AWS CLI"
    }
  ],
  "response_length": "short"
}
~~~

<!-- foundry-pending 80963dc5c42cd1612bcc40346b6d6c6a5c9a91ebcd6499921a3c1ac5b68ac7d2 -->

## 工具结果 `exec-03659a2e-3108-40db-a6d3-da07744c1912`

- 来源定位：工具事件 exec-03659a2e-3108-40db-a6d3-da07744c1912

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Release v1.7.12 · rhysd/actionlint · GitHub (https://github.com/rhysd/actionlint/releases/latest ; rewritten summary of https://github.com/rhysd/actionlint/releases/tag/v1.7.12)\nciteturn12view0 [wordlim: 200] Crawled: today; Content type: text/html; Source: open({\"ref_id\":\"https://github.com/rhysd/actionlint/releases/latest\",\"lineno\":null}); Redirected to URL: https://github.com/rhysd/actionlint/releases/tag/v1.7.12; Total lines: 174\nL0: 【0†Skip to content】\nL1: ## Navigation Menu\nL2: \nL3:   * Products\nL4: \nL5:     *       * 【1†GitHub Repository hosting, code review, and collaboration】\nL6:       * 【2†Copilot AI coding agent for tasks, projects, and automated work】\nL7: \nL8:     * Build & Ship\nL9:       * 【3†Actions CI/CD and automation】\nL10:       * 【4†Code Quality Quality analysis, fixes, and enforcement】\nL11:       * 【5†Codespaces Cloud development environments】\nL12:     * Secure\nL13:       * 【6†Code Security Vulnerability detection and remediation】\nL14:       * 【7†Secret Protection Secret scanning and leak prevention】\nL15: \nL16: 【8†All Features】\nL17: \nL18:   * Developers\nL19: \nL20:     * Learn\nL21:       * 【9†Documentation†docs.github.com】\nL22:       * 【10†Training†learn.github.com】\nL23:       * 【11†Certifications†learn.github.com】\nL24: \nL25:     * Build\nL26:       * 【12†Build with Copilot】\nL27:       * 【13†Customize Copilot†docs.github.com】\nL28:       * 【14†Integrations】\nL29:     * Explore\nL30:       * 【15†Trending repos】\nL31:       * 【16†GitHub Sponsors】\nL32:       * 【17†Developer articles】\nL33: \nL34:     *       * 【18†Changelog Your source for the latest features, improvements, and fixes across GitHub products, all in one place.†github.blog】\nL35: \nL36:   * Businesses\nL37: \nL38:     * By Stage\nL39:       * 【19†Enterprises】\nL40:       * 【20†Team】\nL41:       * 【21†Startups】\nL42:       * 【22†Nonprofits】\nL43:     * By Industry\nL44:       * 【23†Healthcare】\nL45:       * 【24†Financial services】\nL46:       * 【25†Manufacturing】\nL47:       * 【26†Government】\nL48:       * 【27†See all industries】\nL49: \nL50:     * Evaluate GitHub\nL51:       * 【28†Why GitHub】\nL52:       * 【29†Customer Stories】\nL53:       * 【30†Business insights】\nL54:       * 【31†Trust Center】\nL55: \nL56:     * Add-ons\nL57:       * 【32†GitHub Advanced Security Enterprise-grade code security】\nL58:       * 【33†Copilot for business Enterprise-grade AI features】\nL59:       * 【34†Premium Support Enterprise-grade 24/7 support】\nL60:   * Resources\nL61: \nL62:     * Learn & Connect\nL63:       * 【9†Documentation†docs.github.com】\nL64:       * 【35†Resource center】\nL65:       * 【36†Blog†github.blog】\nL66:       * 【37†Events & webinars】\nL67:       * 【38†Community Forum】\nL68:       * 【29†Customer Stories】\nL69:       * 【14†Integrations】\nL70: \nL71:     * Support\nL72:       * 【39†Customer support†help.github.com】\nL73:       * 【10†Training†learn.github.com】\nL74:       * 【40†GitHub Status†www.githubstatus.com】\nL75: \nL76:     * Company\nL77:       * 【41†About】\nL78:       * 【42†Partners】\nL79:       * 【18†Changelog†github.blog】\nL80:     *       * 【43†GitHub Universe The event for developers, by developers &#8212; talks, workshops, and what’s next for GitHub.†githubuniverse.com】\nL81: \nL82:   * 【44†Pricing】\nL83: \nL84: Search`/`\nL85: \nL86: 【45†Sign in】\nL87: \nL88: 【46†Sign up】\nL89: \nL90: Appearance settings\nL91: \nL92: You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert\nL93: \nL94:   1. 【47†rhysd】\nL95:   2. 【48†actionlint】\nL96: ## Repository navigation\nL97: \nL98:   *   * 【48†Code】\nL99:   * 【49†Issues 154 (154)】\nL100:   * 【50†Pull requests 67 (67)】\nL101:   * 【51†Actions】\nL102:   * 【52†Projects】\nL103:   * 【53†Security and quality】\nL104:   * 【54†Insights】\nL105: \nL106: More items\nL107: \nL108: # v1.7.12\nL109: \nL110: 【55†Latest】\nL111: \nL112: Compare\nL113: \nL114: # Choose a tag to compare\nL115: \nL116: ## Sorry, something went wrong.\nL117: \nL118: Filter\nL119: \nL120: Loading [Input]\nL121: \nL122: ## Sorry, something went wrong.\nL123: \nL124: ### Uh oh!\nL125: \nL126: There was an error while loading. Please reload this page.\n--------------------------------------------------------------------------------\nrunner-images/images/ubuntu/Ubuntu2404-Readme.md at main · actions/runner-images · GitHub (https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md)\nciteturn12view1 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\"ref_id\":\"https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md\",\"pattern\":\"AWS CLI\"}); Total lines: 541\nL223: #### Homebrew note\nL224: \nL225:     `Location: /home/linuxbrew\nL226:     Note: Homebrew is pre-installed on image but not added to PATH.\nL227:     run the eval \"$(/home/linuxbrew/.linuxbrew/bin/brew shellenv)\" command\nL228:     to accomplish this.\nL229:     `\nL230: \nL231: ### Project Management\nL232: \nL233:   * Ant 1.10.14\nL234:   * Gradle 9.9.2\nL235:   * Lerna 10.1.3\nL236:   * Maven 3.10.2\nL237: ### Tools\nL238:   * Ansible 2.21.6\nL239:   * AzCopy 10.34.2 - available by `azcopy` and `azcopy10` aliases\nL240:   * Bazel 9.3.3\nL241:   * Bazelisk 1.28.1\nL242:   * Bicep 0.49.2\nL243:   * Buildah 1.33.7\nL244:   * CMake 3.31.6\nL245:   * CodeQL Action Bundle 2.27.5\nL246:   * Docker Amazon ECR Credential Helper 0.13.0\nL247:   * Docker Compose 2.38.2\nL248:   * Docker-Buildx 0.39.1\nL249:   * Docker Client 28.0.4\nL250:   * Docker Server 28.0.4\nL251:   * Fastlane 2.242.0\nL252:   * Git 2.56.1\nL253:   * Git LFS 3.8.1\nL254:   * Git-ftp 1.6.0\nL255:   * Haveged 1.9.14\nL256:   * jq 1.7\nL257:   * Kind 0.33.0\nL258:   * Kubectl 1.37.2\nL259:   * Kustomize 5.8.3\nL260:   * MediaInfo 24.01\nL261:   * Mercurial 6.7.2\nL262:   * Minikube 1.39.0\nL263:   * n 12.0.0\nL264:   * Newman 6.2.3\nL265:   * nvm 0.41.0\nL266:   * OpenSSL 3.0.13-0ubuntu3.16\nL267:   * Packer 1.16.2\nL268:   * Parcel 2.16.4\nL269:   * Podman 4.9.3\nL270:   * Pulumi 3.277.0\nL271:   * Skopeo 1.13.3\nL272:   * Sphinx Open Source Search Server 2.2.11\nL273:   * yamllint 1.38.0\nL274:   * yq 4.54.3\nL275:   * zstd 1.5.7\nL276:   * Ninja 1.13.2\nL277: ### CLI Tools\nL278: \nL279:   * AWS CLI 2.42.1\nL280:   * AWS CLI Session Manager Plugin 1.2.896.0\nL281:   * AWS SAM CLI 1.174.0\nL282:   * Azure CLI 2.93.0\nL283:   * Azure CLI (azure-devops) 1.0.12\nL284:   * GitHub CLI 2.105.0\nL285:   * Google Cloud CLI 594.0.1\nL286: \nL287: ### Java\nL288: \nL289: Version  | Environment Variable\nL290: --- | ---\nL291: 8.0.514+1  | JAVA_HOME_8_X64\nL292: 11.0.33+1  | JAVA_HOME_11_X64\nL293: 17.0.21+2 (default)  | JAVA_HOME_17_X64\nL294: 21.0.13+2  | JAVA_HOME_21_X64\nL295: 25.0.5+2  | JAVA_HOME_25_X64\nL296: ### PHP Tools\nL297: \nL298:   * PHP: 8.3.6\nL299:   * Composer 2.11.2\nL300:   * PHPUnit 8.5.57\nL301: \nL302:     `Both Xdebug and PCOV extensions are installed, but only Xdebug is enabled.\nL303:     `\nL304: \nL305: ### Haskell Tools\nL306: \nL307:   * Cabal 3.18.2.0\nL308:   * GHC 9.14.1\nL309:   * GHCup 0.2.6.2\nL310:   * Stack 3.11.1\nL311: \nL312: ### Rust Tools\nL313: \nL314:   * Cargo 1.100.0\nL315:   * Rust 1.100.0\nL316:   * Rustdoc 1.100.0\nL317:   * Rustup 1.29.3\nL318: \nL319: #### Packages\nL320: \nL321:   * Rustfmt 1.11.0\nL322: ### Browsers and Drivers\nL323: \nL324:   * Google Chrome 158.0.8127.36\nL325:   * ChromeDriver 158.0.8127.36\nL326:   * Chromium 158.0.8127.0\nL327:   * Microsoft Edge 158.0.4370.33\nL328:   * Microsoft Edge WebDriver 158.0.4370.33\nL329:   * Selenium server 4.53.0\nL330:   * Mozilla Firefox 160.0.1\nL331:   * Geckodriver 0.37.1\nL332: #### Environment variables\nL333: \nL334: Name  | Value\nL335: --- | ---\nL336: CHROMEWEBDRIVER  | /usr/local/share/chromedriver-linux64\nL337: EDGEWEBDRIVER  | /usr/local/share/edge_driver\nL338: GECKOWEBDRIVER  | /usr/local/share/gecko_driver\nL339: SELENIUM_JAR_PATH  | /usr/share/java/selenium-server.jar\nL340: \nL341: ### .NET Tools\nL342: \nL343:   * .NET Core SDK: 8.0.134, 8.0.206, 8.0.319, 8.0.428, 9.0.124, 9.0.205, 9.0.321, 10.0.115, 10.0.204, 10.0.303, 10.0.404, 11.0.100\nL344:   * nbgv 3.10.94+dea9a6c17c\nL345: \nL346: ### Databases\nL347: \nL348:   * sqlite3 3.45.1\nL349: #### PostgreSQL\nL350: \nL351:   * PostgreSQL 16.16\nL352: \nL353:     `User: postgres\nL354:     PostgreSQL service is disabled by default.\nL355:     Use the following command as a part of your job to start the service: 'sudo systemctl start postgresql.service'\nL356:     `\nL357: \nL358: #### MySQL\nL359: \nL360:   * MySQL 8.0.46-0ubuntu0.24.04.5\nL361: \nL362:     `User: root\nL363:     Password: root\nL364:     MySQL service is disabled by default.\nL365:     Use the following command as a part of your job to start the service: 'sudo systemctl start mysql.service'\nL366:     `\nL367: \nL368: ### Cached Tools\nL369: #### Go\nL370: \nL371:   * 1.25.14\nL372:   * 1.26.11\nL373:   * 1.27.4\nL374: \nL375: #### Node.js\nL376: \nL377:   * 22.23.5\nL378:   * 24.22.3\nL379:   * 26.13.1\nL380: \nL381: #### Python\nL382: \nL383:   * 3.11.18\nL384:   * 3.12.16\nL385:   * 3.13.18\nL386:   * 3.14.10\nL387:   * 3.15.2\nL388: \nL389: #### PyPy\nL390: \nL391:   * 3.9.19 [PyPy 7.3.16]\nL392:   * 3.10.16 [PyPy 7.3.19]\nL393:   * 3.11.17 [PyPy 8.0.1]\nL394: \nL395: #### Ruby\nL396: \nL397:   * 3.2.11\nL398:   * 3.3.14\nL399:   * 3.4.13\nL400:   * 4.0.10\nL401: \nL402: ### PowerShell Tools\nL403: \nL404:   * PowerShell 7.6.10\nL405: \nL406: #### PowerShell Modules\nL407: \nL408:   * Az: 15.6.1\nL409:   * Microsoft.Graph: 2.41.2\nL410:   * Pester: 5.9.0\nL411:   * PSScriptAnalyzer: 1.25.0\nL412: ### Web Servers\nL413: \nL414: Name  | Version  | ConfigFile  | ServiceStatus  | ListenPort\nL415: --- | --- | --- | --- | ---\nL416: apache2  | 2.4.58  | /etc/apache2/apache2.conf  | inactive  | 80\nL417: nginx  | 1.24.0  | /etc/nginx/nginx.conf  | inactive  | 80\nL418: ### Android\nL419: Package Name  | Version\nL420: --- | ---\nL421: Android Command Line Tools  | 12.0\nL422: Android SDK Build-tools  | 37.0.0\nL423: 36.0.0 36.1.0\nL424: 35.0.0 35.0.1\nL425: 34.0.0\nL426: Android SDK Platform-Tools  | 37.0.3\nL427: Android SDK Platforms  | android-37.2-beta3 (rev 3)\nL428: android-37.2-beta2 (rev 2)\n"
  }
]
~~~

<!-- foundry-detail-source WwogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAiUmVsZWFzZSB2MS43LjEyIMK3IHJoeXNkL2FjdGlvbmxpbnQgwrcgR2l0SHViIChodHRwczovL2dpdGh1Yi5jb20vcmh5c2QvYWN0aW9ubGludC9yZWxlYXNlcy9sYXRlc3QgOyByZXdyaXR0ZW4gc3VtbWFyeSBvZiBodHRwczovL2dpdGh1Yi5jb20vcmh5c2QvYWN0aW9ubGludC9yZWxlYXNlcy90YWcvdjEuNy4xMilcbu6IgGNpdGXuiIJ0dXJuMTJ2aWV3MO6IgSBbd29yZGxpbTogMjAwXSBDcmF3bGVkOiB0b2RheTsgQ29udGVudCB0eXBlOiB0ZXh0L2h0bWw7IFNvdXJjZTogb3Blbih7XCJyZWZfaWRcIjpcImh0dHBzOi8vZ2l0aHViLmNvbS9yaHlzZC9hY3Rpb25saW50L3JlbGVhc2VzL2xhdGVzdFwiLFwibGluZW5vXCI6bnVsbH0pOyBSZWRpcmVjdGVkIHRvIFVSTDogaHR0cHM6Ly9naXRodWIuY29tL3JoeXNkL2FjdGlvbmxpbnQvcmVsZWFzZXMvdGFnL3YxLjcuMTI7IFRvdGFsIGxpbmVzOiAxNzRcbkwwOiDjgJAw4oCgU2tpcCB0byBjb250ZW5044CRXG5MMTogIyMgTmF2aWdhdGlvbiBNZW51XG5MMjogXG5MMzogICAqIFByb2R1Y3RzXG5MNDogXG5MNTogICAgICogICAgICAgKiDjgJAx4oCgR2l0SHViIFJlcG9zaXRvcnkgaG9zdGluZywgY29kZSByZXZpZXcsIGFuZCBjb2xsYWJvcmF0aW9u44CRXG5MNjogICAgICAgKiDjgJAy4oCgQ29waWxvdCBBSSBjb2RpbmcgYWdlbnQgZm9yIHRhc2tzLCBwcm9qZWN0cywgYW5kIGF1dG9tYXRlZCB3b3Jr44CRXG5MNzogXG5MODogICAgICogQnVpbGQgJiBTaGlwXG5MOTogICAgICAgKiDjgJAz4oCgQWN0aW9ucyBDSS9DRCBhbmQgYXV0b21hdGlvbuOAkVxuTDEwOiAgICAgICAqIOOAkDTigKBDb2RlIFF1YWxpdHkgUXVhbGl0eSBhbmFseXNpcywgZml4ZXMsIGFuZCBlbmZvcmNlbWVudOOAkVxuTDExOiAgICAgICAqIOOAkDXigKBDb2Rlc3BhY2VzIENsb3VkIGRldmVsb3BtZW50IGVudmlyb25tZW50c-OAkVxuTDEyOiAgICAgKiBTZWN1cmVcbkwxMzogICAgICAgKiDjgJA24oCgQ29kZSBTZWN1cml0eSBWdWxuZXJhYmlsaXR5IGRldGVjdGlvbiBhbmQgcmVtZWRpYXRpb27jgJFcbkwxNDogICAgICAgKiDjgJA34oCgU2VjcmV0IFByb3RlY3Rpb24gU2VjcmV0IHNjYW5uaW5nIGFuZCBsZWFrIHByZXZlbnRpb27jgJFcbkwxNTogXG5MMTY6IOOAkDjigKBBbGwgRmVhdHVyZXPjgJFcbkwxNzogXG5MMTg6ICAgKiBEZXZlbG9wZXJzXG5MMTk6IFxuTDIwOiAgICAgKiBMZWFyblxuTDIxOiAgICAgICAqIOOAkDnigKBEb2N1bWVudGF0aW9u4oCgZG9jcy5naXRodWIuY29t44CRXG5MMjI6ICAgICAgICog44CQMTDigKBUcmFpbmluZ-KAoGxlYXJuLmdpdGh1Yi5jb23jgJFcbkwyMzogICAgICAgKiDjgJAxMeKAoENlcnRpZmljYXRpb25z4oCgbGVhcm4uZ2l0aHViLmNvbeOAkVxuTDI0OiBcbkwyNTogICAgICogQnVpbGRcbkwyNjogICAgICAgKiDjgJAxMuKAoEJ1aWxkIHdpdGggQ29waWxvdOOAkVxuTDI3OiAgICAgICAqIOOAkDEz4oCgQ3VzdG9taXplIENvcGlsb3TigKBkb2NzLmdpdGh1Yi5jb23jgJFcbkwyODogICAgICAgKiDjgJAxNOKAoEludGVncmF0aW9uc-OAkVxuTDI5OiAgICAgKiBFeHBsb3JlXG5MMzA6ICAgICAgICog44CQMTXigKBUcmVuZGluZyByZXBvc-OAkVxuTDMxOiAgICAgICAqIOOAkDE24oCgR2l0SHViIFNwb25zb3Jz44CRXG5MMzI6ICAgICAgICog44CQMTfigKBEZXZlbG9wZXIgYXJ0aWNsZXPjgJFcbkwzMzogXG5MMzQ6ICAgICAqICAgICAgICog44CQMTjigKBDaGFuZ2Vsb2cgWW91ciBzb3VyY2UgZm9yIHRoZSBsYXRlc3QgZmVhdHVyZXMsIGltcHJvdmVtZW50cywgYW5kIGZpeGVzIGFjcm9zcyBHaXRIdWIgcHJvZHVjdHMsIGFsbCBpbiBvbmUgcGxhY2Uu4oCgZ2l0aHViLmJsb2fjgJFcbkwzNTogXG5MMzY6ICAgKiBCdXNpbmVzc2VzXG5MMzc6IFxuTDM4OiAgICAgKiBCeSBTdGFnZVxuTDM5OiAgICAgICAqIOOAkDE54oCgRW50ZXJwcmlzZXPjgJFcbkw0MDogICAgICAgKiDjgJAyMOKAoFRlYW3jgJFcbkw0MTogICAgICAgKiDjgJAyMeKAoFN0YXJ0dXBz44CRXG5MNDI6ICAgICAgICog44CQMjLigKBOb25wcm9maXRz44CRXG5MNDM6ICAgICAqIEJ5IEluZHVzdHJ5XG5MNDQ6ICAgICAgICog44CQMjPigKBIZWFsdGhjYXJl44CRXG5MNDU6ICAgICAgICog44CQMjTigKBGaW5hbmNpYWwgc2VydmljZXPjgJFcbkw0NjogICAgICAgKiDjgJAyNeKAoE1hbnVmYWN0dXJpbmfjgJFcbkw0NzogICAgICAgKiDjgJAyNuKAoEdvdmVybm1lbnTjgJFcbkw0ODogICAgICAgKiDjgJAyN-KAoFNlZSBhbGwgaW5kdXN0cmllc-OAkVxuTDQ5OiBcbkw1MDogICAgICogRXZhbHVhdGUgR2l0SHViXG5MNTE6ICAgICAgICog44CQMjjigKBXaHkgR2l0SHVi44CRXG5MNTI6ICAgICAgICog44CQMjnigKBDdXN0b21lciBTdG9yaWVz44CRXG5MNTM6ICAgICAgICog44CQMzDigKBCdXNpbmVzcyBpbnNpZ2h0c-OAkVxuTDU0OiAgICAgICAqIOOAkDMx4oCgVHJ1c3QgQ2VudGVy44CRXG5MNTU6IFxuTDU2OiAgICAgKiBBZGQtb25zXG5MNTc6ICAgICAgICog44CQMzLigKBHaXRIdWIgQWR2YW5jZWQgU2VjdXJpdHkgRW50ZXJwcmlzZS1ncmFkZSBjb2RlIHNlY3VyaXR544CRXG5MNTg6ICAgICAgICog44CQMzPigKBDb3BpbG90IGZvciBidXNpbmVzcyBFbnRlcnByaXNlLWdyYWRlIEFJIGZlYXR1cmVz44CRXG5MNTk6ICAgICAgICog44CQMzTigKBQcmVtaXVtIFN1cHBvcnQgRW50ZXJwcmlzZS1ncmFkZSAyNC83IHN1cHBvcnTjgJFcbkw2MDogICAqIFJlc291cmNlc1xuTDYxOiBcbkw2MjogICAgICogTGVhcm4gJiBDb25uZWN0XG5MNjM6ICAgICAgICog44CQOeKAoERvY3VtZW50YXRpb27igKBkb2NzLmdpdGh1Yi5jb23jgJFcbkw2NDogICAgICAgKiDjgJAzNeKAoFJlc291cmNlIGNlbnRlcuOAkVxuTDY1OiAgICAgICAqIOOAkDM24oCgQmxvZ-KAoGdpdGh1Yi5ibG9n44CRXG5MNjY6ICAgICAgICog44CQMzfigKBFdmVudHMgJiB3ZWJpbmFyc-OAkVxuTDY3OiAgICAgICAqIOOAkDM44oCgQ29tbXVuaXR5IEZvcnVt44CRXG5MNjg6ICAgICAgICog44CQMjnigKBDdXN0b21lciBTdG9yaWVz44CRXG5MNjk6ICAgICAgICog44CQMTTigKBJbnRlZ3JhdGlvbnPjgJFcbkw3MDogXG5MNzE6ICAgICAqIFN1cHBvcnRcbkw3MjogICAgICAgKiDjgJAzOeKAoEN1c3RvbWVyIHN1cHBvcnTigKBoZWxwLmdpdGh1Yi5jb23jgJFcbkw3MzogICAgICAgKiDjgJAxMOKAoFRyYWluaW5n4oCgbGVhcm4uZ2l0aHViLmNvbeOAkVxuTDc0OiAgICAgICAqIOOAkDQw4oCgR2l0SHViIFN0YXR1c-KAoHd3dy5naXRodWJzdGF0dXMuY29t44CRXG5MNzU6IFxuTDc2OiAgICAgKiBDb21wYW55XG5MNzc6ICAgICAgICog44CQNDHigKBBYm91dOOAkVxuTDc4OiAgICAgICAqIOOAkDQy4oCgUGFydG5lcnPjgJFcbkw3OTogICAgICAgKiDjgJAxOOKAoENoYW5nZWxvZ-KAoGdpdGh1Yi5ibG9n44CRXG5MODA6ICAgICAqICAgICAgICog44CQNDPigKBHaXRIdWIgVW5pdmVyc2UgVGhlIGV2ZW50IGZvciBkZXZlbG9wZXJzLCBieSBkZXZlbG9wZXJzIOKAlCB0YWxrcywgd29ya3Nob3BzLCBhbmQgd2hhdOKAmXMgbmV4dCBmb3IgR2l0SHViLuKAoGdpdGh1YnVuaXZlcnNlLmNvbeOAkVxuTDgxOiBcbkw4MjogICAqIOOAkDQ04oCgUHJpY2luZ-OAkVxuTDgzOiBcbkw4NDogU2VhcmNoYC9gXG5MODU6IFxuTDg2OiDjgJA0NeKAoFNpZ24gaW7jgJFcbkw4NzogXG5MODg6IOOAkDQ24oCgU2lnbiB1cOOAkVxuTDg5OiBcbkw5MDogQXBwZWFyYW5jZSBzZXR0aW5nc1xuTDkxOiBcbkw5MjogWW91IHNpZ25lZCBpbiB3aXRoIGFub3RoZXIgdGFiIG9yIHdpbmRvdy4gUmVsb2FkIHRvIHJlZnJlc2ggeW91ciBzZXNzaW9uLiBZb3Ugc2lnbmVkIG91dCBpbiBhbm90aGVyIHRhYiBvciB3aW5kb3cuIFJlbG9hZCB0byByZWZyZXNoIHlvdXIgc2Vzc2lvbi4gWW91IHN3aXRjaGVkIGFjY291bnRzIG9uIGFub3RoZXIgdGFiIG9yIHdpbmRvdy4gUmVsb2FkIHRvIHJlZnJlc2ggeW91ciBzZXNzaW9uLiBEaXNtaXNzIGFsZXJ0XG5MOTM6IFxuTDk0OiAgIDEuIOOAkDQ34oCgcmh5c2TjgJFcbkw5NTogICAyLiDjgJA0OOKAoGFjdGlvbmxpbnTjgJFcbkw5NjogIyMgUmVwb3NpdG9yeSBuYXZpZ2F0aW9uXG5MOTc6IFxuTDk4OiAgICogICAqIOOAkDQ44oCgQ29kZeOAkVxuTDk5OiAgICog44CQNDnigKBJc3N1ZXMgMTU0wqAoMTU0KeOAkVxuTDEwMDogICAqIOOAkDUw4oCgUHVsbCByZXF1ZXN0cyA2N8KgKDY3KeOAkVxuTDEwMTogICAqIOOAkDUx4oCgQWN0aW9uc-OAkVxuTDEwMjogICAqIOOAkDUy4oCgUHJvamVjdHPjgJFcbkwxMDM6ICAgKiDjgJA1M-KAoFNlY3VyaXR5IGFuZCBxdWFsaXR544CRXG5MMTA0OiAgICog44CQNTTigKBJbnNpZ2h0c-OAkVxuTDEwNTogXG5MMTA2OiBNb3JlIGl0ZW1zXG5MMTA3OiBcbkwxMDg6ICMgdjEuNy4xMlxuTDEwOTogXG5MMTEwOiDjgJA1NeKAoExhdGVzdOOAkVxuTDExMTogXG5MMTEyOiBDb21wYXJlXG5MMTEzOiBcbkwxMTQ6ICMgQ2hvb3NlIGEgdGFnIHRvIGNvbXBhcmVcbkwxMTU6IFxuTDExNjogIyMgU29ycnksIHNvbWV0aGluZyB3ZW50IHdyb25nLlxuTDExNzogXG5MMTE4OiBGaWx0ZXJcbkwxMTk6IFxuTDEyMDogTG9hZGluZyBbSW5wdXRdXG5MMTIxOiBcbkwxMjI6ICMjIFNvcnJ5LCBzb21ldGhpbmcgd2VudCB3cm9uZy5cbkwxMjM6IFxuTDEyNDogIyMjIFVoIG9oIVxuTDEyNTogXG5MMTI2OiBUaGVyZSB3YXMgYW4gZXJyb3Igd2hpbGUgbG9hZGluZy4gUGxlYXNlIHJlbG9hZCB0aGlzIHBhZ2UuXG4tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxucnVubmVyLWltYWdlcy9pbWFnZXMvdWJ1bnR1L1VidW50dTI0MDQtUmVhZG1lLm1kIGF0IG1haW4gwrcgYWN0aW9ucy9ydW5uZXItaW1hZ2VzIMK3IEdpdEh1YiAoaHR0cHM6Ly9naXRodWIuY29tL2FjdGlvbnMvcnVubmVyLWltYWdlcy9ibG9iL21haW4vaW1hZ2VzL3VidW50dS9VYnVudHUyNDA0LVJlYWRtZS5tZClcbu6IgGNpdGXuiIJ0dXJuMTJ2aWV3Me6IgSBbd29yZGxpbTogMjAwXSBDcmF3bGVkOiB0b2RheTsgQ29udGVudCB0eXBlOiB0ZXh0L2h0bWw7IFNvdXJjZTogZmluZCh7XCJyZWZfaWRcIjpcImh0dHBzOi8vZ2l0aHViLmNvbS9hY3Rpb25zL3J1bm5lci1pbWFnZXMvYmxvYi9tYWluL2ltYWdlcy91YnVudHUvVWJ1bnR1MjQwNC1SZWFkbWUubWRcIixcInBhdHRlcm5cIjpcIkFXUyBDTElcIn0pOyBUb3RhbCBsaW5lczogNTQxXG5MMjIzOiAjIyMjIEhvbWVicmV3IG5vdGVcbkwyMjQ6IFxuTDIyNTogICAgIGBMb2NhdGlvbjogL2hvbWUvbGludXhicmV3XG5MMjI2OiAgICAgTm90ZTogSG9tZWJyZXcgaXMgcHJlLWluc3RhbGxlZCBvbiBpbWFnZSBidXQgbm90IGFkZGVkIHRvIFBBVEguXG5MMjI3OiAgICAgcnVuIHRoZSBldmFsIFwiJCgvaG9tZS9saW51eGJyZXcvLmxpbnV4YnJldy9iaW4vYnJldyBzaGVsbGVudilcIiBjb21tYW5kXG5MMjI4OiAgICAgdG8gYWNjb21wbGlzaCB0aGlzLlxuTDIyOTogICAgIGBcbkwyMzA6IFxuTDIzMTogIyMjIFByb2plY3QgTWFuYWdlbWVudFxuTDIzMjogXG5MMjMzOiAgICogQW50IDEuMTAuMTRcbkwyMzQ6ICAgKiBHcmFkbGUgOS45LjJcbkwyMzU6ICAgKiBMZXJuYSAxMC4xLjNcbkwyMzY6ICAgKiBNYXZlbiAzLjEwLjJcbkwyMzc6ICMjIyBUb29sc1xuTDIzODogICAqIEFuc2libGUgMi4yMS42XG5MMjM5OiAgICogQXpDb3B5IDEwLjM0LjIgLSBhdmFpbGFibGUgYnkgYGF6Y29weWAgYW5kIGBhemNvcHkxMGAgYWxpYXNlc1xuTDI0MDogICAqIEJhemVsIDkuMy4zXG5MMjQxOiAgICogQmF6ZWxpc2sgMS4yOC4xXG5MMjQyOiAgICogQmljZXAgMC40OS4yXG5MMjQzOiAgICogQnVpbGRhaCAxLjMzLjdcbkwyNDQ6ICAgKiBDTWFrZSAzLjMxLjZcbkwyNDU6ICAgKiBDb2RlUUwgQWN0aW9uIEJ1bmRsZSAyLjI3LjVcbkwyNDY6ICAgKiBEb2NrZXIgQW1hem9uIEVDUiBDcmVkZW50aWFsIEhlbHBlciAwLjEzLjBcbkwyNDc6ICAgKiBEb2NrZXIgQ29tcG9zZSAyLjM4LjJcbkwyNDg6ICAgKiBEb2NrZXItQnVpbGR4IDAuMzkuMVxuTDI0OTogICAqIERvY2tlciBDbGllbnQgMjguMC40XG5MMjUwOiAgICogRG9ja2VyIFNlcnZlciAyOC4wLjRcbkwyNTE6ICAgKiBGYXN0bGFuZSAyLjI0Mi4wXG5MMjUyOiAgICogR2l0IDIuNTYuMVxuTDI1MzogICAqIEdpdCBMRlMgMy44LjFcbkwyNTQ6ICAgKiBHaXQtZnRwIDEuNi4wXG5MMjU1OiAgICogSGF2ZWdlZCAxLjkuMTRcbkwyNTY6ICAgKiBqcSAxLjdcbkwyNTc6ICAgKiBLaW5kIDAuMzMuMFxuTDI1ODogICAqIEt1YmVjdGwgMS4zNy4yXG5MMjU5OiAgICogS3VzdG9taXplIDUuOC4zXG5MMjYwOiAgICogTWVkaWFJbmZvIDI0LjAxXG5MMjYxOiAgICogTWVyY3VyaWFsIDYuNy4yXG5MMjYyOiAgICogTWluaWt1YmUgMS4zOS4wXG5MMjYzOiAgICogbiAxMi4wLjBcbkwyNjQ6ICAgKiBOZXdtYW4gNi4yLjNcbkwyNjU6ICAgKiBudm0gMC40MS4wXG5MMjY2OiAgICogT3BlblNTTCAzLjAuMTMtMHVidW50dTMuMTZcbkwyNjc6ICAgKiBQYWNrZXIgMS4xNi4yXG5MMjY4OiAgICogUGFyY2VsIDIuMTYuNFxuTDI2OTogICAqIFBvZG1hbiA0LjkuM1xuTDI3MDogICAqIFB1bHVtaSAzLjI3Ny4wXG5MMjcxOiAgICogU2tvcGVvIDEuMTMuM1xuTDI3MjogICAqIFNwaGlueCBPcGVuIFNvdXJjZSBTZWFyY2ggU2VydmVyIDIuMi4xMVxuTDI3MzogICAqIHlhbWxsaW50IDEuMzguMFxuTDI3NDogICAqIHlxIDQuNTQuM1xuTDI3NTogICAqIHpzdGQgMS41LjdcbkwyNzY6ICAgKiBOaW5qYSAxLjEzLjJcbkwyNzc6ICMjIyBDTEkgVG9vbHNcbkwyNzg6IFxuTDI3OTogICAqIEFXUyBDTEkgMi40Mi4xXG5MMjgwOiAgICogQVdTIENMSSBTZXNzaW9uIE1hbmFnZXIgUGx1Z2luIDEuMi44OTYuMFxuTDI4MTogICAqIEFXUyBTQU0gQ0xJIDEuMTc0LjBcbkwyODI6ICAgKiBBenVyZSBDTEkgMi45My4wXG5MMjgzOiAgICogQXp1cmUgQ0xJIChhenVyZS1kZXZvcHMpIDEuMC4xMlxuTDI4NDogICAqIEdpdEh1YiBDTEkgMi4xMDUuMFxuTDI4NTogICAqIEdvb2dsZSBDbG91ZCBDTEkgNTk0LjAuMVxuTDI4NjogXG5MMjg3OiAjIyMgSmF2YVxuTDI4ODogXG5MMjg5OiBWZXJzaW9uICB8IEVudmlyb25tZW50IFZhcmlhYmxlXG5MMjkwOiAtLS0gfCAtLS1cbkwyOTE6IDguMC41MTQrMSAgfCBKQVZBX0hPTUVfOF9YNjRcbkwyOTI6IDExLjAuMzMrMSAgfCBKQVZBX0hPTUVfMTFfWDY0XG5MMjkzOiAxNy4wLjIxKzIgKGRlZmF1bHQpICB8IEpBVkFfSE9NRV8xN19YNjRcbkwyOTQ6IDIxLjAuMTMrMiAgfCBKQVZBX0hPTUVfMjFfWDY0XG5MMjk1OiAyNS4wLjUrMiAgfCBKQVZBX0hPTUVfMjVfWDY0XG5MMjk2OiAjIyMgUEhQIFRvb2xzXG5MMjk3OiBcbkwyOTg6ICAgKiBQSFA6IDguMy42XG5MMjk5OiAgICogQ29tcG9zZXIgMi4xMS4yXG5MMzAwOiAgICogUEhQVW5pdCA4LjUuNTdcbkwzMDE6IFxuTDMwMjogICAgIGBCb3RoIFhkZWJ1ZyBhbmQgUENPViBleHRlbnNpb25zIGFyZSBpbnN0YWxsZWQsIGJ1dCBvbmx5IFhkZWJ1ZyBpcyBlbmFibGVkLlxuTDMwMzogICAgIGBcbkwzMDQ6IFxuTDMwNTogIyMjIEhhc2tlbGwgVG9vbHNcbkwzMDY6IFxuTDMwNzogICAqIENhYmFsIDMuMTguMi4wXG5MMzA4OiAgICogR0hDIDkuMTQuMVxuTDMwOTogICAqIEdIQ3VwIDAuMi42LjJcbkwzMTA6ICAgKiBTdGFjayAzLjExLjFcbkwzMTE6IFxuTDMxMjogIyMjIFJ1c3QgVG9vbHNcbkwzMTM6IFxuTDMxNDogICAqIENhcmdvIDEuMTAwLjBcbkwzMTU6ICAgKiBSdXN0IDEuMTAwLjBcbkwzMTY6ICAgKiBSdXN0ZG9jIDEuMTAwLjBcbkwzMTc6ICAgKiBSdXN0dXAgMS4yOS4zXG5MMzE4OiBcbkwzMTk6ICMjIyMgUGFja2FnZXNcbkwzMjA6IFxuTDMyMTogICAqIFJ1c3RmbXQgMS4xMS4wXG5MMzIyOiAjIyMgQnJvd3NlcnMgYW5kIERyaXZlcnNcbkwzMjM6IFxuTDMyNDogICAqIEdvb2dsZSBDaHJvbWUgMTU4LjAuODEyNy4zNlxuTDMyNTogICAqIENocm9tZURyaXZlciAxNTguMC44MTI3LjM2XG5MMzI2OiAgICogQ2hyb21pdW0gMTU4LjAuODEyNy4wXG5MMzI3OiAgICogTWljcm9zb2Z0IEVkZ2UgMTU4LjAuNDM3MC4zM1xuTDMyODogICAqIE1pY3Jvc29mdCBFZGdlIFdlYkRyaXZlciAxNTguMC40MzcwLjMzXG5MMzI5OiAgICogU2VsZW5pdW0gc2VydmVyIDQuNTMuMFxuTDMzMDogICAqIE1vemlsbGEgRmlyZWZveCAxNjAuMC4xXG5MMzMxOiAgICogR2Vja29kcml2ZXIgMC4zNy4xXG5MMzMyOiAjIyMjIEVudmlyb25tZW50IHZhcmlhYmxlc1xuTDMzMzogXG5MMzM0OiBOYW1lICB8IFZhbHVlXG5MMzM1OiAtLS0gfCAtLS1cbkwzMzY6IENIUk9NRVdFQkRSSVZFUiAgfCAvdXNyL2xvY2FsL3NoYXJlL2Nocm9tZWRyaXZlci1saW51eDY0XG5MMzM3OiBFREdFV0VCRFJJVkVSICB8IC91c3IvbG9jYWwvc2hhcmUvZWRnZV9kcml2ZXJcbkwzMzg6IEdFQ0tPV0VCRFJJVkVSICB8IC91c3IvbG9jYWwvc2hhcmUvZ2Vja29fZHJpdmVyXG5MMzM5OiBTRUxFTklVTV9KQVJfUEFUSCAgfCAvdXNyL3NoYXJlL2phdmEvc2VsZW5pdW0tc2VydmVyLmphclxuTDM0MDogXG5MMzQxOiAjIyMgLk5FVCBUb29sc1xuTDM0MjogXG5MMzQzOiAgICogLk5FVCBDb3JlIFNESzogOC4wLjEzNCwgOC4wLjIwNiwgOC4wLjMxOSwgOC4wLjQyOCwgOS4wLjEyNCwgOS4wLjIwNSwgOS4wLjMyMSwgMTAuMC4xMTUsIDEwLjAuMjA0LCAxMC4wLjMwMywgMTAuMC40MDQsIDExLjAuMTAwXG5MMzQ0OiAgICogbmJndiAzLjEwLjk0K2RlYTlhNmMxN2NcbkwzNDU6IFxuTDM0NjogIyMjIERhdGFiYXNlc1xuTDM0NzogXG5MMzQ4OiAgICogc3FsaXRlMyAzLjQ1LjFcbkwzNDk6ICMjIyMgUG9zdGdyZVNRTFxuTDM1MDogXG5MMzUxOiAgICogUG9zdGdyZVNRTCAxNi4xNlxuTDM1MjogXG5MMzUzOiAgICAgYFVzZXI6IHBvc3RncmVzXG5MMzU0OiAgICAgUG9zdGdyZVNRTCBzZXJ2aWNlIGlzIGRpc2FibGVkIGJ5IGRlZmF1bHQuXG5MMzU1OiAgICAgVXNlIHRoZSBmb2xsb3dpbmcgY29tbWFuZCBhcyBhIHBhcnQgb2YgeW91ciBqb2IgdG8gc3RhcnQgdGhlIHNlcnZpY2U6ICdzdWRvIHN5c3RlbWN0bCBzdGFydCBwb3N0Z3Jlc3FsLnNlcnZpY2UnXG5MMzU2OiAgICAgYFxuTDM1NzogXG5MMzU4OiAjIyMjIE15U1FMXG5MMzU5OiBcbkwzNjA6ICAgKiBNeVNRTCA4LjAuNDYtMHVidW50dTAuMjQuMDQuNVxuTDM2MTogXG5MMzYyOiAgICAgYFVzZXI6IHJvb3RcbkwzNjM6ICAgICBQYXNzd29yZDogcm9vdFxuTDM2NDogICAgIE15U1FMIHNlcnZpY2UgaXMgZGlzYWJsZWQgYnkgZGVmYXVsdC5cbkwzNjU6ICAgICBVc2UgdGhlIGZvbGxvd2luZyBjb21tYW5kIGFzIGEgcGFydCBvZiB5b3VyIGpvYiB0byBzdGFydCB0aGUgc2VydmljZTogJ3N1ZG8gc3lzdGVtY3RsIHN0YXJ0IG15c3FsLnNlcnZpY2UnXG5MMzY2OiAgICAgYFxuTDM2NzogXG5MMzY4OiAjIyMgQ2FjaGVkIFRvb2xzXG5MMzY5OiAjIyMjIEdvXG5MMzcwOiBcbkwzNzE6ICAgKiAxLjI1LjE0XG5MMzcyOiAgICogMS4yNi4xMVxuTDM3MzogICAqIDEuMjcuNFxuTDM3NDogXG5MMzc1OiAjIyMjIE5vZGUuanNcbkwzNzY6IFxuTDM3NzogICAqIDIyLjIzLjVcbkwzNzg6ICAgKiAyNC4yMi4zXG5MMzc5OiAgICogMjYuMTMuMVxuTDM4MDogXG5MMzgxOiAjIyMjIFB5dGhvblxuTDM4MjogXG5MMzgzOiAgICogMy4xMS4xOFxuTDM4NDogICAqIDMuMTIuMTZcbkwzODU6ICAgKiAzLjEzLjE4XG5MMzg2OiAgICogMy4xNC4xMFxuTDM4NzogICAqIDMuMTUuMlxuTDM4ODogXG5MMzg5OiAjIyMjIFB5UHlcbkwzOTA6IFxuTDM5MTogICAqIDMuOS4xOSBbUHlQeSA3LjMuMTZdXG5MMzkyOiAgICogMy4xMC4xNiBbUHlQeSA3LjMuMTldXG5MMzkzOiAgICogMy4xMS4xNyBbUHlQeSA4LjAuMV1cbkwzOTQ6IFxuTDM5NTogIyMjIyBSdWJ5XG5MMzk2OiBcbkwzOTc6ICAgKiAzLjIuMTFcbkwzOTg6ICAgKiAzLjMuMTRcbkwzOTk6ICAgKiAzLjQuMTNcbkw0MDA6ICAgKiA0LjAuMTBcbkw0MDE6IFxuTDQwMjogIyMjIFBvd2VyU2hlbGwgVG9vbHNcbkw0MDM6IFxuTDQwNDogICAqIFBvd2VyU2hlbGwgNy42LjEwXG5MNDA1OiBcbkw0MDY6ICMjIyMgUG93ZXJTaGVsbCBNb2R1bGVzXG5MNDA3OiBcbkw0MDg6ICAgKiBBejogMTUuNi4xXG5MNDA5OiAgICogTWljcm9zb2Z0LkdyYXBoOiAyLjQxLjJcbkw0MTA6ICAgKiBQZXN0ZXI6IDUuOS4wXG5MNDExOiAgICogUFNTY3JpcHRBbmFseXplcjogMS4yNS4wXG5MNDEyOiAjIyMgV2ViIFNlcnZlcnNcbkw0MTM6IFxuTDQxNDogTmFtZSAgfCBWZXJzaW9uICB8IENvbmZpZ0ZpbGUgIHwgU2VydmljZVN0YXR1cyAgfCBMaXN0ZW5Qb3J0XG5MNDE1OiAtLS0gfCAtLS0gfCAtLS0gfCAtLS0gfCAtLS1cbkw0MTY6IGFwYWNoZTIgIHwgMi40LjU4ICB8IC9ldGMvYXBhY2hlMi9hcGFjaGUyLmNvbmYgIHwgaW5hY3RpdmUgIHwgODBcbkw0MTc6IG5naW54ICB8IDEuMjQuMCAgfCAvZXRjL25naW54L25naW54LmNvbmYgIHwgaW5hY3RpdmUgIHwgODBcbkw0MTg6ICMjIyBBbmRyb2lkXG5MNDE5OiBQYWNrYWdlIE5hbWUgIHwgVmVyc2lvblxuTDQyMDogLS0tIHwgLS0tXG5MNDIxOiBBbmRyb2lkIENvbW1hbmQgTGluZSBUb29scyAgfCAxMi4wXG5MNDIyOiBBbmRyb2lkIFNESyBCdWlsZC10b29scyAgfCAzNy4wLjBcbkw0MjM6IDM2LjAuMCAzNi4xLjBcbkw0MjQ6IDM1LjAuMCAzNS4wLjFcbkw0MjU6IDM0LjAuMFxuTDQyNjogQW5kcm9pZCBTREsgUGxhdGZvcm0tVG9vbHMgIHwgMzcuMC4zXG5MNDI3OiBBbmRyb2lkIFNESyBQbGF0Zm9ybXMgIHwgYW5kcm9pZC0zNy4yLWJldGEzIChyZXYgMylcbkw0Mjg6IGFuZHJvaWQtMzcuMi1iZXRhMiAocmV2IDIpXG4iCiAgfQpdCg== -->
<!-- foundry-event 0ecd2725f32cd741b08d17a855e8da6f821a16378ef49860dd8f902b11cd8d2e -->

## 工具调用 `exec` · `call_8472bcb457e142159a9df2bd8a6b1484`

- 来源定位：字节 16021855

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const commands = [
  ["隔离构建进度", "for phase in resolve test-install test-deps gate build-install build-deps build; do if test -f \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; then printf '%s\\n' \"$phase\"; tail -n 5 \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; fi; done; rg -n 't\\.skip\\(' packages/skills/tests/distribution/{hidden-contract,vite-mode,collection-mode,runner-archive}.test.mjs"],
  ["安装测试实际入口", "sed -n '418,573p;640,665p' packages/skills/tests/distribution/hidden-contract.test.mjs && sed -n '1,105p' specs/skills/003-skills-release-pipeline/coding-style.md"],
  ["提交与变更范围", "git diff --name-status && git status --short -- .github/workflows packages/skills/package.json packages/skills/tests/distribution/test-release.sh packages/skills/tests/distribution/pipeline-workflow.test.mjs"],
  ["校验工具发行信息", null],
];
(await Promise.allSettled(commands.map(async ([key,cmd])=>{
  const r=cmd ? await tools.exec_command({cmd,max_output_tokens:3500}) : await tools.web__run({
    open:[{ref_id:"https://github.com/rhysd/actionlint/releases/latest"}],
    find:[{ref_id:"https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md",pattern:"AWS CLI"}],
    response_length:"short",
  });
  store(`skills-test-pipeline:${key}`,r);
  return [key,r];
}))).forEach(r=>text(r.status === "fulfilled" ? `${r.value[0]}\n${r.value[1].output ?? JSON.stringify(r.value[1])}` : r));

~~~

<!-- foundry-event f5cae0b61c23d4401886c12734e42a4d5a8fe36fd03028c79042ee34b2775075 -->

## 工具结果 `call_8472bcb457e142159a9df2bd8a6b1484`

- 来源定位：字节 16043740

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:183
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 6cc154b106e6db42bd5f7fc8b0eec9d0ae7c98c64c74162acdca41fb70f9b6bc -->

## 工具调用 `wait` · `call_99d2c1dee5054c69ad8b8cc50895f1be`

- 来源定位：字节 16057514

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:183","yield_time_ms":10000,"max_tokens":10000}
~~~

<!-- foundry-event 9442ebab5c2480ae05817309562d4fde82b5d95a5ff812fa2e6d8120d3ca88e7 -->

## 工具结果 `call_99d2c1dee5054c69ad8b8cc50895f1be`

- 来源定位：字节 16059040

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:183
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event aae28eb1a2db4355d2b271feea8d500d214ddcb27b5eff0cd064d91b4f11a50d -->

## 工具调用 `wait` · `call_ab37b18008f74c0dbd3de186f3117066`

- 来源定位：字节 16067197

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:183","yield_time_ms":10000,"max_tokens":11500}
~~~

<!-- foundry-event 8dc7f9d2926e9879f5a3d8819c7eeb0c8eebb2de4791a13fb6bcb1e4e78bd30f -->

## 工具结果 `call_ab37b18008f74c0dbd3de186f3117066`

- 来源定位：字节 16068722

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:183
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event dd6077a5c588326a2845e1d2f4998071d49d28446eeacf5533d0934a9069f713 -->

## 工具调用 `wait` · `call_14cbc5d4508e4b47a477b39444d2ca34`

- 来源定位：字节 16076860

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:183","yield_time_ms":10000,"max_tokens":10500}
~~~

<!-- foundry-event 9089a335d5969f16c51df9b709f9ff764b06c5104f79330b466d9aba04f49f77 -->

## 工具结果 `call_14cbc5d4508e4b47a477b39444d2ca34`

- 来源定位：字节 16078386

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:183
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event ce6555d3075ba51796cfa9e7e4d8052b9d29acea7b2f38b9bca43c8646d739b0 -->

## 工具调用 `wait` · `call_b36f1084eb6449dea04959a2c6dddf54`

- 来源定位：字节 16086223

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:183","yield_time_ms":10000,"max_tokens":9500}
~~~

<!-- foundry-event 63e199e7cc87505064ff7747e427bac38bee9bba4e6a0e2dccacf639c349a2b4 -->

## 宿主命令执行

- 来源定位：字节 16087748

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -euo pipefail\nrelease_snapshot=\"$(mktemp -d /tmp/foundry-release-workflow.XXXXXX)\"\nprintf '\"'\"'隔离目录 %s\\n'\"'\"' \"$release_snapshot\"\nmkdir \"$release_snapshot/test\" \"$release_snapshot/build\"\ngit ls-files -z -- package.json pnpm-workspace.yaml mise.toml .gitignore .github/workflows packages apps tooling |\n  tar --null --files-from=- -cf \"$release_snapshot/source.tar\"\ntar -xf \"$release_snapshot/source.tar\" -C \"$release_snapshot/test\"\ntar -xf \"$release_snapshot/source.tar\" -C \"$release_snapshot/build\"\nfor release_phase in test build; do\n  cp .github/workflows/skills-pipeline-release.yml \"$release_snapshot/$release_phase/.github/workflows/\"\n  cp packages/skills/tests/distribution/test-release.sh \"$release_snapshot/$release_phase/packages/skills/tests/distribution/\"\ndone\nexport CI=true\ncd \"$release_snapshot/test\"\npnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts >\"$release_snapshot/resolve.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/resolve.log\"; exit 1; }\ntest -s pnpm-lock.yaml\npnpm install --frozen-lockfile --ignore-scripts >\"$release_snapshot/test-install.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/test-install.log\"; exit 1; }\npnpm --filter '\"'\"'@foundry/skills^...'\"'\"' run build >\"$release_snapshot/test-deps.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/test-deps.log\"; exit 1; }\nPATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release >\"$release_snapshot/gate.log\" 2>&1 ||\n  { tail -n 55 \"$release_snapshot/gate.log\"; exit 1; }\nrg '\"'\"'^# (tests|pass|fail|skipped) '\"'\"' \"$release_snapshot/gate.log\"\ncd \"$release_snapshot/build\"\ncp \"$release_snapshot/test/pnpm-lock.yaml\" .\npnpm install --frozen-lockfile --ignore-scripts >\"$release_snapshot/build-install.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/build-install.log\"; exit 1; }\npnpm --filter '\"'\"'@foundry/skills^...'\"'\"' run build >\"$release_snapshot/build-deps.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/build-deps.log\"; exit 1; }\npnpm --filter @foundry/skills run build --mode release >\"$release_snapshot/build.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/build.log\"; exit 1; }\ncmp \"$release_snapshot/test/pnpm-lock.yaml\" pnpm-lock.yaml\njq '\"'\"'{ packageVersion, releaseTimestamp, sha256 }'\"'\"' packages/skills/dist/core/VERSION.JSON\ntest -s packages/skills/dist/core/payload.gz\ntest -s packages/skills/dist/core/install.sh'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event a70e5d7573ff7aa9c3a131c77dae38ef48230c8c783acf04a49caf195b6ba220 -->

## 工具结果 `exec-4c788b0c-f210-4b27-b221-dcb02affc254`

- 来源定位：字节 16087748

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event bdef1854db9de8c299b9c7a8c73804e1d9de66bd4bcb9cf2acf20a86b37d8ed6 -->

## 工具结果 `call_b36f1084eb6449dea04959a2c6dddf54`

- 来源定位：字节 16095996

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 8.3 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "隔离构建进度\nresolve\nScope: all 5 workspace projects\n[WARN] The store at /home/ena/.local/share/pnpm/store/v11 is not used because packages cannot be hard linked from it into this project. Using the store at /tmp/.pnpm-store/v11 instead. Set storeDir to choose the store.\nDone in 12.6s using pnpm v12.16.1\ntest-install\nDownloading @turbo/linux-64@2.11.13: 908.00 kB/27.39 MB\nDownloading @rolldown/binding-linux-x64-gnu@1.3.4: 2.91 MB/9.44 MB\n[WARN] Tarball download average speed 14 KiB/s (size 895 KiB) is below 50 KiB/s: https://registry.npmjs.org/@sqlite.org/sqlite-wasm/-/sqlite-wasm-3.53.0-build1.tgz (GET)\n[WARN] Tarball download average speed 39 KiB/s (size 2737 KiB) is below 50 KiB/s: https://registry.npmjs.org/@oxfmt/binding-linux-x64-gnu/-/binding-linux-x64-gnu-0.35.0.tgz (GET)\nDownloading @rolldown/binding-linux-x64-gnu@1.3.4: 3.03 MB/9.44 MB\npackages/skills/tests/distribution/hidden-contract.test.mjs:353:    t.skip('隔离安装入口需要 jq 和 uv')\n"
  },
  {
    "type": "input_text",
    "text": "安装测试实际入口\nconst archiveAttachment = `references/${'长'.repeat(40)} guide.md`\n\n/**\n * 创建隔离项目和本地 HTTPS 服务，证书信任只传给安装子进程。\n */\nasync function httpsInstallerFixture(t) {\n  /**\n   * 每个版本与失败用例都使用独立项目、用户目录和下载源。\n   */\n  const sandbox = repository(t)\n  /**\n   * 用本机 jq 支持现行入口的版本表解析，固定其调用位置。\n   */\n  const jq = run(sandbox, 'sh', ['-c', 'command -v jq'])\n  assert.equal(jq.status, 0, 'T011 需要本地 jq')\n  prepareInstallerJq(sandbox, jq.stdout.trim())\n  /**\n   * 每组实验只信任该环回 HTTPS 服务的测试证书。\n   */\n  const source = await createHttpsSource(sandbox.root)\n  t.after(source.close)\n  Object.assign(sandbox.env, {\n    CURL_CA_BUNDLE: source.ca,\n    CURL_HOME: sandbox.userHome,\n    NO_PROXY: '127.0.0.1',\n    no_proxy: '127.0.0.1',\n  })\n  return { sandbox, source }\n}\n\n/**\n * 构建两份版本可区分的最小技能包，包括会留下执行结果的同包引擎。\n */\nfunction releaseMembers(name, timestamp = releaseVersions.latest) {\n  return [\n    { name: './VERSION', text: `${JSON.stringify({ packageVersion: '0.1.0', releaseTimestamp: timestamp })}\\n` },\n    { name: `skill/coding/${name}/SKILL.md`, text: name },\n    { name: `skill/coding/${name}/${archiveAttachment}`, text: `${name} 附件` },\n    { name: 'engine/install.sh', text: createEngineInstallScript(['script/speckit-mount.sh']) },\n    { name: 'engine/script/speckit-mount.sh', text: `printf '%s\\\\n' '${name}' > mount-result\\n` },\n  ]\n}\n\n/**\n * 把实际 gzip tar 原始字节提供给 HTTPS 源，并生成同一份字节的版本记录。\n */\nfunction publishArchive({ sandbox, source }, key, version, members, format = 'pax') {\n  /**\n   * 以手写成员描述独立生成归档，可保留重复路径及扩展头。\n   */\n  const description = write(sandbox.root, `${key}.json`, JSON.stringify(members))\n  /**\n   * 对外资源和测试输出都以本次生成的真实归档为准。\n   */\n  const path = `/${key}.tar.gz`\n  /**\n   * 归档位于测试根目录，安装器仍从 HTTPS 实际下载。\n   */\n  const archive = join(sandbox.root, `${key}.tar.gz`)\n  /**\n   * Python 标准库仅用于准备测试归档。\n   */\n  const created = run(sandbox, 'python3', [archiveProbe, 'create', archive, description, format])\n  assert.equal(created.status, 0, created.stderr)\n  /**\n   * 版本表记录归档原字节的 SHA-256 和长度。\n   */\n  const bytes = readFileSync(archive)\n  source.files.set(path, bytes)\n  return {\n    version,\n    url: `${source.url}${path}`,\n    sha256: createHash('sha256').update(bytes).digest('hex'),\n    bytes: bytes.length,\n  }\n}\n\n/**\n * 异步运行绑定到夹具的安装入口，让同进程 HTTPS 服务可响应实际下载。\n */\nfunction installFromHttps({ sandbox, source }, ...args) {\n  /**\n   * 仅在测试副本中替换下载根和解包点，复制和引擎调用沿用实际入口。\n   */\n  const original = readFileSync(installerSource, 'utf8')\n  assert.match(original, /^release_url='[^']+'$/mu)\n  /**\n   * 挂接在项目目录首次写入前的现有解包语句。\n   */\n  const extraction = 'tar -xzf \"$downloaded_content\" -C \"$extract_dir\"'\n  assert.ok(original.includes(extraction), '现有安装入口应保留可识别的隔离解包点')\n  /**\n   * 与正式构建相同的压缩方式生成测试入口。\n   */\n  const script = write(sandbox.root, 'tls-install.sh', minifyShellScript(\n    original\n      .replace(/^release_url='[^']+'$/mu, `release_url='${source.url}'`)\n      .replace(extraction, 'python3 \"$FOUNDRY_T011_ARCHIVE_PROBE\" preflight \"$downloaded_content\" \"$version\" \"$extract_dir\"'),\n  ))\n  return new Promise((resolve, reject) => {\n    execFile('bash', [script, ...args], {\n      cwd: sandbox.project,\n      env: { ...sandbox.env, FOUNDRY_T011_ARCHIVE_PROBE: archiveProbe },\n      encoding: 'utf8',\n      timeout: 15_000,\n    }, (error, stdout, stderr) => {\n      if (error && typeof error.code !== 'number') {\n        reject(error)\n        return\n      }\n      resolve({ status: error?.code ?? 0, stdout, stderr })\n    })\n  })\n}\n\n/**\n * 记录项目中的路径及文件字节，包括已有技能和 Git 排除规则。\n */\nfunction snapshotProject(project) {\n  return new Map(readdirSync(project, { recursive: true, withFileTypes: true }).map((entry) => {\n    /**\n     * 用完整路径读取原字节，以相对路径比较目录结构。\n     */\n    const path = join(entry.parentPath, entry.name)\n    return [relative(project, path), entry.isFile() ? readFileSync(path) : entry.isDirectory()]\n  }))\n}\n\n/**\n * 断言实际下载后在任何项目写入或同包引擎调用之前拒绝该归档。\n */\nasync function expectArchiveRejection(t, members, reason, format) {\n  /**\n   * 既有文件可捕获意外覆盖，独立路径快照同时捕获新文件。\n   */\n  const fixture = await httpsInstallerFixture(t)\n  write(fixture.sandbox.project, '.agents/skills/existing/SKILL.md', '保留原技能\\n')\n  /**\n   * 安装前记录实际项目字节，不依赖归档校验的实现。\n   */\n  const before = snapshotProject(fixture.sandbox.project)\n  fixture.source.files.set('/release.json', Buffer.from(JSON.stringify([\n    publishArchive(fixture, 'invalid', releaseVersions.latest, members, format),\n  ])))\n  /**\n   * 先核对特定错误，再确认失败过程没有改动项目。\n   */\n  const result = await installFromHttps(fixture)\n  assert.equal(result.status, 2, result.stderr)\n  assert.match(result.stderr, reason)\n  assert.deepEqual(snapshotProject(fixture.sandbox.project), before)\n  assert.equal(existsSync(join(fixture.sandbox.project, 'mount-result')), false)\n}\n\ntest('T011 拒绝包内版本不匹配并保持项目原字节', async (t) => {\n  await expectArchiveRejection(t, releaseMembers('mismatch', releaseVersions.previous), /VERSION.*不匹配/u)\ntest('归档 SHA-256 不符时安装入口拒绝写入项目', (t) => {\n  /**\n   * 保留原发布记录，只替换下载服务提供的归档字节。\n   */\n  const sandbox = installerFixture(t, ['current'])\n  if (!sandbox)\n    return\n  /**\n   * 将一个额外字节写进隔离下载源。\n   */\n  const archive = readFileSync(join(sandbox.root, 'content.tar.gz'))\n  write(sandbox.root, 'content.tar.gz', Buffer.concat([archive, Buffer.from([0])]))\n  /**\n   * 记录安装前的项目目录与文件原字节。\n   */\n  const before = snapshotProject(sandbox.project)\n  /**\n   * 实际入口应在解包和安装之前报告摘要不符。\n   */\n  const result = install(sandbox, '--no-mount')\n  assert.equal(result.status, 2, result.stderr)\n  assert.match(result.stderr, /SHA-256 校验失败/u)\n  assert.deepEqual(snapshotProject(sandbox.project), before)\n})\n\ntest('安装入口仅在 --hidden 时隐匿本次复制的技能', (t) => {\n# 仓库代码风格\n\n本文记录仓库各工作区的工程约定、源码惯例和可追溯的手写样本。发布功能的 T001 于 2026-11-25 核对主线技能样本，同日扩展为全仓代码风格扫描。 [全仓扫描](#仓库全量扫描) · [T001 实施记录](implementation/T001.md)\n\n## 按改动位置查阅\n\n| 改动位置                      | 优先查阅                                                                                                                    |\n| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |\n| 主线技能、Vite 插件、共享配置 | [工程约定](#当前工程约定)、[TS 与模块边界](#typescriptjavascript-和共享配置)、[构建插件与脚本模板](#主线构建插件与脚本模板) |\n| 文档站                        | [Nuxt、Vue 和样式](#nuxtvue-和样式)                                                                                         |\n| MCP 服务或 Python 工具        | [Python](#python)                                                                                                           |\n| 安装、开发脚本、CI            | [Bash 与 PowerShell](#bashpowershell-和文件副作用)、[工作流和容器构建](#工作流和容器构建)                                   |\n| 构建和安装验证                | [测试和夹具](#测试和夹具)                                                                                                   |\n\n## 手写风格样本\n\n用户手写分工由原始记录和迁移清单确认。下列源码片段取自迁移提交 `1a72446`，可用 `git show 1a72446:<路径>` 回查。后面的工程约定来自当前仓库。 [手写分工原始记录](../001-skills-distribution/requirements/raw/2026-11-12-track-ownership-and-repository.md) · [迁移清单](../001-skills-distribution/implementation/repository-migration-files.md)\n\n### 配置声明与类型推导\n\n集合配置用一个默认导出描述包名、MCP 标记和技能开关。同一技能的开关留在对应技能对象中。像 `coding` 这样的集合可直接从配置看出哪些技能启用。\n\n```ts\nimport { defineCollectionHandle } from '#utils/define-collection-handle'\n\nexport default defineCollectionHandle({\n  packageName: 'coding',\n  mcp: false,\n  skill: {\n    'business-node-delivery': {\n      enabled: false,\n    },\n    'document-changed-symbols': {\n      enabled: true,\n    },\n  },\n})\n```\n\n样本为 `1a72446:packages/skills/src/coding/collection.config.ts` 第 1–14 行。 [现行 coding 集合](../../../packages/skills/src/coding/collection.config.ts)\n\n配置工厂接受有明确形状约束的对象，使用 `const T` 保留调用方的字面量类型。配置需要默认值时集中在工厂合并，让各集合直接声明自己的差异。\n\n```ts\nexport function defineCollectionHandle<const T extends CollectionOption>(options: T): T {\n  return options\n}\n```\n\n样本为 `1a72446:packages/skills/utils/define-collection-handle.ts` 第 3–5 行。现行 `defineCollectionHandle` 用 `defu` 合并 `plugin` 和 `script` 默认值。 [现行配置工厂](../../../packages/skills/utils/define-collection-handle.ts)\n\n### 模块边界与导入\n\n模块以 ESM 写法组织。纯类型依赖用 `import type`，运行时读取文件的依赖用普通导入。Node 内置模块使用 `node:` 前缀。包内路径使用在 `package.json` 的 `imports` 中声明的别名。\n\n```ts\nimport type { Plugin } from 'vite'\nimport type { CollectionOption } from '#utils/define-collection-handle'\nimport { globSync, readdirSync } from 'node:fs'\nimport { cp } from 'node:fs/promises'\nimport { dirname, join } from 'node:path'\nimport process from 'node:process'\nimport { pathToFileURL } from 'node:url'\n```\n\n样本为 `1a72446:packages/skills/build/plugins/vite-plugin-skill.plugin.ts` 第 1–7 行。Vite 入口通过 `#build` 引入并组装插件。 [现行包内导入映射](../../../packages/skills/package.json) · [现行 Vite 入口](../../../packages/skills/vite.config.ts)\n\n### 插件职责与生命周期\n\n配置层负责组装具名插件。现行插件工厂示例用 `Plugin` 返回类型声明接口，通过 `name` 和 `apply` 声明生效场景。将需要参与产物生成的逻辑放在 `generateBundle`，磁盘复制放在 `writeBundle`。历史技能插件在 `generateBundle` 清理虚拟入口的占位产物，再于 `writeBundle` 处理技能复制。插件组织形式按用户已确认的约定和现有加载协议选择。 [现行技能插件](../../../packages/skills/build/core/vite-plugin-skill/index.ts) · [用户确认的写法](#用户已确认的写法)\n\n下面是现行入口插件的单一职责示例。读取安装模板、压缩并交付一个已知路径的资产。\n\n```ts\nexport default function vitePluginCurl(): Plugin {\n  return {\n    name: 'vite-plugin-curl',\n    apply: 'build',\n\n    async generateBundle() {\n      const source = await readFile(new URL(import.meta.resolve('#install.source.sh')), 'utf8')\n      this.emitFile({ type: 'asset', fileName: 'curl/install.sh', source: minifyShellScript(source) })\n    },\n  }\n}\n```\n\n样本为 `1bcc1bd:packages/skills/build/plugins/vite-plugin-curl/index.ts` 第 5–15 行的 `vitePluginCurl`。中文 JSDoc 覆盖以现行工程约定为准。\n\n### 文件扫描、筛选与写出\n\n扫描时先识别目录，再转换成后续需要的名字和路径，并显式排序。`availableSkills` 表示具备正文的来源目录。`enabledSkills` 表示配置中打开的技能。最终 `selectedSkills` 将两者合并为交付清单，分别记录 `source` 和 `target`。\n\n```ts\nconst sourceDir = join(process.cwd(), 'src')\nconst entity = readdirSync(sourceDir, { withFileTypes: true })\n  .filter(entry => !entry.isSymbolicLink())\n  .filter(entry => entry.isDirectory())\n  .map(entry => ({ name: entry.name, path: join(sourceDir, entry.name) }))\n  .sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0)\n\nconst availableSkills = new Set(globSync('*/*/SKILL.md', { cwd: sourceDir })\n  .map(file => dirname(join(sourceDir, file))),\n)\n```\n"
  },
  {
    "type": "input_text",
    "text": "提交与变更范围\nM\t.github/workflows/skills-deploy-release.yml\nM\t.github/workflows/skills-job-build.yml\nM\t.github/workflows/skills-job-prepare-release.yml\nM\t.github/workflows/skills-job-test.yml\nM\t.github/workflows/skills-job-upload.yml\nM\t\".specify/memory/conversation-recording/records/2026-12-01/\\345\\233\\236\\351\\241\\276\\345\\201\\217\\347\\246\\273\\345\\216\\237\\344\\273\\273\\345\\212\\241\\347\\232\\204\\350\\256\\276\\350\\256\\241\\346\\224\\271\\345\\212\\250/record.md\"\nM\tpackages/skills/package.json\nM\tpackages/skills/tests/distribution/pipeline-workflow.test.mjs\nM  .github/workflows/skills-deploy-common.yml\nD  .github/workflows/skills-deploy-prod.yml.example\n M .github/workflows/skills-deploy-release.yml\n M .github/workflows/skills-job-build.yml\nMM .github/workflows/skills-job-prepare-release.yml\n M .github/workflows/skills-job-test.yml\nMM .github/workflows/skills-job-upload.yml\nMM packages/skills/package.json\nMM packages/skills/tests/distribution/pipeline-workflow.test.mjs\n?? .github/workflows/skills-pipeline-release.yml\n?? packages/skills/tests/distribution/test-release.sh\n"
  },
  {
    "type": "input_text",
    "text": "校验工具发行信息\n\"Release v1.7.12 · rhysd/actionlint · GitHub (https://github.com/rhysd/actionlint/releases/latest ; rewritten summary of https://github.com/rhysd/actionlint/releases/tag/v1.7.12)\\nciteturn12view0 [wordlim: 200] Crawled: today; Content type: text/html; Source: open({\\\"ref_id\\\":\\\"https://github.com/rhysd/actionlint/releases/latest\\\",\\\"lineno\\\":null}); Redirected to URL: https://github.com/rhysd/actionlint/releases/tag/v1.7.12; Total lines: 174\\nL0: 【0†Skip to content】\\nL1: ## Navigation Menu\\nL2: \\nL3:   * Products\\nL4: \\nL5:     *       * 【1†GitHub Repository hosting, code review, and collaboration】\\nL6:       * 【2†Copilot AI coding agent for tasks, projects, and automated work】\\nL7: \\nL8:     * Build & Ship\\nL9:       * 【3†Actions CI/CD and automation】\\nL10:       * 【4†Code Quality Quality analysis, fixes, and enforcement】\\nL11:       * 【5†Codespaces Cloud development environments】\\nL12:     * Secure\\nL13:       * 【6†Code Security Vulnerability detection and remediation】\\nL14:       * 【7†Secret Protection Secret scanning and leak prevention】\\nL15: \\nL16: 【8†All Features】\\nL17: \\nL18:   * Developers\\nL19: \\nL20:     * Learn\\nL21:       * 【9†Documentation†docs.github.com】\\nL22:       * 【10†Training†learn.github.com】\\nL23:       * 【11†Certifications†learn.github.com】\\nL24: \\nL25:     * Build\\nL26:       * 【12†Build with Copilot】\\nL27:       * 【13†Customize Copilot†docs.github.com】\\nL28:       * 【14†Integrations】\\nL29:     * Explore\\nL30:       * 【15†Trending repos】\\nL31:       * 【16†GitHub Sponsors】\\nL32:       * 【17†Developer articles】\\nL33: \\nL34:     *       * 【18†Changelog Your source for the latest features, improvements, and fixes across GitHub products, all in one place.†github.blog】\\nL35: \\nL36:   * Businesses\\nL37: \\nL38:     * By Stage\\nL39:       * 【19†Enterprises】\\nL40:       * 【20†Team】\\nL41:       * 【21†Startups】\\nL42:       * 【22†Nonprofits】\\nL43:     * By Industry\\nL44:       * 【23†Healthcare】\\nL45:       * 【24†Financial services】\\nL46:       * 【25†Manufacturing】\\nL47:       * 【26†Government】\\nL48:       * 【27†See all industries】\\nL49: \\nL50:     * Evaluate GitHub\\nL51:       * 【28†Why GitHub】\\nL52:       * 【29†Customer Stories】\\nL53:       * 【30†Business insights】\\nL54:       * 【31†Trust Center】\\nL55: \\nL56:     * Add-ons\\nL57:       * 【32†GitHub Advanced Security Enterprise-grade code security】\\nL58:       * 【33†Copilot for business Enterprise-grade AI features】\\nL59:       * 【34†Premium Support Enterprise-grade 24/7 support】\\nL60:   * Resources\\nL61: \\nL62:     * Learn & Connect\\nL63:       * 【9†Documentation†docs.github.com】\\nL64:       * 【35†Resource center】\\nL65:       * 【36†Blog†github.blog】\\nL66:       * 【37†Events & webinars】\\nL67:       * 【38†Community Forum】\\nL68:       * 【29†Customer Stories】\\nL69:       * 【14†Integrations】\\nL70: \\nL71:     * Support\\nL72:       * 【39†Customer support†help.github.com】\\nL73:       * 【10†Training†learn.github.com】\\nL74:       * 【40†GitHub Status†www.githubstatus.com】\\nL75: \\nL76:     * Company\\nL77:       * 【41†About】\\nL78:       * 【42†Partners】\\nL79:       * 【18†Changelog†github.blog】\\nL80:     *       * 【43†GitHub Universe The event for developers, by developers &#8212; talks, workshops, and what’s next for GitHub.†githubuniverse.com】\\nL81: \\nL82:   * 【44†Pricing】\\nL83: \\nL84: Search`/`\\nL85: \\nL86: 【45†Sign in】\\nL87: \\nL88: 【46†Sign up】\\nL89: \\nL90: Appearance settings\\nL91: \\nL92: You signed in with another tab or window. Reload to refresh your session. You signed out in another tab or window. Reload to refresh your session. You switched accounts on another tab or window. Reload to refresh your session. Dismiss alert\\nL93: \\nL94:   1. 【47†rhysd】\\nL95:   2. 【48†actionlint】\\nL96: ## Repository navigation\\nL97: \\nL98:   *   * 【48†Code】\\nL99:   * 【49†Issues 154 (154)】\\nL100:   * 【50†Pull requests 67 (67)】\\nL101:   * 【51†Actions】\\nL102:   * 【52†Projects】\\nL103:   * 【53†Security and quality】\\nL104:   * 【54†Insights】\\nL105: \\nL106: More items\\nL107: \\nL108: # v1.7.12\\nL109: \\nL110: 【55†Latest】\\nL111: \\nL112: Compare\\nL113: \\nL114: # Choose a tag to compare\\nL115: \\nL116: ## Sorry, something went wrong.\\nL117: \\nL118: Filter\\nL119: \\nL120: Loading [Input]\\nL121: \\nL122: ## Sorry, something went wrong.\\nL123: \\nL124: ### Uh oh!\\nL125: \\nL126: There was an error while loading. Please reload this page.\\n--------------------------------------------------------------------------------\\nrunner-images/images/ubuntu/Ubuntu2404-Readme.md at main · actions/runner-images · GitHub (https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md)\\nciteturn12view1 [wordlim: 200] Crawled: today; Content type: text/html; Source: find({\\\"ref_id\\\":\\\"https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md\\\",\\\"pattern\\\":\\\"AWS CLI\\\"}); Total lines: 541\\nL223: #### Homebrew note\\nL224: \\nL225:     `Location: /home/linuxbrew\\nL226:     Note: Homebrew is pre-installed on image but not added to PATH.\\nL227:     run the eval \\\"$(/home/linuxbrew/.linuxbrew/bin/brew shellenv)\\\" command\\nL228:     to accomplish this.\\nL229:     `\\nL230: \\nL231: ### Project Management\\nL232: \\nL233:   * Ant 1.10.14\\nL234:   * Gradle 9.9.2\\nL235:   * Lerna 10.1.3\\nL236:   * Maven 3.10.2\\nL237: ### Tools\\nL238:   * Ansible 2.21.6\\nL239:   * AzCopy 10.34.2 - available by `azcopy` and `azcopy10` aliases\\nL240:   * Bazel 9.3.3\\nL241:   * Bazelisk 1.28.1\\nL242:   * Bicep 0.49.2\\nL243:   * Buildah 1.33.7\\nL244:   * CMake 3.31.6\\nL245:   * CodeQL Action Bundle 2.27.5\\nL246:   * Docker Amazon ECR Credential Helper 0.13.0\\nL247:   * Docker Compose 2.38.2\\nL248:   * Docker-Buildx 0.39.1\\nL249:   * Docker Client 28.0.4\\nL250:   * Docker Server 28.0.4\\nL251:   * Fastlane 2.242.0\\nL252:   * Git 2.56.1\\nL253:   * Git LFS 3.8.1\\nL254:   * Git-ftp 1.6.0\\nL255:   * Haveged 1.9.14\\nL256:   * jq 1.7\\nL257:   * Kind 0.33.0\\nL258:   * Kubectl 1.37.2\\nL259:   * Kustomize 5.8.3\\nL260:   * MediaInfo 24.01\\nL261:   * Mercurial 6.7.2\\nL262:   * Minikube 1.39.0\\nL263:   * n 12.0.0\\nL264:   * Newman 6.2.3\\nL265:   * nvm 0.41.0\\nL266:   * OpenSSL 3.0.13-0ubuntu3.16\\nL267:   * Packer 1.16.2\\nL268:   * Parcel 2.16.4\\nL269:   * Podman 4.9.3\\nL270:   * Pulumi 3.277.0\\nL271:   * Skopeo 1.13.3\\nL272:   * Sphinx Open Source Search Server 2.2.11\\nL273:   * yamllint 1.38.0\\nL274:   * yq 4.54.3\\nL275:   * zstd 1.5.7\\nL276:   * Ninja 1.13.2\\nL277: ### CLI Tools\\nL278: \\nL279:   * AWS CLI 2.42.1\\nL280:   * AWS CLI Session Manager Plugin 1.2.896.0\\nL281:   * AWS SAM CLI 1.174.0\\nL282:   * Azure CLI 2.93.0\\nL283:   * Azure CLI (azure-devops) 1.0.12\\nL284:   * GitHub CLI 2.105.0\\nL285:   * Google Cloud CLI 594.0.1\\nL286: \\nL287: ### Java\\nL288: \\nL289: Version  | Environment Variable\\nL290: --- | ---\\nL291: 8.0.514+1  | JAVA_HOME_8_X64\\nL292: 11.0.33+1  | JAVA_HOME_11_X64\\nL293: 17.0.21+2 (default)  | JAVA_HOME_17_X64\\nL294: 21.0.13+2  | JAVA_HOME_21_X64\\nL295: 25.0.5+2  | JAVA_HOME_25_X64\\nL296: ### PHP Tools\\nL297: \\nL298:   * PHP: 8.3.6\\nL299:   * Composer 2.11.2\\nL300:   * PHPUnit 8.5.57\\nL301: \\nL302:     `Both Xdebug and PCOV extensions are installed, but only Xdebug is enabled.\\nL303:     `\\nL304: \\nL305: ### Haskell Tools\\nL306: \\nL307:   * Cabal 3.18.2.0\\nL308:   * GHC 9.14.1\\nL309:   * GHCup 0.2.6.2\\nL310:   * Stack 3.11.1\\nL311: \\nL312: ### Rust Tools\\nL313: \\nL314:   * Cargo 1.100.0\\nL315:   * Rust 1.100.0\\nL316:   * Rustdoc 1.100.0\\nL317:   * Rustup 1.29.3\\nL318: \\nL319: #### Packages\\nL320: \\nL321:   * Rustfmt 1.11.0\\nL322: ### Browsers and Drivers\\nL323: \\nL324:   * Google Chrome 158.0.8127.36\\nL325:   * ChromeDriver 158.0.8127.36\\nL326:   * Chromium 158.0.8127.0\\nL327:   * Microsoft Edge 158.0.4370.33\\nL328:   * Microsoft Edge WebDriver 158.0.4370.33\\nL329:   * Selenium server 4.53.0\\nL330:   * Mozilla Firefox 160.0.1\\nL331:   * Geckodriver 0.37.1\\nL332: #### Environment variables\\nL333: \\nL334: Name  | Value\\nL335: --- | ---\\nL336: CHROMEWEBDRIVER  | /usr/local/share/chromedriver-linux64\\nL337: EDGEWEBDRIVER  | /usr/local/share/edge_driver\\nL338: GECKOWEBDRIVER  | /usr/local/share/gecko_driver\\nL339: SELENIUM_JAR_PATH  | /usr/share/java/selenium-server.jar\\nL340: \\nL341: ### .NET Tools\\nL342: \\nL343:   * .NET Core SDK: 8.0.134, 8.0.206, 8.0.319, 8.0.428, 9.0.124, 9.0.205, 9.0.321, 10.0.115, 10.0.204, 10.0.303, 10.0.404, 11.0.100\\nL344:   * nbgv 3.10.94+dea9a6c17c\\nL345: \\nL346: ### Databases\\nL347: \\nL348:   * sqlite3 3.45.1\\nL349: #### PostgreSQL\\nL350: \\nL351:   * PostgreSQL 16.16\\nL352: \\nL353:     `User: postgres\\nL354:     PostgreSQL service is disabled by default.\\nL355:     Use the following command as a part of your job to start the service: 'sudo systemctl start postgresql.service'\\nL356:     `\\nL357: \\nL358: #### MySQL\\nL359: \\nL360:   * MySQL 8.0.46-0ubuntu0.24.04.5\\nL361: \\nL362:     `User: root\\nL363:     Password: root\\nL364:     MySQL service is disabled by default.\\nL365:     Use the following command as a part of your job to start the service: 'sudo systemctl start mysql.service'\\nL366:     `\\nL367: \\nL368: ### Cached Tools\\nL369: #### Go\\nL370: \\nL371:   * 1.25.14\\nL372:   * 1.26.11\\nL373:   * 1.27.4\\nL374: \\nL375: #### Node.js\\nL376: \\nL377:   * 22.23.5\\nL378:   * 24.22.3\\nL379:   * 26.13.1\\nL380: \\nL381: #### Python\\nL382: \\nL383:   * 3.11.18\\nL384:   * 3.12.16\\nL385:   * 3.13.18\\nL386:   * 3.14.10\\nL387:   * 3.15.2\\nL388: \\nL389: #### PyPy\\nL390: \\nL391:   * 3.9.19 [PyPy 7.3.16]\\nL392:   * 3.10.16 [PyPy 7.3.19]\\nL393:   * 3.11.17 [PyPy 8.0.1]\\nL394: \\nL395: #### Ruby\\nL396: \\nL397:   * 3.2.11\\nL398:   * 3.3.14\\nL399:   * 3.4.13\\nL400:   * 4.0.10\\nL401: \\nL402: ### PowerShell Tools\\nL403: \\nL404:   * PowerShell 7.6.10\\nL405: \\nL406: #### PowerShell Modules\\nL407: \\nL408:   * Az: 15.6.1\\nL409:   * Microsoft.Graph: 2.41.2\\nL410:   * Pester: 5.9.0\\nL411:   * PSScriptAnalyzer: 1.25.0\\nL412: ### Web Servers\\nL413: \\nL414: Name  | Version  | ConfigFile  | ServiceStatus  | ListenPort\\nL415: --- | --- | --- | --- | ---\\nL416: apache2  | 2.4.58  | /etc/apache2/apache2.conf  | inactive  | 80\\nL417: nginx  | 1.24.0  | /etc/nginx/nginx.conf  | inactive  | 80\\nL418: ### Android\\nL419: Package Name  | Version\\nL420: --- | ---\\nL421: Android Command Line Tools  | 12.0\\nL422: Android SDK Build-tools  | 37.0.0\\nL423: 36.0.0 36.1.0\\nL424: 35.0.0 35.0.1\\nL425: 34.0.0\\nL426: Android SDK Platform-Tools  | 37.0.3\\nL427: Android SDK Platforms  | android-37.2-beta3 (rev 3)\\nL428: android-37.2-beta2 (rev 2)\\n\""
  }
]
~~~

<!-- foundry-detail-source WwogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAiU2NyaXB0IGNvbXBsZXRlZFxuV2FsbCB0aW1lIDguMyBzZWNvbmRzXG5PdXRwdXQ6XG4iCiAgfSwKICB7CiAgICAidHlwZSI6ICJpbnB1dF90ZXh0IiwKICAgICJ0ZXh0IjogIumalOemu-aehOW7uui_m-W6plxucmVzb2x2ZVxuU2NvcGU6IGFsbCA1IHdvcmtzcGFjZSBwcm9qZWN0c1xuW1dBUk5dIFRoZSBzdG9yZSBhdCAvaG9tZS9lbmEvLmxvY2FsL3NoYXJlL3BucG0vc3RvcmUvdjExIGlzIG5vdCB1c2VkIGJlY2F1c2UgcGFja2FnZXMgY2Fubm90IGJlIGhhcmQgbGlua2VkIGZyb20gaXQgaW50byB0aGlzIHByb2plY3QuIFVzaW5nIHRoZSBzdG9yZSBhdCAvdG1wLy5wbnBtLXN0b3JlL3YxMSBpbnN0ZWFkLiBTZXQgc3RvcmVEaXIgdG8gY2hvb3NlIHRoZSBzdG9yZS5cbkRvbmUgaW4gMTIuNnMgdXNpbmcgcG5wbSB2MTIuMTYuMVxudGVzdC1pbnN0YWxsXG5Eb3dubG9hZGluZyBAdHVyYm8vbGludXgtNjRAMi4xMS4xMzogOTA4LjAwIGtCLzI3LjM5IE1CXG5Eb3dubG9hZGluZyBAcm9sbGRvd24vYmluZGluZy1saW51eC14NjQtZ251QDEuMy40OiAyLjkxIE1CLzkuNDQgTUJcbltXQVJOXSBUYXJiYWxsIGRvd25sb2FkIGF2ZXJhZ2Ugc3BlZWQgMTQgS2lCL3MgKHNpemUgODk1IEtpQikgaXMgYmVsb3cgNTAgS2lCL3M6IGh0dHBzOi8vcmVnaXN0cnkubnBtanMub3JnL0BzcWxpdGUub3JnL3NxbGl0ZS13YXNtLy0vc3FsaXRlLXdhc20tMy41My4wLWJ1aWxkMS50Z3ogKEdFVClcbltXQVJOXSBUYXJiYWxsIGRvd25sb2FkIGF2ZXJhZ2Ugc3BlZWQgMzkgS2lCL3MgKHNpemUgMjczNyBLaUIpIGlzIGJlbG93IDUwIEtpQi9zOiBodHRwczovL3JlZ2lzdHJ5Lm5wbWpzLm9yZy9Ab3hmbXQvYmluZGluZy1saW51eC14NjQtZ251Ly0vYmluZGluZy1saW51eC14NjQtZ251LTAuMzUuMC50Z3ogKEdFVClcbkRvd25sb2FkaW5nIEByb2xsZG93bi9iaW5kaW5nLWxpbnV4LXg2NC1nbnVAMS4zLjQ6IDMuMDMgTUIvOS40NCBNQlxucGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9oaWRkZW4tY29udHJhY3QudGVzdC5tanM6MzUzOiAgICB0LnNraXAoJ-malOemu-WuieijheWFpeWPo-mcgOimgSBqcSDlkowgdXYnKVxuIgogIH0sCiAgewogICAgInR5cGUiOiAiaW5wdXRfdGV4dCIsCiAgICAidGV4dCI6ICLlronoo4XmtYvor5Xlrp7pmYXlhaXlj6NcbmNvbnN0IGFyY2hpdmVBdHRhY2htZW50ID0gYHJlZmVyZW5jZXMvJHsn6ZW_Jy5yZXBlYXQoNDApfSBndWlkZS5tZGBcblxuLyoqXG4gKiDliJvlu7rpmpTnprvpobnnm67lkozmnKzlnLAgSFRUUFMg5pyN5Yqh77yM6K-B5Lmm5L-h5Lu75Y-q5Lyg57uZ5a6J6KOF5a2Q6L-b56iL44CCXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGh0dHBzSW5zdGFsbGVyRml4dHVyZSh0KSB7XG4gIC8qKlxuICAgKiDmr4_kuKrniYjmnKzkuI7lpLHotKXnlKjkvovpg73kvb_nlKjni6znq4vpobnnm67jgIHnlKjmiLfnm67lvZXlkozkuIvovb3mupDjgIJcbiAgICovXG4gIGNvbnN0IHNhbmRib3ggPSByZXBvc2l0b3J5KHQpXG4gIC8qKlxuICAgKiDnlKjmnKzmnLoganEg5pSv5oyB546w6KGM5YWl5Y-j55qE54mI5pys6KGo6Kej5p6Q77yM5Zu65a6a5YW26LCD55So5L2N572u44CCXG4gICAqL1xuICBjb25zdCBqcSA9IHJ1bihzYW5kYm94LCAnc2gnLCBbJy1jJywgJ2NvbW1hbmQgLXYganEnXSlcbiAgYXNzZXJ0LmVxdWFsKGpxLnN0YXR1cywgMCwgJ1QwMTEg6ZyA6KaB5pys5ZywIGpxJylcbiAgcHJlcGFyZUluc3RhbGxlckpxKHNhbmRib3gsIGpxLnN0ZG91dC50cmltKCkpXG4gIC8qKlxuICAgKiDmr4_nu4Tlrp7pqozlj6rkv6Hku7vor6Xnjq_lm54gSFRUUFMg5pyN5Yqh55qE5rWL6K-V6K-B5Lmm44CCXG4gICAqL1xuICBjb25zdCBzb3VyY2UgPSBhd2FpdCBjcmVhdGVIdHRwc1NvdXJjZShzYW5kYm94LnJvb3QpXG4gIHQuYWZ0ZXIoc291cmNlLmNsb3NlKVxuICBPYmplY3QuYXNzaWduKHNhbmRib3guZW52LCB7XG4gICAgQ1VSTF9DQV9CVU5ETEU6IHNvdXJjZS5jYSxcbiAgICBDVVJMX0hPTUU6IHNhbmRib3gudXNlckhvbWUsXG4gICAgTk9fUFJPWFk6ICcxMjcuMC4wLjEnLFxuICAgIG5vX3Byb3h5OiAnMTI3LjAuMC4xJyxcbiAgfSlcbiAgcmV0dXJuIHsgc2FuZGJveCwgc291cmNlIH1cbn1cblxuLyoqXG4gKiDmnoTlu7rkuKTku73niYjmnKzlj6_ljLrliIbnmoTmnIDlsI_mioDog73ljIXvvIzljIXmi6zkvJrnlZnkuIvmiafooYznu5PmnpznmoTlkIzljIXlvJXmk47jgIJcbiAqL1xuZnVuY3Rpb24gcmVsZWFzZU1lbWJlcnMobmFtZSwgdGltZXN0YW1wID0gcmVsZWFzZVZlcnNpb25zLmxhdGVzdCkge1xuICByZXR1cm4gW1xuICAgIHsgbmFtZTogJy4vVkVSU0lPTicsIHRleHQ6IGAke0pTT04uc3RyaW5naWZ5KHsgcGFja2FnZVZlcnNpb246ICcwLjEuMCcsIHJlbGVhc2VUaW1lc3RhbXA6IHRpbWVzdGFtcCB9KX1cXG5gIH0sXG4gICAgeyBuYW1lOiBgc2tpbGwvY29kaW5nLyR7bmFtZX0vU0tJTEwubWRgLCB0ZXh0OiBuYW1lIH0sXG4gICAgeyBuYW1lOiBgc2tpbGwvY29kaW5nLyR7bmFtZX0vJHthcmNoaXZlQXR0YWNobWVudH1gLCB0ZXh0OiBgJHtuYW1lfSDpmYTku7ZgIH0sXG4gICAgeyBuYW1lOiAnZW5naW5lL2luc3RhbGwuc2gnLCB0ZXh0OiBjcmVhdGVFbmdpbmVJbnN0YWxsU2NyaXB0KFsnc2NyaXB0L3NwZWNraXQtbW91bnQuc2gnXSkgfSxcbiAgICB7IG5hbWU6ICdlbmdpbmUvc2NyaXB0L3NwZWNraXQtbW91bnQuc2gnLCB0ZXh0OiBgcHJpbnRmICclc1xcXFxuJyAnJHtuYW1lfScgPiBtb3VudC1yZXN1bHRcXG5gIH0sXG4gIF1cbn1cblxuLyoqXG4gKiDmiorlrp7pmYUgZ3ppcCB0YXIg5Y6f5aeL5a2X6IqC5o-Q5L6b57uZIEhUVFBTIOa6kO-8jOW5tueUn-aIkOWQjOS4gOS7veWtl-iKgueahOeJiOacrOiusOW9leOAglxuICovXG5mdW5jdGlvbiBwdWJsaXNoQXJjaGl2ZSh7IHNhbmRib3gsIHNvdXJjZSB9LCBrZXksIHZlcnNpb24sIG1lbWJlcnMsIGZvcm1hdCA9ICdwYXgnKSB7XG4gIC8qKlxuICAgKiDku6XmiYvlhpnmiJDlkZjmj4_ov7Dni6znq4vnlJ_miJDlvZLmoaPvvIzlj6_kv53nlZnph43lpI3ot6_lvoTlj4rmianlsZXlpLTjgIJcbiAgICovXG4gIGNvbnN0IGRlc2NyaXB0aW9uID0gd3JpdGUoc2FuZGJveC5yb290LCBgJHtrZXl9Lmpzb25gLCBKU09OLnN0cmluZ2lmeShtZW1iZXJzKSlcbiAgLyoqXG4gICAqIOWvueWklui1hOa6kOWSjOa1i-ivlei-k-WHuumDveS7peacrOasoeeUn-aIkOeahOecn-WunuW9kuaho-S4uuWHhuOAglxuICAgKi9cbiAgY29uc3QgcGF0aCA9IGAvJHtrZXl9LnRhci5nemBcbiAgLyoqXG4gICAqIOW9kuaho-S9jeS6jua1i-ivleagueebruW9le-8jOWuieijheWZqOS7jeS7jiBIVFRQUyDlrp7pmYXkuIvovb3jgIJcbiAgICovXG4gIGNvbnN0IGFyY2hpdmUgPSBqb2luKHNhbmRib3gucm9vdCwgYCR7a2V5fS50YXIuZ3pgKVxuICAvKipcbiAgICogUHl0aG9uIOagh-WHhuW6k-S7heeUqOS6juWHhuWkh-a1i-ivleW9kuaho-OAglxuICAgKi9cbiAgY29uc3QgY3JlYXRlZCA9IHJ1bihzYW5kYm94LCAncHl0aG9uMycsIFthcmNoaXZlUHJvYmUsICdjcmVhdGUnLCBhcmNoaXZlLCBkZXNjcmlwdGlvbiwgZm9ybWF0XSlcbiAgYXNzZXJ0LmVxdWFsKGNyZWF0ZWQuc3RhdHVzLCAwLCBjcmVhdGVkLnN0ZGVycilcbiAgLyoqXG4gICAqIOeJiOacrOihqOiusOW9leW9kuaho-WOn-Wtl-iKgueahCBTSEEtMjU2IOWSjOmVv-W6puOAglxuICAgKi9cbiAgY29uc3QgYnl0ZXMgPSByZWFkRmlsZVN5bmMoYXJjaGl2ZSlcbiAgc291cmNlLmZpbGVzLnNldChwYXRoLCBieXRlcylcbiAgcmV0dXJuIHtcbiAgICB2ZXJzaW9uLFxuICAgIHVybDogYCR7c291cmNlLnVybH0ke3BhdGh9YCxcbiAgICBzaGEyNTY6IGNyZWF0ZUhhc2goJ3NoYTI1NicpLnVwZGF0ZShieXRlcykuZGlnZXN0KCdoZXgnKSxcbiAgICBieXRlczogYnl0ZXMubGVuZ3RoLFxuICB9XG59XG5cbi8qKlxuICog5byC5q2l6L-Q6KGM57uR5a6a5Yiw5aS55YW355qE5a6J6KOF5YWl5Y-j77yM6K6p5ZCM6L-b56iLIEhUVFBTIOacjeWKoeWPr-WTjeW6lOWunumZheS4i-i9veOAglxuICovXG5mdW5jdGlvbiBpbnN0YWxsRnJvbUh0dHBzKHsgc2FuZGJveCwgc291cmNlIH0sIC4uLmFyZ3MpIHtcbiAgLyoqXG4gICAqIOS7heWcqOa1i-ivleWJr-acrOS4reabv-aNouS4i-i9veagueWSjOino-WMheeCue-8jOWkjeWItuWSjOW8leaTjuiwg-eUqOayv-eUqOWunumZheWFpeWPo-OAglxuICAgKi9cbiAgY29uc3Qgb3JpZ2luYWwgPSByZWFkRmlsZVN5bmMoaW5zdGFsbGVyU291cmNlLCAndXRmOCcpXG4gIGFzc2VydC5tYXRjaChvcmlnaW5hbCwgL15yZWxlYXNlX3VybD0nW14nXSsnJC9tdSlcbiAgLyoqXG4gICAqIOaMguaOpeWcqOmhueebruebruW9lemmluasoeWGmeWFpeWJjeeahOeOsOacieino-WMheivreWPpeOAglxuICAgKi9cbiAgY29uc3QgZXh0cmFjdGlvbiA9ICd0YXIgLXh6ZiBcIiRkb3dubG9hZGVkX2NvbnRlbnRcIiAtQyBcIiRleHRyYWN0X2RpclwiJ1xuICBhc3NlcnQub2sob3JpZ2luYWwuaW5jbHVkZXMoZXh0cmFjdGlvbiksICfnjrDmnInlronoo4XlhaXlj6PlupTkv53nlZnlj6_or4bliKvnmoTpmpTnprvop6PljIXngrknKVxuICAvKipcbiAgICog5LiO5q2j5byP5p6E5bu655u45ZCM55qE5Y6L57yp5pa55byP55Sf5oiQ5rWL6K-V5YWl5Y-j44CCXG4gICAqL1xuICBjb25zdCBzY3JpcHQgPSB3cml0ZShzYW5kYm94LnJvb3QsICd0bHMtaW5zdGFsbC5zaCcsIG1pbmlmeVNoZWxsU2NyaXB0KFxuICAgIG9yaWdpbmFsXG4gICAgICAucmVwbGFjZSgvXnJlbGVhc2VfdXJsPSdbXiddKyckL211LCBgcmVsZWFzZV91cmw9JyR7c291cmNlLnVybH0nYClcbiAgICAgIC5yZXBsYWNlKGV4dHJhY3Rpb24sICdweXRob24zIFwiJEZPVU5EUllfVDAxMV9BUkNISVZFX1BST0JFXCIgcHJlZmxpZ2h0IFwiJGRvd25sb2FkZWRfY29udGVudFwiIFwiJHZlcnNpb25cIiBcIiRleHRyYWN0X2RpclwiJyksXG4gICkpXG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgZXhlY0ZpbGUoJ2Jhc2gnLCBbc2NyaXB0LCAuLi5hcmdzXSwge1xuICAgICAgY3dkOiBzYW5kYm94LnByb2plY3QsXG4gICAgICBlbnY6IHsgLi4uc2FuZGJveC5lbnYsIEZPVU5EUllfVDAxMV9BUkNISVZFX1BST0JFOiBhcmNoaXZlUHJvYmUgfSxcbiAgICAgIGVuY29kaW5nOiAndXRmOCcsXG4gICAgICB0aW1lb3V0OiAxNV8wMDAsXG4gICAgfSwgKGVycm9yLCBzdGRvdXQsIHN0ZGVycikgPT4ge1xuICAgICAgaWYgKGVycm9yICYmIHR5cGVvZiBlcnJvci5jb2RlICE9PSAnbnVtYmVyJykge1xuICAgICAgICByZWplY3QoZXJyb3IpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgICAgcmVzb2x2ZSh7IHN0YXR1czogZXJyb3I_LmNvZGUgPz8gMCwgc3Rkb3V0LCBzdGRlcnIgfSlcbiAgICB9KVxuICB9KVxufVxuXG4vKipcbiAqIOiusOW9lemhueebruS4reeahOi3r-W-hOWPiuaWh-S7tuWtl-iKgu-8jOWMheaLrOW3suacieaKgOiDveWSjCBHaXQg5o6S6Zmk6KeE5YiZ44CCXG4gKi9cbmZ1bmN0aW9uIHNuYXBzaG90UHJvamVjdChwcm9qZWN0KSB7XG4gIHJldHVybiBuZXcgTWFwKHJlYWRkaXJTeW5jKHByb2plY3QsIHsgcmVjdXJzaXZlOiB0cnVlLCB3aXRoRmlsZVR5cGVzOiB0cnVlIH0pLm1hcCgoZW50cnkpID0-IHtcbiAgICAvKipcbiAgICAgKiDnlKjlrozmlbTot6_lvoTor7vlj5bljp_lrZfoioLvvIzku6Xnm7jlr7not6_lvoTmr5TovoPnm67lvZXnu5PmnoTjgIJcbiAgICAgKi9cbiAgICBjb25zdCBwYXRoID0gam9pbihlbnRyeS5wYXJlbnRQYXRoLCBlbnRyeS5uYW1lKVxuICAgIHJldHVybiBbcmVsYXRpdmUocHJvamVjdCwgcGF0aCksIGVudHJ5LmlzRmlsZSgpID8gcmVhZEZpbGVTeW5jKHBhdGgpIDogZW50cnkuaXNEaXJlY3RvcnkoKV1cbiAgfSkpXG59XG5cbi8qKlxuICog5pat6KiA5a6e6ZmF5LiL6L295ZCO5Zyo5Lu75L2V6aG555uu5YaZ5YWl5oiW5ZCM5YyF5byV5pOO6LCD55So5LmL5YmN5ouS57ud6K-l5b2S5qGj44CCXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGV4cGVjdEFyY2hpdmVSZWplY3Rpb24odCwgbWVtYmVycywgcmVhc29uLCBmb3JtYXQpIHtcbiAgLyoqXG4gICAqIOaXouacieaWh-S7tuWPr-aNleiOt-aEj-Wkluimhueblu-8jOeLrOeri-i3r-W-hOW_q-eFp-WQjOaXtuaNleiOt-aWsOaWh-S7tuOAglxuICAgKi9cbiAgY29uc3QgZml4dHVyZSA9IGF3YWl0IGh0dHBzSW5zdGFsbGVyRml4dHVyZSh0KVxuICB3cml0ZShmaXh0dXJlLnNhbmRib3gucHJvamVjdCwgJy5hZ2VudHMvc2tpbGxzL2V4aXN0aW5nL1NLSUxMLm1kJywgJ-S_neeVmeWOn-aKgOiDvVxcbicpXG4gIC8qKlxuICAgKiDlronoo4XliY3orrDlvZXlrp7pmYXpobnnm67lrZfoioLvvIzkuI3kvp3otZblvZLmoaPmoKHpqoznmoTlrp7njrDjgIJcbiAgICovXG4gIGNvbnN0IGJlZm9yZSA9IHNuYXBzaG90UHJvamVjdChmaXh0dXJlLnNhbmRib3gucHJvamVjdClcbiAgZml4dHVyZS5zb3VyY2UuZmlsZXMuc2V0KCcvcmVsZWFzZS5qc29uJywgQnVmZmVyLmZyb20oSlNPTi5zdHJpbmdpZnkoW1xuICAgIHB1Ymxpc2hBcmNoaXZlKGZpeHR1cmUsICdpbnZhbGlkJywgcmVsZWFzZVZlcnNpb25zLmxhdGVzdCwgbWVtYmVycywgZm9ybWF0KSxcbiAgXSkpKVxuICAvKipcbiAgICog5YWI5qC45a-554m55a6a6ZSZ6K-v77yM5YaN56Gu6K6k5aSx6LSl6L-H56iL5rKh5pyJ5pS55Yqo6aG555uu44CCXG4gICAqL1xuICBjb25zdCByZXN1bHQgPSBhd2FpdCBpbnN0YWxsRnJvbUh0dHBzKGZpeHR1cmUpXG4gIGFzc2VydC5lcXVhbChyZXN1bHQuc3RhdHVzLCAyLCByZXN1bHQuc3RkZXJyKVxuICBhc3NlcnQubWF0Y2gocmVzdWx0LnN0ZGVyciwgcmVhc29uKVxuICBhc3NlcnQuZGVlcEVxdWFsKHNuYXBzaG90UHJvamVjdChmaXh0dXJlLnNhbmRib3gucHJvamVjdCksIGJlZm9yZSlcbiAgYXNzZXJ0LmVxdWFsKGV4aXN0c1N5bmMoam9pbihmaXh0dXJlLnNhbmRib3gucHJvamVjdCwgJ21vdW50LXJlc3VsdCcpKSwgZmFsc2UpXG59XG5cbnRlc3QoJ1QwMTEg5ouS57ud5YyF5YaF54mI5pys5LiN5Yy56YWN5bm25L-d5oyB6aG555uu5Y6f5a2X6IqCJywgYXN5bmMgKHQpID0-IHtcbiAgYXdhaXQgZXhwZWN0QXJjaGl2ZVJlamVjdGlvbih0LCByZWxlYXNlTWVtYmVycygnbWlzbWF0Y2gnLCByZWxlYXNlVmVyc2lvbnMucHJldmlvdXMpLCAvVkVSU0lPTi4q5LiN5Yy56YWNL3UpXG50ZXN0KCflvZLmoaMgU0hBLTI1NiDkuI3nrKbml7blronoo4XlhaXlj6Pmi5Lnu53lhpnlhaXpobnnm64nLCAodCkgPT4ge1xuICAvKipcbiAgICog5L-d55WZ5Y6f5Y-R5biD6K6w5b2V77yM5Y-q5pu_5o2i5LiL6L295pyN5Yqh5o-Q5L6b55qE5b2S5qGj5a2X6IqC44CCXG4gICAqL1xuICBjb25zdCBzYW5kYm94ID0gaW5zdGFsbGVyRml4dHVyZSh0LCBbJ2N1cnJlbnQnXSlcbiAgaWYgKCFzYW5kYm94KVxuICAgIHJldHVyblxuICAvKipcbiAgICog5bCG5LiA5Liq6aKd5aSW5a2X6IqC5YaZ6L-b6ZqU56a75LiL6L295rqQ44CCXG4gICAqL1xuICBjb25zdCBhcmNoaXZlID0gcmVhZEZpbGVTeW5jKGpvaW4oc2FuZGJveC5yb290LCAnY29udGVudC50YXIuZ3onKSlcbiAgd3JpdGUoc2FuZGJveC5yb290LCAnY29udGVudC50YXIuZ3onLCBCdWZmZXIuY29uY2F0KFthcmNoaXZlLCBCdWZmZXIuZnJvbShbMF0pXSkpXG4gIC8qKlxuICAgKiDorrDlvZXlronoo4XliY3nmoTpobnnm67nm67lvZXkuI7mlofku7bljp_lrZfoioLjgIJcbiAgICovXG4gIGNvbnN0IGJlZm9yZSA9IHNuYXBzaG90UHJvamVjdChzYW5kYm94LnByb2plY3QpXG4gIC8qKlxuICAgKiDlrp7pmYXlhaXlj6PlupTlnKjop6PljIXlkozlronoo4XkuYvliY3miqXlkYrmkZjopoHkuI3nrKbjgIJcbiAgICovXG4gIGNvbnN0IHJlc3VsdCA9IGluc3RhbGwoc2FuZGJveCwgJy0tbm8tbW91bnQnKVxuICBhc3NlcnQuZXF1YWwocmVzdWx0LnN0YXR1cywgMiwgcmVzdWx0LnN0ZGVycilcbiAgYXNzZXJ0Lm1hdGNoKHJlc3VsdC5zdGRlcnIsIC9TSEEtMjU2IOagoemqjOWksei0pS91KVxuICBhc3NlcnQuZGVlcEVxdWFsKHNuYXBzaG90UHJvamVjdChzYW5kYm94LnByb2plY3QpLCBiZWZvcmUpXG59KVxuXG50ZXN0KCflronoo4XlhaXlj6Pku4XlnKggLS1oaWRkZW4g5pe26ZqQ5Yy_5pys5qyh5aSN5Yi255qE5oqA6IO9JywgKHQpID0-IHtcbiMg5LuT5bqT5Luj56CB6aOO5qC8XG5cbuacrOaWh-iusOW9leS7k-W6k-WQhOW3peS9nOWMuueahOW3peeoi-e6puWumuOAgea6kOeggeaDr-S-i-WSjOWPr-i_vea6r-eahOaJi-WGmeagt-acrOOAguWPkeW4g-WKn-iDveeahCBUMDAxIOS6jiAyMDI2LTExLTI1IOaguOWvueS4u-e6v-aKgOiDveagt-acrO-8jOWQjOaXpeaJqeWxleS4uuWFqOS7k-S7o-eggemjjuagvOaJq-aPj-OAgiBb5YWo5LuT5omr5o-PXSgj5LuT5bqT5YWo6YeP5omr5o-PKSDCtyBbVDAwMSDlrp7mlr3orrDlvZVdKGltcGxlbWVudGF0aW9uL1QwMDEubWQpXG5cbiMjIOaMieaUueWKqOS9jee9ruafpemYhVxuXG58IOaUueWKqOS9jee9riAgICAgICAgICAgICAgICAgICAgICB8IOS8mOWFiOafpemYhSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfFxufCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSB8IC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSB8XG58IOS4u-e6v-aKgOiDveOAgVZpdGUg5o-S5Lu244CB5YWx5Lqr6YWN572uIHwgW-W3peeoi-e6puWuml0oI-W9k-WJjeW3peeoi-e6puWuminjgIFbVFMg5LiO5qih5Z2X6L6555WMXSgjdHlwZXNjcmlwdGphdmFzY3JpcHQt5ZKM5YWx5Lqr6YWN572uKeOAgVvmnoTlu7rmj5Lku7bkuI7ohJrmnKzmqKHmnb9dKCPkuLvnur_mnoTlu7rmj5Lku7bkuI7ohJrmnKzmqKHmnb8pIHxcbnwg5paH5qGj56uZICAgICAgICAgICAgICAgICAgICAgICAgfCBbTnV4dOOAgVZ1ZSDlkozmoLflvI9dKCNudXh0dnVlLeWSjOagt-W8jykgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHxcbnwgTUNQIOacjeWKoeaIliBQeXRob24g5bel5YW3ICAgICAgICB8IFtQeXRob25dKCNweXRob24pICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB8XG58IOWuieijheOAgeW8gOWPkeiEmuacrOOAgUNJICAgICAgICAgICAgfCBbQmFzaCDkuI4gUG93ZXJTaGVsbF0oI2Jhc2hwb3dlcnNoZWxsLeWSjOaWh-S7tuWJr-S9nOeUqCnjgIFb5bel5L2c5rWB5ZKM5a655Zmo5p6E5bu6XSgj5bel5L2c5rWB5ZKM5a655Zmo5p6E5bu6KSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfFxufCDmnoTlu7rlkozlronoo4Xpqozor4EgICAgICAgICAgICAgICAgfCBb5rWL6K-V5ZKM5aS55YW3XSgj5rWL6K-V5ZKM5aS55YW3KSAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHxcblxuIyMg5omL5YaZ6aOO5qC85qC35pysXG5cbueUqOaIt-aJi-WGmeWIhuW3peeUseWOn-Wni-iusOW9leWSjOi_geenu-a4heWNleehruiupOOAguS4i-WIl-a6kOeggeeJh-auteWPluiHqui_geenu-aPkOS6pCBgMWE3MjQ0NmDvvIzlj6_nlKggYGdpdCBzaG93IDFhNzI0NDY6POi3r-W-hD5gIOWbnuafpeOAguWQjumdoueahOW3peeoi-e6puWumuadpeiHquW9k-WJjeS7k-W6k-OAgiBb5omL5YaZ5YiG5bel5Y6f5aeL6K6w5b2VXSguLi8wMDEtc2tpbGxzLWRpc3RyaWJ1dGlvbi9yZXF1aXJlbWVudHMvcmF3LzIwMjYtMTEtMTItdHJhY2stb3duZXJzaGlwLWFuZC1yZXBvc2l0b3J5Lm1kKSDCtyBb6L-B56e75riF5Y2VXSguLi8wMDEtc2tpbGxzLWRpc3RyaWJ1dGlvbi9pbXBsZW1lbnRhdGlvbi9yZXBvc2l0b3J5LW1pZ3JhdGlvbi1maWxlcy5tZClcblxuIyMjIOmFjee9ruWjsOaYjuS4juexu-Wei-aOqOWvvFxuXG7pm4blkIjphY3nva7nlKjkuIDkuKrpu5jorqTlr7zlh7rmj4_ov7DljIXlkI3jgIFNQ1Ag5qCH6K6w5ZKM5oqA6IO95byA5YWz44CC5ZCM5LiA5oqA6IO955qE5byA5YWz55WZ5Zyo5a-55bqU5oqA6IO95a-56LGh5Lit44CC5YOPIGBjb2RpbmdgIOi_meagt-eahOmbhuWQiOWPr-ebtOaOpeS7jumFjee9rueci-WHuuWTquS6m-aKgOiDveWQr-eUqOOAglxuXG5gYGB0c1xuaW1wb3J0IHsgZGVmaW5lQ29sbGVjdGlvbkhhbmRsZSB9IGZyb20gJyN1dGlscy9kZWZpbmUtY29sbGVjdGlvbi1oYW5kbGUnXG5cbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbGxlY3Rpb25IYW5kbGUoe1xuICBwYWNrYWdlTmFtZTogJ2NvZGluZycsXG4gIG1jcDogZmFsc2UsXG4gIHNraWxsOiB7XG4gICAgJ2J1c2luZXNzLW5vZGUtZGVsaXZlcnknOiB7XG4gICAgICBlbmFibGVkOiBmYWxzZSxcbiAgICB9LFxuICAgICdkb2N1bWVudC1jaGFuZ2VkLXN5bWJvbHMnOiB7XG4gICAgICBlbmFibGVkOiB0cnVlLFxuICAgIH0sXG4gIH0sXG59KVxuYGBgXG5cbuagt-acrOS4uiBgMWE3MjQ0NjpwYWNrYWdlcy9za2lsbHMvc3JjL2NvZGluZy9jb2xsZWN0aW9uLmNvbmZpZy50c2Ag56ysIDHigJMxNCDooYzjgIIgW-eOsOihjCBjb2Rpbmcg6ZuG5ZCIXSguLi8uLi8uLi9wYWNrYWdlcy9za2lsbHMvc3JjL2NvZGluZy9jb2xsZWN0aW9uLmNvbmZpZy50cylcblxu6YWN572u5bel5Y6C5o6l5Y-X5pyJ5piO56Gu5b2i54q257qm5p2f55qE5a-56LGh77yM5L2_55SoIGBjb25zdCBUYCDkv53nlZnosIPnlKjmlrnnmoTlrZfpnaLph4_nsbvlnovjgILphY3nva7pnIDopoHpu5jorqTlgLzml7bpm4bkuK3lnKjlt6XljoLlkIjlubbvvIzorqnlkITpm4blkIjnm7TmjqXlo7DmmI7oh6rlt7HnmoTlt67lvILjgIJcblxuYGBgdHNcbmV4cG9ydCBmdW5jdGlvbiBkZWZpbmVDb2xsZWN0aW9uSGFuZGxlPGNvbnN0IFQgZXh0ZW5kcyBDb2xsZWN0aW9uT3B0aW9uPihvcHRpb25zOiBUKTogVCB7XG4gIHJldHVybiBvcHRpb25zXG59XG5gYGBcblxu5qC35pys5Li6IGAxYTcyNDQ2OnBhY2thZ2VzL3NraWxscy91dGlscy9kZWZpbmUtY29sbGVjdGlvbi1oYW5kbGUudHNgIOesrCAz4oCTNSDooYzjgILnjrDooYwgYGRlZmluZUNvbGxlY3Rpb25IYW5kbGVgIOeUqCBgZGVmdWAg5ZCI5bm2IGBwbHVnaW5gIOWSjCBgc2NyaXB0YCDpu5jorqTlgLzjgIIgW-eOsOihjOmFjee9ruW3peWOgl0oLi4vLi4vLi4vcGFja2FnZXMvc2tpbGxzL3V0aWxzL2RlZmluZS1jb2xsZWN0aW9uLWhhbmRsZS50cylcblxuIyMjIOaooeWdl-i-ueeVjOS4juWvvOWFpVxuXG7mqKHlnZfku6UgRVNNIOWGmeazlee7hOe7h-OAgue6r-exu-Wei-S-nei1lueUqCBgaW1wb3J0IHR5cGVg77yM6L-Q6KGM5pe26K-75Y-W5paH5Lu255qE5L6d6LWW55So5pmu6YCa5a-85YWl44CCTm9kZSDlhoXnva7mqKHlnZfkvb_nlKggYG5vZGU6YCDliY3nvIDjgILljIXlhoXot6_lvoTkvb_nlKjlnKggYHBhY2thZ2UuanNvbmAg55qEIGBpbXBvcnRzYCDkuK3lo7DmmI7nmoTliKvlkI3jgIJcblxuYGBgdHNcbmltcG9ydCB0eXBlIHsgUGx1Z2luIH0gZnJvbSAndml0ZSdcbmltcG9ydCB0eXBlIHsgQ29sbGVjdGlvbk9wdGlvbiB9IGZyb20gJyN1dGlscy9kZWZpbmUtY29sbGVjdGlvbi1oYW5kbGUnXG5pbXBvcnQgeyBnbG9iU3luYywgcmVhZGRpclN5bmMgfSBmcm9tICdub2RlOmZzJ1xuaW1wb3J0IHsgY3AgfSBmcm9tICdub2RlOmZzL3Byb21pc2VzJ1xuaW1wb3J0IHsgZGlybmFtZSwgam9pbiB9IGZyb20gJ25vZGU6cGF0aCdcbmltcG9ydCBwcm9jZXNzIGZyb20gJ25vZGU6cHJvY2VzcydcbmltcG9ydCB7IHBhdGhUb0ZpbGVVUkwgfSBmcm9tICdub2RlOnVybCdcbmBgYFxuXG7moLfmnKzkuLogYDFhNzI0NDY6cGFja2FnZXMvc2tpbGxzL2J1aWxkL3BsdWdpbnMvdml0ZS1wbHVnaW4tc2tpbGwucGx1Z2luLnRzYCDnrKwgMeKAkzcg6KGM44CCVml0ZSDlhaXlj6PpgJrov4cgYCNidWlsZGAg5byV5YWl5bm257uE6KOF5o-S5Lu244CCIFvnjrDooYzljIXlhoXlr7zlhaXmmKDlsIRdKC4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy9wYWNrYWdlLmpzb24pIMK3IFvnjrDooYwgVml0ZSDlhaXlj6NdKC4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy92aXRlLmNvbmZpZy50cylcblxuIyMjIOaPkuS7tuiBjOi0o-S4jueUn-WRveWRqOacn1xuXG7phY3nva7lsYLotJ_otKPnu4Too4XlhbflkI3mj5Lku7bjgILnjrDooYzmj5Lku7blt6XljoLnpLrkvovnlKggYFBsdWdpbmAg6L-U5Zue57G75Z6L5aOw5piO5o6l5Y-j77yM6YCa6L-HIGBuYW1lYCDlkowgYGFwcGx5YCDlo7DmmI7nlJ_mlYjlnLrmma_jgILlsIbpnIDopoHlj4LkuI7kuqfniannlJ_miJDnmoTpgLvovpHmlL7lnKggYGdlbmVyYXRlQnVuZGxlYO-8jOejgeebmOWkjeWItuaUvuWcqCBgd3JpdGVCdW5kbGVg44CC5Y6G5Y-y5oqA6IO95o-S5Lu25ZyoIGBnZW5lcmF0ZUJ1bmRsZWAg5riF55CG6Jma5ouf5YWl5Y-j55qE5Y2g5L2N5Lqn54mp77yM5YaN5LqOIGB3cml0ZUJ1bmRsZWAg5aSE55CG5oqA6IO95aSN5Yi244CC5o-S5Lu257uE57uH5b2i5byP5oyJ55So5oi35bey56Gu6K6k55qE57qm5a6a5ZKM546w5pyJ5Yqg6L295Y2P6K6u6YCJ5oup44CCIFvnjrDooYzmioDog73mj5Lku7ZdKC4uLy4uLy4uL3BhY2thZ2VzL3NraWxscy9idWlsZC9jb3JlL3ZpdGUtcGx1Z2luLXNraWxsL2luZGV4LnRzKSDCtyBb55So5oi356Gu6K6k55qE5YaZ5rOVXSgj55So5oi35bey56Gu6K6k55qE5YaZ5rOVKVxuXG7kuIvpnaLmmK_njrDooYzlhaXlj6Pmj5Lku7bnmoTljZXkuIDogYzotKPnpLrkvovjgILor7vlj5blronoo4XmqKHmnb_jgIHljovnvKnlubbkuqTku5jkuIDkuKrlt7Lnn6Xot6_lvoTnmoTotYTkuqfjgIJcblxuYGBgdHNcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIHZpdGVQbHVnaW5DdXJsKCk6IFBsdWdpbiB7XG4gIHJldHVybiB7XG4gICAgbmFtZTogJ3ZpdGUtcGx1Z2luLWN1cmwnLFxuICAgIGFwcGx5OiAnYnVpbGQnLFxuXG4gICAgYXN5bmMgZ2VuZXJhdGVCdW5kbGUoKSB7XG4gICAgICBjb25zdCBzb3VyY2UgPSBhd2FpdCByZWFkRmlsZShuZXcgVVJMKGltcG9ydC5tZXRhLnJlc29sdmUoJyNpbnN0YWxsLnNvdXJjZS5zaCcpKSwgJ3V0ZjgnKVxuICAgICAgdGhpcy5lbWl0RmlsZSh7IHR5cGU6ICdhc3NldCcsIGZpbGVOYW1lOiAnY3VybC9pbnN0YWxsLnNoJywgc291cmNlOiBtaW5pZnlTaGVsbFNjcmlwdChzb3VyY2UpIH0pXG4gICAgfSxcbiAgfVxufVxuYGBgXG5cbuagt-acrOS4uiBgMWJjYzFiZDpwYWNrYWdlcy9za2lsbHMvYnVpbGQvcGx1Z2lucy92aXRlLXBsdWdpbi1jdXJsL2luZGV4LnRzYCDnrKwgNeKAkzE1IOihjOeahCBgdml0ZVBsdWdpbkN1cmxg44CC5Lit5paHIEpTRG9jIOimhuebluS7peeOsOihjOW3peeoi-e6puWumuS4uuWHhuOAglxuXG4jIyMg5paH5Lu25omr5o-P44CB562b6YCJ5LiO5YaZ5Ye6XG5cbuaJq-aPj-aXtuWFiOivhuWIq-ebruW9le-8jOWGjei9rOaNouaIkOWQjue7remcgOimgeeahOWQjeWtl-WSjOi3r-W-hO-8jOW5tuaYvuW8j-aOkuW6j-OAgmBhdmFpbGFibGVTa2lsbHNgIOihqOekuuWFt-Wkh-ato-aWh-eahOadpea6kOebruW9leOAgmBlbmFibGVkU2tpbGxzYCDooajnpLrphY3nva7kuK3miZPlvIDnmoTmioDog73jgILmnIDnu4ggYHNlbGVjdGVkU2tpbGxzYCDlsIbkuKTogIXlkIjlubbkuLrkuqTku5jmuIXljZXvvIzliIbliKvorrDlvZUgYHNvdXJjZWAg5ZKMIGB0YXJnZXRg44CCXG5cbmBgYHRzXG5jb25zdCBzb3VyY2VEaXIgPSBqb2luKHByb2Nlc3MuY3dkKCksICdzcmMnKVxuY29uc3QgZW50aXR5ID0gcmVhZGRpclN5bmMoc291cmNlRGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSlcbiAgLmZpbHRlcihlbnRyeSA9PiAhZW50cnkuaXNTeW1ib2xpY0xpbmsoKSlcbiAgLmZpbHRlcihlbnRyeSA9PiBlbnRyeS5pc0RpcmVjdG9yeSgpKVxuICAubWFwKGVudHJ5ID0-ICh7IG5hbWU6IGVudHJ5Lm5hbWUsIHBhdGg6IGpvaW4oc291cmNlRGlyLCBlbnRyeS5uYW1lKSB9KSlcbiAgLnNvcnQoKGxlZnQsIHJpZ2h0KSA9PiBsZWZ0Lm5hbWUgPCByaWdodC5uYW1lID8gLTEgOiBsZWZ0Lm5hbWUgPiByaWdodC5uYW1lID8gMSA6IDApXG5cbmNvbnN0IGF2YWlsYWJsZVNraWxscyA9IG5ldyBTZXQoZ2xvYlN5bmMoJyovKi9TS0lMTC5tZCcsIHsgY3dkOiBzb3VyY2VEaXIgfSlcbiAgLm1hcChmaWxlID0-IGRpcm5hbWUoam9pbihzb3VyY2VEaXIsIGZpbGUpKSksXG4pXG5gYGBcbiIKICB9LAogIHsKICAgICJ0eXBlIjogImlucHV0X3RleHQiLAogICAgInRleHQiOiAi5o-Q5Lqk5LiO5Y-Y5pu06IyD5Zu0XG5NXHQuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtZGVwbG95LXJlbGVhc2UueW1sXG5NXHQuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLWJ1aWxkLnltbFxuTVx0LmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWpvYi1wcmVwYXJlLXJlbGVhc2UueW1sXG5NXHQuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLXRlc3QueW1sXG5NXHQuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLXVwbG9hZC55bWxcbk1cdFwiLnNwZWNpZnkvbWVtb3J5L2NvbnZlcnNhdGlvbi1yZWNvcmRpbmcvcmVjb3Jkcy8yMDI2LTEyLTAxL1xcMzQ1XFwyMzNcXDIzNlxcMzUxXFwyNDFcXDI3NlxcMzQ1XFwyMDFcXDIxN1xcMzQ3XFwyNDZcXDI3M1xcMzQ1XFwyMTZcXDIzN1xcMzQ0XFwyNzNcXDI3M1xcMzQ1XFwyMTJcXDI0MVxcMzQ3XFwyMzJcXDIwNFxcMzUwXFwyNTZcXDI3NlxcMzUwXFwyNTZcXDI0MVxcMzQ2XFwyMjRcXDI3MVxcMzQ1XFwyMTJcXDI1MC9yZWNvcmQubWRcIlxuTVx0cGFja2FnZXMvc2tpbGxzL3BhY2thZ2UuanNvblxuTVx0cGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9waXBlbGluZS13b3JrZmxvdy50ZXN0Lm1qc1xuTSAgLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLWRlcGxveS1jb21tb24ueW1sXG5EICAuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtZGVwbG95LXByb2QueW1sLmV4YW1wbGVcbiBNIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1kZXBsb3ktcmVsZWFzZS55bWxcbiBNIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1qb2ItYnVpbGQueW1sXG5NTSAuZ2l0aHViL3dvcmtmbG93cy9za2lsbHMtam9iLXByZXBhcmUtcmVsZWFzZS55bWxcbiBNIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1qb2ItdGVzdC55bWxcbk1NIC5naXRodWIvd29ya2Zsb3dzL3NraWxscy1qb2ItdXBsb2FkLnltbFxuTU0gcGFja2FnZXMvc2tpbGxzL3BhY2thZ2UuanNvblxuTU0gcGFja2FnZXMvc2tpbGxzL3Rlc3RzL2Rpc3RyaWJ1dGlvbi9waXBlbGluZS13b3JrZmxvdy50ZXN0Lm1qc1xuPz8gLmdpdGh1Yi93b3JrZmxvd3Mvc2tpbGxzLXBpcGVsaW5lLXJlbGVhc2UueW1sXG4_PyBwYWNrYWdlcy9za2lsbHMvdGVzdHMvZGlzdHJpYnV0aW9uL3Rlc3QtcmVsZWFzZS5zaFxuIgogIH0sCiAgewogICAgInR5cGUiOiAiaW5wdXRfdGV4dCIsCiAgICAidGV4dCI6ICLmoKHpqozlt6Xlhbflj5HooYzkv6Hmga9cblwiUmVsZWFzZSB2MS43LjEyIMK3IHJoeXNkL2FjdGlvbmxpbnQgwrcgR2l0SHViIChodHRwczovL2dpdGh1Yi5jb20vcmh5c2QvYWN0aW9ubGludC9yZWxlYXNlcy9sYXRlc3QgOyByZXdyaXR0ZW4gc3VtbWFyeSBvZiBodHRwczovL2dpdGh1Yi5jb20vcmh5c2QvYWN0aW9ubGludC9yZWxlYXNlcy90YWcvdjEuNy4xMilcXG7uiIBjaXRl7oiCdHVybjEydmlldzDuiIEgW3dvcmRsaW06IDIwMF0gQ3Jhd2xlZDogdG9kYXk7IENvbnRlbnQgdHlwZTogdGV4dC9odG1sOyBTb3VyY2U6IG9wZW4oe1xcXCJyZWZfaWRcXFwiOlxcXCJodHRwczovL2dpdGh1Yi5jb20vcmh5c2QvYWN0aW9ubGludC9yZWxlYXNlcy9sYXRlc3RcXFwiLFxcXCJsaW5lbm9cXFwiOm51bGx9KTsgUmVkaXJlY3RlZCB0byBVUkw6IGh0dHBzOi8vZ2l0aHViLmNvbS9yaHlzZC9hY3Rpb25saW50L3JlbGVhc2VzL3RhZy92MS43LjEyOyBUb3RhbCBsaW5lczogMTc0XFxuTDA6IOOAkDDigKBTa2lwIHRvIGNvbnRlbnTjgJFcXG5MMTogIyMgTmF2aWdhdGlvbiBNZW51XFxuTDI6IFxcbkwzOiAgICogUHJvZHVjdHNcXG5MNDogXFxuTDU6ICAgICAqICAgICAgICog44CQMeKAoEdpdEh1YiBSZXBvc2l0b3J5IGhvc3RpbmcsIGNvZGUgcmV2aWV3LCBhbmQgY29sbGFib3JhdGlvbuOAkVxcbkw2OiAgICAgICAqIOOAkDLigKBDb3BpbG90IEFJIGNvZGluZyBhZ2VudCBmb3IgdGFza3MsIHByb2plY3RzLCBhbmQgYXV0b21hdGVkIHdvcmvjgJFcXG5MNzogXFxuTDg6ICAgICAqIEJ1aWxkICYgU2hpcFxcbkw5OiAgICAgICAqIOOAkDPigKBBY3Rpb25zIENJL0NEIGFuZCBhdXRvbWF0aW9u44CRXFxuTDEwOiAgICAgICAqIOOAkDTigKBDb2RlIFF1YWxpdHkgUXVhbGl0eSBhbmFseXNpcywgZml4ZXMsIGFuZCBlbmZvcmNlbWVudOOAkVxcbkwxMTogICAgICAgKiDjgJA14oCgQ29kZXNwYWNlcyBDbG91ZCBkZXZlbG9wbWVudCBlbnZpcm9ubWVudHPjgJFcXG5MMTI6ICAgICAqIFNlY3VyZVxcbkwxMzogICAgICAgKiDjgJA24oCgQ29kZSBTZWN1cml0eSBWdWxuZXJhYmlsaXR5IGRldGVjdGlvbiBhbmQgcmVtZWRpYXRpb27jgJFcXG5MMTQ6ICAgICAgICog44CQN-KAoFNlY3JldCBQcm90ZWN0aW9uIFNlY3JldCBzY2FubmluZyBhbmQgbGVhayBwcmV2ZW50aW9u44CRXFxuTDE1OiBcXG5MMTY6IOOAkDjigKBBbGwgRmVhdHVyZXPjgJFcXG5MMTc6IFxcbkwxODogICAqIERldmVsb3BlcnNcXG5MMTk6IFxcbkwyMDogICAgICogTGVhcm5cXG5MMjE6ICAgICAgICog44CQOeKAoERvY3VtZW50YXRpb27igKBkb2NzLmdpdGh1Yi5jb23jgJFcXG5MMjI6ICAgICAgICog44CQMTDigKBUcmFpbmluZ-KAoGxlYXJuLmdpdGh1Yi5jb23jgJFcXG5MMjM6ICAgICAgICog44CQMTHigKBDZXJ0aWZpY2F0aW9uc-KAoGxlYXJuLmdpdGh1Yi5jb23jgJFcXG5MMjQ6IFxcbkwyNTogICAgICogQnVpbGRcXG5MMjY6ICAgICAgICog44CQMTLigKBCdWlsZCB3aXRoIENvcGlsb3TjgJFcXG5MMjc6ICAgICAgICog44CQMTPigKBDdXN0b21pemUgQ29waWxvdOKAoGRvY3MuZ2l0aHViLmNvbeOAkVxcbkwyODogICAgICAgKiDjgJAxNOKAoEludGVncmF0aW9uc-OAkVxcbkwyOTogICAgICogRXhwbG9yZVxcbkwzMDogICAgICAgKiDjgJAxNeKAoFRyZW5kaW5nIHJlcG9z44CRXFxuTDMxOiAgICAgICAqIOOAkDE24oCgR2l0SHViIFNwb25zb3Jz44CRXFxuTDMyOiAgICAgICAqIOOAkDE34oCgRGV2ZWxvcGVyIGFydGljbGVz44CRXFxuTDMzOiBcXG5MMzQ6ICAgICAqICAgICAgICog44CQMTjigKBDaGFuZ2Vsb2cgWW91ciBzb3VyY2UgZm9yIHRoZSBsYXRlc3QgZmVhdHVyZXMsIGltcHJvdmVtZW50cywgYW5kIGZpeGVzIGFjcm9zcyBHaXRIdWIgcHJvZHVjdHMsIGFsbCBpbiBvbmUgcGxhY2Uu4oCgZ2l0aHViLmJsb2fjgJFcXG5MMzU6IFxcbkwzNjogICAqIEJ1c2luZXNzZXNcXG5MMzc6IFxcbkwzODogICAgICogQnkgU3RhZ2VcXG5MMzk6ICAgICAgICog44CQMTnigKBFbnRlcnByaXNlc-OAkVxcbkw0MDogICAgICAgKiDjgJAyMOKAoFRlYW3jgJFcXG5MNDE6ICAgICAgICog44CQMjHigKBTdGFydHVwc-OAkVxcbkw0MjogICAgICAgKiDjgJAyMuKAoE5vbnByb2ZpdHPjgJFcXG5MNDM6ICAgICAqIEJ5IEluZHVzdHJ5XFxuTDQ0OiAgICAgICAqIOOAkDIz4oCgSGVhbHRoY2FyZeOAkVxcbkw0NTogICAgICAgKiDjgJAyNOKAoEZpbmFuY2lhbCBzZXJ2aWNlc-OAkVxcbkw0NjogICAgICAgKiDjgJAyNeKAoE1hbnVmYWN0dXJpbmfjgJFcXG5MNDc6ICAgICAgICog44CQMjbigKBHb3Zlcm5tZW5044CRXFxuTDQ4OiAgICAgICAqIOOAkDI34oCgU2VlIGFsbCBpbmR1c3RyaWVz44CRXFxuTDQ5OiBcXG5MNTA6ICAgICAqIEV2YWx1YXRlIEdpdEh1Ylxcbkw1MTogICAgICAgKiDjgJAyOOKAoFdoeSBHaXRIdWLjgJFcXG5MNTI6ICAgICAgICog44CQMjnigKBDdXN0b21lciBTdG9yaWVz44CRXFxuTDUzOiAgICAgICAqIOOAkDMw4oCgQnVzaW5lc3MgaW5zaWdodHPjgJFcXG5MNTQ6ICAgICAgICog44CQMzHigKBUcnVzdCBDZW50ZXLjgJFcXG5MNTU6IFxcbkw1NjogICAgICogQWRkLW9uc1xcbkw1NzogICAgICAgKiDjgJAzMuKAoEdpdEh1YiBBZHZhbmNlZCBTZWN1cml0eSBFbnRlcnByaXNlLWdyYWRlIGNvZGUgc2VjdXJpdHnjgJFcXG5MNTg6ICAgICAgICog44CQMzPigKBDb3BpbG90IGZvciBidXNpbmVzcyBFbnRlcnByaXNlLWdyYWRlIEFJIGZlYXR1cmVz44CRXFxuTDU5OiAgICAgICAqIOOAkDM04oCgUHJlbWl1bSBTdXBwb3J0IEVudGVycHJpc2UtZ3JhZGUgMjQvNyBzdXBwb3J044CRXFxuTDYwOiAgICogUmVzb3VyY2VzXFxuTDYxOiBcXG5MNjI6ICAgICAqIExlYXJuICYgQ29ubmVjdFxcbkw2MzogICAgICAgKiDjgJA54oCgRG9jdW1lbnRhdGlvbuKAoGRvY3MuZ2l0aHViLmNvbeOAkVxcbkw2NDogICAgICAgKiDjgJAzNeKAoFJlc291cmNlIGNlbnRlcuOAkVxcbkw2NTogICAgICAgKiDjgJAzNuKAoEJsb2figKBnaXRodWIuYmxvZ-OAkVxcbkw2NjogICAgICAgKiDjgJAzN-KAoEV2ZW50cyAmIHdlYmluYXJz44CRXFxuTDY3OiAgICAgICAqIOOAkDM44oCgQ29tbXVuaXR5IEZvcnVt44CRXFxuTDY4OiAgICAgICAqIOOAkDI54oCgQ3VzdG9tZXIgU3Rvcmllc-OAkVxcbkw2OTogICAgICAgKiDjgJAxNOKAoEludGVncmF0aW9uc-OAkVxcbkw3MDogXFxuTDcxOiAgICAgKiBTdXBwb3J0XFxuTDcyOiAgICAgICAqIOOAkDM54oCgQ3VzdG9tZXIgc3VwcG9ydOKAoGhlbHAuZ2l0aHViLmNvbeOAkVxcbkw3MzogICAgICAgKiDjgJAxMOKAoFRyYWluaW5n4oCgbGVhcm4uZ2l0aHViLmNvbeOAkVxcbkw3NDogICAgICAgKiDjgJA0MOKAoEdpdEh1YiBTdGF0dXPigKB3d3cuZ2l0aHVic3RhdHVzLmNvbeOAkVxcbkw3NTogXFxuTDc2OiAgICAgKiBDb21wYW55XFxuTDc3OiAgICAgICAqIOOAkDQx4oCgQWJvdXTjgJFcXG5MNzg6ICAgICAgICog44CQNDLigKBQYXJ0bmVyc-OAkVxcbkw3OTogICAgICAgKiDjgJAxOOKAoENoYW5nZWxvZ-KAoGdpdGh1Yi5ibG9n44CRXFxuTDgwOiAgICAgKiAgICAgICAqIOOAkDQz4oCgR2l0SHViIFVuaXZlcnNlIFRoZSBldmVudCBmb3IgZGV2ZWxvcGVycywgYnkgZGV2ZWxvcGVycyDigJQgdGFsa3MsIHdvcmtzaG9wcywgYW5kIHdoYXTigJlzIG5leHQgZm9yIEdpdEh1Yi7igKBnaXRodWJ1bml2ZXJzZS5jb23jgJFcXG5MODE6IFxcbkw4MjogICAqIOOAkDQ04oCgUHJpY2luZ-OAkVxcbkw4MzogXFxuTDg0OiBTZWFyY2hgL2BcXG5MODU6IFxcbkw4Njog44CQNDXigKBTaWduIGlu44CRXFxuTDg3OiBcXG5MODg6IOOAkDQ24oCgU2lnbiB1cOOAkVxcbkw4OTogXFxuTDkwOiBBcHBlYXJhbmNlIHNldHRpbmdzXFxuTDkxOiBcXG5MOTI6IFlvdSBzaWduZWQgaW4gd2l0aCBhbm90aGVyIHRhYiBvciB3aW5kb3cuIFJlbG9hZCB0byByZWZyZXNoIHlvdXIgc2Vzc2lvbi4gWW91IHNpZ25lZCBvdXQgaW4gYW5vdGhlciB0YWIgb3Igd2luZG93LiBSZWxvYWQgdG8gcmVmcmVzaCB5b3VyIHNlc3Npb24uIFlvdSBzd2l0Y2hlZCBhY2NvdW50cyBvbiBhbm90aGVyIHRhYiBvciB3aW5kb3cuIFJlbG9hZCB0byByZWZyZXNoIHlvdXIgc2Vzc2lvbi4gRGlzbWlzcyBhbGVydFxcbkw5MzogXFxuTDk0OiAgIDEuIOOAkDQ34oCgcmh5c2TjgJFcXG5MOTU6ICAgMi4g44CQNDjigKBhY3Rpb25saW5044CRXFxuTDk2OiAjIyBSZXBvc2l0b3J5IG5hdmlnYXRpb25cXG5MOTc6IFxcbkw5ODogICAqICAgKiDjgJA0OOKAoENvZGXjgJFcXG5MOTk6ICAgKiDjgJA0OeKAoElzc3VlcyAxNTTCoCgxNTQp44CRXFxuTDEwMDogICAqIOOAkDUw4oCgUHVsbCByZXF1ZXN0cyA2N8KgKDY3KeOAkVxcbkwxMDE6ICAgKiDjgJA1MeKAoEFjdGlvbnPjgJFcXG5MMTAyOiAgICog44CQNTLigKBQcm9qZWN0c-OAkVxcbkwxMDM6ICAgKiDjgJA1M-KAoFNlY3VyaXR5IGFuZCBxdWFsaXR544CRXFxuTDEwNDogICAqIOOAkDU04oCgSW5zaWdodHPjgJFcXG5MMTA1OiBcXG5MMTA2OiBNb3JlIGl0ZW1zXFxuTDEwNzogXFxuTDEwODogIyB2MS43LjEyXFxuTDEwOTogXFxuTDExMDog44CQNTXigKBMYXRlc3TjgJFcXG5MMTExOiBcXG5MMTEyOiBDb21wYXJlXFxuTDExMzogXFxuTDExNDogIyBDaG9vc2UgYSB0YWcgdG8gY29tcGFyZVxcbkwxMTU6IFxcbkwxMTY6ICMjIFNvcnJ5LCBzb21ldGhpbmcgd2VudCB3cm9uZy5cXG5MMTE3OiBcXG5MMTE4OiBGaWx0ZXJcXG5MMTE5OiBcXG5MMTIwOiBMb2FkaW5nIFtJbnB1dF1cXG5MMTIxOiBcXG5MMTIyOiAjIyBTb3JyeSwgc29tZXRoaW5nIHdlbnQgd3JvbmcuXFxuTDEyMzogXFxuTDEyNDogIyMjIFVoIG9oIVxcbkwxMjU6IFxcbkwxMjY6IFRoZXJlIHdhcyBhbiBlcnJvciB3aGlsZSBsb2FkaW5nLiBQbGVhc2UgcmVsb2FkIHRoaXMgcGFnZS5cXG4tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxcbnJ1bm5lci1pbWFnZXMvaW1hZ2VzL3VidW50dS9VYnVudHUyNDA0LVJlYWRtZS5tZCBhdCBtYWluIMK3IGFjdGlvbnMvcnVubmVyLWltYWdlcyDCtyBHaXRIdWIgKGh0dHBzOi8vZ2l0aHViLmNvbS9hY3Rpb25zL3J1bm5lci1pbWFnZXMvYmxvYi9tYWluL2ltYWdlcy91YnVudHUvVWJ1bnR1MjQwNC1SZWFkbWUubWQpXFxu7oiAY2l0Ze6IgnR1cm4xMnZpZXcx7oiBIFt3b3JkbGltOiAyMDBdIENyYXdsZWQ6IHRvZGF5OyBDb250ZW50IHR5cGU6IHRleHQvaHRtbDsgU291cmNlOiBmaW5kKHtcXFwicmVmX2lkXFxcIjpcXFwiaHR0cHM6Ly9naXRodWIuY29tL2FjdGlvbnMvcnVubmVyLWltYWdlcy9ibG9iL21haW4vaW1hZ2VzL3VidW50dS9VYnVudHUyNDA0LVJlYWRtZS5tZFxcXCIsXFxcInBhdHRlcm5cXFwiOlxcXCJBV1MgQ0xJXFxcIn0pOyBUb3RhbCBsaW5lczogNTQxXFxuTDIyMzogIyMjIyBIb21lYnJldyBub3RlXFxuTDIyNDogXFxuTDIyNTogICAgIGBMb2NhdGlvbjogL2hvbWUvbGludXhicmV3XFxuTDIyNjogICAgIE5vdGU6IEhvbWVicmV3IGlzIHByZS1pbnN0YWxsZWQgb24gaW1hZ2UgYnV0IG5vdCBhZGRlZCB0byBQQVRILlxcbkwyMjc6ICAgICBydW4gdGhlIGV2YWwgXFxcIiQoL2hvbWUvbGludXhicmV3Ly5saW51eGJyZXcvYmluL2JyZXcgc2hlbGxlbnYpXFxcIiBjb21tYW5kXFxuTDIyODogICAgIHRvIGFjY29tcGxpc2ggdGhpcy5cXG5MMjI5OiAgICAgYFxcbkwyMzA6IFxcbkwyMzE6ICMjIyBQcm9qZWN0IE1hbmFnZW1lbnRcXG5MMjMyOiBcXG5MMjMzOiAgICogQW50IDEuMTAuMTRcXG5MMjM0OiAgICogR3JhZGxlIDkuOS4yXFxuTDIzNTogICAqIExlcm5hIDEwLjEuM1xcbkwyMzY6ICAgKiBNYXZlbiAzLjEwLjJcXG5MMjM3OiAjIyMgVG9vbHNcXG5MMjM4OiAgICogQW5zaWJsZSAyLjIxLjZcXG5MMjM5OiAgICogQXpDb3B5IDEwLjM0LjIgLSBhdmFpbGFibGUgYnkgYGF6Y29weWAgYW5kIGBhemNvcHkxMGAgYWxpYXNlc1xcbkwyNDA6ICAgKiBCYXplbCA5LjMuM1xcbkwyNDE6ICAgKiBCYXplbGlzayAxLjI4LjFcXG5MMjQyOiAgICogQmljZXAgMC40OS4yXFxuTDI0MzogICAqIEJ1aWxkYWggMS4zMy43XFxuTDI0NDogICAqIENNYWtlIDMuMzEuNlxcbkwyNDU6ICAgKiBDb2RlUUwgQWN0aW9uIEJ1bmRsZSAyLjI3LjVcXG5MMjQ2OiAgICogRG9ja2VyIEFtYXpvbiBFQ1IgQ3JlZGVudGlhbCBIZWxwZXIgMC4xMy4wXFxuTDI0NzogICAqIERvY2tlciBDb21wb3NlIDIuMzguMlxcbkwyNDg6ICAgKiBEb2NrZXItQnVpbGR4IDAuMzkuMVxcbkwyNDk6ICAgKiBEb2NrZXIgQ2xpZW50IDI4LjAuNFxcbkwyNTA6ICAgKiBEb2NrZXIgU2VydmVyIDI4LjAuNFxcbkwyNTE6ICAgKiBGYXN0bGFuZSAyLjI0Mi4wXFxuTDI1MjogICAqIEdpdCAyLjU2LjFcXG5MMjUzOiAgICogR2l0IExGUyAzLjguMVxcbkwyNTQ6ICAgKiBHaXQtZnRwIDEuNi4wXFxuTDI1NTogICAqIEhhdmVnZWQgMS45LjE0XFxuTDI1NjogICAqIGpxIDEuN1xcbkwyNTc6ICAgKiBLaW5kIDAuMzMuMFxcbkwyNTg6ICAgKiBLdWJlY3RsIDEuMzcuMlxcbkwyNTk6ICAgKiBLdXN0b21pemUgNS44LjNcXG5MMjYwOiAgICogTWVkaWFJbmZvIDI0LjAxXFxuTDI2MTogICAqIE1lcmN1cmlhbCA2LjcuMlxcbkwyNjI6ICAgKiBNaW5pa3ViZSAxLjM5LjBcXG5MMjYzOiAgICogbiAxMi4wLjBcXG5MMjY0OiAgICogTmV3bWFuIDYuMi4zXFxuTDI2NTogICAqIG52bSAwLjQxLjBcXG5MMjY2OiAgICogT3BlblNTTCAzLjAuMTMtMHVidW50dTMuMTZcXG5MMjY3OiAgICogUGFja2VyIDEuMTYuMlxcbkwyNjg6ICAgKiBQYXJjZWwgMi4xNi40XFxuTDI2OTogICAqIFBvZG1hbiA0LjkuM1xcbkwyNzA6ICAgKiBQdWx1bWkgMy4yNzcuMFxcbkwyNzE6ICAgKiBTa29wZW8gMS4xMy4zXFxuTDI3MjogICAqIFNwaGlueCBPcGVuIFNvdXJjZSBTZWFyY2ggU2VydmVyIDIuMi4xMVxcbkwyNzM6ICAgKiB5YW1sbGludCAxLjM4LjBcXG5MMjc0OiAgICogeXEgNC41NC4zXFxuTDI3NTogICAqIHpzdGQgMS41LjdcXG5MMjc2OiAgICogTmluamEgMS4xMy4yXFxuTDI3NzogIyMjIENMSSBUb29sc1xcbkwyNzg6IFxcbkwyNzk6ICAgKiBBV1MgQ0xJIDIuNDIuMVxcbkwyODA6ICAgKiBBV1MgQ0xJIFNlc3Npb24gTWFuYWdlciBQbHVnaW4gMS4yLjg5Ni4wXFxuTDI4MTogICAqIEFXUyBTQU0gQ0xJIDEuMTc0LjBcXG5MMjgyOiAgICogQXp1cmUgQ0xJIDIuOTMuMFxcbkwyODM6ICAgKiBBenVyZSBDTEkgKGF6dXJlLWRldm9wcykgMS4wLjEyXFxuTDI4NDogICAqIEdpdEh1YiBDTEkgMi4xMDUuMFxcbkwyODU6ICAgKiBHb29nbGUgQ2xvdWQgQ0xJIDU5NC4wLjFcXG5MMjg2OiBcXG5MMjg3OiAjIyMgSmF2YVxcbkwyODg6IFxcbkwyODk6IFZlcnNpb24gIHwgRW52aXJvbm1lbnQgVmFyaWFibGVcXG5MMjkwOiAtLS0gfCAtLS1cXG5MMjkxOiA4LjAuNTE0KzEgIHwgSkFWQV9IT01FXzhfWDY0XFxuTDI5MjogMTEuMC4zMysxICB8IEpBVkFfSE9NRV8xMV9YNjRcXG5MMjkzOiAxNy4wLjIxKzIgKGRlZmF1bHQpICB8IEpBVkFfSE9NRV8xN19YNjRcXG5MMjk0OiAyMS4wLjEzKzIgIHwgSkFWQV9IT01FXzIxX1g2NFxcbkwyOTU6IDI1LjAuNSsyICB8IEpBVkFfSE9NRV8yNV9YNjRcXG5MMjk2OiAjIyMgUEhQIFRvb2xzXFxuTDI5NzogXFxuTDI5ODogICAqIFBIUDogOC4zLjZcXG5MMjk5OiAgICogQ29tcG9zZXIgMi4xMS4yXFxuTDMwMDogICAqIFBIUFVuaXQgOC41LjU3XFxuTDMwMTogXFxuTDMwMjogICAgIGBCb3RoIFhkZWJ1ZyBhbmQgUENPViBleHRlbnNpb25zIGFyZSBpbnN0YWxsZWQsIGJ1dCBvbmx5IFhkZWJ1ZyBpcyBlbmFibGVkLlxcbkwzMDM6ICAgICBgXFxuTDMwNDogXFxuTDMwNTogIyMjIEhhc2tlbGwgVG9vbHNcXG5MMzA2OiBcXG5MMzA3OiAgICogQ2FiYWwgMy4xOC4yLjBcXG5MMzA4OiAgICogR0hDIDkuMTQuMVxcbkwzMDk6ICAgKiBHSEN1cCAwLjIuNi4yXFxuTDMxMDogICAqIFN0YWNrIDMuMTEuMVxcbkwzMTE6IFxcbkwzMTI6ICMjIyBSdXN0IFRvb2xzXFxuTDMxMzogXFxuTDMxNDogICAqIENhcmdvIDEuMTAwLjBcXG5MMzE1OiAgICogUnVzdCAxLjEwMC4wXFxuTDMxNjogICAqIFJ1c3Rkb2MgMS4xMDAuMFxcbkwzMTc6ICAgKiBSdXN0dXAgMS4yOS4zXFxuTDMxODogXFxuTDMxOTogIyMjIyBQYWNrYWdlc1xcbkwzMjA6IFxcbkwzMjE6ICAgKiBSdXN0Zm10IDEuMTEuMFxcbkwzMjI6ICMjIyBCcm93c2VycyBhbmQgRHJpdmVyc1xcbkwzMjM6IFxcbkwzMjQ6ICAgKiBHb29nbGUgQ2hyb21lIDE1OC4wLjgxMjcuMzZcXG5MMzI1OiAgICogQ2hyb21lRHJpdmVyIDE1OC4wLjgxMjcuMzZcXG5MMzI2OiAgICogQ2hyb21pdW0gMTU4LjAuODEyNy4wXFxuTDMyNzogICAqIE1pY3Jvc29mdCBFZGdlIDE1OC4wLjQzNzAuMzNcXG5MMzI4OiAgICogTWljcm9zb2Z0IEVkZ2UgV2ViRHJpdmVyIDE1OC4wLjQzNzAuMzNcXG5MMzI5OiAgICogU2VsZW5pdW0gc2VydmVyIDQuNTMuMFxcbkwzMzA6ICAgKiBNb3ppbGxhIEZpcmVmb3ggMTYwLjAuMVxcbkwzMzE6ICAgKiBHZWNrb2RyaXZlciAwLjM3LjFcXG5MMzMyOiAjIyMjIEVudmlyb25tZW50IHZhcmlhYmxlc1xcbkwzMzM6IFxcbkwzMzQ6IE5hbWUgIHwgVmFsdWVcXG5MMzM1OiAtLS0gfCAtLS1cXG5MMzM2OiBDSFJPTUVXRUJEUklWRVIgIHwgL3Vzci9sb2NhbC9zaGFyZS9jaHJvbWVkcml2ZXItbGludXg2NFxcbkwzMzc6IEVER0VXRUJEUklWRVIgIHwgL3Vzci9sb2NhbC9zaGFyZS9lZGdlX2RyaXZlclxcbkwzMzg6IEdFQ0tPV0VCRFJJVkVSICB8IC91c3IvbG9jYWwvc2hhcmUvZ2Vja29fZHJpdmVyXFxuTDMzOTogU0VMRU5JVU1fSkFSX1BBVEggIHwgL3Vzci9zaGFyZS9qYXZhL3NlbGVuaXVtLXNlcnZlci5qYXJcXG5MMzQwOiBcXG5MMzQxOiAjIyMgLk5FVCBUb29sc1xcbkwzNDI6IFxcbkwzNDM6ICAgKiAuTkVUIENvcmUgU0RLOiA4LjAuMTM0LCA4LjAuMjA2LCA4LjAuMzE5LCA4LjAuNDI4LCA5LjAuMTI0LCA5LjAuMjA1LCA5LjAuMzIxLCAxMC4wLjExNSwgMTAuMC4yMDQsIDEwLjAuMzAzLCAxMC4wLjQwNCwgMTEuMC4xMDBcXG5MMzQ0OiAgICogbmJndiAzLjEwLjk0K2RlYTlhNmMxN2NcXG5MMzQ1OiBcXG5MMzQ2OiAjIyMgRGF0YWJhc2VzXFxuTDM0NzogXFxuTDM0ODogICAqIHNxbGl0ZTMgMy40NS4xXFxuTDM0OTogIyMjIyBQb3N0Z3JlU1FMXFxuTDM1MDogXFxuTDM1MTogICAqIFBvc3RncmVTUUwgMTYuMTZcXG5MMzUyOiBcXG5MMzUzOiAgICAgYFVzZXI6IHBvc3RncmVzXFxuTDM1NDogICAgIFBvc3RncmVTUUwgc2VydmljZSBpcyBkaXNhYmxlZCBieSBkZWZhdWx0LlxcbkwzNTU6ICAgICBVc2UgdGhlIGZvbGxvd2luZyBjb21tYW5kIGFzIGEgcGFydCBvZiB5b3VyIGpvYiB0byBzdGFydCB0aGUgc2VydmljZTogJ3N1ZG8gc3lzdGVtY3RsIHN0YXJ0IHBvc3RncmVzcWwuc2VydmljZSdcXG5MMzU2OiAgICAgYFxcbkwzNTc6IFxcbkwzNTg6ICMjIyMgTXlTUUxcXG5MMzU5OiBcXG5MMzYwOiAgICogTXlTUUwgOC4wLjQ2LTB1YnVudHUwLjI0LjA0LjVcXG5MMzYxOiBcXG5MMzYyOiAgICAgYFVzZXI6IHJvb3RcXG5MMzYzOiAgICAgUGFzc3dvcmQ6IHJvb3RcXG5MMzY0OiAgICAgTXlTUUwgc2VydmljZSBpcyBkaXNhYmxlZCBieSBkZWZhdWx0LlxcbkwzNjU6ICAgICBVc2UgdGhlIGZvbGxvd2luZyBjb21tYW5kIGFzIGEgcGFydCBvZiB5b3VyIGpvYiB0byBzdGFydCB0aGUgc2VydmljZTogJ3N1ZG8gc3lzdGVtY3RsIHN0YXJ0IG15c3FsLnNlcnZpY2UnXFxuTDM2NjogICAgIGBcXG5MMzY3OiBcXG5MMzY4OiAjIyMgQ2FjaGVkIFRvb2xzXFxuTDM2OTogIyMjIyBHb1xcbkwzNzA6IFxcbkwzNzE6ICAgKiAxLjI1LjE0XFxuTDM3MjogICAqIDEuMjYuMTFcXG5MMzczOiAgICogMS4yNy40XFxuTDM3NDogXFxuTDM3NTogIyMjIyBOb2RlLmpzXFxuTDM3NjogXFxuTDM3NzogICAqIDIyLjIzLjVcXG5MMzc4OiAgICogMjQuMjIuM1xcbkwzNzk6ICAgKiAyNi4xMy4xXFxuTDM4MDogXFxuTDM4MTogIyMjIyBQeXRob25cXG5MMzgyOiBcXG5MMzgzOiAgICogMy4xMS4xOFxcbkwzODQ6ICAgKiAzLjEyLjE2XFxuTDM4NTogICAqIDMuMTMuMThcXG5MMzg2OiAgICogMy4xNC4xMFxcbkwzODc6ICAgKiAzLjE1LjJcXG5MMzg4OiBcXG5MMzg5OiAjIyMjIFB5UHlcXG5MMzkwOiBcXG5MMzkxOiAgICogMy45LjE5IFtQeVB5IDcuMy4xNl1cXG5MMzkyOiAgICogMy4xMC4xNiBbUHlQeSA3LjMuMTldXFxuTDM5MzogICAqIDMuMTEuMTcgW1B5UHkgOC4wLjFdXFxuTDM5NDogXFxuTDM5NTogIyMjIyBSdWJ5XFxuTDM5NjogXFxuTDM5NzogICAqIDMuMi4xMVxcbkwzOTg6ICAgKiAzLjMuMTRcXG5MMzk5OiAgICogMy40LjEzXFxuTDQwMDogICAqIDQuMC4xMFxcbkw0MDE6IFxcbkw0MDI6ICMjIyBQb3dlclNoZWxsIFRvb2xzXFxuTDQwMzogXFxuTDQwNDogICAqIFBvd2VyU2hlbGwgNy42LjEwXFxuTDQwNTogXFxuTDQwNjogIyMjIyBQb3dlclNoZWxsIE1vZHVsZXNcXG5MNDA3OiBcXG5MNDA4OiAgICogQXo6IDE1LjYuMVxcbkw0MDk6ICAgKiBNaWNyb3NvZnQuR3JhcGg6IDIuNDEuMlxcbkw0MTA6ICAgKiBQZXN0ZXI6IDUuOS4wXFxuTDQxMTogICAqIFBTU2NyaXB0QW5hbHl6ZXI6IDEuMjUuMFxcbkw0MTI6ICMjIyBXZWIgU2VydmVyc1xcbkw0MTM6IFxcbkw0MTQ6IE5hbWUgIHwgVmVyc2lvbiAgfCBDb25maWdGaWxlICB8IFNlcnZpY2VTdGF0dXMgIHwgTGlzdGVuUG9ydFxcbkw0MTU6IC0tLSB8IC0tLSB8IC0tLSB8IC0tLSB8IC0tLVxcbkw0MTY6IGFwYWNoZTIgIHwgMi40LjU4ICB8IC9ldGMvYXBhY2hlMi9hcGFjaGUyLmNvbmYgIHwgaW5hY3RpdmUgIHwgODBcXG5MNDE3OiBuZ2lueCAgfCAxLjI0LjAgIHwgL2V0Yy9uZ2lueC9uZ2lueC5jb25mICB8IGluYWN0aXZlICB8IDgwXFxuTDQxODogIyMjIEFuZHJvaWRcXG5MNDE5OiBQYWNrYWdlIE5hbWUgIHwgVmVyc2lvblxcbkw0MjA6IC0tLSB8IC0tLVxcbkw0MjE6IEFuZHJvaWQgQ29tbWFuZCBMaW5lIFRvb2xzICB8IDEyLjBcXG5MNDIyOiBBbmRyb2lkIFNESyBCdWlsZC10b29scyAgfCAzNy4wLjBcXG5MNDIzOiAzNi4wLjAgMzYuMS4wXFxuTDQyNDogMzUuMC4wIDM1LjAuMVxcbkw0MjU6IDM0LjAuMFxcbkw0MjY6IEFuZHJvaWQgU0RLIFBsYXRmb3JtLVRvb2xzICB8IDM3LjAuM1xcbkw0Mjc6IEFuZHJvaWQgU0RLIFBsYXRmb3JtcyAgfCBhbmRyb2lkLTM3LjItYmV0YTMgKHJldiAzKVxcbkw0Mjg6IGFuZHJvaWQtMzcuMi1iZXRhMiAocmV2IDIpXFxuXCIiCiAgfQpdCg== -->

<!-- foundry-event 58429db365d744a66a23da749002954661c095c0124c97f3cd6e87873287b5f6 -->

## 工具调用 `Bash` · `exec-4c788b0c-f210-4b27-b221-dcb02affc254`

- 来源定位：工具事件 exec-4c788b0c-f210-4b27-b221-dcb02affc254

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "set -euo pipefail\nrelease_snapshot=\"$(mktemp -d /tmp/foundry-release-workflow.XXXXXX)\"\nprintf '隔离目录 %s\\n' \"$release_snapshot\"\nmkdir \"$release_snapshot/test\" \"$release_snapshot/build\"\ngit ls-files -z -- package.json pnpm-workspace.yaml mise.toml .gitignore .github/workflows packages apps tooling |\n  tar --null --files-from=- -cf \"$release_snapshot/source.tar\"\ntar -xf \"$release_snapshot/source.tar\" -C \"$release_snapshot/test\"\ntar -xf \"$release_snapshot/source.tar\" -C \"$release_snapshot/build\"\nfor release_phase in test build; do\n  cp .github/workflows/skills-pipeline-release.yml \"$release_snapshot/$release_phase/.github/workflows/\"\n  cp packages/skills/tests/distribution/test-release.sh \"$release_snapshot/$release_phase/packages/skills/tests/distribution/\"\ndone\nexport CI=true\ncd \"$release_snapshot/test\"\npnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts >\"$release_snapshot/resolve.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/resolve.log\"; exit 1; }\ntest -s pnpm-lock.yaml\npnpm install --frozen-lockfile --ignore-scripts >\"$release_snapshot/test-install.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/test-install.log\"; exit 1; }\npnpm --filter '@foundry/skills^...' run build >\"$release_snapshot/test-deps.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/test-deps.log\"; exit 1; }\nPATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release >\"$release_snapshot/gate.log\" 2>&1 ||\n  { tail -n 55 \"$release_snapshot/gate.log\"; exit 1; }\nrg '^# (tests|pass|fail|skipped) ' \"$release_snapshot/gate.log\"\ncd \"$release_snapshot/build\"\ncp \"$release_snapshot/test/pnpm-lock.yaml\" .\npnpm install --frozen-lockfile --ignore-scripts >\"$release_snapshot/build-install.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/build-install.log\"; exit 1; }\npnpm --filter '@foundry/skills^...' run build >\"$release_snapshot/build-deps.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/build-deps.log\"; exit 1; }\npnpm --filter @foundry/skills run build --mode release >\"$release_snapshot/build.log\" 2>&1 ||\n  { tail -n 30 \"$release_snapshot/build.log\"; exit 1; }\ncmp \"$release_snapshot/test/pnpm-lock.yaml\" pnpm-lock.yaml\njq '{ packageVersion, releaseTimestamp, sha256 }' packages/skills/dist/core/VERSION.JSON\ntest -s packages/skills/dist/core/payload.gz\ntest -s packages/skills/dist/core/install.sh"
}
~~~

<!-- foundry-event 7ac3fc0c4b65d118b4dea870d38c625c305785bf059480b459cc7cf0dbfff72e -->

## 工具调用 `exec` · `call_e2b6a5d448b44770a281baebe9b4e896`

- 来源定位：字节 16153764

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const last = [
  ["门禁进度", 12325],
  ["锁定构建进度",27074],
].map(async ([key,session_id])=>[key, await tools.write_stdin({session_id,chars:"",yield_time_ms:1000,max_output_tokens:1900})]);
last.push((async()=>["Actionlint",await tools.exec_command({cmd:`set -euo pipefail
lint_tool_dir="$(mktemp -d -t foundry-actionlint.XXXXXX)"
curl -fsSL --connect-timeout 10 --max-time 30 https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz -o "$lint_tool_dir/actionlint.tar.gz"
tar -xzf "$lint_tool_dir/actionlint.tar.gz" -C "$lint_tool_dir" actionlint
"$lint_tool_dir/actionlint" -version
"$lint_tool_dir/actionlint" -color .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml`,yield_time_ms:1000,max_output_tokens:1800})])());
last.push((async()=>["现有包测试",await tools.exec_command({cmd:"pnpm --filter @foundry/skills run test",yield_time_ms:1000,max_output_tokens:1200})])());
last.push((async()=>["下载进度",await tools.exec_command({cmd:"for phase in resolve test-install test-deps gate build-install build; do if test -f \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; then printf '%s\\n' \"$phase\"; tail -n 3 \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; fi; done; ls -t /tmp/skills-release-gate.* | head -n 1 | xargs -r tail -n 9",max_output_tokens:1400})])());
(await Promise.allSettled(last)).forEach(r=>{
  if(r.status === "fulfilled") store(`skills-test-pipeline:${r.value[0]}:result`,r.value[1]);
  text(r);
});

~~~

<!-- foundry-event 4dc25f7aea4a69ddc16b02dcc72d5766a898f8f79c67cd19839d1e487e4fa058 -->

## 工具结果 `call_e2b6a5d448b44770a281baebe9b4e896`

- 来源定位：字节 16156903

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event c06ae3c8b05307233b68f7738bbb407c6f1cf4ee47e6e6d0c1739dda9527f542 -->

## 宿主命令执行

- 来源定位：字节 16158363

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'for phase in resolve test-install test-deps gate build-install build; do if test -f \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; then printf '\"'\"'%s\\n'\"'\"' \"$phase\"; tail -n 3 \"/tmp/foundry-release-workflow.lxYbT5/$phase.log\"; fi; done; ls -t /tmp/skills-release-gate.* | head -n 1 | xargs -r tail -n 9'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 54e3e36a8bff6f72756c339a1d91ad0e7f7be2182a6a74a8a052aee6a18b575e -->

## 工具结果 `exec-00977005-4125-4527-9fcb-e9f89abf5ce6`

- 来源定位：字节 16158363

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 965375161c3f8ce760517f84f6a348b88dcc777f55402738b5541680b1ce7bf1 -->

## 宿主命令执行

- 来源定位：字节 16160492

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -euo pipefail\nlint_tool_dir=\"$(mktemp -d -t foundry-actionlint.XXXXXX)\"\ncurl -fsSL --connect-timeout 10 --max-time 30 https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz -o \"$lint_tool_dir/actionlint.tar.gz\"\ntar -xzf \"$lint_tool_dir/actionlint.tar.gz\" -C \"$lint_tool_dir\" actionlint\n\"$lint_tool_dir/actionlint\" -version\n\"$lint_tool_dir/actionlint\" -color .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event 3fd783cf0e4b1d249f82ef9213adb01c732ad072c9e65147d4ca0a9d8676428e -->

## 工具结果 `exec-1a8ccf93-7541-4600-adf7-42639ece58a9`

- 来源定位：字节 16160492

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event ec7283b06b4e5f2e66632aec549507a362c8d6ef34104ebfc98fc694f5a6a36f -->

## 工具调用 `wait` · `call_593232db4e234298934cef782f1bee3b`

- 来源定位：字节 16170786

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:184","yield_time_ms":10000,"max_tokens":7800}
~~~

<!-- foundry-event eb2307ad96f1b30f7c0a365807b904f324067d9d102db57c49daf13e6a75ddfe -->

## 工具结果 `call_593232db4e234298934cef782f1bee3b`

- 来源定位：字节 16172311

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:184
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event 93703c2cfa2a37fa23f5d9fe0a0a171ced42f228ae62b175cf81174f26f32c69 -->

## 工具调用 `wait` · `call_53f9302138674ac19e4908057646b381`

- 来源定位：字节 16181065

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:184","yield_time_ms":10000,"max_tokens":10200}
~~~

<!-- foundry-event 1d9506a24dd19dc7a6740b70f664ec0b9536b8a14fdc9f4b96dfddeb9a0a9c26 -->

## 工具结果 `call_53f9302138674ac19e4908057646b381`

- 来源定位：字节 16182591

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:184
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event 2177ea9047aee36a36dfd952cd8d286a379c64884139a4f463107863b5966f3d -->

## 工具调用 `wait` · `call_b1b50d02294c4067b20295ff77f4f968`

- 来源定位：字节 16190619

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:184","yield_time_ms":10000,"max_tokens":10500}
~~~

<!-- foundry-event 063ae34dd186e6f10747f5a7a407c5a8ee0f9f5a2ed1385fafb977eaaf4a948f -->

## 工具结果 `call_b1b50d02294c4067b20295ff77f4f968`

- 来源定位：字节 16192145

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:184
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event f9bfd6fe174e24027ffeeb24ffa42d24f8d56b44d987fdf8543c9960d39dcd1e -->

## 工具调用 `wait` · `call_70887c990622495288688908bdb56edd`

- 来源定位：字节 16198959

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:184","yield_time_ms":10000,"max_tokens":12000}
~~~

<!-- foundry-event c34db24e02309851956e400d282273239167d1c96aeb77fd0363a6f087d94de6 -->

## 工具结果 `call_70887c990622495288688908bdb56edd`

- 来源定位：字节 16200483

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 5.3 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"门禁进度\",{\"chunk_id\":\"d94e86\",\"wall_time_seconds\":0.000025692,\"exit_code\":0,\"original_token_count\":80,\"output\":\"# tests 8\\n# pass 8\\n# fail 0\\n# skipped 0\\n# todo 0\\n# tests 36\\n# pass 36\\n# fail 0\\n# skipped 0\\n# todo 0\\nfirst 发布与独立读取通过\\nsecond 发布与独立读取通过\\n固定归档冲突终止\\n源 ETag 变化时保留竞争方写入的版本表\\n读表失败时没有写入\\n验收日志 /tmp/skills-release-gate.qefIWE\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"锁定构建进度\",{\"chunk_id\":\"78f84d\",\"wall_time_seconds\":0.000020264,\"exit_code\":1,\"original_token_count\":654,\"output\":\"  failureType: 'testCodeFailure'\\n  error: \\\"ENOENT: no such file or directory, copyfile '/tmp/foundry-release-workflow.lxYbT5/test/LICENSE' -> '/tmp/foundry-distribution-XgjRGh/project/LICENSE'\\\"\\n  code: 'ENOENT'\\n  stack: |-\\n    copyFileSync (node:fs:3210:11)\\n    fixture (file:///tmp/foundry-release-workflow.lxYbT5/test/packages/skills/tests/distribution/runner-archive.test.mjs:66:3)\\n    TestContext.<anonymous> (file:///tmp/foundry-release-workflow.lxYbT5/test/packages/skills/tests/distribution/runner-archive.test.mjs:221:19)\\n    Test.runInAsyncScope (node:async_hooks:227:14)\\n    Test.run (node:internal/test_runner/test:1402:25)\\n    Test.processPendingSubtests (node:internal/test_runner/test:974:18)\\n    Test.postRun (node:internal/test_runner/test:1542:19)\\n    Test.run (node:internal/test_runner/test:1467:12)\\n    async Test.processPendingSubtests (node:internal/test_runner/test:974:7)\\n  ...\\n# Subtest: 技能依赖必须指向参与发布的声明名且无环\\nnot ok 7 - 技能依赖必须指向参与发布的声明名且无环\\n  ---\\n  duration_ms: 14.837295\\n  type: 'test'\\n  location: '/tmp/foundry-release-workflow.lxYbT5/test/packages/skills/tests/distribution/runner-archive.test.mjs:254:1'\\n  failureType: 'testCodeFailure'\\n  error: \\\"ENOENT: no such file or directory, copyfile '/tmp/foundry-release-workflow.lxYbT5/test/LICENSE' -> '/tmp/foundry-distribution-wYUiG4/project/LICENSE'\\\"\\n  code: 'ENOENT'\\n  stack: |-\\n    copyFileSync (node:fs:3210:11)\\n    fixture (file:///tmp/foundry-release-workflow.lxYbT5/test/packages/skills/tests/distribution/runner-archive.test.mjs:66:3)\\n    TestContext.<anonymous> (file:///tmp/foundry-release-workflow.lxYbT5/test/packages/skills/tests/distribution/runner-archive.test.mjs:258:19)\\n    Test.runInAsyncScope (node:async_hooks:227:14)\\n    Test.run (node:internal/test_runner/test:1402:25)\\n    Test.processPendingSubtests (node:internal/test_runner/test:974:18)\\n    Test.postRun (node:internal/test_runner/test:1542:19)\\n    Test.run (node:internal/test_runner/test:1467:12)\\n    async Test.processPendingSubtests (node:internal/test_runner/test:974:7)\\n  ...\\n# Subtest: Vite 默认及显式 mode 在同进程配置和插件中保持一致\\nok 8 - Vite 默认及显式 mode 在同进程配置和插件中保持一致\\n  ---\\n  duration_ms: 800.851337\\n  type: 'test'\\n  ...\\n1..8\\n# tests 8\\n# suites 0\\n# pass 2\\n# fail 6\\n# cancelled 0\\n# skipped 0\\n# todo 0\\n# duration_ms 1950.641545\\n[ELIFECYCLE] Command failed with exit code 1.\\nError: ERR_PNPM_RECURSIVE_RUN_FIRST_FAIL\\n\\n  × \\\"pnpm recursive run\\\" failed in /tmp/foundry-release-workflow.lxYbT5/test/\\n  │ packages/skills\\n\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"Actionlint\",{\"chunk_id\":\"049b6b\",\"wall_time_seconds\":1.003203832,\"session_id\":20349,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"现有包测试\",{\"chunk_id\":\"ccd213\",\"wall_time_seconds\":1.002475526,\"session_id\":86333,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"下载进度\",{\"chunk_id\":\"8e3411\",\"wall_time_seconds\":1.020867964,\"exit_code\":0,\"original_token_count\":210,\"output\":\"resolve\\nScope: all 5 workspace projects\\n[WARN] The store at /home/ena/.local/share/pnpm/store/v11 is not used because packages cannot be hard linked from it into this project. Using the store at /tmp/.pnpm-store/v11 instead. Set storeDir to choose the store.\\nDone in 12.6s using pnpm v12.16.1\\ntest-install\\n+ typescript 6.0.3\\n\\nDone in 2m 43.5s using pnpm v12.16.1\\ntest-deps\\ndist/uno-config/index.js     3.51 kB │ gzip: 1.54 kB\\n\\n✓ built in 244ms\\ngate\\n  × \\\"pnpm recursive run\\\" failed in /tmp/foundry-release-workflow.lxYbT5/test/\\n  │ packages/skills\\n\\n# todo 0\\n# duration_ms 11983.782694\\n隔离连续发布\\nfirst 发布与独立读取通过\\nsecond 发布与独立读取通过\\n固定归档冲突终止\\n中途写入失败，版本表保留且请求无重试\\n源 ETag 变化时保留竞争方写入的版本表\\n读表失败时没有写入\\n\"}]}"
  }
]
~~~

<!-- foundry-event 258a3ea4ea5eaf88e3388c16cf18f7864228a7ecfa976e888edcdfd3c5cc975e -->

## 进度原话

- 来源定位：字节 16218286

<!-- prettier-ignore -->
~~~text
三组发布测试在当前工作区已通过，共 44 项 Node 用例和 6 个隔离发布场景。干净目录复验漏带了仓库的 `LICENSE`，我会补齐快照后重跑。
~~~

<!-- foundry-event ef275e503336233b9a98ff4082c413a05d8d56c4ee0e07e9359604a9c15531f4 -->

## 宿主命令执行

- 来源定位：字节 16224001

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'sed -n '\"'\"'116,145p'\"'\"' specs/skills/003-skills-release-pipeline/quickstart.md; rg -n -A14 '\"'\"'^### (用户已确认的写法|Bash、PowerShell 和文件副作用|工作流和容器构建)'\"'\"' specs/skills/003-skills-release-pipeline/coding-style.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 6f236c5d97d8e591736ec56f02b7a663c7c589320906de820a1dd610b8feb2e0 -->

## 工具结果 `exec-e28ae616-0d88-41e3-8791-3b361e23f621`

- 来源定位：字节 16224001

<!-- prettier-ignore -->
~~~text
  aws --endpoint-url "$RELEASE_R2_ENDPOINT" s3api get-object \
    --bucket "$RELEASE_BUCKET" --key "release/$RELEASE_VERSION/skills.tar.gz" "$readback_dir/skills.tar.gz"
  aws --endpoint-url "$RELEASE_R2_ENDPOINT" s3api get-object \
    --bucket "$RELEASE_BUCKET" --key install.sh "$readback_dir/install.sh"
  aws --endpoint-url "$RELEASE_R2_ENDPOINT" s3api get-object \
    --bucket "$RELEASE_BUCKET" --key release.json "$readback_dir/release.json"
  archive_sha256="$(sha256sum "$CANDIDATE_ARCHIVE" | cut -d ' ' -f 1)"
  archive_bytes="$(wc -c < "$CANDIDATE_ARCHIVE")"
  readback_sha256="$(sha256sum "$readback_dir/skills.tar.gz" | cut -d ' ' -f 1)"
  readback_bytes="$(wc -c < "$readback_dir/skills.tar.gz")"
  [[ "$readback_sha256" == "$archive_sha256" ]] || { printf '%s\n' '归档 SHA-256 不匹配' >&2; exit 1; }
  [[ "$readback_bytes" == "$archive_bytes" ]] || { printf '%s\n' '归档字节长度不匹配' >&2; exit 1; }
  cmp "$CANDIDATE_ENTRY" "$readback_dir/install.sh"
  jq -e --arg version "$RELEASE_VERSION" --arg url "$CANDIDATE_ARCHIVE_URL" \
    --arg sha256 "$archive_sha256" --argjson bytes "$archive_bytes" \
    '.[0] | .version == $version and .url == $url and .sha256 == $sha256 and .bytes == $bytes' \
    "$readback_dir/release.json"
)
```

在该次发布完成后单独回读。若已发生后续发布，当前根对象可能属于随后运行，使用已有的同次验收证据或另作授权验收。预期归档实际 SHA-256 和字节数一致，入口原字节一致，首条的 version、url、bytes、sha256 全部对应实际候选和归档键。任一读取或比对失败即结束本次验收并返回失败。第一次明确缺表、第二次含历史及故障结果各按实际过程记录。缺公网域时使用认证 S3 回读证据。

## 5. 公网验证与生产接入

完成三组门禁和测试桶回读后，可依授权接入手动生产入口。每次手动运行对该次所选提交实际执行三组门禁。核对测试、`production` 模式的发布构建和交接候选的 SHA 一致以及生产桶身份。检查候选归档不含 `profile` 技能、插件及适用派生内容，并具备构建契约要求的完整发布材料。分别以门禁失败、跳过、缺结果和候选 SHA 不符进行受控验收，预期均无部署。

测试桶公网下载安装在实际 HTTPS 根和授权具备后独立执行。先核对该次候选入口绑定的真实下载根和实际版本表。历史条目若存认证 S3 地址，备份版本表并按对象键逐项核对归档长度和摘要。取得维护者授权后迁移必要 URL，确认回读只改变下载地址，版本、顺序和固定归档保持一致。记录迁移及缓存核对结果。 [下载根与切换](contracts/build-and-publish.md#下载根与切换)

```bash
(
165:### 用户已确认的写法
166-
167-- 构建插件职责独立，在各自模块扫描所需来源，由 Vite 入口组装，避免用一个大函数容纳全部插件或自建共享上下文。用户已取消强制组合式函数或工厂封装，也取消声明必须置于工厂内部的要求。主线引擎当前会调用动态子插件的默认导出工厂。这是该入口的加载协议，普通模块的组织可按职责选择。 [原始决定](../001-skills-distribution/requirements/raw/2026-11-11-independent-plugins.md#后续移除写法约束) · [职责与范围](../001-skills-distribution/requirements/discussions/2026-11-11-independent-plugins.md#取消组合式函数写法) · [现行子插件加载](../../../packages/skills/build/core/vite-plugin-engine/index.ts)
168-- 安装入口以源脚本交给构建处理。用户在原始讨论中选定先做一个 `install.sh`，抽象留到逻辑确定时，并要求安装按环境检查、下载、完整度校验推进。消费端使用临时目录，新增依赖按安装入口需求准备，避免全局安装。现行 curl 插件读取源模板并压缩为构建资产。 [安装写法原始输入](../001-skills-distribution/requirements/raw/2026-11-14-install-shell-flow.md) · [curl 插件](../../../packages/skills/build/core/vite-plugin-curl/index.ts)
169-
170-迁移记录确认主线保留了用户手写中间态。个人写法以能回查的历史样本和以上直接决定为依据。现行代码含不同阶段和来源的实现，下面记录可用于同包改动的惯例及例外。 [迁移执行记录](../001-skills-distribution/implementation/repository-migration-execution.md) · [手写样本](#手写风格样本)
171-
172-## 分语言与场景的源码惯例
173-
174-### TypeScript、JavaScript 和共享配置
175-
176-- 主线和共享预设常用两空格、单引号、语句末省略分号、多行对象和数组尾逗号。类型依赖独立使用 `import type`，Node 内置模块使用 `node:`，短分支用卫语句。共享 ESLint 采用 Antfu 预设，实际校验按 workspace 配置。CSS 声明仍使用分号，TS 个别表达式有用于自动分号插入防护的前置分号。 [共享 ESLint](../../../packages/preset-config/src/eslint-config/index.ts) · [资产复制插件](../../../packages/preset-config/build/plugin/copyJsonAssets.plugin.ts) · [前置分号实例](../../../packages/preset-config/src/utils/defu-replace-array.ts) · [站点 CSS](../../../apps/docs/app/assets/css/main.css)
177-- 共享类型配置为严格 ESNext 和 Bundler 解析，启用 `noUncheckedIndexedAccess` 与 `verbatimModuleSyntax`。主线启用 `erasableSyntaxOnly`，遵循 `#build`、`#utils` 等包内 `imports` 和现有 `.ts` 相对导入惯例。紧急版单独采用 ES2023、NodeNext 和 `exactOptionalPropertyTypes`，使用 `.js` 相对导入，构建入口也有类插件。跨包从各包声明的 `exports` 和 workspace 依赖进入。 [共享 TSConfig](../../../packages/preset-config/src/tsconfig-json/tsconfig.json) · [预设公开入口](../../../packages/preset-config/package.json) · [主线 TSConfig](../../../packages/skills/tsconfig.json) · [主线包内导入](../../../packages/skills/package.json) · [紧急版 TSConfig](../../../packages/skills-distribution-urgent/tsconfig.json) · [紧急版类插件](../../../packages/skills-distribution-urgent/build/plugins/content.ts)
178-- 配置入口以 `const` 泛型保留调用方的字面量类型。目录扫描先验证文件和配置，再挑选与排序；紧急版外部数据边界可见 `unknown`、类型收窄和显式返回类型。按模块现有职责采用这些写法。新增和语义变化的声明遵守中文多行 JSDoc，旧代码中已有单行注释和未注释声明。 [主线配置工厂](../../../packages/skills/utils/define-collection-handle.ts) · [目录扫描器](../../../packages/skills/build/utils/scan-skills.ts) · [紧急版边界验证](../../../packages/skills-distribution-urgent/build/distribution/validate.ts) · [JSDoc 规范](../../../packages/skills/src/coding/document-changed-symbols/SKILL.md)
179-- **命名与职责**。函数和值用 `camelCase`，类型、接口和类用 `PascalCase`。用 `directory`、`packageName`、`source`、`target` 表示各阶段数据的含义。主线插件目录用 `vite-plugin-*`，入口一般为 `index.ts`，配套 Bash 用 `*.source.sh`。文档站 Vue 组件用 PascalCase 文件名，动态路由文件按 Nuxt 的目录约定。 [技能扫描器](../../../packages/skills/build/utils/scan-skills.ts) · [引擎插件](../../../packages/skills/build/core/vite-plugin-engine/index.ts) · [文档站导航组件](../../../apps/docs/app/components/DocsSidebar.vue)
--
253:### Bash、PowerShell 和文件副作用
254-
255-- **脚本结构和输出**。主线 3 份 Bash 安装模板用 `#!/usr/bin/env bash` 和 `set -euo pipefail`，常见两空格缩进、`snake_case` 和 `printf ... >&2`。引擎完成子脚本和执行计划预检后再按序运行。隐藏安装的结果区分已处理、跳过和失败。 [curl 模板](../../../packages/skills/build/core/vite-plugin-curl/install.source.sh) · [引擎模板](../../../packages/skills/build/core/vite-plugin-engine/install.source.sh) · [隐藏安装模板](../../../packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh)
256-- 开发挂载脚本为失败阶段和退出码留记录，从临时位置准备内容后提交；开发链接脚本仍可见大写路径变量和 `echo`。紧急版及主线 `script/old` 中的 4 对 PowerShell 脚本逐字节相同，可回查 `-LiteralPath`、动词名词函数和 `try/finally`。紧急版的正式验证范围为 Linux、Codex、项目级。Spec Kit 的 Bash 入口有上游派生来源。 [开发挂载](../../../scripts/dev/mount-speckit.sh) · [开发链接](../../../scripts/dev/actions/link-skills/link-skills.sh) · [PowerShell 样本](../../../packages/skills-distribution-urgent/script/mount-entry/mount-entry.ps1) · [紧急版验证范围](../../../packages/skills-distribution-urgent/README.md) · [夹具来源](../../../licenses/README.md)
257-- **参数、路径和进程退出**。用 `case` 区分开关与位置参数，用 Bash 数组保存及转发每个参数，用双引号保留路径边界。对可能带空格或换行的文件路径，现行安装器用 `find -print0` 和 `read -r -d ''`。脚本在调用点捕获退出码，分别报告安装、后置步骤和已完成项。 [curl 参数与复制](../../../packages/skills/build/core/vite-plugin-curl/install.source.sh) · [引擎子进程](../../../packages/skills/build/core/vite-plugin-engine/install.source.sh)
258-- **临时资源和目标目录**。依赖检查先于临时目录与安装动作。创建单次运行专用目录后立即注册 `EXIT` 清理，并将依赖安装结果和缓存放在目录内。写入目标前检查现存项，多个操作依赖同一份状态时参照隐藏安装脚本的锁和结果文件。 [下载与清理](../../../packages/skills/build/core/vite-plugin-curl/install.source.sh#L18) · [目录锁](../../../packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh)
259-
260-依赖缺失时在创建临时目录前退出。摘自主线 curl 模板的依赖检查。 [源码](../../../packages/skills/build/core/vite-plugin-curl/install.source.sh#L18)
261-
262-```bash
263-for tool in curl node npm tar uv; do
264-  if ! command -v "$tool" >/dev/null 2>&1; then
265-    printf '缺少依赖：%s，请先安装。\n' "$tool" >&2
266-    exit 2
267-  fi
--
271:### 工作流和容器构建
272-
273-- `.github/workflows` 中有 3 个实际工作流文件和 1 个生产示例。release 调用通用工作流，部署按目标管理并发，使用最小所需权限、触发提交的 SHA 和不持久化凭据的检出方式。构建、排序打包、摘要和上传各用独立具名步骤，普通配置从 `vars` 读取，凭据用 `secrets` 引用。目前测试入口的 `passed` 仍是占位输出。 [release 调用](../../../.github/workflows/skills-deploy-release.yml) · [通用工作流](../../../.github/workflows/skills-deploy-common.yml) · [测试占位](../../../.github/workflows/skills-test.yml) · [生产示例](../../../.github/workflows/skills-deploy-prod.yml.example)
274-- T001 基线中的 Dockerfile 使用指定镜像标签的 mise 构建阶段和 `scratch` 产物阶段，容器归档的目录为 `engine` 与 `skill`。通用工作流另行归档整个 `dist`。查看构建或归档惯例时，应按具体入口核对上下文、命令和产物范围。 [历史容器验收](implementation/T008.md#容器导出与归档) · [通用工作流打包](../../../.github/workflows/skills-deploy-common.yml)
275-- **工作流接口与结果传递**。用稳定的英文标识供 YAML 和调用者引用，面向执行日志的步骤 `name` 用简洁中文。`workflow_call` 声明输入、输出和凭据，调用者用 `needs` 读取前置结果。机器读取的输出写到 `$GITHUB_OUTPUT`，供人查看的摘要写到 `$GITHUB_STEP_SUMMARY`。 [测试工作流](../../../.github/workflows/skills-test.yml) · [release 工作流](../../../.github/workflows/skills-deploy-release.yml) · [通用工作流](../../../.github/workflows/skills-deploy-common.yml)
276-
277-### 测试和夹具
278-
279-- Node 分发测试常用 `node:test` 和 `node:assert/strict`，以中文描述预期行为。临时目录用 `t.after` 或 `finally` 清理，子进程用参数数组，按用例显式设置 `cwd`、`env` 和超时。对退出码、标准输出和真实产物分别断言。会话工作流中也有直接运行的顶层探针，主线分发入口分别记录通过、失败、未执行和部分执行。 [技能构建测试](../../../packages/skills/tests/distribution/vite-plugin-skill.test.mjs) · [挂载回归](../../../packages/skills/tests/distribution/speckit-mount.test.mjs) · [会话探针](../../../packages/skills/tests/conversation-workflow/recording-host.test.mjs) · [分发测试入口](../../../packages/skills/tests/distribution/test-distribution.mjs)
280-- MCP 用 pytest 的 `tmp_path`、合成清单、`raises(match=...)` 和每例独立的 FastMCP 实例。主线 Python 从包脚本启动 `unittest discover`，常用 `TemporaryDirectory`、`addCleanup`、显式子进程参数和产物读回。 [MCP 清单测试](../../../apps/mcp/tests/test_registry.py) · [MCP 服务测试](../../../apps/mcp/tests/test_server.py) · [主线测试入口](../../../packages/skills/package.json) · [主线安装回归](../../../packages/skills/tests/test_register_commands.py)
281-- 旧脚本及夹具保留历史基线。现行 Node 工作流用例核对实际发布入口、检出提交和制品交接，归档用例执行真实 Vite 构建并比对 payload 成员及摘要。`test_shadow_runtime.py` 读取退役运行时作为历史对照。 [工作流测试](../../../packages/skills/tests/distribution/pipeline-workflow.test.mjs) · [归档测试](../../../packages/skills/tests/distribution/runner-archive.test.mjs) · [退役运行时测试](../../../packages/skills/tests/test_shadow_runtime.py) · [原基线结果](implementation/T001.md#实际复跑结果)
282-- **从入口验证行为**。挂载测试用真实 Vite 钩子生成内存资产，读取脚本并通过 Bash 执行，只用临时记录器替换外部 `specify`。用例检查真实状态、输出文件和临时目录。失败场景也断言后续调用数及清理结果。 [内存构建与调用边界](../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L41) · [失败与清理用例](../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L126)
283-
284-挂载测试让同一用例保留退出码证据，并验证失败后只调用一次外部 CLI、临时目录为空。摘自失败回归。 [源码](../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L136)
285-

~~~

<!-- foundry-event 017cfb7286fa6db1e1c9447e4d820832c0f2c63bdd6cdafe1a98d7f75eff15bf -->

## 宿主命令执行

- 来源定位：字节 16241809

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -euo pipefail\nrelease_gate_fixture=\"$(mktemp -d -t foundry-gate-fixture.XXXXXX)\"\nrelease_gate_runner=\"$PWD/packages/skills/tests/distribution/test-release.sh\"\ncd \"$release_gate_fixture\"\nmkdir -p tests/distribution\nprintf '\"'\"'import test from \"node:test\"\\ntest(\"passed\", () => {})\\n'\"'\"' > tests/distribution/runner-archive.test.mjs\nprintf '\"'\"'import test from \"node:test\"\\ntest.skip(\"skipped\", () => {})\\n'\"'\"' > tests/distribution/collection-mode.test.mjs\nprintf '\"'\"'import test from \"node:test\"\\ntest(\"passed\", () => {})\\n'\"'\"' > tests/distribution/vite-mode.test.mjs\nif bash \"$release_gate_runner\" > skip.log 2>&1; then\n  printf '\"'\"'%s\\n'\"'\"' '\"'\"'跳过用例被放行'\"'\"' >&2\n  exit 1\nfi\nrg '\"'\"'^# skipped 1$'\"'\"' skip.log\nrm tests/distribution/collection-mode.test.mjs\nif bash \"$release_gate_runner\" > missing.log 2>&1; then\n  printf '\"'\"'%s\\n'\"'\"' '\"'\"'缺少测试被放行'\"'\"' >&2\n  exit 1\nfi\nrg '\"'\"'Could not find|ERR_MODULE_NOT_FOUND|not ok'\"'\"' missing.log'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event e87d094fce296326e5f1da8befe70ead4e07d2af1af5a47066d3f086c0a9216b -->

## 工具结果 `exec-cf970c29-3d81-462f-9501-17dd7c7065e1`

- 来源定位：字节 16241809

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event a7dc5c9c7e199287da9e98d3c60b8efbc6ee7737ff58e92fe990996bcc0c6516 -->

## 工具调用 `Bash` · `exec-e28ae616-0d88-41e3-8791-3b361e23f621`

- 来源定位：工具事件 exec-e28ae616-0d88-41e3-8791-3b361e23f621

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "sed -n '116,145p' specs/skills/003-skills-release-pipeline/quickstart.md; rg -n -A14 '^### (用户已确认的写法|Bash、PowerShell 和文件副作用|工作流和容器构建)' specs/skills/003-skills-release-pipeline/coding-style.md"
}
~~~

<!-- foundry-event 4709b80435af92fca05228491bb19f58e292c776fd4f5266e52ca8ab306eab3b -->

## 工具调用 `exec` · `call_f551761a5ad5402d993ec1984487fff3`

- 来源定位：字节 16219319

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const commands = [
  ["锁定构建复验", `set -euo pipefail
release_snapshot=/tmp/foundry-release-workflow.lxYbT5
git ls-files --error-unmatch LICENSE
for release_phase in test build; do
  cp LICENSE "$release_snapshot/$release_phase/"
done
export CI=true
export PATH="/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH"
cd "$release_snapshot/test"
pnpm --filter @foundry/skills run test:release >"$release_snapshot/gate.log" 2>&1 ||
  { tail -n 50 "$release_snapshot/gate.log"; exit 1; }
rg '^# (tests|pass|fail|skipped) |发布与独立读取通过$|没有写入$' "$release_snapshot/gate.log"
cd "$release_snapshot/build"
cp "$release_snapshot/test/pnpm-lock.yaml" .
pnpm install --frozen-lockfile --ignore-scripts >"$release_snapshot/build-install.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/build-install.log"; exit 1; }
pnpm --filter '@foundry/skills^...' run build >"$release_snapshot/build-deps.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/build-deps.log"; exit 1; }
pnpm --filter @foundry/skills run build --mode release >"$release_snapshot/build.log" 2>&1 ||
  { tail -n 30 "$release_snapshot/build.log"; exit 1; }
cmp "$release_snapshot/test/pnpm-lock.yaml" pnpm-lock.yaml
jq '{ packageVersion, releaseTimestamp, sha256 }' packages/skills/dist/core/VERSION.JSON
test -s packages/skills/dist/core/payload.gz
test -s packages/skills/dist/core/install.sh`],
  ["测试门禁拒绝跳过与缺结果", `set -euo pipefail
release_gate_fixture="$(mktemp -d -t foundry-gate-fixture.XXXXXX)"
release_gate_runner="$PWD/packages/skills/tests/distribution/test-release.sh"
cd "$release_gate_fixture"
mkdir -p tests/distribution
printf 'import test from "node:test"\\ntest("passed", () => {})\\n' > tests/distribution/runner-archive.test.mjs
printf 'import test from "node:test"\\ntest.skip("skipped", () => {})\\n' > tests/distribution/collection-mode.test.mjs
printf 'import test from "node:test"\\ntest("passed", () => {})\\n' > tests/distribution/vite-mode.test.mjs
if bash "$release_gate_runner" > skip.log 2>&1; then
  printf '%s\\n' '跳过用例被放行' >&2
  exit 1
fi
rg '^# skipped 1$' skip.log
rm tests/distribution/collection-mode.test.mjs
if bash "$release_gate_runner" > missing.log 2>&1; then
  printf '%s\\n' '缺少测试被放行' >&2
  exit 1
fi
rg 'Could not find|ERR_MODULE_NOT_FOUND|not ok' missing.log`],
  ["验收说明和风格", "sed -n '116,145p' specs/skills/003-skills-release-pipeline/quickstart.md; rg -n -A14 '^### (用户已确认的写法|Bash、PowerShell 和文件副作用|工作流和容器构建)' specs/skills/003-skills-release-pipeline/coding-style.md"],
];
const calls = commands.map(async ([key,cmd])=>[key,await tools.exec_command({cmd,yield_time_ms:1000,max_output_tokens:2600})]);
calls.push(...[["Actionlint",20349],["现有包测试",86333]].map(async ([key,session_id])=>[key,await tools.write_stdin({session_id,chars:"",yield_time_ms:1000,max_output_tokens:1500})]));
(await Promise.allSettled(calls)).forEach(r=>{
  if (r.status==="fulfilled") store(`skills-test-pipeline:${r.value[0]}:result`,r.value[1]);
  text(r);
});

~~~

<!-- foundry-event 045664800509087dc8031d99d2d65a2b7b2d89326dbff9fdf22f7fccbfaab517 -->

## 工具结果 `call_f551761a5ad5402d993ec1984487fff3`

- 来源定位：字节 16240350

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:185
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 6dc1e24a97227128f0620dabf76c739f5a36d2857631b587a80de1b709ca317c -->

## 工具调用 `wait` · `call_49f1b9aa8f99456ea229d38af4483ed7`

- 来源定位：字节 16261668

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:185","yield_time_ms":10000,"max_tokens":10000}
~~~

<!-- foundry-event f1ca93096abe097083bfdc8708329ee78813290eed6b085b71e0962a9bc99153 -->

## 工具结果 `call_49f1b9aa8f99456ea229d38af4483ed7`

- 来源定位：字节 16263194

<!-- prettier-ignore -->
~~~~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 8.5 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"锁定构建复验\",{\"chunk_id\":\"26fcc9\",\"wall_time_seconds\":1.001770213,\"session_id\":65027,\"original_token_count\":2,\"output\":\"LICENSE\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"测试门禁拒绝跳过与缺结果\",{\"chunk_id\":\"8962f9\",\"wall_time_seconds\":1.000992255,\"session_id\":28439,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"验收说明和风格\",{\"chunk_id\":\"8c3c66\",\"wall_time_seconds\":0.588575727,\"exit_code\":0,\"original_token_count\":3710,\"output\":\"Warning: truncated output (original token count: 3710)\\nTotal output lines: 77\\n\\n  aws --endpoint-url \\\"$RELEASE_R2_ENDPOINT\\\" s3api get-object \\\\\\n    --bucket \\\"$RELEASE_BUCKET\\\" --key \\\"release/$RELEASE_VERSION/skills.tar.gz\\\" \\\"$readback_dir/skills.tar.gz\\\"\\n  aws --endpoint-url \\\"$RELEASE_R2_ENDPOINT\\\" s3api get-object \\\\\\n    --bucket \\\"$RELEASE_BUCKET\\\" --key install.sh \\\"$readback_dir/install.sh\\\"\\n  aws --endpoint-url \\\"$RELEASE_R2_ENDPOINT\\\" s3api get-object \\\\\\n    --bucket \\\"$RELEASE_BUCKET\\\" --key release.json \\\"$readback_dir/release.json\\\"\\n  archive_sha256=\\\"$(sha256sum \\\"$CANDIDATE_ARCHIVE\\\" | cut -d ' ' -f 1)\\\"\\n  archive_bytes=\\\"$(wc -c < \\\"$CANDIDATE_ARCHIVE\\\")\\\"\\n  readback_sha256=\\\"$(sha256sum \\\"$readback_dir/skills.tar.gz\\\" | cut -d ' ' -f 1)\\\"\\n  readback_bytes=\\\"$(wc -c < \\\"$readback_dir/skills.tar.gz\\\")\\\"\\n  [[ \\\"$readback_sha256\\\" == \\\"$archive_sha256\\\" ]] || { printf '%s\\\\n' '归档 SHA-256 不匹配' >&2; exit 1; }\\n  [[ \\\"$readback_bytes\\\" == \\\"$archive_bytes\\\" ]] || { printf '%s\\\\n' '归档字节长度不匹配' >&2; exit 1; }\\n  cmp \\\"$CANDIDATE_ENTRY\\\" \\\"$readback_dir/install.sh\\\"\\n  jq -e --arg version \\\"$RELEASE_VERSION\\\" --arg url \\\"$CANDIDATE_ARCHIVE_URL\\\" \\\\\\n    --arg sha256 \\\"$archive_sha256\\\" --argjson bytes \\\"$archive_bytes\\\" \\\\\\n    '.[0] | .version == $version and .url == $url and .sha256 == $sha256 and .bytes == $bytes' \\\\\\n    \\\"$readback_dir/release.json\\\"\\n)\\n```\\n\\n在该次发布完成后单独回读。若已发生后续发布，当前根对象可能属于随后运行，使用已有的同次验收证据或另作授权验收。预期归档实际 SHA-256 和字节数一致，入口原字节一致，首条的 version、url、bytes、sha256 全部对应实际候选和归档键。任一读取或比对失败即结束本次验收并返回失败。第一次明确缺表、第二次含历史及故障结果各按实际过程记录。缺公网域时使用认证 S3 回读证据。\\n\\n## 5. 公网验证与生产接入\\n\\n完成三组门禁和测试桶回读后，可依授权接入手动生产入口。每次手动运行对该次所选提交实际执行三组门禁。核对测试、`production` 模式的发布构建和交接候选的 SHA 一致以及生产桶身份。检查候选归档不含 `profile` 技能、插件及适用派生内容，并具备构建契约要求的完整发布材料。分别以门禁失败、跳过、缺结果和候选 SHA 不符进行受控验收，预期均无部署。\\n\\n测试桶公网下载安装在实际 HTTPS 根和授权具备后独立执行。先核对该次候选入口绑定的真实下载根和实际版本表。历史条目若存认证 S3 地址，备份版本表并按对象键逐项核对归档长度和摘要。取得维护者授权后迁移必要 URL，确认回读只改变下载地址，版本、顺序和固定归档保持一致。记录迁移及缓存核对结果。 [下载根与切换](contracts/build-and-publish.md#下载根与切换)\\n\\n```bash\\n(\\n165:### 用户已确认的写法\\n166-\\n167-- 构建插件职责独立，在各自模块扫描所需来源，由 Vite 入口组装，避免用一个大函数容纳全部插件或自建共享上下文。用户已取消强制组合式函数或工厂封装，也取消声明必须置于工厂内部的要求。主线引擎当前会调用动态子插件的默认导出工厂。这是该入口的加载协议，普通模块的组织可按职责选择。 [原始决定](../001-skills-distribution/requirements/raw/2026-11-11-independent-plugins.md#后续移除写法约束) · [职责与范围](../001-skills-distribution/requirements/discussions/2026-11-11-independent-plugins.md#取消组合式函数写法) · [现行子插件加载](../../../packages/skills/build/core/vite-plugin-engine/index.ts)\\n168-- 安装入口以源脚本交给构建处理。用户在原始讨论中选定先做一个 `install.sh`，抽象留到逻辑确定时，并要求安装按环境检查、下载、完整度校验推进。消费端使用临时目录，新增依赖按安装入口需求准备，避免全局安装。现行 curl 插件读取源模板并压缩为构建资产。 [安装写法原始输入](../001-skills-distribution/requirements/raw/2026-11-14-install-shell-flow.md) · [curl 插件](../../../packages/skills/build/core/vite-plugin-curl/index.ts)\\n169-\\n170-迁移记录确认主线保留了用户手写中间态。个人写法以能回查的历史样本和以上直接决定为依据。现行代码含不同阶段和来源的实现，下面记录可用于同包改动的惯例及例外。 [迁移执行记录](../001-skills-distribution/implementation/repository-migration-execution.md) · [手写样本](#手写风格样本)\\n171-\\n172-## 分语言与场景的源码惯例\\n173-\\n174-### TypeScript、JavaScript 和共享配置\\n175-\\n176-- 主线和共享预设常用两空格、单引号、语句末省略分号、多行对象和数组尾逗号。类型依赖独立使用 `import type`，Node 内置模块使用 `node:`，短分支用卫语句。共享 ESLint 采用 Antfu 预设，实际校验按 workspace 配置。CSS 声明仍使用分号，TS 个别表达式有用于自动分号插入防护的前置分号。 [共享 ESLint](../../../packages/preset-config/src/eslint-config/index.ts) · [资产复制插件](../../../packages/preset-config/build/plugin/copyJsonAssets.plugin.ts) · [前置分号实例](../../…1110 tokens truncated…专用目录后立即注册 `EXIT` 清理，并将依赖安装结果和缓存放在目录内。写入目标前检查现存项，多个操作依赖同一份状态时参照隐藏安装脚本的锁和结果文件。 [下载与清理](../../../packages/skills/build/core/vite-plugin-curl/install.source.sh#L18) · [目录锁](../../../packages/skills/build/core/vite-plugin-engine/sub-plugins/vite-plugin-hidden-install/hidden-install.source.sh)\\n259-\\n260-依赖缺失时在创建临时目录前退出。摘自主线 curl 模板的依赖检查。 [源码](../../../packages/skills/build/core/vite-plugin-curl/install.source.sh#L18)\\n261-\\n262-```bash\\n263-for tool in curl node npm tar uv; do\\n264-  if ! command -v \\\"$tool\\\" >/dev/null 2>&1; then\\n265-    printf '缺少依赖：%s，请先安装。\\\\n' \\\"$tool\\\" >&2\\n266-    exit 2\\n267-  fi\\n--\\n271:### 工作流和容器构建\\n272-\\n273-- `.github/workflows` 中有 3 个实际工作流文件和 1 个生产示例。release 调用通用工作流，部署按目标管理并发，使用最小所需权限、触发提交的 SHA 和不持久化凭据的检出方式。构建、排序打包、摘要和上传各用独立具名步骤，普通配置从 `vars` 读取，凭据用 `secrets` 引用。目前测试入口的 `passed` 仍是占位输出。 [release 调用](../../../.github/workflows/skills-deploy-release.yml) · [通用工作流](../../../.github/workflows/skills-deploy-common.yml) · [测试占位](../../../.github/workflows/skills-test.yml) · [生产示例](../../../.github/workflows/skills-deploy-prod.yml.example)\\n274-- T001 基线中的 Dockerfile 使用指定镜像标签的 mise 构建阶段和 `scratch` 产物阶段，容器归档的目录为 `engine` 与 `skill`。通用工作流另行归档整个 `dist`。查看构建或归档惯例时，应按具体入口核对上下文、命令和产物范围。 [历史容器验收](implementation/T008.md#容器导出与归档) · [通用工作流打包](../../../.github/workflows/skills-deploy-common.yml)\\n275-- **工作流接口与结果传递**。用稳定的英文标识供 YAML 和调用者引用，面向执行日志的步骤 `name` 用简洁中文。`workflow_call` 声明输入、输出和凭据，调用者用 `needs` 读取前置结果。机器读取的输出写到 `$GITHUB_OUTPUT`，供人查看的摘要写到 `$GITHUB_STEP_SUMMARY`。 [测试工作流](../../../.github/workflows/skills-test.yml) · [release 工作流](../../../.github/workflows/skills-deploy-release.yml) · [通用工作流](../../../.github/workflows/skills-deploy-common.yml)\\n276-\\n277-### 测试和夹具\\n278-\\n279-- Node 分发测试常用 `node:test` 和 `node:assert/strict`，以中文描述预期行为。临时目录用 `t.after` 或 `finally` 清理，子进程用参数数组，按用例显式设置 `cwd`、`env` 和超时。对退出码、标准输出和真实产物分别断言。会话工作流中也有直接运行的顶层探针，主线分发入口分别记录通过、失败、未执行和部分执行。 [技能构建测试](../../../packages/skills/tests/distribution/vite-plugin-skill.test.mjs) · [挂载回归](../../../packages/skills/tests/distribution/speckit-mount.test.mjs) · [会话探针](../../../packages/skills/tests/conversation-workflow/recording-host.test.mjs) · [分发测试入口](../../../packages/skills/tests/distribution/test-distribution.mjs)\\n280-- MCP 用 pytest 的 `tmp_path`、合成清单、`raises(match=...)` 和每例独立的 FastMCP 实例。主线 Python 从包脚本启动 `unittest discover`，常用 `TemporaryDirectory`、`addCleanup`、显式子进程参数和产物读回。 [MCP 清单测试](../../../apps/mcp/tests/test_registry.py) · [MCP 服务测试](../../../apps/mcp/tests/test_server.py) · [主线测试入口](../../../packages/skills/package.json) · [主线安装回归](../../../packages/skills/tests/test_register_commands.py)\\n281-- 旧脚本及夹具保留历史基线。现行 Node 工作流用例核对实际发布入口、检出提交和制品交接，归档用例执行真实 Vite 构建并比对 payload 成员及摘要。`test_shadow_runtime.py` 读取退役运行时作为历史对照。 [工作流测试](../../../packages/skills/tests/distribution/pipeline-workflow.test.mjs) · [归档测试](../../../packages/skills/tests/distribution/runner-archive.test.mjs) · [退役运行时测试](../../../packages/skills/tests/test_shadow_runtime.py) · [原基线结果](implementation/T001.md#实际复跑结果)\\n282-- **从入口验证行为**。挂载测试用真实 Vite 钩子生成内存资产，读取脚本并通过 Bash 执行，只用临时记录器替换外部 `specify`。用例检查真实状态、输出文件和临时目录。失败场景也断言后续调用数及清理结果。 [内存构建与调用边界](../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L41) · [失败与清理用例](../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L126)\\n283-\\n284-挂载测试让同一用例保留退出码证据，并验证失败后只调用一次外部 CLI、临时目录为空。摘自失败回归。 [源码](../../../packages/skills/tests/distribution/speckit-mount.test.mjs#L136)\\n285-\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"Actionlint\",{\"chunk_id\":\"9259bb\",\"wall_time_seconds\":0.000021367,\"exit_code\":1,\"original_token_count\":74,\"output\":\"1.7.12\\ninstalled by downloading from release page\\nbuilt with go1.26.1 compiler for linux/amd64\\n.github/workflows/skills-pipeline-release.yml:22:3: unexpected key \\\"queue\\\" for \\\"concurrency\\\" section. expected one of \\\"cancel-in-progress\\\", \\\"group\\\" [syntax-check]\\n   |\\n22 |   queue: max\\n   |   ^~~~~~\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"现有包测试\",{\"chunk_id\":\"008199\",\"wall_time_seconds\":5.001159493,\"session_id\":86333,\"original_token_count\":20,\"output\":\"$ python -B -m unittest discover -s tests -p \\\"test_*.py\\\"\\n......................\"}]}"
  }
]
~~~~~~

<!-- foundry-event 7ea29290dc353de55cc3f7580c2b2ba3c53f2e120aa3fea477aae44ba147d35c -->

## 工具调用 `apply_patch` · `exec-eeb72494-f8c2-49a7-ab90-26b91dcfeddd`

- 来源定位：工具事件 exec-eeb72494-f8c2-49a7-ab90-26b91dcfeddd

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "*** Begin Patch\n*** Update File: specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md\n@@\n-- 测试入口沿用 feature/init 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)\n+- `skills-pipeline-release.yml` 接收 `feature/init` 推送与复用调用，删除事件跳过。原 `skills-deploy-release.yml` 的复用调用转发至新入口。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)\n@@\n-- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。构建使用与门禁一致的锁定依赖和工具配置，生成目标模式的 `dist/` 并以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。\n+- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。测试作业生成锁文件并按它安装，三组测试通过后将锁文件作为 `skills-release-lock` Artifact 交给构建。构建用同一份锁文件和同一工具配置生成目标模式的 `dist/`，以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。\n*** Update File: specs/skills/003-skills-release-pipeline/implementation/T010.md\n@@\n-用户确认 GitHub 已设置测试环境变量，并要求先上传到测试桶，公网下载地址后补。定版和上传绑定目标 GitHub 环境，默认使用 `release`。显式传入的值优先，测试环境从现有 `SKILL_DEPLOY_RELEASE_R2_*` 变量取值。测试桶缺少公网下载根时，定版用账号与桶名生成认证 S3 下载根。上传运行在同一环境，使用其桶配置及 R2 凭据。 [发布契约](../contracts/build-and-publish.md#下载根与切换)\n+用户确认 GitHub 已设置测试环境变量，并要求先上传到测试桶，公网下载地址后补。定版和上传绑定 GitHub `release` 环境。显式传入的值优先，其余配置从现有 `SKILL_DEPLOY_RELEASE_R2_*` 变量读取。测试桶缺少公网下载根时，定版用账号与桶名生成认证 S3 下载根。上传运行在同一环境，使用其桶配置及 R2 凭据。 [发布契约](../contracts/build-and-publish.md#下载根与切换)\n*** Update File: specs/skills/003-skills-release-pipeline/implementation/T025.md\n@@\n-## 真实门禁阶段的待确认方案\n+## 真实门禁\n@@\n-准备工具链、按锁文件安装依赖和构建技能包依赖后，由独立 step 调用 `pnpm --filter @foundry/skills run test:release`。三组实际执行均通过后，放行 step 才输出放行结果及实际检出的 SHA。失败、跳过、缺工具或缺结果均阻止放行。 [发布候选字段](../data-model.md#发布候选) · [三组门禁验收](../quickstart.md#2-在同一提交运行三组门禁)\n+准备 mise 工具链后生成本次锁文件，按它安装依赖并构建技能包依赖。`pnpm --filter @foundry/skills run test:release` 运行环境选择与归档、安装器选包和隔离连续发布三组用例。三组实际通过后上传 `skills-release-lock`，放行 step 输出 `passed=true` 和实际检出的 SHA。失败、跳过、缺工具或缺结果均阻止放行。 [测试 job](../../../../.github/workflows/skills-job-test.yml) · [三组门禁验收](../quickstart.md#2-在同一提交运行三组门禁)\n@@\n-补齐 `test:release` 及实际三组用例归 T016，仍需 T012 的安装校验和 T015 的隔离连续发布结果。T025 依据三组门禁与同一 SHA 的真实运行完成验收。T017 在四个 job 完成后接入事件流水线。\n+现行 `test:release` 复用实际 Vite 构建、隔离安装和 T015 的连续发布用例。当前安装组覆盖默认首条、显式版本和 SHA-256，固定归档键和长度校验仍由 T012 完成。T025 的实际 GitHub 作业输出与同次 SHA 由 T017 在平台联调时核对。 [流水线接入](T017.md)\n*** Update File: specs/skills/003-skills-release-pipeline/quickstart.md\n@@\n-首轮交付四个 job 文件及各自的基础逻辑，运行验收随各文件的业务 step 实施。四个 job 完成后再设计测试环境流水线，核对同次制品交接、排队和放行结果。 [规格澄清](spec.md#session-2026-11-30)\n+测试环境入口按「测试 → 构建 → 定版 → 上传」编排四个 job。验收时核对同次锁文件、构建制品、版本 JSON、排队和放行结果。 [流水线接入](implementation/T017.md)\n@@\n-以待验证的明确提交建立干净工作区。安装仓库锁定依赖及 mise 工具链。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。\n+以待验证的明确提交建立干净工作区。准备 mise 工具链，生成本次锁文件并按它安装依赖。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。\n@@\n-pnpm install --frozen-lockfile\n+pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts\n+pnpm install --frozen-lockfile --ignore-scripts\n@@\n-实现阶段提供技能包 test:release 命令，CI 与本地验收均调用同一个入口。提交核对后执行如下命令。\n+CI 与本地验收均调用技能包的 `test:release`。提交核对后执行如下命令。\n@@\n command -v jq\n command -v uv\n+command -v aws\n@@\n-| 安装器选包   | 生成两份标记不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再分别让 SHA-256、长度和下载地址与版本不一致。 | 请求的下载地址与实际安装文件都对应选中记录。三类失败各返回失败且无项目写入。默认挂载、--no-mount、--hidden 沿原接口复核。 |\n+| 安装器选包   | 生成两份不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再为实际入口提供 SHA-256 不匹配的归档。               | 请求的下载地址和安装文件对应选中记录。SHA-256 不符时失败且无项目写入。默认挂载、`--no-mount`、`--hidden` 沿原接口复核。     |\n@@\n-本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。R2 对象语义沿上传 job 的技术前置验证。四个 job 完成后，在测试环境流水线联调阶段验证实际队列调度。 [发布契约](contracts/build-and-publish.md)\n+本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。固定归档键和字节长度不符时的安装结果由 T012 独立验收。实际队列调度在 GitHub 联调时验收。 [发布契约](contracts/build-and-publish.md) · [T012](implementation/T012.md)\n*** Add File: specs/skills/003-skills-release-pipeline/implementation/T017.md\n+# T017 测试环境部署流水线\n+\n+按用户要求补全测试环境部署流水线，使用 GitHub 已配置的 `release` 环境。定版在公网下载根缺省时生成认证 S3 归档地址，实际公网入口随地址补齐后验收。 [下载根与切换](../contracts/build-and-publish.md#下载根与切换)\n+\n+- `skills-pipeline-release.yml` 保留 `feature/init` 推送与复用调用。原 `skills-deploy-release.yml` 将复用调用转发给新入口。测试桶的发布在同一个并发组排队，删除事件和重新运行跳过发布。 [新入口](../../../../.github/workflows/skills-pipeline-release.yml) · [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)\n+- 测试与构建检出同一 SHA。三组测试实际通过后交接锁文件和被测 SHA，构建按该锁文件生成 `skills-build-dist`。定版和上传取得同次制品，定版通过 `versionJson` 把本次版本记录传入上传 job。 [测试 job](../../../../.github/workflows/skills-job-test.yml) · [构建 job](../../../../.github/workflows/skills-job-build.yml)\n+- 定版和上传绑定 `release` 环境。上传最后一步依次写入归档、根安装入口和版本表。 [定版 job](../../../../.github/workflows/skills-job-prepare-release.yml) · [上传 job](../../../../.github/workflows/skills-job-upload.yml)\n+\n+## 本地验收与待验项\n+\n+工作流回归通过 3 项，核对推送入口、作业依赖、同次锁文件和构建制品、版本记录交接。`test:release` 通过 44 项 Node 用例，零跳过，实际定版和上传步骤在环回对象存储通过 6 个场景。 [本地命令](../quickstart.md#2-在同一提交运行三组门禁)\n+\n+Actionlint 1.7.12 的并发配置校验尚未识别 GitHub 已文档化的 `queue: max`，该工具报告这一处语法错误。实际队列行为、环境配置读取、Artifact 和输出交接仍需 GitHub 运行验证。测试桶独立回读归 T018，公网下载安装归 T020。 [队列语法](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency#example-queueing-multiple-pending-runs)\n*** Update File: specs/skills/003-skills-release-pipeline/tasks.md\n@@\n-- [ ] T017 [US2] 在 T003、T010、T024、T014 和 T025 全部完成后，设计并接入 `.github/workflows/skills-pipeline-release.yml`，按 FR-015 调用测试 → 构建 → 定版 → 上传。验证定版和上传取得同次 `dist/`，并将定版输出 `versionJson` 通过调用方传给上传 job。核对同目标从读表至版本表写入完成的排队，以及触发、被测和实际构建的完整 SHA 一致。用同次工作流的 Artifact 和版本输出追溯发布候选的源码。正式测试桶候选须核对目标与构建 mode、入口绑定的下载根及与门禁一致的锁定依赖。实际平台验证按适用授权执行并留证。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。验收后将现有推送及可复用调用从 `.github/workflows/skills-deploy-release.yml` 迁至新入口，核对调用方连续性及同一事件仅一条发布链，并同步构建和发布入口说明。 [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n+- [ ] T017 [US2] 在 `.github/workflows/skills-pipeline-release.yml` 按 FR-015 调用测试 → 构建 → 定版 → 上传。本地已接通四个 job 和推送入口，原复用入口转发到新入口。正式候选验收沿 T003、T010、T024、T014 和 T025 的适用前置，实际核对同目标排队、控制流、同一完整 SHA、同次锁文件和 `dist/` 交接，以及定版的 `versionJson` 进入上传 job。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。测试桶公网下载根可后补，实际平台验证按适用授权留证。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n*** End Patch"
}
~~~

<!-- foundry-pending 134d9a8c0e2005f1f3832352f5d9ac56e457fa42f7e1bf992bd5b4cd2d289a8a -->

## 工具结果 `exec-eeb72494-f8c2-49a7-ab90-26b91dcfeddd`

- 来源定位：工具事件 exec-eeb72494-f8c2-49a7-ab90-26b91dcfeddd

<!-- prettier-ignore -->
~~~text
Exit code: 0
Wall time: 0 seconds
Output:
Success. Updated the following files:
A specs/skills/003-skills-release-pipeline/implementation/T017.md
M specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md
M specs/skills/003-skills-release-pipeline/implementation/T010.md
M specs/skills/003-skills-release-pipeline/implementation/T025.md
M specs/skills/003-skills-release-pipeline/quickstart.md
M specs/skills/003-skills-release-pipeline/tasks.md

~~~

<!-- foundry-event 4146d682437dd97b8f83b2b451823cb6f3c41444a4f1fbf083d5a429f752d314 -->

## 工具调用 `exec` · `call_d11491506fcf41fc9ca41c166610d2db`

- 来源定位：字节 16315725

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p = "specs/skills/003-skills-release-pipeline";
const patch = "*** Begin Patch\n*** Update File: "+p+"/contracts/build-and-publish.md\n@@\n-- 测试入口沿用 feature/init 推送与复用调用，删除事件跳过。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)\n+- `skills-pipeline-release.yml` 接收 `feature/init` 推送与复用调用，删除事件跳过。原 `skills-deploy-release.yml` 的复用调用转发至新入口。生产入口通过受信工作流的手动触发选择提交，于三组门禁及测试桶真实回读通过后接入。显式选中的提交在仅持内容读取权限的测试和构建作业检出，触发及制品证据一致。手动工作流可触发性按仓库默认分支的实际设置核验。 [GitHub 手动运行前置](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)\n@@\n-- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。构建使用与门禁一致的锁定依赖和工具配置，生成目标模式的 `dist/` 并以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。\n+- 每次测试或手动生产发布，三组门禁须有该次所选 SHA 的实际通过记录。门禁失败、跳过、结果缺失或候选 SHA 与被测 SHA 不符时停止部署。测试作业生成锁文件并按它安装，三组测试通过后将锁文件作为 `skills-release-lock` Artifact 交给构建。构建用同一份锁文件和同一工具配置生成目标模式的 `dist/`，以 `skills-build-dist` Artifact 交接。补发旧提交也须通过现行门禁和候选核验。候选核对获准集合和必要附件，排除项目个人材料、工作区凭据与环境文件。\n*** Update File: "+p+"/implementation/T010.md\n@@\n-用户确认 GitHub 已设置测试环境变量，并要求先上传到测试桶，公网下载地址后补。定版和上传绑定目标 GitHub 环境，默认使用 `release`。显式传入的值优先，测试环境从现有 `SKILL_DEPLOY_RELEASE_R2_*` 变量取值。测试桶缺少公网下载根时，定版用账号与桶名生成认证 S3 下载根。上传运行在同一环境，使用其桶配置及 R2 凭据。 [发布契约](../contracts/build-and-publish.md#下载根与切换)\n+用户确认 GitHub 已设置测试环境变量，并要求先上传到测试桶，公网下载地址后补。定版和上传绑定 GitHub `release` 环境。显式传入的值优先，其余配置从现有 `SKILL_DEPLOY_RELEASE_R2_*` 变量读取。测试桶缺少公网下载根时，定版用账号与桶名生成认证 S3 下载根。上传运行在同一环境，使用其桶配置及 R2 凭据。 [发布契约](../contracts/build-and-publish.md#下载根与切换)\n*** Update File: "+p+"/implementation/T025.md\n@@\n-## 真实门禁阶段的待确认方案\n+## 真实门禁\n@@\n-准备工具链、按锁文件安装依赖和构建技能包依赖后，由独立 step 调用 `pnpm --filter @foundry/skills run test:release`。三组实际执行均通过后，放行 step 才输出放行结果及实际检出的 SHA。失败、跳过、缺工具或缺结果均阻止放行。 [发布候选字段](../data-model.md#发布候选) · [三组门禁验收](../quickstart.md#2-在同一提交运行三组门禁)\n+准备 mise 工具链后生成本次锁文件，按它安装依赖并构建技能包依赖。`pnpm --filter @foundry/skills run test:release` 运行环境选择与归档、安装器选包和隔离连续发布三组用例。三组实际通过后上传 `skills-release-lock`，放行 step 输出 `passed=true` 和实际检出的 SHA。失败、跳过、缺工具或缺结果均阻止放行。 [测试 job](../../../../.github/workflows/skills-job-test.yml) · [三组门禁验收](../quickstart.md#2-在同一提交运行三组门禁)\n@@\n-补齐 `test:release` 及实际三组用例归 T016，仍需 T012 的安装校验和 T015 的隔离连续发布结果。T025 依据三组门禁与同一 SHA 的真实运行完成验收。T017 在四个 job 完成后接入事件流水线。\n+现行 `test:release` 复用实际 Vite 构建、隔离安装和 T015 的连续发布用例。当前安装组覆盖默认首条、显式版本和 SHA-256，固定归档键和长度校验仍由 T012 完成。T025 的实际 GitHub 作业输出与同次 SHA 由 T017 在平台联调时核对。 [流水线接入](T017.md)\n*** Update File: "+p+"/quickstart.md\n@@\n-首轮交付四个 job 文件及各自的基础逻辑，运行验收随各文件的业务 step 实施。四个 job 完成后再设计测试环境流水线，核对同次制品交接、排队和放行结果。 [规格澄清](spec.md#session-2026-11-30)\n+测试环境入口按「测试 → 构建 → 定版 → 上传」编排四个 job。验收时核对同次锁文件、构建制品、版本 JSON、排队和放行结果。 [流水线接入](implementation/T017.md)\n@@\n-以待验证的明确提交建立干净工作区。安装仓库锁定依赖及 mise 工具链。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。\n+以待验证的明确提交建立干净工作区。准备 mise 工具链，生成本次锁文件并按它安装依赖。安装验收需要 Linux、Bash、curl、Node、npm、tar、jq、uv，真实挂载另需已初始化的隔离 Spec Kit 项目与 Specify。T008 用隔离 Vite 构建检查正式挂载产物及内存构建行为，不调用临时手动挂载脚本。技能归档由 Vite 在写盘构建时调用 GNU tar 生成。\n@@\n-pnpm install --frozen-lockfile\n+pnpm install --lockfile-only --no-frozen-lockfile --ignore-scripts\n+pnpm install --frozen-lockfile --ignore-scripts\n@@\n-实现阶段提供技能包 test:release 命令，CI 与本地验收均调用同一个入口。提交核对后执行如下命令。\n+CI 与本地验收均调用技能包的 `test:release`。提交核对后执行如下命令。\n@@\n command -v jq\n command -v uv\n+command -v aws\n@@\n-| 安装器选包   | 生成两份标记不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再分别让 SHA-256、长度和下载地址与版本不一致。 | 请求的下载地址与实际安装文件都对应选中记录。三类失败各返回失败且无项目写入。默认挂载、--no-mount、--hidden 沿原接口复核。 |\n+| 安装器选包   | 生成两份不同的真实归档，用隔离 HTTPS 夹具提供倒序版本与根入口。分别默认选首条、显式选另一条，再为实际入口提供 SHA-256 不匹配的归档。               | 请求的下载地址和安装文件对应选中记录。SHA-256 不符时失败且无项目写入。默认挂载、`--no-mount`、`--hidden` 沿原接口复核。     |\n@@\n-本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。R2 对象语义沿上传 job 的技术前置验证。四个 job 完成后，在测试环境流水线联调阶段验证实际队列调度。 [发布契约](contracts/build-and-publish.md)\n+本地隔离门禁无需真实桶凭据。作业证据保留三组结果、被测提交、关键产物和失败阶段。失败、工具缺失和必需测试跳过均阻止放行。固定归档键和字节长度不符时的安装结果由 T012 独立验收。实际队列调度在 GitHub 联调时验收。 [发布契约](contracts/build-and-publish.md) · [T012](implementation/T012.md)\n*** Add File: "+p+"/implementation/T017.md\n+# T017 测试环境部署流水线\n+\n+按用户要求补全测试环境部署流水线，使用 GitHub 已配置的 `release` 环境。定版在公网下载根缺省时生成认证 S3 归档地址，实际公网入口随地址补齐后验收。 [下载根与切换](../contracts/build-and-publish.md#下载根与切换)\n+\n+- `skills-pipeline-release.yml` 保留 `feature/init` 推送与复用调用。原 `skills-deploy-release.yml` 将复用调用转发给新入口。测试桶的发布在同一个并发组排队，删除事件和重新运行跳过发布。 [新入口](../../../../.github/workflows/skills-pipeline-release.yml) · [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)\n+- 测试与构建检出同一 SHA。三组测试实际通过后交接锁文件和被测 SHA，构建按该锁文件生成 `skills-build-dist`。定版和上传取得同次制品，定版通过 `versionJson` 把本次版本记录传入上传 job。 [测试 job](../../../../.github/workflows/skills-job-test.yml) · [构建 job](../../../../.github/workflows/skills-job-build.yml)\n+- 定版和上传绑定 `release` 环境。上传最后一步依次写入归档、根安装入口和版本表。 [定版 job](../../../../.github/workflows/skills-job-prepare-release.yml) · [上传 job](../../../../.github/workflows/skills-job-upload.yml)\n+\n+## 本地验收与待验项\n+\n+工作流回归通过 3 项，核对推送入口、作业依赖、同次锁文件和构建制品、版本记录交接。`test:release` 通过 44 项 Node 用例，零跳过，实际定版和上传步骤在环回对象存储通过 6 个场景。 [本地命令](../quickstart.md#2-在同一提交运行三组门禁)\n+\n+Actionlint 1.7.12 的并发配置校验尚未识别 GitHub 已文档化的 `queue: max`，该工具报告这一处语法错误。实际队列行为、环境配置读取、Artifact 和输出交接仍需 GitHub 运行验证。测试桶独立回读归 T018，公网下载安装归 T020。 [队列语法](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency#example-queueing-multiple-pending-runs)\n*** Update File: "+p+"/tasks.md\n@@\n-- [ ] T017 [US2] 在 T003、T010、T024、T014 和 T025 全部完成后，设计并接入 `.github/workflows/skills-pipeline-release.yml`，按 FR-015 调用测试 → 构建 → 定版 → 上传。验证定版和上传取得同次 `dist/`，并将定版输出 `versionJson` 通过调用方传给上传 job。核对同目标从读表至版本表写入完成的排队，以及触发、被测和实际构建的完整 SHA 一致。用同次工作流的 Artifact 和版本输出追溯发布候选的源码。正式测试桶候选须核对目标与构建 mode、入口绑定的下载根及与门禁一致的锁定依赖。实际平台验证按适用授权执行并留证。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。验收后将现有推送及可复用调用从 `.github/workflows/skills-deploy-release.yml` 迁至新入口，核对调用方连续性及同一事件仅一条发布链，并同步构建和发布入口说明。 [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n+- [ ] T017 [US2] 在 `.github/workflows/skills-pipeline-release.yml` 按 FR-015 调用测试 → 构建 → 定版 → 上传。本地已接通四个 job 和推送入口，原复用入口转发到新入口。正式候选验收沿 T003、T010、T024、T014 和 T025 的适用前置，实际核对同目标排队、控制流、同一完整 SHA、同次锁文件和 `dist/` 交接，以及定版的 `versionJson` 进入上传 job。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。测试桶公网下载根可后补，实际平台验证按适用授权留证。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n*** End Patch";
text(await tools.apply_patch(patch));

~~~

<!-- foundry-event 411ef47eca9d450ba9f4e927302fe7b87c6c7c19846c734acc6a1680564fb08c -->

## 工具结果 `call_d11491506fcf41fc9ca41c166610d2db`

- 来源定位：字节 16346072

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:186
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event a6aa99b59e6ba71b6cc3ccb8ff82dd6b36a679de58081e97ecdba8cdf5ec0217 -->

## 工具调用 `wait` · `call_28b275a76b9d498e9f1d2dbea9039e35`

- 来源定位：字节 16369856

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:186","yield_time_ms":10000,"max_tokens":1200}
~~~

<!-- foundry-event 6a682ad51e04141da965d6b7a5b3b573529971be5fae30996bf7d6a64d7e4aad -->

## 工具结果 `call_28b275a76b9d498e9f1d2dbea9039e35`

- 来源定位：字节 16371382

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{}"
  }
]
~~~

<!-- foundry-event 01f18f83527aa221d21fe56e8fe5c22063966a0c04654953d0f4011bec2d2d0a -->

## 工具调用 `exec` · `call_e1267d0d833747dd93d0aba3ac9751ee`

- 来源定位：字节 16392240

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const docs = "specs/skills/003-skills-release-pipeline";
const results = [
  ["干净目录",65027],
  ["门禁拒绝",28439],
  ["包测试",86333],
].map(async ([key,session_id])=>[key,await tools.write_stdin({session_id,chars:"",yield_time_ms:1000,max_output_tokens:2200})]);
results.push((async()=>["文档格式检查",await tools.exec_command({
  cmd:`pnpm exec eslint --fix --no-ignore --max-warnings 0 ${docs}/contracts/build-and-publish.md ${docs}/implementation/T010.md ${docs}/implementation/T025.md ${docs}/implementation/T017.md ${docs}/quickstart.md ${docs}/tasks.md`,
  yield_time_ms:1000,max_output_tokens:1700,
})])());
results.push((async()=>["反馈范围和快照进度",await tools.exec_command({
  cmd:"git diff --stat -- .github/workflows packages/skills 'specs/skills/003-skills-release-pipeline' && rg -n '^(# tests|# pass|# fail|# skipped|Done in|✓ built)' /tmp/foundry-release-workflow.lxYbT5/{gate,build-install,build}.log",
  max_output_tokens:1400,
})])());
(await Promise.allSettled(results)).forEach(r=>{
  if(r.status === "fulfilled") store(`skills-test-pipeline:${r.value[0]}:result`,r.value[1]);
  text(r);
});

~~~

<!-- foundry-event 669838834da820f52b808c556412104476c949cb04274f7d8eb60e32fec72b50 -->

## 宿主命令执行

- 来源定位：字节 16394895

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git diff --stat -- .github/workflows packages/skills '\"'\"'specs/skills/003-skills-release-pipeline'\"'\"' && rg -n '\"'\"'^(# tests|# pass|# fail|# skipped|Done in|✓ built)'\"'\"' /tmp/foundry-release-workflow.lxYbT5/{gate,build-install,build}.log'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 73cee3883bd95a33d86177dbc56e801d2563a6a26544919066017760729f5e71 -->

## 工具结果 `exec-a0a0c2ba-5d43-46f3-b742-797ca8f337f7`

- 来源定位：字节 16394895

<!-- prettier-ignore -->
~~~text
 .github/workflows/skills-deploy-release.yml        | 21 ++------
 .github/workflows/skills-job-build.yml             | 12 +++--
 .github/workflows/skills-job-prepare-release.yml   | 10 +++-
 .github/workflows/skills-job-test.yml              | 56 ++++++++++++++++++++--
 .github/workflows/skills-job-upload.yml            | 19 ++++----
 packages/skills/package.json                       |  3 +-
 .../tests/distribution/pipeline-workflow.test.mjs  | 44 +++++++++++++----
 .../contracts/build-and-publish.md                 |  4 +-
 .../implementation/T010.md                         |  2 +-
 .../implementation/T025.md                         |  6 +--
 .../003-skills-release-pipeline/quickstart.md      | 14 +++---
 specs/skills/003-skills-release-pipeline/tasks.md  |  2 +-
 12 files changed, 133 insertions(+), 60 deletions(-)
/tmp/foundry-release-workflow.lxYbT5/build.log:21:✓ built in 660ms
/tmp/foundry-release-workflow.lxYbT5/build-install.log:19:Done in 969ms using pnpm v12.16.1
/tmp/foundry-release-workflow.lxYbT5/gate.log:53:# tests 8
/tmp/foundry-release-workflow.lxYbT5/gate.log:55:# pass 8
/tmp/foundry-release-workflow.lxYbT5/gate.log:56:# fail 0
/tmp/foundry-release-workflow.lxYbT5/gate.log:58:# skipped 0
/tmp/foundry-release-workflow.lxYbT5/gate.log:282:# tests 36
/tmp/foundry-release-workflow.lxYbT5/gate.log:284:# pass 36
/tmp/foundry-release-workflow.lxYbT5/gate.log:285:# fail 0
/tmp/foundry-release-workflow.lxYbT5/gate.log:287:# skipped 0

~~~

<!-- foundry-event 50f27199db978cef4192925db49439f023c7ca58b8e47e4e8352de9354a3091b -->

## 宿主命令执行

- 来源定位：字节 16397492

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'pnpm exec eslint --fix --no-ignore --max-warnings 0 specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md specs/skills/003-skills-release-pipeline/implementation/T010.md specs/skills/003-skills-release-pipeline/implementation/T025.md specs/skills/003-skills-release-pipeline/implementation/T017.md specs/skills/003-skills-release-pipeline/quickstart.md specs/skills/003-skills-release-pipeline/tasks.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event 438ff653f404382e11cd374d8e522bfeabc028dc70dc189262f64af74d794cbe -->

## 工具结果 `exec-930b551d-826b-46eb-9fcf-f5dfc598be31`

- 来源定位：字节 16397492

<!-- prettier-ignore -->
~~~text
Error:   × load configuration
  ╰─▶ Failed to parse pnpm-workspace.yaml at /home/ena/workspace/ena/agent-
      foundry/feature/init/pnpm-workspace.yaml: error: line 24 column 3:
      duplicate mapping key: @deepseek-ai/cordis-plugin-group, set
      DuplicateKeyPolicy in Options if acceptable
        --> <input>:24:3
         |
      22 |   eslint-plugin-slop: ^0.1.3
      23 |   sh-syntax: 0.8.7
      24 |   '@deepseek-ai/cordis-plugin-group': ^1.1.0
         |   ^ duplicate mapping key: @deepseek-ai/cordis-plugin-group, set
      DuplicateKeyPolicy in Options if acceptable
      25 |   '@deepseek-ai/dsh': 0.2.2-rc.1
      26 |
         |


~~~

<!-- foundry-event 3ffa8bd2d54e55b1badccd0f28739cb2f293cb2e8fa6bc7405b3f15849e13b4d -->

## 工具结果 `call_e1267d0d833747dd93d0aba3ac9751ee`

- 来源定位：字节 16399653

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:187
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 9c827bf589907917adbd86b4a43cffaed4cfa7c8a6fcb1ef29e7e5d53e3ae556 -->

## 工具调用 `wait` · `call_a427db67e0d841c9b0465845ab64ca0e`

- 来源定位：字节 16417654

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:187","yield_time_ms":10000,"max_tokens":7200}
~~~

<!-- foundry-event 08b201f694ebee59ef6c2c4dfd122915b010df6820e6a35c9cf74856b1092e47 -->

## 工具结果 `call_a427db67e0d841c9b0465845ab64ca0e`

- 来源定位：字节 16419178

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"干净目录\",{\"chunk_id\":\"8612e6\",\"wall_time_seconds\":0.000016782,\"exit_code\":0,\"original_token_count\":84,\"output\":\"# tests 8\\n# pass 8\\n# fail 0\\n# skipped 0\\n# tests 36\\n# pass 36\\n# fail 0\\n# skipped 0\\nfirst 发布与独立读取通过\\nsecond 发布与独立读取通过\\n读表失败时没有写入\\n{\\n  \\\"packageVersion\\\": \\\"0.1.0\\\",\\n  \\\"releaseTimestamp\\\": \\\"20261201T140734282Z\\\",\\n  \\\"sha256\\\": \\\"b9854a2fb3d262c4957560b50dc115fd81aa4d10672f37a754dc6373e97e45a3\\\"\\n}\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"门禁拒绝\",{\"chunk_id\":\"39c20c\",\"wall_time_seconds\":0.00002453,\"exit_code\":0,\"original_token_count\":19,\"output\":\"# skipped 1\\nCould not find 'tests/distribution/hidden-contract.test.mjs'\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"包测试\",{\"chunk_id\":\"4b992b\",\"wall_time_seconds\":0.000022328,\"exit_code\":0,\"original_token_count\":44,\"output\":\"........................................................................\\n----------------------------------------------------------------------\\nRan 94 tests in 203.836s\\n\\nOK\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"文档格式检查\",{\"chunk_id\":\"ab762d\",\"wall_time_seconds\":0.356549873,\"exit_code\":1,\"original_token_count\":165,\"output\":\"Error:   × load configuration\\n  ╰─▶ Failed to parse pnpm-workspace.yaml at /home/ena/workspace/ena/agent-\\n      foundry/feature/init/pnpm-workspace.yaml: error: line 24 column 3:\\n      duplicate mapping key: @deepseek-ai/cordis-plugin-group, set\\n      DuplicateKeyPolicy in Options if acceptable\\n        --> <input>:24:3\\n         |\\n      22 |   eslint-plugin-slop: ^0.1.3\\n      23 |   sh-syntax: 0.8.7\\n      24 |   '@deepseek-ai/cordis-plugin-group': ^1.1.0\\n         |   ^ duplicate mapping key: @deepseek-ai/cordis-plugin-group, set\\n      DuplicateKeyPolicy in Options if acceptable\\n      25 |   '@deepseek-ai/dsh': 0.2.2-rc.1\\n      26 |\\n         |\\n\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"反馈范围和快照进度\",{\"chunk_id\":\"c03f64\",\"wall_time_seconds\":0.324655547,\"exit_code\":0,\"original_token_count\":368,\"output\":\" .github/workflows/skills-deploy-release.yml        | 21 ++------\\n .github/workflows/skills-job-build.yml             | 12 +++--\\n .github/workflows/skills-job-prepare-release.yml   | 10 +++-\\n .github/workflows/skills-job-test.yml              | 56 ++++++++++++++++++++--\\n .github/workflows/skills-job-upload.yml            | 19 ++++----\\n packages/skills/package.json                       |  3 +-\\n .../tests/distribution/pipeline-workflow.test.mjs  | 44 +++++++++++++----\\n .../contracts/build-and-publish.md                 |  4 +-\\n .../implementation/T010.md                         |  2 +-\\n .../implementation/T025.md                         |  6 +--\\n .../003-skills-release-pipeline/quickstart.md      | 14 +++---\\n specs/skills/003-skills-release-pipeline/tasks.md  |  2 +-\\n 12 files changed, 133 insertions(+), 60 deletions(-)\\n/tmp/foundry-release-workflow.lxYbT5/build.log:21:✓ built in 660ms\\n/tmp/foundry-release-workflow.lxYbT5/build-install.log:19:Done in 969ms using pnpm v12.16.1\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:53:# tests 8\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:55:# pass 8\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:56:# fail 0\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:58:# skipped 0\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:282:# tests 36\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:284:# pass 36\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:285:# fail 0\\n/tmp/foundry-release-workflow.lxYbT5/gate.log:287:# skipped 0\\n\"}]}"
  }
]
~~~

<!-- foundry-event 3ac3d8af9ace3d8ffd94d20128983bd6967a6f3bb3893b529926600588e4dac9 -->

## 进度原话

- 来源定位：字节 16467863

<!-- prettier-ignore -->
~~~text
隔离目录已用同一份锁文件跑过三组测试和 `release` 构建。当前工作区的 `pnpm-workspace.yaml` 出现了重复键，`pnpm` 无法解析。我会用通过构建的隔离环境继续跑格式检查。
~~~

<!-- foundry-event 1705afdb4a420369de470cc0e0731f268a99efb368db1af8c1b51270eaf39334 -->

## 工具调用 `exec` · `call_006a0586c7004bd2bc66621cfa623eab`

- 来源定位：字节 16468939

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const commands = [
  ["工作区重复键来源", `git status --short -- pnpm-workspace.yaml
git diff --numstat HEAD -- pnpm-workspace.yaml
rg -n '@deepseek-ai/cordis-plugin-group' pnpm-workspace.yaml /tmp/foundry-release-workflow.lxYbT5/test/pnpm-workspace.yaml
git diff HEAD -- pnpm-workspace.yaml | rg '^(@@|[+-].*@deepseek-ai/cordis-plugin-group)' || true
git log -1 --format='%h %s'
git status --short -- .github/workflows packages/skills/package.json`],
  ["真实候选内容", `test -s /tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist/core/payload.gz &&
  tar -tzf /tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist/core/payload.gz | sed -n '1,25p'`],
  ["缺失单个用例", `set -euo pipefail
release_gate_fixture="$(mktemp -d -t foundry-gate-missing.XXXXXX)"
release_gate_runner="$PWD/packages/skills/tests/distribution/test-release.sh"
cd "$release_gate_fixture"
mkdir -p tests/distribution
printf 'import test from "node:test"\\ntest("passed", () => {})\\n' > tests/distribution/runner-archive.test.mjs
cp tests/distribution/runner-archive.test.mjs tests/distribution/vite-mode.test.mjs
cp tests/distribution/runner-archive.test.mjs tests/distribution/hidden-contract.test.mjs
printf 'raise SystemExit(0)\\n' > tests/distribution/test_release_upload.py
status=0
bash "$release_gate_runner" > gate.log 2>&1 || status="$?"
rg 'pass [1-9]|Could not find|缺少发布测试文件' gate.log
printf '缺少集合测试时门禁退出码为 %s\\n' "$status"
test "$status" -ne 0`],
  ["格式检查复验", `pnpm --dir /tmp/foundry-release-workflow.lxYbT5/test exec bash -c 'cd "$1" && shift && eslint --fix --no-ignore --max-warnings 0 "$@"' skills-release-eslint "$PWD" specs/skills/003-skills-release-pipeline/{contracts/build-and-publish,implementation/T010,implementation/T025,implementation/T017,quickstart,tasks}.md`],
];
(await Promise.allSettled(commands.map(async ([key,cmd])=>{
  const r=await tools.exec_command({cmd,yield_time_ms:1000,max_output_tokens:1700});
  store(`skills-test-pipeline:${key}:result`,r);
  return [key,r];
}))).forEach(r=>text(r));

~~~

<!-- foundry-event f2157166060bce37568c3a576c99482b0125058c81f21c51e32ddbbc14dab7f7 -->

## 工具结果 `call_006a0586c7004bd2bc66621cfa623eab`

- 来源定位：字节 16472583

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:188
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event e963a56aa46d0dc182f9a28a58b4c37fdc84da55e97f974c08859a39b0457a72 -->

## 宿主命令执行

- 来源定位：字节 16474042

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git status --short -- pnpm-workspace.yaml\ngit diff --numstat HEAD -- pnpm-workspace.yaml\nrg -n '\"'\"'@deepseek-ai/cordis-plugin-group'\"'\"' pnpm-workspace.yaml /tmp/foundry-release-workflow.lxYbT5/test/pnpm-workspace.yaml\ngit diff HEAD -- pnpm-workspace.yaml | rg '\"'\"'^(@@|[+-].*@deepseek-ai/cordis-plugin-group)'\"'\"' || true\ngit log -1 --format='\"'\"'%h %s'\"'\"'\ngit status --short -- .github/workflows packages/skills/package.json'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 38217a014a3cf116fa0e73807bbfb81efcec0593d16457f7442641ffea768714 -->

## 工具结果 `exec-685cf746-6ff8-4045-bfc4-d18f3b707329`

- 来源定位：字节 16474042

<!-- prettier-ignore -->
~~~text
 M pnpm-workspace.yaml
2	0	pnpm-workspace.yaml
pnpm-workspace.yaml:19:  '@deepseek-ai/cordis-plugin-group': ^1.1.0
@@ -16,6 +16,8 @@ allowBuilds:
+  '@deepseek-ai/cordis-plugin-group': ^1.1.0
8ddf471 feat: 完善技能发布流水线、会话记录与文档站布局
M  .github/workflows/skills-deploy-common.yml
D  .github/workflows/skills-deploy-prod.yml.example
 M .github/workflows/skills-deploy-release.yml
 M .github/workflows/skills-job-build.yml
MM .github/workflows/skills-job-prepare-release.yml
 M .github/workflows/skills-job-test.yml
MM .github/workflows/skills-job-upload.yml
MM packages/skills/package.json
?? .github/workflows/skills-pipeline-release.yml

~~~

<!-- foundry-event f590f120811a0c408f032f5a5d5f41f6226695c5575d3a2948d4fbbad99b05ad -->

## 宿主命令执行

- 来源定位：字节 16476200

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'test -s /tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist/core/payload.gz &&\n  tar -tzf /tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist/core/payload.gz | sed -n '\"'\"'1,25p'\"'\"''",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event f1657f66bc5b0bc3f1e004811cd5294056e27a47ac093677edeb3d849c1c9ef7 -->

## 工具结果 `exec-0169bf5c-a0f5-4c84-a6ee-ab06f4766615`

- 来源定位：字节 16476200

<!-- prettier-ignore -->
~~~text
engine/install.sh
engine/script/hidden-install.sh
engine/script/speckit-mount.sh
skill/coding/document-changed-symbols/SKILL.md
skill/coding/document-changed-symbols/references/test-prompts.md
skill/frontend/nuxt-ui-styling/SKILL.md
skill/frontend/nuxt-ui-styling/references/attribute-conflicts.md
skill/frontend/nuxt-ui-styling/references/rule-verification.md
skill/frontend/vue-reactivity/SKILL.md
skill/profile/conversation-recording/SKILL.md
skill/profile/conversation-recording/install.py
skill/profile/conversation-recording/recording/__init__.py
skill/profile/conversation-recording/recording/events.py
skill/profile/conversation-recording/recording/markdown.py
skill/profile/conversation-recording/recording/record.py
skill/profile/conversation-recording/recording/subagents.py
skill/profile/conversation-recording/recording/timeline.py
skill/profile/conversation-recording/recording/title.py
skill/profile/conversation-recording/references/analysis/portable-skill.md
skill/profile/conversation-recording/references/analysis/rule-adoption.md
skill/profile/conversation-recording/references/analysis/workflow.md
skill/profile/conversation-recording/references/event-capture.md
skill/profile/conversation-recording/references/extraction/handoff.md
skill/profile/conversation-recording/references/extraction/trait-format.md
skill/profile/conversation-recording/references/extraction/workflow.md

~~~

<!-- foundry-event 96b43a68288191ebb99139e4cc06b1bb7232b321cef7d3dada264e7d5fc5dc88 -->

## 宿主命令执行

- 来源定位：字节 16486956

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -euo pipefail\nrelease_gate_fixture=\"$(mktemp -d -t foundry-gate-missing.XXXXXX)\"\nrelease_gate_runner=\"$PWD/packages/skills/tests/distribution/test-release.sh\"\ncd \"$release_gate_fixture\"\nmkdir -p tests/distribution\nprintf '\"'\"'import test from \"node:test\"\\ntest(\"passed\", () => {})\\n'\"'\"' > tests/distribution/runner-archive.test.mjs\ncp tests/distribution/runner-archive.test.mjs tests/distribution/vite-mode.test.mjs\ncp tests/distribution/runner-archive.test.mjs tests/distribution/hidden-contract.test.mjs\nprintf '\"'\"'raise SystemExit(0)\\n'\"'\"' > tests/distribution/test_release_upload.py\nstatus=0\nbash \"$release_gate_runner\" > gate.log 2>&1 || status=\"$?\"\nrg '\"'\"'pass [1-9]|Could not find|缺少发布测试文件'\"'\"' gate.log\nprintf '\"'\"'缺少集合测试时门禁退出码为 %s\\n'\"'\"' \"$status\"\ntest \"$status\" -ne 0'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 1,
  "status": "failed"
}
~~~

<!-- foundry-event 0311e18f34e53b8d4fea9d1b8a1c909de2cdb9e3571a864350d65a82cdc92423 -->

## 工具结果 `exec-fc5653c7-bc70-4492-a9d8-2b0e0a56db50`

- 来源定位：字节 16486956

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event b5be3984a54d0f95b907d465a1f2a2f6d88685764bff07359feb5a77a90b3c9c -->

## 工具调用 `wait` · `call_e119ec3276d24af9a6c4a49ccf628a00`

- 来源定位：字节 16489326

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:188","yield_time_ms":10000,"max_tokens":6800}
~~~

<!-- foundry-event cee407fbf57cab29bfd2afe49ff9ecf44bef273c5f78227cdd59bbae20893e71 -->

## 工具结果 `call_e119ec3276d24af9a6c4a49ccf628a00`

- 来源定位：字节 16490851

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"工作区重复键来源\",{\"chunk_id\":\"f82f17\",\"wall_time_seconds\":1.003565303,\"session_id\":30021,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"真实候选内容\",{\"chunk_id\":\"14549a\",\"wall_time_seconds\":1.001223631,\"session_id\":61607,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"缺失单个用例\",{\"chunk_id\":\"394c00\",\"wall_time_seconds\":1.005514405,\"session_id\":84071,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"格式检查复验\",{\"chunk_id\":\"81f712\",\"wall_time_seconds\":1.001401772,\"session_id\":79253,\"original_token_count\":0,\"output\":\"\"}]}"
  }
]
~~~

<!-- foundry-event bba6061eaae36f29d8a3e7ea5738aefd3f8e3ebc264f895944f04cd93fb9e735 -->

## 工具调用 `Bash` · `exec-0169bf5c-a0f5-4c84-a6ee-ab06f4766615`

- 来源定位：工具事件 exec-0169bf5c-a0f5-4c84-a6ee-ab06f4766615

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "test -s /tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist/core/payload.gz &&\n  tar -tzf /tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist/core/payload.gz | sed -n '1,25p'"
}
~~~

<!-- foundry-event c486f1d2bbbeaaa030cce3891144f3d5fc8827c4c9b2ccb655712d8b2c92ed16 -->

## 工具调用 `Bash` · `exec-685cf746-6ff8-4045-bfc4-d18f3b707329`

- 来源定位：工具事件 exec-685cf746-6ff8-4045-bfc4-d18f3b707329

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "git status --short -- pnpm-workspace.yaml\ngit diff --numstat HEAD -- pnpm-workspace.yaml\nrg -n '@deepseek-ai/cordis-plugin-group' pnpm-workspace.yaml /tmp/foundry-release-workflow.lxYbT5/test/pnpm-workspace.yaml\ngit diff HEAD -- pnpm-workspace.yaml | rg '^(@@|[+-].*@deepseek-ai/cordis-plugin-group)' || true\ngit log -1 --format='%h %s'\ngit status --short -- .github/workflows packages/skills/package.json"
}
~~~

<!-- foundry-event 72aac80e5c463b871528797545090090348bf9f99c8c7edc21e9efe05eb3f6f0 -->

## 工具调用 `exec` · `call_b3a9bed3215d4ea989622423d5e4b731`

- 来源定位：字节 16504065

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const pending=[
  ["重复键来源",30021],
  ["候选内容",61607],
  ["单文件缺失用例",84071],
  ["文档格式复验",79253],
];
(await Promise.allSettled(pending.map(async ([key,session_id])=>{
  const r=await tools.write_stdin({session_id,chars:"",yield_time_ms:1000,max_output_tokens:2600});
  store(`skills-test-pipeline:${key}:result`,r);
  return [key,r];
}))).forEach(r=>text(r));

~~~

<!-- foundry-event 7fd5118abeb8a0fdcba854465d975c295331cd5ff005cfd6e58ed38351e87474 -->

## 工具结果 `call_b3a9bed3215d4ea989622423d5e4b731`

- 来源定位：字节 16505954

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:189
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event c9bd96b4a6c3dbc64efad7847750fae596b4407af0bd53164a96b3cbabcb43a8 -->

## 工具调用 `wait` · `call_1b5d49054ce146999d6c133cbc0b95c8`

- 来源定位：字节 16512963

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:189","yield_time_ms":10000,"max_tokens":8100}
~~~

<!-- foundry-event 91729ba863bae4c9952fafd1d954adb90b6369ed1f864ed0859a66ece49350ac -->

## 工具结果 `call_1b5d49054ce146999d6c133cbc0b95c8`

- 来源定位：字节 16514486

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:189
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event c7653b0134c2a2df6d974b25dc58338caf151dc229550e784a691205a4318851 -->

## 工具调用 `wait` · `call_b49f508e606747f6bce329e3a89e60f3`

- 来源定位：字节 16532673

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:189","yield_time_ms":10000,"max_tokens":10200}
~~~

<!-- foundry-event 036ccd06d95d59e5c20625baf0d01382ea7a0733aa326ee0ea357b1bdb5daec1 -->

## 工具结果 `call_b49f508e606747f6bce329e3a89e60f3`

- 来源定位：字节 16534199

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:189
Wall time 11.0 seconds
Output:

~~~

<!-- foundry-event 85e0526e6dbbb1a9f8753f4563255a22d3f4882e1d3836eed95af1521eec3a9a -->

## 工具调用 `wait` · `call_3e39d53920ae4af8a5a9254095a8a1ce`

- 来源定位：字节 16545513

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:189","yield_time_ms":10000,"max_tokens":10000}
~~~

<!-- foundry-event 56d9cd381e89b2b2469065ab192a0c082e8010b06854fe8d1e1d71994acbdec4 -->

## 工具结果 `call_3e39d53920ae4af8a5a9254095a8a1ce`

- 来源定位：字节 16547039

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 5.8 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"重复键来源\",{\"chunk_id\":\"517cd2\",\"wall_time_seconds\":0.000022239,\"exit_code\":0,\"original_token_count\":168,\"output\":\" M pnpm-workspace.yaml\\n2\\t0\\tpnpm-workspace.yaml\\npnpm-workspace.yaml:19:  '@deepseek-ai/cordis-plugin-group': ^1.1.0\\n@@ -16,6 +16,8 @@ allowBuilds:\\n+  '@deepseek-ai/cordis-plugin-group': ^1.1.0\\n8ddf471 feat: 完善技能发布流水线、会话记录与文档站布局\\nM  .github/workflows/skills-deploy-common.yml\\nD  .github/workflows/skills-deploy-prod.yml.example\\n M .github/workflows/skills-deploy-release.yml\\n M .github/workflows/skills-job-build.yml\\nMM .github/workflows/skills-job-prepare-release.yml\\n M .github/workflows/skills-job-test.yml\\nMM .github/workflows/skills-job-upload.yml\\nMM packages/skills/package.json\\n?? .github/workflows/skills-pipeline-release.yml\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"候选内容\",{\"chunk_id\":\"703832\",\"wall_time_seconds\":0.000028861,\"exit_code\":0,\"original_token_count\":350,\"output\":\"engine/install.sh\\nengine/script/hidden-install.sh\\nengine/script/speckit-mount.sh\\nskill/coding/document-changed-symbols/SKILL.md\\nskill/coding/document-changed-symbols/references/test-prompts.md\\nskill/frontend/nuxt-ui-styling/SKILL.md\\nskill/frontend/nuxt-ui-styling/references/attribute-conflicts.md\\nskill/frontend/nuxt-ui-styling/references/rule-verification.md\\nskill/frontend/vue-reactivity/SKILL.md\\nskill/profile/conversation-recording/SKILL.md\\nskill/profile/conversation-recording/install.py\\nskill/profile/conversation-recording/recording/__init__.py\\nskill/profile/conversation-recording/recording/events.py\\nskill/profile/conversation-recording/recording/markdown.py\\nskill/profile/conversation-recording/recording/record.py\\nskill/profile/conversation-recording/recording/subagents.py\\nskill/profile/conversation-recording/recording/timeline.py\\nskill/profile/conversation-recording/recording/title.py\\nskill/profile/conversation-recording/references/analysis/portable-skill.md\\nskill/profile/conversation-recording/references/analysis/rule-adoption.md\\nskill/profile/conversation-recording/references/analysis/workflow.md\\nskill/profile/conversation-recording/references/event-capture.md\\nskill/profile/conversation-recording/references/extraction/handoff.md\\nskill/profile/conversation-recording/references/extraction/trait-format.md\\nskill/profile/conversation-recording/references/extraction/workflow.md\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"单文件缺失用例\",{\"chunk_id\":\"705a5d\",\"wall_time_seconds\":0.000036588,\"exit_code\":1,\"original_token_count\":15,\"output\":\"# pass 2\\n# pass 1\\n缺少集合测试时门禁退出码为 0\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"文档格式复验\",{\"chunk_id\":\"256b4f\",\"wall_time_seconds\":0.000023028,\"exit_code\":0,\"original_token_count\":0,\"output\":\"\"}]}"
  }
]
~~~

<!-- foundry-event faf48cdba8b64380accca7ea3857b78cff4950592ce2f4f07b3d25e84f0db1b5 -->

## 工具调用 `apply_patch` · `exec-1017ee36-f9d5-47a3-9d81-442157399051`

- 来源定位：工具事件 exec-1017ee36-f9d5-47a3-9d81-442157399051

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "*** Begin Patch\n*** Update File: packages/skills/tests/distribution/test-release.sh\n@@\n run_node_tests() {\n+  local test_file\n+  for test_file in \"$@\"; do\n+    if [[ ! -f \"$test_file\" ]]; then\n+      printf '缺少发布测试文件 %s\\n' \"$test_file\" >&2\n+      return 1\n+    fi\n+  done\n+\n   node --test --test-reporter=tap \"$@\" | tee \"$report\"\n*** Update File: specs/skills/003-skills-release-pipeline/tasks.md\n@@\n-- [ ] T017 [US2] 在 `.github/workflows/skills-pipeline-release.yml` 按 FR-015 调用测试 → 构建 → 定版 → 上传。本地已接通四个 job 和推送入口，原复用入口转发到新入口。正式候选验收沿 T003、T010、T024、T014 和 T025 的适用前置，实际核对同目标排队、控制流、同一完整 SHA、同次锁文件和 `dist/` 交接，以及定版的 `versionJson` 进入上传 job。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。测试桶公网下载根可后补，实际平台验证按适用授权留证。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n+- [ ] T017 [US2] 在 `.github/workflows/skills-pipeline-release.yml` 按 FR-015 调用测试 → 构建 → 定版 → 上传。本地已接通四个 job 和推送入口，原复用入口转发到新入口。正式候选验收沿 T003、T010、T024、T014 和 T025 的适用前置，实际核对目标与 mode、同目标从读表到写回的排队、触发与被测及构建提交的完整 SHA、同次锁文件及 `dist/` 交接和定版的 `versionJson`。确认旧复用调用连续，同一事件只跑一条发布链。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。先验收测试桶下载根和对应归档地址，公网根后补并由 T020 核对入口绑定和下载安装。实际平台验证按适用授权留证。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n*** End Patch"
}
~~~

<!-- foundry-event 10fb4529fc11290b9d760e58502962ee77b1069faea2ac8a1b0180e39a2a92bc -->

## 工具结果 `exec-1017ee36-f9d5-47a3-9d81-442157399051`

- 来源定位：工具事件 exec-1017ee36-f9d5-47a3-9d81-442157399051

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event df985386091ab6ca40ff48d76f51201da8d4cdae97e9dff5dde8f7150d78e350 -->

## 工具调用 `exec` · `call_a7f497db617b4dacbaae1d4782dde737`

- 来源定位：字节 16570458

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p="specs/skills/003-skills-release-pipeline";
text(await tools.apply_patch("*** Begin Patch\n*** Update File: packages/skills/tests/distribution/test-release.sh\n@@\n run_node_tests() {\n+  local test_file\n+  for test_file in \"$@\"; do\n+    if [[ ! -f \"$test_file\" ]]; then\n+      printf '缺少发布测试文件 %s\\n' \"$test_file\" >&2\n+      return 1\n+    fi\n+  done\n+\n   node --test --test-reporter=tap \"$@\" | tee \"$report\"\n*** Update File: "+p+"/tasks.md\n@@\n-- [ ] T017 [US2] 在 `.github/workflows/skills-pipeline-release.yml` 按 FR-015 调用测试 → 构建 → 定版 → 上传。本地已接通四个 job 和推送入口，原复用入口转发到新入口。正式候选验收沿 T003、T010、T024、T014 和 T025 的适用前置，实际核对同目标排队、控制流、同一完整 SHA、同次锁文件和 `dist/` 交接，以及定版的 `versionJson` 进入上传 job。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。测试桶公网下载根可后补，实际平台验证按适用授权留证。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n+- [ ] T017 [US2] 在 `.github/workflows/skills-pipeline-release.yml` 按 FR-015 调用测试 → 构建 → 定版 → 上传。本地已接通四个 job 和推送入口，原复用入口转发到新入口。正式候选验收沿 T003、T010、T024、T014 和 T025 的适用前置，实际核对目标与 mode、同目标从读表到写回的排队、触发与被测及构建提交的完整 SHA、同次锁文件及 `dist/` 交接和定版的 `versionJson`。确认旧复用调用连续，同一事件只跑一条发布链。三组门禁均实际通过且 SHA 一致才放行，删除事件跳过，失败或缺失结果均为零部署。先验收测试桶下载根和对应归档地址，公网根后补并由 T020 核对入口绑定和下载安装。实际平台验证按适用授权留证。 [实施与验收](implementation/T017.md) · [发布契约](contracts/build-and-publish.md#入口配置与制品交接)\n*** End Patch"));

~~~

<!-- foundry-event 0c439ccd8be5ac46ac22a8b228bb40e261d3850ae539c72f80e196a76a33fe9e -->

## 工具结果 `call_a7f497db617b4dacbaae1d4782dde737`

- 来源定位：字节 16576993

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:190
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 8a1e1f035c9e97f4e5bae09de45b9d95ba0c106889f22ce53c055e8627eaecbe -->

## 工具调用 `wait` · `call_3bb11264f95940b0929f099b1a1d63e6`

- 来源定位：字节 16599749

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:190","yield_time_ms":10000,"max_tokens":1500}
~~~

<!-- foundry-event 1e61eea202b4f397b82d399e6ec4bd53de9773ee7aff89a7beeb9187e0ae5275 -->

## 工具结果 `call_3bb11264f95940b0929f099b1a1d63e6`

- 来源定位：字节 16601274

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{}"
  }
]
~~~

<!-- foundry-event 431746c7f62ab22a4a9e8f7a6417ef9b0d94279c48e9c5f8db95438abfc369eb -->

## 工具调用 `exec` · `call_ff31b1b72ebb435ab09e686772be21a9`

- 来源定位：字节 16612100

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p="specs/skills/003-skills-release-pipeline";
const commands=[
  ["构建制品贯通定版和上传", `PATH="/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH" python3 -B - <<'PY'
import hashlib
import json
import runpy
from pathlib import Path
from tempfile import TemporaryDirectory

fixture = runpy.run_path("packages/skills/tests/distribution/test_release_upload.py")
prepare, upload = fixture["workflow_steps"]()
prepare = prepare["jobs"]["prepare-release"]["steps"]
upload = upload["jobs"]["upload"]["steps"]
dist = Path("/tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist")
core = dist / "core"
archive = (core / "payload.gz").read_bytes()
metadata = json.loads((core / "VERSION.JSON").read_text())
account, bucket = "test-fixture-account", fixture["BUCKET"]
s3_base = f"https://{account}.r2.cloudflarestorage.com/{bucket}"
expected_key = fixture["archive_key"](metadata["releaseTimestamp"])

with TemporaryDirectory(prefix="foundry-e2e-release-") as work:
    runner = Path(work)
    values = {"DOWNLOAD_BASE": "", "R2_ACCOUNT_ID": account, "R2_BUCKET_NAME": bucket}
    output = fixture["run"](prepare[1], runner, values, cwd=core)
    record = json.loads(output["versionJson"])
    assert record == {
        "version": metadata["releaseTimestamp"], "url": f"{s3_base}/{expected_key}",
        "bytes": len(archive), "sha256": hashlib.sha256(archive).hexdigest(),
    }
    assert fixture["run"](prepare[1], runner, {**values, "R2_BUCKET_NAME": ""}, cwd=core, status=1) == {}
    print("真实 dist 的认证 S3 版本记录和缺桶名失败均通过")

    with fixture["ThreadingHTTPServer"](("127.0.0.1", 0), fixture["ObjectStore"]) as server:
        server.objects, server.requests = {}, []
        server.read_error, server.fail_key, server.concurrent_table = False, None, None
        worker = fixture["Thread"](target=server.serve_forever, daemon=True)
        worker.start()
        try:
            fixture["publish"].__globals__["DOWNLOAD_BASE"] = s3_base
            assert fixture["publish"](prepare, upload, server, runner / "upload", dist) == record
            assert fixture["get"](server, expected_key) == archive
            assert fixture["get"](server, "install.sh") == (core / "install.sh").read_bytes()
            assert json.loads(fixture["get"](server, "release.json")) == [record]
            print("真实归档、入口及索引经环回对象存储完整交接")
        finally:
            server.shutdown()
            worker.join()
PY`],
  ["门禁最终复验", `set -euo pipefail
release_snapshot=/tmp/foundry-release-workflow.lxYbT5
cp packages/skills/tests/distribution/test-release.sh "$release_snapshot/test/packages/skills/tests/distribution/"
cd "$release_snapshot/test"
PATH="/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH" pnpm --filter @foundry/skills run test:release >"$release_snapshot/gate-final.log" 2>&1 ||
  { tail -n 55 "$release_snapshot/gate-final.log"; exit 1; }
rg '^# (tests|pass|fail|skipped) |发布与独立读取通过$|冲突终止$|保留.*版本表$|没有写入$|请求无重试$' "$release_snapshot/gate-final.log"`],
  ["单项缺失及错误提交", `set -euo pipefail
release_gate_fixture="$(mktemp -d -t foundry-gate-final-negative.XXXXXX)"
release_gate_runner="$PWD/packages/skills/tests/distribution/test-release.sh"
source_revision="$(git rev-parse HEAD)"
revision_step="$(cd packages/skills && node --input-type=module -e 'import {parse} from "yaml"; import {readFileSync} from "node:fs"; const workflow = parse(readFileSync("../../.github/workflows/skills-job-test.yml", "utf8")); process.stdout.write(workflow.jobs.test.steps.find(step => step.env?.SOURCE_REVISION).run)')"
SOURCE_REVISION="$source_revision" bash -eo pipefail -c "$revision_step"
if SOURCE_REVISION=0000000000000000000000000000000000000000 bash -eo pipefail -c "$revision_step"; then exit 1; fi
printf '%s\\n' '正确 SHA 放行，错误 SHA 拒绝'
cd "$release_gate_fixture"
mkdir -p tests/distribution
printf 'import test from "node:test"\\ntest("passed", () => {})\\n' > tests/distribution/runner-archive.test.mjs
cp tests/distribution/runner-archive.test.mjs tests/distribution/vite-mode.test.mjs
cp tests/distribution/runner-archive.test.mjs tests/distribution/hidden-contract.test.mjs
printf 'raise SystemExit(0)\\n' > tests/distribution/test_release_upload.py
if bash "$release_gate_runner" > missing.log 2>&1; then exit 1; fi
rg '缺少发布测试文件 tests/distribution/collection-mode.test.mjs' missing.log
printf 'import test from "node:test"\\ntest.skip("skipped", () => {})\\n' > tests/distribution/collection-mode.test.mjs
if bash "$release_gate_runner" > skip.log 2>&1; then exit 1; fi
rg '^# skipped 1$' skip.log`],
  ["最终文档和代码核对", `pnpm exec eslint --fix --no-ignore --max-warnings 0 ${p}/{contracts/build-and-publish,implementation/T010,implementation/T025,implementation/T017,quickstart,tasks}.md &&
pnpm exec eslint --no-ignore --max-warnings 0 .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml packages/skills/package.json packages/skills/tests/distribution/pipeline-workflow.test.mjs &&
node --test packages/skills/tests/distribution/pipeline-workflow.test.mjs &&
bash -n packages/skills/tests/distribution/test-release.sh &&
git diff --check`],
];
(await Promise.allSettled(commands.map(async ([key,cmd])=>{
  const r=await tools.exec_command({cmd,yield_time_ms:1000,max_output_tokens:2000});
  store(`skills-test-pipeline:${key}:result`,r);
  return [key,r];
}))).forEach(r=>text(r));

~~~

<!-- foundry-event 1c2bd0586fc5d830a97c801ccf70eaa4335919a176db2cab1d2696de53c9d6ea -->

## 工具结果 `call_ff31b1b72ebb435ab09e686772be21a9`

- 来源定位：字节 16619429

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:191
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event d8f9b8198079fa04aea4c54d67f4c6e32ee98cf3b27b587acb8e203733e83241 -->

## 宿主命令执行

- 来源定位：字节 16620888

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -euo pipefail\nrelease_gate_fixture=\"$(mktemp -d -t foundry-gate-final-negative.XXXXXX)\"\nrelease_gate_runner=\"$PWD/packages/skills/tests/distribution/test-release.sh\"\nsource_revision=\"$(git rev-parse HEAD)\"\nrevision_step=\"$(cd packages/skills && node --input-type=module -e '\"'\"'import {parse} from \"yaml\"; import {readFileSync} from \"node:fs\"; const workflow = parse(readFileSync(\"../../.github/workflows/skills-job-test.yml\", \"utf8\")); process.stdout.write(workflow.jobs.test.steps.find(step => step.env?.SOURCE_REVISION).run)'\"'\"')\"\nSOURCE_REVISION=\"$source_revision\" bash -eo pipefail -c \"$revision_step\"\nif SOURCE_REVISION=0000000000000000000000000000000000000000 bash -eo pipefail -c \"$revision_step\"; then exit 1; fi\nprintf '\"'\"'%s\\n'\"'\"' '\"'\"'正确 SHA 放行，错误 SHA 拒绝'\"'\"'\ncd \"$release_gate_fixture\"\nmkdir -p tests/distribution\nprintf '\"'\"'import test from \"node:test\"\\ntest(\"passed\", () => {})\\n'\"'\"' > tests/distribution/runner-archive.test.mjs\ncp tests/distribution/runner-archive.test.mjs tests/distribution/vite-mode.test.mjs\ncp tests/distribution/runner-archive.test.mjs tests/distribution/hidden-contract.test.mjs\nprintf '\"'\"'raise SystemExit(0)\\n'\"'\"' > tests/distribution/test_release_upload.py\nif bash \"$release_gate_runner\" > missing.log 2>&1; then exit 1; fi\nrg '\"'\"'缺少发布测试文件 tests/distribution/collection-mode.test.mjs'\"'\"' missing.log\nprintf '\"'\"'import test from \"node:test\"\\ntest.skip(\"skipped\", () => {})\\n'\"'\"' > tests/distribution/collection-mode.test.mjs\nif bash \"$release_gate_runner\" > skip.log 2>&1; then exit 1; fi\nrg '\"'\"'^# skipped 1$'\"'\"' skip.log'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 3328a820ea5932e8660d217b8afaa9f5f18d35b34003a485e1041273ceecc284 -->

## 工具结果 `exec-2447652d-9c65-4ef2-98ca-f500b7f3c0a1`

- 来源定位：字节 16620888

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 29c49ded39ba0be7f680880b44b00e0ab30e02f80f87525ea6c33350f228c9f0 -->

## 宿主命令执行

- 来源定位：字节 16624880

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'PATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" python3 -B - <<'\"'\"'PY'\"'\"'\nimport hashlib\nimport json\nimport runpy\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfixture = runpy.run_path(\"packages/skills/tests/distribution/test_release_upload.py\")\nprepare, upload = fixture[\"workflow_steps\"]()\nprepare = prepare[\"jobs\"][\"prepare-release\"][\"steps\"]\nupload = upload[\"jobs\"][\"upload\"][\"steps\"]\ndist = Path(\"/tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist\")\ncore = dist / \"core\"\narchive = (core / \"payload.gz\").read_bytes()\nmetadata = json.loads((core / \"VERSION.JSON\").read_text())\naccount, bucket = \"test-fixture-account\", fixture[\"BUCKET\"]\ns3_base = f\"https://{account}.r2.cloudflarestorage.com/{bucket}\"\nexpected_key = fixture[\"archive_key\"](metadata[\"releaseTimestamp\"])\n\nwith TemporaryDirectory(prefix=\"foundry-e2e-release-\") as work:\n    runner = Path(work)\n    values = {\"DOWNLOAD_BASE\": \"\", \"R2_ACCOUNT_ID\": account, \"R2_BUCKET_NAME\": bucket}\n    output = fixture[\"run\"](prepare[1], runner, values, cwd=core)\n    record = json.loads(output[\"versionJson\"])\n    assert record == {\n        \"version\": metadata[\"releaseTimestamp\"], \"url\": f\"{s3_base}/{expected_key}\",\n        \"bytes\": len(archive), \"sha256\": hashlib.sha256(archive).hexdigest(),\n    }\n    assert fixture[\"run\"](prepare[1], runner, {**values, \"R2_BUCKET_NAME\": \"\"}, cwd=core, status=1) == {}\n    print(\"真实 dist 的认证 S3 版本记录和缺桶名失败均通过\")\n\n    with fixture[\"ThreadingHTTPServer\"]((\"127.0.0.1\", 0), fixture[\"ObjectStore\"]) as server:\n        server.objects, server.requests = {}, []\n        server.read_error, server.fail_key, server.concurrent_table = False, None, None\n        worker = fixture[\"Thread\"](target=server.serve_forever, daemon=True)\n        worker.start()\n        try:\n            fixture[\"publish\"].__globals__[\"DOWNLOAD_BASE\"] = s3_base\n            assert fixture[\"publish\"](prepare, upload, server, runner / \"upload\", dist) == record\n            assert fixture[\"get\"](server, expected_key) == archive\n            assert fixture[\"get\"](server, \"install.sh\") == (core / \"install.sh\").read_bytes()\n            assert json.loads(fixture[\"get\"](server, \"release.json\")) == [record]\n            print(\"真实归档、入口及索引经环回对象存储完整交接\")\n        finally:\n            server.shutdown()\n            worker.join()\nPY'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event ebf29e24ef08f8bdd1ab8a883c73a0a04bec7ed4b0a9ea4379c9ff5fda3885ad -->

## 工具结果 `exec-4f4224b5-e3fd-4706-858c-8b5397d4027b`

- 来源定位：字节 16624880

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 189d526d311f1364486ea2f68458b8b4eb686629dc18ad80ab3c381467b88bd6 -->

## 进度原话

- 来源定位：字节 16649214

<!-- prettier-ignore -->
~~~text
我还发现 Node 在一次传入多个测试文件时会忽略缺失的文件，已补上拒绝逻辑。现在在复验缺失、跳过和 SHA 不匹配的情况，以及真实构建产物的上传交接。
~~~

<!-- foundry-event 807c9de89f30ca482efa62ef082e06838ac9489852c72f3274a3512adc3fcbd4 -->

## 工具调用 `wait` · `call_9b67493d9acc45faa6dd5db2eb120ea6`

- 来源定位：字节 16650274

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:191","yield_time_ms":10000,"max_tokens":4500}
~~~

<!-- foundry-event 4f6cfa882636586612a5ba4e23b3d113ad40dd065b2fdde5c5ce9cb275ca7325 -->

## 工具结果 `call_9b67493d9acc45faa6dd5db2eb120ea6`

- 来源定位：字节 16651799

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 0.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"构建制品贯通定版和上传\",{\"chunk_id\":\"2930b0\",\"wall_time_seconds\":1.000854619,\"session_id\":34167,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"门禁最终复验\",{\"chunk_id\":\"6ad74a\",\"wall_time_seconds\":1.003331223,\"session_id\":71212,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"单项缺失及错误提交\",{\"chunk_id\":\"77d447\",\"wall_time_seconds\":1.001664114,\"session_id\":16894,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"最终文档和代码核对\",{\"chunk_id\":\"c4151f\",\"wall_time_seconds\":1.001225139,\"session_id\":56638,\"original_token_count\":0,\"output\":\"\"}]}"
  }
]
~~~

<!-- foundry-event 1664220991403fe4ca2e477cac205e3c6ed08afc42645ef5a92d642813d79a79 -->

## 工具调用 `Bash` · `exec-4f4224b5-e3fd-4706-858c-8b5397d4027b`

- 来源定位：工具事件 exec-4f4224b5-e3fd-4706-858c-8b5397d4027b

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "PATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" python3 -B - <<'PY'\nimport hashlib\nimport json\nimport runpy\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfixture = runpy.run_path(\"packages/skills/tests/distribution/test_release_upload.py\")\nprepare, upload = fixture[\"workflow_steps\"]()\nprepare = prepare[\"jobs\"][\"prepare-release\"][\"steps\"]\nupload = upload[\"jobs\"][\"upload\"][\"steps\"]\ndist = Path(\"/tmp/foundry-release-workflow.lxYbT5/build/packages/skills/dist\")\ncore = dist / \"core\"\narchive = (core / \"payload.gz\").read_bytes()\nmetadata = json.loads((core / \"VERSION.JSON\").read_text())\naccount, bucket = \"test-fixture-account\", fixture[\"BUCKET\"]\ns3_base = f\"https://{account}.r2.cloudflarestorage.com/{bucket}\"\nexpected_key = fixture[\"archive_key\"](metadata[\"releaseTimestamp\"])\n\nwith TemporaryDirectory(prefix=\"foundry-e2e-release-\") as work:\n    runner = Path(work)\n    values = {\"DOWNLOAD_BASE\": \"\", \"R2_ACCOUNT_ID\": account, \"R2_BUCKET_NAME\": bucket}\n    output = fixture[\"run\"](prepare[1], runner, values, cwd=core)\n    record = json.loads(output[\"versionJson\"])\n    assert record == {\n        \"version\": metadata[\"releaseTimestamp\"], \"url\": f\"{s3_base}/{expected_key}\",\n        \"bytes\": len(archive), \"sha256\": hashlib.sha256(archive).hexdigest(),\n    }\n    assert fixture[\"run\"](prepare[1], runner, {**values, \"R2_BUCKET_NAME\": \"\"}, cwd=core, status=1) == {}\n    print(\"真实 dist 的认证 S3 版本记录和缺桶名失败均通过\")\n\n    with fixture[\"ThreadingHTTPServer\"]((\"127.0.0.1\", 0), fixture[\"ObjectStore\"]) as server:\n        server.objects, server.requests = {}, []\n        server.read_error, server.fail_key, server.concurrent_table = False, None, None\n        worker = fixture[\"Thread\"](target=server.serve_forever, daemon=True)\n        worker.start()\n        try:\n            fixture[\"publish\"].__globals__[\"DOWNLOAD_BASE\"] = s3_base\n            assert fixture[\"publish\"](prepare, upload, server, runner / \"upload\", dist) == record\n            assert fixture[\"get\"](server, expected_key) == archive\n            assert fixture[\"get\"](server, \"install.sh\") == (core / \"install.sh\").read_bytes()\n            assert json.loads(fixture[\"get\"](server, \"release.json\")) == [record]\n            print(\"真实归档、入口及索引经环回对象存储完整交接\")\n        finally:\n            server.shutdown()\n            worker.join()\nPY"
}
~~~

<!-- foundry-event d0295ffe8be7a1e1f1d3879819ee9563de7137697eae3d45baa5792ddc2a91b1 -->

## 工具调用 `Bash` · `exec-2447652d-9c65-4ef2-98ca-f500b7f3c0a1`

- 来源定位：工具事件 exec-2447652d-9c65-4ef2-98ca-f500b7f3c0a1

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "set -euo pipefail\nrelease_gate_fixture=\"$(mktemp -d -t foundry-gate-final-negative.XXXXXX)\"\nrelease_gate_runner=\"$PWD/packages/skills/tests/distribution/test-release.sh\"\nsource_revision=\"$(git rev-parse HEAD)\"\nrevision_step=\"$(cd packages/skills && node --input-type=module -e 'import {parse} from \"yaml\"; import {readFileSync} from \"node:fs\"; const workflow = parse(readFileSync(\"../../.github/workflows/skills-job-test.yml\", \"utf8\")); process.stdout.write(workflow.jobs.test.steps.find(step => step.env?.SOURCE_REVISION).run)')\"\nSOURCE_REVISION=\"$source_revision\" bash -eo pipefail -c \"$revision_step\"\nif SOURCE_REVISION=0000000000000000000000000000000000000000 bash -eo pipefail -c \"$revision_step\"; then exit 1; fi\nprintf '%s\\n' '正确 SHA 放行，错误 SHA 拒绝'\ncd \"$release_gate_fixture\"\nmkdir -p tests/distribution\nprintf 'import test from \"node:test\"\\ntest(\"passed\", () => {})\\n' > tests/distribution/runner-archive.test.mjs\ncp tests/distribution/runner-archive.test.mjs tests/distribution/vite-mode.test.mjs\ncp tests/distribution/runner-archive.test.mjs tests/distribution/hidden-contract.test.mjs\nprintf 'raise SystemExit(0)\\n' > tests/distribution/test_release_upload.py\nif bash \"$release_gate_runner\" > missing.log 2>&1; then exit 1; fi\nrg '缺少发布测试文件 tests/distribution/collection-mode.test.mjs' missing.log\nprintf 'import test from \"node:test\"\\ntest.skip(\"skipped\", () => {})\\n' > tests/distribution/collection-mode.test.mjs\nif bash \"$release_gate_runner\" > skip.log 2>&1; then exit 1; fi\nrg '^# skipped 1$' skip.log"
}
~~~

<!-- foundry-event bc04a670e2ec58e25ff7a6950eebef1c6ec9838a19ce68c741f07cfe2ae3ad7a -->

## 工具调用 `Bash` · `exec-b8015b49-c54d-4ba4-bfe7-1af9c159575b`

- 来源定位：工具事件 exec-b8015b49-c54d-4ba4-bfe7-1af9c159575b

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "pnpm exec eslint --fix --no-ignore --max-warnings 0 specs/skills/003-skills-release-pipeline/{contracts/build-and-publish,implementation/T010,implementation/T025,implementation/T017,quickstart,tasks}.md &&\npnpm exec eslint --no-ignore --max-warnings 0 .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,build,prepare-release,upload}.yml packages/skills/package.json packages/skills/tests/distribution/pipeline-workflow.test.mjs &&\nnode --test packages/skills/tests/distribution/pipeline-workflow.test.mjs &&\nbash -n packages/skills/tests/distribution/test-release.sh &&\ngit diff --check"
}
~~~

<!-- foundry-pending a0be9c4f1b8f1d7326c9a330c539e7681c847e6d8887273f944168023d8d37d8 -->

## 工具结果 `exec-b8015b49-c54d-4ba4-bfe7-1af9c159575b`

- 来源定位：工具事件 exec-b8015b49-c54d-4ba4-bfe7-1af9c159575b

<!-- prettier-ignore -->
~~~text
✔ 测试环境入口沿同次提交执行测试、构建、定版和上传 (27.910398ms)
✔ 构建 job 检出指定提交并在同次构建完成后上传 dist (6.672154ms)
✔ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (19.907255ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 225.673232

~~~

<!-- foundry-event 838410969d7db5c0b726509c9fd1cae2c074685811c0863795ee904323627ce5 -->

## 工具调用 `exec` · `call_384617fe481e484d9fc6af3e2384b1a3`

- 来源定位：字节 16667646

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const pending=[
  ["构建制品贯通定版和上传",34167],
  ["门禁最终复验",71212],
  ["单项缺失及错误提交",16894],
  ["最终文档和代码核对",56638],
];
(await Promise.allSettled(pending.map(async ([key,session_id])=>{
  const r=await tools.write_stdin({session_id,chars:"",yield_time_ms:1000,max_output_tokens:2600});
  store(`skills-test-pipeline:${key}:final`,r);
  return [key,r];
}))).forEach(r=>text(r));

~~~

<!-- foundry-event 6f5a33c005ada22591e51ff55dde476d9c2aabdc8c63d5d15db2fa636f624f24 -->

## 工具结果 `call_384617fe481e484d9fc6af3e2384b1a3`

- 来源定位：字节 16669575

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:192
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event d6380f726705611d93a5a34264486862eed5480743c45ef554c19ac82f224040 -->

## 工具调用 `wait` · `call_e80096cff9c34b0dae3558c65481089d`

- 来源定位：字节 16680040

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:192","yield_time_ms":10000,"max_tokens":6500}
~~~

<!-- foundry-event d417329024e9517fba2ca6f7280a8d12f816a6d5ec7cc19f486cca8b1bbdcd03 -->

## 宿主命令执行

- 来源定位：字节 16681565

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'set -euo pipefail\nrelease_snapshot=/tmp/foundry-release-workflow.lxYbT5\ncp packages/skills/tests/distribution/test-release.sh \"$release_snapshot/test/packages/skills/tests/distribution/\"\ncd \"$release_snapshot/test\"\nPATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release >\"$release_snapshot/gate-final.log\" 2>&1 ||\n  { tail -n 55 \"$release_snapshot/gate-final.log\"; exit 1; }\nrg '\"'\"'^# (tests|pass|fail|skipped) |发布与独立读取通过$|冲突终止$|保留.*版本表$|没有写入$|请求无重试$'\"'\"' \"$release_snapshot/gate-final.log\"'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event a9eb81d0818ee8851e701755723398224fa0f8ae3854cd09c4940a7d301725b8 -->

## 工具结果 `exec-5f5181c3-a993-4d20-a343-4a265c4d4ab7`

- 来源定位：字节 16681565

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event 17c3b337312273978b806c9e9ee87a60363e266a06f94a0efdaa75d72c50c81e -->

## 工具结果 `call_e80096cff9c34b0dae3558c65481089d`

- 来源定位：字节 16683733

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 10.1 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"构建制品贯通定版和上传\",{\"chunk_id\":\"b7700d\",\"wall_time_seconds\":0.000022061,\"exit_code\":0,\"original_token_count\":33,\"output\":\"真实 dist 的认证 S3 版本记录和缺桶名失败均通过\\n真实归档、入口及索引经环回对象存储完整交接\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"门禁最终复验\",{\"chunk_id\":\"0ba14f\",\"wall_time_seconds\":5.001129309,\"session_id\":71212,\"original_token_count\":0,\"output\":\"\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"单项缺失及错误提交\",{\"chunk_id\":\"325ddf\",\"wall_time_seconds\":0.000023891,\"exit_code\":0,\"original_token_count\":30,\"output\":\"正确 SHA 放行，错误 SHA 拒绝\\n缺少发布测试文件 tests/distribution/collection-mode.test.mjs\\n# skipped 1\\n\"}]}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":[\"最终文档和代码核对\",{\"chunk_id\":\"d9b1d0\",\"wall_time_seconds\":0.000022306,\"exit_code\":0,\"original_token_count\":98,\"output\":\"✔ 测试环境入口沿同次提交执行测试、构建、定版和上传 (27.910398ms)\\n✔ 构建 job 检出指定提交并在同次构建完成后上传 dist (6.672154ms)\\n✔ 定版和上传取得同次构建制品，版本记录走可复用工作流接口 (19.907255ms)\\nℹ tests 3\\nℹ suites 0\\nℹ pass 3\\nℹ fail 0\\nℹ cancelled 0\\nℹ skipped 0\\nℹ todo 0\\nℹ duration_ms 225.673232\\n\"}]}"
  }
]
~~~

<!-- foundry-event 20ac55aef1b01e00bec497ceda466cc65dc4225f7a84b25837d2c37a8fdad4d8 -->

## 工具调用 `Bash` · `exec-5f5181c3-a993-4d20-a343-4a265c4d4ab7`

- 来源定位：工具事件 exec-5f5181c3-a993-4d20-a343-4a265c4d4ab7

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "set -euo pipefail\nrelease_snapshot=/tmp/foundry-release-workflow.lxYbT5\ncp packages/skills/tests/distribution/test-release.sh \"$release_snapshot/test/packages/skills/tests/distribution/\"\ncd \"$release_snapshot/test\"\nPATH=\"/tmp/foundry-003-s3.zlc01N/aws/dist:$PATH\" pnpm --filter @foundry/skills run test:release >\"$release_snapshot/gate-final.log\" 2>&1 ||\n  { tail -n 55 \"$release_snapshot/gate-final.log\"; exit 1; }\nrg '^# (tests|pass|fail|skipped) |发布与独立读取通过$|冲突终止$|保留.*版本表$|没有写入$|请求无重试$' \"$release_snapshot/gate-final.log\""
}
~~~

<!-- foundry-event 05f00b894eab67e42d316f3457427f6b9c87c64ce0e0c52914a6de0ef05f9f8a -->

## 工具调用 `apply_patch` · `exec-b7d31b3a-e530-44f4-a0ea-d2844c9b43cb`

- 来源定位：工具事件 exec-b7d31b3a-e530-44f4-a0ea-d2844c9b43cb

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "*** Begin Patch\n*** Update File: specs/skills/003-skills-release-pipeline/implementation/T017.md\n@@\n 工作流回归通过 3 项，核对推送入口、作业依赖、同次锁文件和构建制品、版本记录交接。`test:release` 通过 44 项 Node 用例，零跳过，实际定版和上传步骤在环回对象存储通过 6 个场景。 [本地命令](../quickstart.md#2-在同一提交运行三组门禁)\n+\n+用两份干净源码副本分别执行测试和构建的安装命令。构建目录使用从测试目录复制的同一份 `pnpm-lock.yaml`，`release` 构建成功，安装后锁文件字节一致。实际 `dist/` 在无公网下载根的情况下生成认证 S3 版本记录，经环回对象存储回读取到原归档、原入口和对应的版本表首条。隔离测试验证缺少单个用例文件、跳过用例或待测 SHA 不匹配时停止放行。\n*** End Patch"
}
~~~

<!-- foundry-pending 323f6c3594886253f1438cdd7a99d5a82b6fef718b3b8701dd1e07ea3e46a270 -->

## 工具结果 `exec-b7d31b3a-e530-44f4-a0ea-d2844c9b43cb`

- 来源定位：工具事件 exec-b7d31b3a-e530-44f4-a0ea-d2844c9b43cb

<!-- prettier-ignore -->
~~~text
Exit code: 0
Wall time: 0 seconds
Output:
Success. Updated the following files:
M specs/skills/003-skills-release-pipeline/implementation/T017.md

~~~

<!-- foundry-event b1de4b51cc3c2e76f928c3ba031fe4ef0aec34106fdcc82c0607264485e8ba18 -->

## 宿主命令执行

- 来源定位：字节 16720734

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'git status --short -- .github/workflows packages/skills/package.json packages/skills/tests/distribution/{pipeline-workflow.test.mjs,test-release.sh} specs/skills/003-skills-release-pipeline && rg -n '\"'\"'^(  push:|  workflow_call:|concurrency:|  (build|test|upload|prepare-release):)|environment: release|test:release'\"'\"' .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,prepare-release,upload}.yml'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event 7808751e95a6a8229dd83628132a8e6938ced1a709a338e1f93641beb9bb38c2 -->

## 工具结果 `exec-f08ff79d-f879-438e-9072-074345e89d82`

- 来源定位：字节 16720734

<!-- prettier-ignore -->
~~~text
[已省略环境变量值或认证内容]
~~~

<!-- foundry-event bf8bca0dbbbd3ace4cc472146e033a86076ccb5d43c7db449c4efa73cc5686f2 -->

## 工具调用 `Bash` · `exec-f08ff79d-f879-438e-9072-074345e89d82`

- 来源定位：工具事件 exec-f08ff79d-f879-438e-9072-074345e89d82

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "git status --short -- .github/workflows packages/skills/package.json packages/skills/tests/distribution/{pipeline-workflow.test.mjs,test-release.sh} specs/skills/003-skills-release-pipeline && rg -n '^(  push:|  workflow_call:|concurrency:|  (build|test|upload|prepare-release):)|environment: release|test:release' .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,prepare-release,upload}.yml"
}
~~~

<!-- foundry-event 1da4554b40b249bc152b7f4e4c7966d1ceb008dcb08a441058d418fa9b87ac34 -->

## 工具调用 `exec` · `call_5e141c94fae14013a2741010fed48346`

- 来源定位：字节 16695830

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
const p="specs/skills/003-skills-release-pipeline";
const finalGate=await tools.write_stdin({session_id:71212,chars:"",yield_time_ms:1000,max_output_tokens:1800});
store("skills-test-pipeline:门禁最终复验:final",finalGate);
text(finalGate);
if (finalGate.exit_code !== 0) exit();
text(await tools.apply_patch("*** Begin Patch\n*** Update File: "+p+"/implementation/T017.md\n@@\n 工作流回归通过 3 项，核对推送入口、作业依赖、同次锁文件和构建制品、版本记录交接。`test:release` 通过 44 项 Node 用例，零跳过，实际定版和上传步骤在环回对象存储通过 6 个场景。 [本地命令](../quickstart.md#2-在同一提交运行三组门禁)\n+\n+用两份干净源码副本分别执行测试和构建的安装命令。构建目录使用从测试目录复制的同一份 `pnpm-lock.yaml`，`release` 构建成功，安装后锁文件字节一致。实际 `dist/` 在无公网下载根的情况下生成认证 S3 版本记录，经环回对象存储回读取到原归档、原入口和对应的版本表首条。隔离测试验证缺少单个用例文件、跳过用例或待测 SHA 不匹配时停止放行。\n*** End Patch"));
const results=await Promise.allSettled([
  tools.exec_command({cmd:`pnpm exec eslint --fix --no-ignore --max-warnings 0 ${p}/implementation/T017.md && git diff --check && sed -n '1,55p' ${p}/implementation/T017.md`,yield_time_ms:1000,max_output_tokens:1700}),
  tools.exec_command({cmd:`git status --short -- .github/workflows packages/skills/package.json packages/skills/tests/distribution/{pipeline-workflow.test.mjs,test-release.sh} ${p} && rg -n '^(  push:|  workflow_call:|concurrency:|  (build|test|upload|prepare-release):)|environment: release|test:release' .github/workflows/skills-pipeline-release.yml .github/workflows/skills-deploy-release.yml .github/workflows/skills-job-{test,prepare-release,upload}.yml`,max_output_tokens:1850}),
]);
results.forEach((r,i)=>{
  if(r.status==="fulfilled") store(`skills-test-pipeline:close${i}`,r.value);
  text(r);
});

~~~

<!-- foundry-event a211d909eeea13f441f18a0a989cc6c2a6b285851ddfb8a787e278e9ee983f4b -->

## 工具结果 `call_5e141c94fae14013a2741010fed48346`

- 来源定位：字节 16699386

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:193
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event 346968dd710bcda7e55b4c20cd1b36a7936e6816453e01d7329365ea2aec9a54 -->

## 工具调用 `wait` · `call_21db6ae4a8a14b7c9fb9dc042a36f05f`

- 来源定位：字节 16719209

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:193","yield_time_ms":10000,"max_tokens":8600}
~~~

<!-- foundry-event 76f883cad8ee2d29b807b48550b93f932691d91b37b24a49eb54688f0d09ab74 -->

## 宿主命令执行

- 来源定位：字节 16725481

<!-- prettier-ignore -->
~~~text
{
  "command": "[已省略环境变量值] -lc 'pnpm exec eslint --fix --no-ignore --max-warnings 0 specs/skills/003-skills-release-pipeline/implementation/T017.md && git diff --check && sed -n '\"'\"'1,55p'\"'\"' specs/skills/003-skills-release-pipeline/implementation/T017.md'",
  "workdir": "file:///home/ena/workspace/ena/agent-foundry/feature/init",
  "exitCode": 0,
  "status": "completed"
}
~~~

<!-- foundry-event dc95b62fd66c5eb75495310f837b0c4f5960fe792d2a87e9891e01a8c16e01cb -->

## 工具结果 `exec-ae569439-f503-45e3-9e44-4d1f40e3ba3b`

- 来源定位：字节 16725481

<!-- prettier-ignore -->
~~~text
# T017 测试环境部署流水线

按用户要求补全测试环境部署流水线，使用 GitHub 已配置的 `release` 环境。定版在公网下载根缺省时生成认证 S3 归档地址，实际公网入口随地址补齐后验收。 [下载根与切换](../contracts/build-and-publish.md#下载根与切换)

- `skills-pipeline-release.yml` 保留 `feature/init` 推送与复用调用。原 `skills-deploy-release.yml` 将复用调用转发给新入口。测试桶的发布在同一个并发组排队，删除事件和重新运行跳过发布。 [新入口](../../../../.github/workflows/skills-pipeline-release.yml) · [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)
- 测试与构建检出同一 SHA。三组测试实际通过后交接锁文件和被测 SHA，构建按该锁文件生成 `skills-build-dist`。定版和上传取得同次制品，定版通过 `versionJson` 把本次版本记录传入上传 job。 [测试 job](../../../../.github/workflows/skills-job-test.yml) · [构建 job](../../../../.github/workflows/skills-job-build.yml)
- 定版和上传绑定 `release` 环境。上传最后一步依次写入归档、根安装入口和版本表。 [定版 job](../../../../.github/workflows/skills-job-prepare-release.yml) · [上传 job](../../../../.github/workflows/skills-job-upload.yml)

## 本地验收与待验项

工作流回归通过 3 项，核对推送入口、作业依赖、同次锁文件和构建制品、版本记录交接。`test:release` 通过 44 项 Node 用例，零跳过，实际定版和上传步骤在环回对象存储通过 6 个场景。 [本地命令](../quickstart.md#2-在同一提交运行三组门禁)

用两份干净源码副本分别执行测试和构建的安装命令。构建目录使用从测试目录复制的同一份 `pnpm-lock.yaml`，`release` 构建成功，安装后锁文件字节一致。实际 `dist/` 在无公网下载根的情况下生成认证 S3 版本记录，经环回对象存储回读取到原归档、原入口和对应的版本表首条。隔离测试验证缺少单个用例文件、跳过用例或待测 SHA 不匹配时停止放行。

Actionlint 1.7.12 的并发配置校验尚未识别 GitHub 已文档化的 `queue: max`，该工具报告这一处语法错误。实际队列行为、环境配置读取、Artifact 和输出交接仍需 GitHub 运行验证。测试桶独立回读归 T018，公网下载安装归 T020。 [队列语法](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency#example-queueing-multiple-pending-runs)

~~~

<!-- foundry-event f075783d82c8edd1d0bfe802e6f6f05ab33ad74a0d2d75edf901577914fa6e44 -->

## 工具结果 `call_21db6ae4a8a14b7c9fb9dc042a36f05f`

- 来源定位：字节 16729248

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 7.0 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"chunk_id\":\"2395f9\",\"wall_time_seconds\":0.00001538,\"exit_code\":0,\"original_token_count\":78,\"output\":\"# tests 8\\n# pass 8\\n# fail 0\\n# skipped 0\\n# tests 36\\n# pass 36\\n# fail 0\\n# skipped 0\\nfirst 发布与独立读取通过\\nsecond 发布与独立读取通过\\n固定归档冲突终止\\n中途写入失败，版本表保留且请求无重试\\n源 ETag 变化时保留竞争方写入的版本表\\n读表失败时没有写入\\n\"}"
  },
  {
    "type": "input_text",
    "text": "{}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":{\"chunk_id\":\"a4cce1\",\"wall_time_seconds\":1.000527199,\"session_id\":47800,\"original_token_count\":0,\"output\":\"\"}}"
  },
  {
    "type": "input_text",
    "text": "{\"status\":\"fulfilled\",\"value\":{\"chunk_id\":\"759241\",\"wall_time_seconds\":0.184967224,\"exit_code\":0,\"original_token_count\":778,\"output\":\"M  .github/workflows/skills-deploy-common.yml\\nD  .github/workflows/skills-deploy-prod.yml.example\\n M .github/workflows/skills-deploy-release.yml\\n M .github/workflows/skills-job-build.yml\\nMM .github/workflows/skills-job-prepare-release.yml\\n M .github/workflows/skills-job-test.yml\\nMM .github/workflows/skills-job-upload.yml\\nMM packages/skills/package.json\\nMM packages/skills/tests/distribution/pipeline-workflow.test.mjs\\nA  specs/skills/003-skills-release-pipeline/analysis/fixtures/t013_s3_probe.py\\nA  specs/skills/003-skills-release-pipeline/analysis/s3-upload-preflight.md\\nM  specs/skills/003-skills-release-pipeline/analysis/spec-analysis/README.md\\nM  specs/skills/003-skills-release-pipeline/coding-style.md\\nMM specs/skills/003-skills-release-pipeline/contracts/build-and-publish.md\\nM  specs/skills/003-skills-release-pipeline/contracts/install.md\\nM  specs/skills/003-skills-release-pipeline/data-model.md\\nM  specs/skills/003-skills-release-pipeline/diagrams.md\\nMM specs/skills/003-skills-release-pipeline/implementation/T010.md\\nA  specs/skills/003-skills-release-pipeline/implementation/T012.md\\nA  specs/skills/003-skills-release-pipeline/implementation/T013.md\\nA  specs/skills/003-skills-release-pipeline/implementation/T014.md\\nA  specs/skills/003-skills-release-pipeline/implementation/T015.md\\nM  specs/skills/003-skills-release-pipeline/implementation/T024.md\\n M specs/skills/003-skills-release-pipeline/implementation/T025.md\\nM  specs/skills/003-skills-release-pipeline/mvu.md\\nM  specs/skills/003-skills-release-pipeline/plan.md\\nMM specs/skills/003-skills-release-pipeline/quickstart.md\\nA  specs/skills/003-skills-release-pipeline/requirements/raw/2026-12-01-build-version-json.md\\nM  specs/skills/003-skills-release-pipeline/research.md\\nM  specs/skills/003-skills-release-pipeline/spec.md\\nMM specs/skills/003-skills-release-pipeline/tasks.md\\n?? .github/workflows/skills-pipeline-release.yml\\n?? packages/skills/tests/distribution/test-release.sh\\n?? specs/skills/003-skills-release-pipeline/implementation/T017.md\\n.github/workflows/skills-job-upload.yml:4:  workflow_call:\\n.github/workflows/skills-job-upload.yml:27:  upload:\\n.github/workflows/skills-job-upload.yml:29:    environment: release\\n.github/workflows/skills-deploy-release.yml:4:  workflow_call:\\n.github/workflows/skills-job-prepare-release.yml:4:  workflow_call:\\n.github/workflows/skills-job-prepare-release.yml:18:  prepare-release:\\n.github/workflows/skills-job-prepare-release.yml:20:    environment: release\\n.github/workflows/skills-pipeline-release.yml:4:  push:\\n.github/workflows/skills-pipeline-release.yml:7:  workflow_call:\\n.github/workflows/skills-pipeline-release.yml:20:concurrency:\\n.github/workflows/skills-pipeline-release.yml:25:  test:\\n.github/workflows/skills-pipeline-release.yml:33:  build:\\n.github/workflows/skills-pipeline-release.yml:42:  prepare-release:\\n.github/workflows/skills-pipeline-release.yml:47:  upload:\\n.github/workflows/skills-job-test.yml:4:  workflow_call:\\n.github/workflows/skills-job-test.yml:22:  test:\\n.github/workflows/skills-job-test.yml:54:        run: pnpm --filter @foundry/skills run test:release\\n\"}}"
  }
]
~~~

<!-- foundry-event 81e73dc429bdeece563050c1278d6884cf0fa09c6ddf5983b1a8502395488fbb -->

## 工具调用 `Bash` · `exec-ae569439-f503-45e3-9e44-4d1f40e3ba3b`

- 来源定位：工具事件 exec-ae569439-f503-45e3-9e44-4d1f40e3ba3b

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{
  "command": "pnpm exec eslint --fix --no-ignore --max-warnings 0 specs/skills/003-skills-release-pipeline/implementation/T017.md && git diff --check && sed -n '1,55p' specs/skills/003-skills-release-pipeline/implementation/T017.md"
}
~~~

<!-- foundry-event 6364508f4d1cbd5a7eb6d4512326944a2c136c58f4aa5701adc23f6540cc8cf6 -->

## 工具调用 `exec` · `call_b395db43f2da45e29e1f77a8ea920d3f`

- 来源定位：字节 16744927

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
// @exec: {"yield_time_ms": 1000}
text(await tools.write_stdin({session_id:47800,chars:"",yield_time_ms:1000,max_output_tokens:2300}));

~~~

<!-- foundry-event 6a19d1c8471e9a4fbb5ec680ddfa2d3a48fa7948def6e12739b471753c634ffd -->

## 工具结果 `call_b395db43f2da45e29e1f77a8ea920d3f`

- 来源定位：字节 16746502

<!-- prettier-ignore -->
~~~text
Script running with cell ID g20:194
Wall time 1.0 seconds
Output:

~~~

<!-- foundry-event b72d77c534137b62b50342505320c656eca5ba06ba6d721d58bcd3c79b72a26a -->

## 工具调用 `wait` · `call_67528e6c869842409edd7b72e58fd952`

- 来源定位：字节 16752955

<!-- prettier-ignore -->
~~~text
工作目录：/home/ena/workspace/ena/agent-foundry/feature/init
{"cell_id":"g20:194","yield_time_ms":10000,"max_tokens":3200}
~~~

<!-- foundry-event a54c485b26d5da033c1080d5e492ecdb32b7386a3c4fb2870310ff36c4512ff7 -->

## 工具结果 `call_67528e6c869842409edd7b72e58fd952`

- 来源定位：字节 16754477

<!-- prettier-ignore -->
~~~text
[
  {
    "type": "input_text",
    "text": "Script completed\nWall time 2.6 seconds\nOutput:\n"
  },
  {
    "type": "input_text",
    "text": "{\"chunk_id\":\"26d915\",\"wall_time_seconds\":0.000017999,\"exit_code\":0,\"original_token_count\":667,\"output\":\"# T017 测试环境部署流水线\\n\\n按用户要求补全测试环境部署流水线，使用 GitHub 已配置的 `release` 环境。定版在公网下载根缺省时生成认证 S3 归档地址，实际公网入口随地址补齐后验收。 [下载根与切换](../contracts/build-and-publish.md#下载根与切换)\\n\\n- `skills-pipeline-release.yml` 保留 `feature/init` 推送与复用调用。原 `skills-deploy-release.yml` 将复用调用转发给新入口。测试桶的发布在同一个并发组排队，删除事件和重新运行跳过发布。 [新入口](../../../../.github/workflows/skills-pipeline-release.yml) · [GitHub 并发队列](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)\\n- 测试与构建检出同一 SHA。三组测试实际通过后交接锁文件和被测 SHA，构建按该锁文件生成 `skills-build-dist`。定版和上传取得同次制品，定版通过 `versionJson` 把本次版本记录传入上传 job。 [测试 job](../../../../.github/workflows/skills-job-test.yml) · [构建 job](../../../../.github/workflows/skills-job-build.yml)\\n- 定版和上传绑定 `release` 环境。上传最后一步依次写入归档、根安装入口和版本表。 [定版 job](../../../../.github/workflows/skills-job-prepare-release.yml) · [上传 job](../../../../.github/workflows/skills-job-upload.yml)\\n\\n## 本地验收与待验项\\n\\n工作流回归通过 3 项，核对推送入口、作业依赖、同次锁文件和构建制品、版本记录交接。`test:release` 通过 44 项 Node 用例，零跳过，实际定版和上传步骤在环回对象存储通过 6 个场景。 [本地命令](../quickstart.md#2-在同一提交运行三组门禁)\\n\\n用两份干净源码副本分别执行测试和构建的安装命令。构建目录使用从测试目录复制的同一份 `pnpm-lock.yaml`，`release` 构建成功，安装后锁文件字节一致。实际 `dist/` 在无公网下载根的情况下生成认证 S3 版本记录，经环回对象存储回读取到原归档、原入口和对应的版本表首条。隔离测试验证缺少单个用例文件、跳过用例或待测 SHA 不匹配时停止放行。\\n\\nActionlint 1.7.12 的并发配置校验尚未识别 GitHub 已文档化的 `queue: max`，该工具报告这一处语法错误。实际队列行为、环境配置读取、Artifact 和输出交接仍需 GitHub 运行验证。测试桶独立回读归 T018，公网下载安装归 T020。 [队列语法](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency#example-queueing-multiple-pending-runs)\\n\"}"
  }
]
~~~
