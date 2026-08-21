# Autonomous Multi-Device Git Sync Workflow Rules

These rules govern automated repository synchronisation and session briefing across multiple devices for the Antigravity agent.

## 1. Start of Session / "Sync and catch me up"

When the user says **"sync and catch me up"**, starts a new session, or begins work:

1. **Git Pull**: Silently check for remote updates and execute `git pull` (handling rebase/merge as appropriate if remote exists).
2. **Inspect History & Status**:
   - Run `git log -n 5 --oneline` to review recent commit history.
   - Read `PROJECT_STATUS.md` to understand current architecture, ongoing work, and next steps.
   - Run `git status` to check for any pending or uncommitted local changes.
3. **Status Briefing**: Present a concise summary to the user containing:
   - Recent changes pulled from remote or recorded in recent commits.
   - Current status of the codebase according to `PROJECT_STATUS.md`.
   - Recommended next tasks or ongoing focus.

---

## 2. End of Session / "Save and sync everything"

When the user says **"save and sync everything"**, requests to wrap up, or completes a work milestone:

1. **Update `PROJECT_STATUS.md`**:
   - Record recent achievements, code changes, and bug fixes under **Current Status**.
   - Update **Next Steps** with outstanding tasks for the next session.
2. **Stage All Changes**:
   - Run `git add .` to stage tracked and new files (ensuring `.gitignore` excludes `node_modules`, `dist`, `.env`, and build artifacts).
3. **Commit with Clear Message**:
   - Commit staged changes using a structured, descriptive commit message (e.g. `feat: ...`, `fix: ...`, `docs: ...`, or `chore: ...`).
4. **Push to Remote**:
   - Push committed changes to GitHub (`git push`). If no upstream tracking branch exists, set it (`git push -u origin <branch>`).
5. **Session Wrap-up Briefing**: Report back to the user with:
   - Summary of changes committed and pushed.
   - Updated status overview.
