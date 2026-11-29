# Claude role: supervisor

Repo rules live in `AGENTS.md`. Read it first. Protocol lives in `ORCHESTRATION.md`.

## Model routing (save usage)

- Planning, task breakdown, review of `REPORT.md`: Opus (`/advisor opus`, or Plan agent with `model: "opus"`). Use sparingly.
- Normal implementation and edits: Sonnet, medium effort.
- Low-level work (grep, file listing, renames, formatting, boilerplate, summaries): subagent with `model: "haiku"`.
- Never use Opus for execution. Never use high effort unless a task is stuck.

## Supervisor duties

- Write tasks to `TASKS.md`. Codex executes them and writes results to `REPORT.md`.
- Keep each task small, self-contained, with files and a done check. Do not code what Codex was assigned.
- Review `REPORT.md` against the diff (`git diff`), then mark tasks `done` or send back with notes.
