# FlowMind — Agent Guide

## What is this project?

FlowMind is an AI-powered SDLC workspace where users input a raw idea and walk through 8 structured phases with specialized AI agents that produce production-grade documentation. Built with Next.js 15 (frontend), Express + Prisma + PostgreSQL (backend), and Anthropic/Google/OpenAI APIs for AI chat.

## Your Instructions

1. **Read context first:** Read `.ai/CURRENT_SPRINT.md` for the current sprint goal and assignments.
2. **Pick a task:** Read `.ai/TASK_QUEUE.md` and pick the next task with status `READY`.
3. **Follow standards:** Read `.ai/CODING_STANDARDS.md` before writing any code.
4. **Reference specs:** Use `.ai/context/` files for exact specifications:
   - `phase5_wireframes.md` → UI screens (what to build)
   - `phase6_flows.md` → Step-by-step logic, error codes, API contracts (how it works)
   - `phase7_architecture.md` → Schema, endpoints, security, infrastructure (technical decisions)
   - `phase4_stories.md` → User stories with acceptance criteria (what "done" means)
5. **When done:** Update `.ai/TASK_QUEUE.md` (status → DONE), log in `.ai/HANDOFF_LOG.md`.

## Key Architecture Rules

- **API contracts are law.** Every endpoint must match the contract in `phase6_flows.md` exactly — same path, same request shape, same response shape, same error codes.
- **UI specs are law.** Every screen must include the elements from `phase5_wireframes.md`. Don't add elements that aren't specified. Don't skip elements that are.
- **Schema is law.** The database tables in `phase7_architecture.md` Section 3 define every column, type, and constraint. Don't add columns without checking the spec first.
- **Use Zod** for all request body validation on every endpoint.
- **Use Prisma** for all database queries. No raw SQL.
- **API keys** are encrypted with AES-256-GCM. Never log them. Never return them in full to the frontend. Decrypt in-memory only when calling an LLM provider.
- **JWT_SECRET and ENCRYPTION_KEY** must be set as environment variables. The server MUST crash on startup if either is missing or set to a default placeholder.
- **SSE streaming** for AI chat. Format: `data: {"content":"token"}\n\n` per token, `data: {"done":true,...}\n\n` at end.

## If You're Picking Up From Another Agent

1. Read `.ai/HANDOFF_LOG.md` — the last entry tells you what was done and what's in progress.
2. Check `.ai/PROGRESS.md` for overall project status.
3. Run `git log --oneline -10` to see recent commits.
4. Run `npm run typecheck` in both `apps/web` and `server` to verify the codebase is clean.
5. Pick up from where the last agent left off.

## At the End of Your Session

Even if you're not done with a task, before stopping:

1. **Commit your work:** `git add -A && git commit -m "wip: [description]"`
2. **Update HANDOFF_LOG:** What you did, what's left, which files to look at, how to continue.
3. **Update TASK_QUEUE:** Mark completed tasks DONE, in-progress tasks as IN_PROGRESS with notes.

This ensures the next agent (or you in a new session) can pick up without losing context.
