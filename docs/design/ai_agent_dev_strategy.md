# FLOWMIND — AI AGENT DEVELOPMENT STRATEGY
## Building with Multiple AI Coding Agents

**Date:** March 16, 2026
**Purpose:** How to feed 8 phases of SDLC documentation to AI coding agents (Claude Code, Cursor, Augment, Codex, GitHub Copilot, Windsurf, etc.) and seamlessly switch between them.

---

## The Core Problem

We have 8 production-grade SDLC documents totaling ~5,000+ lines. We want AI coding agents to build FlowMind from these docs. But:

1. **Different agents have different interfaces** — CLI (Claude Code, Codex), IDE (Cursor, Copilot, Augment), web (ChatGPT, Claude.ai)
2. **Token/usage limits vary** — Cursor has message limits, Claude Code has token budgets, Copilot has completions limits
3. **Context windows differ** — some agents see the whole repo, others only the open file
4. **No agent remembers across sessions** — each new chat starts cold
5. **We need to switch mid-task** — if Agent A's limits run out at 60% of a feature, Agent B must pick up at 61%

**The solution: Make the repository itself the shared brain.**

---

## 1. THE AGENT-AGNOSTIC REPOSITORY

### Principle: Every agent reads the same files, follows the same rules, produces the same output.

The repository is structured so that ANY agent — whether it's Claude Code, Cursor, Augment, Codex, or a future tool — can:
1. Understand the project by reading specific files
2. Know what to build next by reading the task queue
3. Know HOW to build it by reading the coding standards
4. Report what it built by updating a progress tracker

```
flowmind/
├── .ai/                              # ← THE AGENT BRAIN (every agent reads this)
│   ├── AGENT_GUIDE.md                # Master instructions for any AI agent
│   ├── CURRENT_SPRINT.md             # What sprint we're in, what's assigned
│   ├── TASK_QUEUE.md                 # Ordered list of tasks with status
│   ├── CODING_STANDARDS.md           # How to write code for this project
│   ├── ARCHITECTURE_SUMMARY.md       # Condensed arch decisions (< 3K tokens)
│   ├── PROGRESS.md                   # What's done, what's in progress, what's blocked
│   ├── HANDOFF_LOG.md                # Agent transition log (who did what, when)
│   └── context/                      # Reference documents (full SDLC phases)
│       ├── phase1_discovery.md
│       ├── phase2_features.md
│       ├── phase3_scope.md
│       ├── phase4_stories.md
│       ├── phase5_wireframes.md
│       ├── phase6_flows.md
│       ├── phase7_architecture.md
│       └── phase8_sprint_plan.md
│
├── apps/web/                         # Next.js frontend
├── server/                           # Express backend
├── prompts/sdlc/                     # AI agent prompts (the product's own prompts)
└── ...
```

### The Key Files

#### .ai/AGENT_GUIDE.md — The Master Prompt

Every agent session starts by reading this file. It tells the agent:
- What FlowMind is (2-3 sentences)
- What the current sprint goal is
- Where to find task assignments
- What coding standards to follow
- How to report progress
- How to handle handoffs

```markdown
# FlowMind — Agent Guide

## What is this project?
FlowMind is an AI-powered SDLC workspace (Next.js + Express + PostgreSQL).
Users chat with specialized AI agents through 8 phases to produce
production-grade documentation from a raw idea.

## Your Instructions
1. Read .ai/CURRENT_SPRINT.md for the current sprint and your tasks
2. Read .ai/TASK_QUEUE.md and pick the next READY task
3. Read .ai/CODING_STANDARDS.md before writing any code
4. Reference .ai/context/phase6_flows.md for exact API contracts and logic
5. Reference .ai/context/phase7_architecture.md for schema and stack decisions
6. When done with a task, update .ai/TASK_QUEUE.md (status → DONE)
7. Log what you did in .ai/HANDOFF_LOG.md

## Key Rules
- Never change the database schema without reading phase7_architecture.md first
- Every API endpoint must match the contract in phase6_flows.md exactly
- Every UI screen must match the spec in phase5_wireframes.md
- Use Zod for all request validation. Use Prisma for all DB queries.
- Run `npm run lint && npm run typecheck` before marking any task DONE.

## If you're picking up from another agent
Read .ai/HANDOFF_LOG.md for what was last done. Check .ai/PROGRESS.md
for overall status. Check git log for recent commits.
```

#### .ai/TASK_QUEUE.md — The Shared Task Board

```markdown
# Task Queue — Sprint 3

## Status Legend
- READY: Available to work on
- IN_PROGRESS: Currently being built (check HANDOFF_LOG for who)
- REVIEW: Code written, needs testing
- DONE: Merged and verified
- BLOCKED: Waiting on a dependency

## Tasks (ordered by priority)

| # | Task | Story Ref | Status | Agent | Notes |
|---|------|-----------|--------|-------|-------|
| 1 | Create chat route handler + SSE streaming | S3-CHAT-02 | DONE | Claude Code | Merged PR #14 |
| 2 | Build prompt template loader | S3-CHAT-03 | DONE | Claude Code | /server/src/ai/prompts.ts |
| 3 | Build context compiler | S3-CHAT-03 | IN_PROGRESS | Cursor | Started, gathering phase docs working, brain injection TODO |
| 4 | Build model router (3 providers) | S3-CHAT-05 | READY | — | Depends on #2 |
| 5 | Chat UI — message bubbles + markdown | S3-CHAT-01 | READY | — | Can parallel with backend |
| 6 | Chat UI — streaming display + cursor | S3-CHAT-01 | BLOCKED | — | Depends on #5 |
| 7 | Chat persistence (save messages) | S3-CHAT-04 | READY | — | Backend only |
| 8 | Chat history restore on page load | S3-CHAT-04 | BLOCKED | — | Depends on #5 + #7 |
```

#### .ai/HANDOFF_LOG.md — Agent Transition Record

```markdown
# Handoff Log

## 2026-04-18 14:30 — Claude Code → Cursor
**Agent out:** Claude Code (token limit reached)
**Agent in:** Cursor
**Last task completed:** Task #2 (prompt template loader)
**Task in progress:** Task #3 (context compiler) — started, see /server/src/ai/contextCompiler.ts
**What's done in Task #3:**
- loadAllPhaseDocuments() function complete
- loadProjectBrain() function complete
- TODO: loadMemory(), resolveTemplate(), token budget management
**Files modified:** server/src/ai/contextCompiler.ts, server/src/ai/prompts.ts
**How to continue:** Open contextCompiler.ts, search for "TODO", implement remaining functions.
**Commit:** abc1234 "feat: context compiler — doc loading and brain injection"

## 2026-04-17 09:00 — Session Start — Claude Code
**Sprint:** 3 (AI Chat Core)
**Starting from:** Task #1 (SSE streaming)
**Context loaded:** Read AGENT_GUIDE.md, CURRENT_SPRINT.md, phase6_flows.md (FLOW-004)
```

---

## 2. AGENT-SPECIFIC SETUP

### How to Feed Context to Each Agent

#### Claude Code (CLI — Anthropic)

```bash
# Claude Code reads your repo automatically. Just point it to the guide.
cd flowmind
claude

# First message in every session:
> Read .ai/AGENT_GUIDE.md and .ai/TASK_QUEUE.md.
> Pick the next READY task and implement it.
> Reference .ai/context/ files as needed.
```

**Strengths:** Best at multi-file changes, understands full repo structure, can run tests.
**Limits:** Token budget per session. When approaching limit, ask it to update HANDOFF_LOG.md before ending.

**CLAUDE.md file (auto-loaded by Claude Code):**
```markdown
# CLAUDE.md
Read .ai/AGENT_GUIDE.md before doing anything.
This is a monorepo: apps/web (Next.js), server (Express), prompts (SDLC).
Always run `npm run lint && npm run typecheck` after changes.
Always update .ai/TASK_QUEUE.md when completing a task.
Always update .ai/HANDOFF_LOG.md at end of session.
```

#### Cursor (IDE — AI-powered VS Code fork)

```
# Cursor reads open files + has repo indexing.
# Create a .cursorrules file at repo root:

.cursorrules:
---
Read .ai/AGENT_GUIDE.md at the start of every chat.
Reference .ai/context/phase6_flows.md for API contracts.
Reference .ai/context/phase7_architecture.md for schema.
Reference .ai/context/phase5_wireframes.md for UI specs.
Follow .ai/CODING_STANDARDS.md strictly.
After completing work, update .ai/TASK_QUEUE.md.
---
```

**Strengths:** Great for frontend work (sees UI in real-time), inline edits, fast iteration.
**Limits:** Message limits per period. When limit approaching, commit work + update handoff log.

#### Augment Code (VS Code / JetBrains / CLI)

```
# Augment's Context Engine indexes the whole repo automatically.
# It will discover .ai/ files and understand the project structure.
# Use Augment Agent mode for multi-file tasks.

# In chat:
> @workspace Read .ai/AGENT_GUIDE.md. What's the next READY task
> in .ai/TASK_QUEUE.md? Implement it following the flow docs
> in .ai/context/phase6_flows.md.
```

**Strengths:** Best context engine — understands cross-file relationships. Persistent memory across sessions.
**Limits:** Credit-based pricing. Monitor credits. Switch when running low.

#### GitHub Copilot (IDE — GitHub)

```
# Copilot is best for completions and inline suggestions,
# less suited for multi-file architecture work.
# Use for: filling in function bodies, writing tests, boilerplate.

# For Copilot Chat, reference files explicitly:
> @workspace /explain Read .ai/AGENT_GUIDE.md and implement
> the next task from .ai/TASK_QUEUE.md
```

**Strengths:** Fast inline completions, great for test generation, GitHub integration.
**Limits:** Less capable for large architectural tasks. Best as a complement to primary agent.

#### OpenAI Codex / ChatGPT (Web / API)

```
# For web-based agents without repo access, paste context manually:

1. Copy .ai/AGENT_GUIDE.md content
2. Copy the relevant task from .ai/TASK_QUEUE.md
3. Copy the relevant section from phase6_flows.md (e.g., FLOW-004 for chat)
4. Copy the relevant schema from phase7_architecture.md
5. Paste all into the chat with: "Implement this task. Output complete files."
6. Copy generated code back into repo.
```

**Strengths:** Large context window (128K+), good at generating complete files from specs.
**Limits:** No repo access — manual copy-paste. No file system. No test execution.

#### Windsurf (IDE — Codeium)

```
# Similar to Cursor. Create a .windsurfrules file:

.windsurfrules:
---
Read .ai/AGENT_GUIDE.md for project context.
Follow .ai/CODING_STANDARDS.md for code style.
Reference .ai/context/ for specifications.
---
```

**Strengths:** Good multi-file editing (Cascade mode), competitive with Cursor.
**Limits:** Similar message limits. Same handoff protocol applies.

---

## 3. THE HANDOFF PROTOCOL

### When to Switch Agents

| Trigger | Action |
|---------|--------|
| **Usage limit reached** (tokens, messages, credits) | Commit current work → update HANDOFF_LOG → switch to next agent |
| **Agent struggles with task type** (e.g., Copilot can't do multi-file arch) | Commit partial work → update HANDOFF_LOG → switch to better-suited agent |
| **Time-based rotation** (e.g., use Claude Code for backend mornings, Cursor for frontend afternoons) | Natural handoff at task boundaries |
| **Cost optimization** (use cheaper agent for boilerplate, expensive for complex logic) | Assign task types to agents based on cost/capability |

### The 3-Step Handoff

**Step 1: Current agent commits and documents**
```bash
# Before switching:
git add -A
git commit -m "feat: [what was done] — handoff to [next agent]"

# Update .ai/HANDOFF_LOG.md with:
# - What was completed
# - What's in progress (with specific file + function + TODO notes)
# - How to continue
```

**Step 2: Update task queue**
```bash
# Update .ai/TASK_QUEUE.md:
# - Completed tasks → DONE
# - Partially completed → IN_PROGRESS with notes
# - Anything unblocked by completions → READY
```

**Step 3: New agent picks up**
```
# New agent's first message:
> Read .ai/AGENT_GUIDE.md, .ai/HANDOFF_LOG.md (last entry),
> and .ai/TASK_QUEUE.md. Continue from where the previous
> agent left off.
```

### Emergency Handoff (Agent Died Mid-Task)

If an agent hits its limit mid-generation (incomplete code):

1. **Don't panic.** The git working directory has partial changes.
2. Run `git diff` to see what was changed.
3. If changes are sensible: `git add -A && git commit -m "partial: [task] — interrupted"`
4. If changes are broken: `git checkout .` (revert all)
5. Update HANDOFF_LOG with what happened.
6. New agent starts fresh on that task or continues from the partial commit.

---

## 4. TASK DECOMPOSITION FOR AGENTS

### The Golden Rule: One Task = One Concern = One Commit

Break work into pieces that:
- Touch 1-3 files maximum
- Can be completed in a single agent session
- Have clear "done" criteria
- Can be tested independently

### Sprint 3 Example (AI Chat Core) — Decomposed for Agents

Instead of: "Build the AI chat system" (too big for any agent)

Decompose into:

```markdown
## Backend Tasks (assign to Claude Code or Augment)

| # | Task | Files | Est. Agent Time | Done Criteria |
|---|------|-------|----------------|---------------|
| 3.1 | Prompt template loader | server/src/ai/prompts.ts | 10 min | Loads .md files, caches them |
| 3.2 | Template variable resolver | server/src/ai/promptBuilder.ts | 20 min | Resolves all {{VARS}}, handles {{#if}} |
| 3.3 | Context compiler — doc loading | server/src/ai/contextCompiler.ts | 15 min | Loads all phase docs for an iteration |
| 3.4 | Context compiler — brain + memory | server/src/ai/contextCompiler.ts | 15 min | Loads brain, queries memory table |
| 3.5 | Anthropic provider (streaming) | server/src/ai/providers/anthropic.ts | 20 min | Calls Anthropic API, yields tokens |
| 3.6 | Google provider (streaming) | server/src/ai/providers/google.ts | 20 min | Same for Gemini |
| 3.7 | OpenAI provider (streaming) | server/src/ai/providers/openai.ts | 20 min | Same for OpenAI |
| 3.8 | Model router | server/src/ai/modelRouter.ts | 15 min | Preference → default → fallback |
| 3.9 | SSE chat endpoint | server/src/routes/ai.ts | 25 min | POST /ai/chat → SSE stream |
| 3.10 | Chat persistence | server/src/services/chat.service.ts | 15 min | Save/load messages |
| 3.11 | API key decryption util | server/src/crypto/encryption.ts | 10 min | AES-256-GCM encrypt/decrypt |

## Frontend Tasks (assign to Cursor or Windsurf)

| # | Task | Files | Est. Agent Time | Done Criteria |
|---|------|-------|----------------|---------------|
| 3.12 | Message bubble components | apps/web/components/chat/MessageBubble.tsx | 15 min | User + AI bubbles with markdown |
| 3.13 | Markdown renderer | apps/web/components/chat/MarkdownRenderer.tsx | 20 min | Tables, code blocks, lists styled |
| 3.14 | Chat panel layout | apps/web/components/chat/ChatPanel.tsx | 15 min | Scrollable history + input area |
| 3.15 | SSE streaming hook | apps/web/lib/hooks/useStreamChat.ts | 20 min | EventSource client with reconnection |
| 3.16 | Streaming cursor animation | apps/web/components/chat/StreamingCursor.tsx | 10 min | Blinking cursor during stream |
| 3.17 | Chat input area | apps/web/components/chat/ChatInput.tsx | 15 min | Auto-expanding, Enter/Shift+Enter |
| 3.18 | Integration: wire chat page | apps/web/app/(app)/projects/[id]/phase/[num]/page.tsx | 20 min | Connect all components |
```

**Each task is small enough for a single agent session.** If Claude Code runs out of tokens after Task 3.5, Augment can pick up at 3.6 without losing context — because each task is self-contained and the flow docs specify exactly what each function should do.

---

## 5. RECOMMENDED AGENT ASSIGNMENTS

### By Task Type

| Task Type | Best Agent | Why |
|-----------|-----------|-----|
| **Database schema + migrations** | Claude Code | CLI access to run prisma migrate |
| **Backend API routes + services** | Claude Code or Augment | Multi-file, needs to understand relationships |
| **AI orchestration (prompt builder, context compiler)** | Claude Code | Most complex logic, needs full repo context |
| **Frontend components** | Cursor or Windsurf | Visual feedback, fast iteration, inline editing |
| **Frontend page wiring** | Cursor | Sees the component tree, can navigate easily |
| **Styling + responsive** | Cursor + Copilot | Copilot excels at Tailwind completions |
| **Tests** | Claude Code or Copilot | Claude Code runs them, Copilot generates them fast |
| **Bug fixes** | Whatever's available | Read error → fix → test → commit |
| **Boilerplate (Zod schemas, CRUD)** | Copilot | Fast inline completions for repetitive code |

### By Sprint (Recommended Primary Agent)

| Sprint | Primary | Secondary | Rationale |
|--------|---------|-----------|-----------|
| S0 | Claude Code | — | CLI setup, prisma schema, CI/CD |
| S1 | Claude Code (BE) + Cursor (FE) | Copilot | Auth backend + onboarding UI in parallel |
| S2 | Claude Code | Cursor | Status machine is complex backend logic |
| S3 | Claude Code (AI orchestration) + Cursor (chat UI) | Augment | Hardest sprint — use the best tools |
| S4 | Cursor (FE-heavy) | Claude Code | Error handling is mostly frontend |
| S5 | Cursor (doc panel) + Claude Code (detection) | — | Split: UI panel + backend detection |
| S6 | Claude Code (export + brain) | Cursor | DOCX generation is backend-heavy |
| S7 | Claude Code (cascade logic) | Cursor | CR cascade is complex backend |
| S8 | Claude Code (iterations) + Cursor (memory UI) | — | Mixed backend + frontend |
| S9 | Cursor (polish) + Claude Code (caching) | Copilot | UI polish + backend optimization |
| S10 | All agents | — | QA, fixes, whatever's available |

---

## 6. CONTEXT OPTIMIZATION

### The .ai/ARCHITECTURE_SUMMARY.md File

Full phase7_architecture.md is ~700 lines. Most agents don't need all of it for a single task. Create a condensed version (~150 lines) that every agent reads:

```markdown
# Architecture Summary (condensed)

## Stack
- Frontend: Next.js 15 + Tailwind + React Query
- Backend: Express + Prisma + PostgreSQL
- AI: Anthropic SDK, Google GenAI, OpenAI SDK
- Export: docx-js, LibreOffice headless

## Database Tables (8)
- users: id, email, password_hash, profile(JSONB), api_keys_encrypted(JSONB), model_preferences(JSONB)
- projects: id, user_id(FK), name, client_name, status, project_brain(TEXT)
- iterations: id, project_id(FK), version, name, status, start_phase
- phases: id, iteration_id(FK), phase_number, name, status, handoff_criteria(JSONB)
- documents: id, phase_id(FK), name, content(TEXT), version, change_request_id(FK)
- chats: id, phase_id(FK), role, content, model_used, input_tokens, output_tokens
- change_requests: id, project_id(FK), description, affected_from_phase, status, impact_analysis(JSONB)
- memory: id, user_id(FK), category, content, source_project_id

## API Patterns
- All routes: /api/v1/[resource]
- Auth: JWT Bearer in Authorization header
- Streaming: POST /api/v1/ai/chat returns SSE
- Errors: { error: { code, message } }
- Validation: Zod on all request bodies

## Key Files
- AI orchestration: server/src/ai/ (contextCompiler, promptBuilder, modelRouter, providers/)
- Phase prompts: prompts/sdlc/01-discovery.md through 08-sprints.md
- Crypto: server/src/crypto/encryption.ts (AES-256-GCM)
```

### Context Loading Strategy per Agent

| Agent | Context Strategy |
|-------|-----------------|
| **Claude Code** | Reads repo via file access. Point to .ai/ on first message. It'll explore. |
| **Cursor** | Indexes repo automatically. Add .cursorrules pointing to .ai/. For specific tasks, @-mention the relevant flow doc. |
| **Augment** | Context Engine indexes everything. Strongest auto-context. Just ask. |
| **Codex/ChatGPT** | Manual paste. Use ARCHITECTURE_SUMMARY.md (150 lines) + specific task section from flow docs (~50 lines) + coding standards. Total: ~250 lines = fits easily. |
| **Copilot** | Limited context. Best for: open the file you want edited, let Copilot suggest completions. Not ideal for architectural work. |

---

## 7. QUALITY GATES

### Before Marking Any Task DONE

Every agent must verify:
```bash
# 1. Code compiles
npm run typecheck       # Zero errors

# 2. Linting passes
npm run lint           # Zero warnings

# 3. Tests pass (when tests exist)
npm test               # All green

# 4. Matches spec
# Manually verify: does the implementation match the flow doc?
# - API contract matches phase6_flows.md
# - UI matches phase5_wireframes.md
# - Schema matches phase7_architecture.md
```

### Weekly Human Review

Even with AI agents doing the coding, a human developer should:
1. Review all PRs (even AI-generated ones)
2. Run the app and click through every new feature
3. Verify against the Phase 4 story acceptance criteria
4. Update .ai/PROGRESS.md with honest status

---

## 8. COST OPTIMIZATION

### Estimated Monthly Costs by Agent

| Agent | Plan | Monthly Cost | Best For |
|-------|------|-------------|----------|
| Claude Code | Usage-based (Anthropic API) | $50-100/month for active dev | Backend, AI orchestration, complex logic |
| Cursor | Pro plan | $20/month | Frontend, UI work, fast iteration |
| Augment | Individual plan | $30/month | Complex multi-file tasks, code review |
| GitHub Copilot | Individual | $10/month | Completions, boilerplate, tests |
| Codex (ChatGPT Plus) | Plus | $20/month | One-off generation, research |

**Recommended combo:** Claude Code ($50-100) + Cursor ($20) + Copilot ($10) = **$80-130/month**

This gives you: CLI agent for backend (Claude Code), IDE agent for frontend (Cursor), and completion agent for boilerplate (Copilot). Total cost is a fraction of one developer's daily rate.

### Switch Strategy When Limits Hit

```
Primary path:  Claude Code → (limit) → Augment → (limit) → Cursor agent mode
Frontend path: Cursor → (limit) → Windsurf → (limit) → Copilot chat
Fallback:      ChatGPT/Claude.ai (manual paste from .ai/ files)
```

---

## 9. GETTING STARTED — DAY 1 CHECKLIST

1. ☐ Create the GitHub monorepo (flowmind/)
2. ☐ Create .ai/ directory with all files from this plan
3. ☐ Copy all 8 phase documents into .ai/context/
4. ☐ Create AGENT_GUIDE.md, CODING_STANDARDS.md, ARCHITECTURE_SUMMARY.md
5. ☐ Create TASK_QUEUE.md with Sprint 0 tasks
6. ☐ Create CLAUDE.md at repo root (for Claude Code)
7. ☐ Create .cursorrules at repo root (for Cursor)
8. ☐ Set up Claude Code: `npm install -g @anthropic-ai/claude-code`
9. ☐ Set up Cursor: Install, open repo, verify indexing
10. ☐ Set up Copilot: VS Code extension, verify suggestions work
11. ☐ Run Sprint 0 Task 1 with Claude Code: "Read .ai/AGENT_GUIDE.md and implement Task 1 from TASK_QUEUE.md"
12. ☐ Verify handoff: After Claude Code completes Task 1, switch to Cursor for Task 2. Verify Cursor picks up context.

---

## SUMMARY

The strategy is simple: **make the repository the single source of truth, not any individual agent's memory.**

Every agent reads the same .ai/ files. Every agent follows the same AGENT_GUIDE. Every agent updates the same TASK_QUEUE and HANDOFF_LOG. When Agent A's limits run out, Agent B picks up by reading the last HANDOFF_LOG entry — no context is lost because the context lives in the repo, not in the agent's conversation history.

The SDLC documents we've built are the perfect input for this workflow. They specify EXACTLY what to build — down to the API contract, the database fields, the UI elements, and the error codes. An AI coding agent reading these specs can produce correct code on the first pass because there's no ambiguity to resolve.

**That's the whole point of FlowMind — and now FlowMind is being built using the exact process it's designed to deliver.**
