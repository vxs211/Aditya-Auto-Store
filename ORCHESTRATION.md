# Orchestration: Claude supervises, Codex works

Roles
- Claude: plans, writes tasks, reviews. Edits only `TASKS.md` (and code when a task is tiny or Codex is blocked).
- Codex: executes one task at a time, edits code, reports in `REPORT.md`.
- Files are the only channel. `AGENTS.md` = repo rules (both obey). `TASKS.md` = Claude to Codex. `REPORT.md` = Codex to Claude. `CODEX_ADVISOR.md` = Codex model routing.

Loop
1. Claude writes tasks in `TASKS.md` with status `todo`.
2. Codex takes the first `todo` task, sets it `doing`, does it, runs the checks listed in the task, sets it `review`, appends an entry to `REPORT.md`.
3. Claude reviews `git diff` and `REPORT.md`. Sets `done`, or `todo` with a `Notes:` line explaining the fix.
4. Repeat. Codex stops when no `todo` task remains. Codex never invents tasks.

Rules
- One task at a time. No scope creep. Touch only listed files unless blocked; if blocked, set `blocked` and say why in `REPORT.md`.
- Follow `AGENTS.md`: no tests added, no new deps, run existing lint and typecheck.
- Do not commit or push. The user commits.
- Keep `REPORT.md` entries short: files changed, checks run and result, open questions.
- Never paste secrets from `.env.local` into these files.
