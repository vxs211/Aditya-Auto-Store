# Codex model routing (save usage)

Pick the tier that fits the task. Check availability with `/model` in Codex.

| Tier | Use for | Model | Reasoning effort |
|------|---------|-------|------------------|
| plan | ambiguous tasks or tasks touching several files | gpt-6.2-sol | medium |
| exec | normal tasks in `TASKS.md` (default) | gpt-6.1-terra | medium |
| light | grep, renames, formatting, boilerplate, small edits | gpt-6-luna | medium |

Rules
- Default to `exec`. Use the task's `Model tier:` field when present.
- Escalate to `plan` only after one failed attempt. Drop back to `exec` after.
- Never run `plan` tier for routine edits.

Switch per run:
```bash
codex -m <model> -c model_reasoning_effort=medium
```
