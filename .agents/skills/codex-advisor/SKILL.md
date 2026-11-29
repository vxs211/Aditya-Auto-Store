---
name: codex-advisor
description: Advise on the Codex model and reasoning effort for a task using this repository's model-routing policy. Use when asked which model or effort to use, or to route a task before a Codex run.
---

# Codex advisor

Read `CODEX_ADVISOR.md` in the repository root and use its routing policy. For an orchestration task, also read its `Model tier` in `TASKS.md`; default to `exec` when absent. Recommend the tier, an available model, and effort with a brief reason. Ask for available model names if needed; do not invent availability or claim to have switched the active model or effort.

Follow the policy's escalation and downgrade rules. If the user asks how to switch, give the appropriate Codex model selector or CLI command from the routing policy. If an instruction conflicts with the user's explicit model choice, honor the user.
