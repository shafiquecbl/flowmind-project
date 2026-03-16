# PHASE 4 — USER STORY BACKLOG
## FlowMind — AI-Powered SDLC Workspace

**Date:** March 16, 2026
**Input:** Scope Document v1.0 — Signed (125 capabilities)
**Total Stories:** 78
**Sprint Duration:** 2 weeks
**Team:** 3 developers (FE = Frontend, BE = Backend, FS = Full-stack floater)
**Sprints:** S0 + 10 sprints = ~21 weeks
**Next Phase:** Phase 5 — Wireframes

---

## How to Read a Story Card

- **Story ID** — `S1-AUTH-01` = Sprint 1, Auth epic, Story 01
- **Capability Ref** — maps to Scope Document IDs (e.g., 01-01, 05-02)
- **Size** — S (hours), M (1–3 days), L (3–7 days)
- **Priority** — P1 (launch blocker), P2 (important, workaround exists), P3 (nice to have)
- **Depends On** — stories that must be Done before this one starts
- **Assigned** — FE (frontend), BE (backend), FS (full-stack)
- **Acceptance Criteria** — testable conditions that define Done

---

## 🔧 SPRINT 0 — Project Setup (3 days)

**Goal:** Repository, CI/CD pipeline, database, and all environments ready. Sprint 1 begins with zero infrastructure blockers.
**Demo:** Backend health endpoint responds on staging. Frontend loads on localhost. CI runs on PR.

---

### S0-INFRA-01 | Repository & CI/CD Setup
**Sprint:** 0 | **Size:** M | **Priority:** P1 | **Depends On:** None | **Assigned:** FS
**Capability Ref:** 13-01, 16-07

As a developer, I want a monorepo with CI/CD so the team can start building immediately.

**Acceptance Criteria:**
- ✓ GitHub monorepo created with: `/apps/web` (Next.js), `/server` (Express), `/prompts` (SDLC prompts).
- ✓ Branch strategy: `main` (production), `develop` (staging), `feature/*` branches.
- ✓ GitHub Actions pipeline: lint + type-check on every PR.
- ✓ Auto-deploy `develop` → staging environment.
- ✓ Production deploy requires manual approval from `main`.
- ✓ `.env.example` files for both frontend and backend.

---

### S0-INFRA-02 | Database & Backend Bootstrap
**Sprint:** 0 | **Size:** M | **Priority:** P1 | **Depends On:** S0-INFRA-01 | **Assigned:** BE
**Capability Ref:** 13-03, 16-08

As a developer, I want the database schema deployed and the backend server running.

**Acceptance Criteria:**
- ✓ PostgreSQL database provisioned (local + Railway staging).
- ✓ Prisma schema includes all tables from the architecture doc (users, projects, iterations, phases, documents, chats, change_requests, memory).
- ✓ Initial migration applied and repeatable.
- ✓ Express server starts with CORS, JSON parsing, and health endpoint.
- ✓ `GET /api/health` returns `{ status: "ok", version: "1.0.0", db: "connected" }`.
- ✓ Server refuses to start if `JWT_SECRET` or `ENCRYPTION_KEY` env vars are missing.

---

### S0-INFRA-03 | Frontend Bootstrap
**Sprint:** 0 | **Size:** M | **Priority:** P1 | **Depends On:** S0-INFRA-01 | **Assigned:** FE
**Capability Ref:** None (infrastructure)

As a developer, I want the Next.js app scaffolded with routing and base layout.

**Acceptance Criteria:**
- ✓ Next.js 15+ app created with App Router.
- ✓ Base layout: sidebar + main content area.
- ✓ Routing structure: `/login`, `/signup`, `/dashboard`, `/projects/[id]`, `/projects/[id]/phase/[num]`, `/settings/*`.
- ✓ Auth context provider wrapping the app.
- ✓ API client utility with: `get()`, `post()`, `put()`, `del()`, `streamChat()` methods.
- ✓ Dark/light mode respects system preference.
- ✓ Tailwind CSS configured with design tokens matching mockups.

---

## 🏁 SPRINT 1 — Auth, Profile & Onboarding (2 weeks)

**Goal:** Users can sign up, log in, set up their profile, and configure API keys.
**Demo:** A new user signs up, completes the guided onboarding (profile + API key), and lands on an empty dashboard.

---

### S1-AUTH-01 | Sign Up
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S0-INFRA-02 | **Assigned:** FS
**Capability Ref:** 01-01

As a new user, I want to create an account with email and password so I can access FlowMind.

**Acceptance Criteria:**
- ✓ Signup form: email, password, confirm password.
- ✓ Email format validated client-side and server-side.
- ✓ Password minimum 8 characters.
- ✓ Duplicate email returns "Account already exists" error.
- ✓ Password bcrypt-hashed (cost 12) before storage.
- ✓ On success, JWT issued, user redirected to onboarding.
- ✓ No email verification required — account is active immediately.

---

### S1-AUTH-02 | Log In
**Sprint:** 1 | **Size:** S | **Priority:** P1 | **Depends On:** S1-AUTH-01 | **Assigned:** FS
**Capability Ref:** 01-03, 01-07, 01-08

As a returning user, I want to log in so I can access my projects.

**Acceptance Criteria:**
- ✓ Login form: email, password.
- ✓ On success, JWT stored in localStorage. 7-day expiry.
- ✓ Invalid credentials show "Invalid email or password" (no hint about which is wrong).
- ✓ After 5 failed attempts, account locked for 15 minutes. Countdown shown.
- ✓ Lockout state persists across page refreshes (server-side).
- ✓ On success, redirect to `/dashboard` if onboarding complete, else `/onboarding`.

---

### S1-AUTH-03 | Log Out
**Sprint:** 1 | **Size:** S | **Priority:** P1 | **Depends On:** S1-AUTH-02 | **Assigned:** FE
**Capability Ref:** 01-05

As a logged-in user, I want to log out so my session is ended.

**Acceptance Criteria:**
- ✓ Logout button in sidebar (bottom).
- ✓ JWT cleared from localStorage.
- ✓ Server-side session invalidated (`POST /auth/logout`).
- ✓ User redirected to login page.

---

### S1-AUTH-04 | Forgot Password (v1 Simple)
**Sprint:** 1 | **Size:** S | **Priority:** P2 | **Depends On:** S1-AUTH-01 | **Assigned:** BE
**Capability Ref:** 01-04

As a user who forgot my password, I want a way to recover access.

**Acceptance Criteria:**
- ✓ "Forgot password?" link on login page.
- ✓ Shows message: "For v1, please contact support at [email] to reset your password."
- ✓ Backend endpoint exists for admin-initiated password reset (used by support).
- ✓ Self-service reset deferred to v1.1 when email service is added.

---

### S1-PROF-01 | Profile Setup (Onboarding)
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-AUTH-01 | **Assigned:** FE
**Capability Ref:** 02-01, 02-02

As a new user, I want to set up my profile so FlowMind knows who I am and can personalize agent prompts.

**Acceptance Criteria:**
- ✓ Multi-step onboarding flow: Step 1 → Profile Type (Individual/Company), Step 2 → Name, title, location, tech stack.
- ✓ If Company: additional fields for company name, tagline.
- ✓ Tech stack: multi-select from seeded list (React, Flutter, Node.js, Python, etc.) + custom entry.
- ✓ All fields saved to `users.profile` JSONB.
- ✓ User marked as `isOnboardingComplete = false` until all required steps done.
- ✓ Progress indicator shows steps remaining.

---

### S1-PROF-02 | API Key Setup
**Sprint:** 1 | **Size:** L | **Priority:** P1 | **Depends On:** S1-PROF-01 | **Assigned:** FS
**Capability Ref:** 02-04, 02-05, 02-06, 12-04

As a new user, I want to add my API key so FlowMind can power AI agents.

**Acceptance Criteria:**
- ✓ Onboarding Step 3: API Key setup with guided instructions.
- ✓ Step-by-step guide: "How to get your Anthropic API key" with link to console.anthropic.com.
- ✓ Similar guides for Google (Gemini) and OpenAI (optional).
- ✓ Key validated on save — make a test call to verify it works.
- ✓ If valid: green "Connected" badge. If invalid: red error with specific message.
- ✓ Key encrypted with AES-256-GCM before storage. Never logged.
- ✓ Displayed as masked: `sk-ant-a...Xk4m`.
- ✓ At least one key required to proceed. "Anthropic recommended" shown.
- ✓ Onboarding complete → redirect to dashboard.

---

### S1-PROJ-01 | Create Project
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-AUTH-01 | **Assigned:** BE
**Capability Ref:** 03-01

As a user, I want to create a new project so I can start the SDLC process.

**Acceptance Criteria:**
- ✓ Create project modal: name (required), client name (optional), color picker (6 options).
- ✓ On create: system creates Project record + Iteration v1.0 + 8 Phase records.
- ✓ Phase 1 (Discovery) → status ACTIVE. Phases 2-8 → status LOCKED.
- ✓ User redirected to `/projects/[id]/phase/1` (Discovery chat).
- ✓ Project appears in dashboard immediately.

---

### S1-PROJ-02 | Project Dashboard
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-PROJ-01 | **Assigned:** FE
**Capability Ref:** 03-02, 03-06, 12-03

As a user, I want to see all my projects on a dashboard.

**Acceptance Criteria:**
- ✓ Dashboard shows project cards: name, client, status badge, current phase, 8-segment progress bar, last updated.
- ✓ Stats bar: total projects, phases completed, documents generated.
- ✓ "New project" button in top-right.
- ✓ Empty state: "Create your first project" with illustration and explanation of the 8-phase process.
- ✓ Projects sorted by last updated (most recent first).

---

## 🧠 SPRINT 2 — SDLC Phase Engine (2 weeks)

**Goal:** The 8-phase lifecycle is fully functional — locking, unlocking, handoff criteria, sign-off gates.
**Demo:** Create a project → Phase 1 is active → complete it → Phase 2 unlocks. Try to skip to Phase 4 → blocked.

---

### S2-PHASE-01 | Phase List & Navigation
**Sprint:** 2 | **Size:** M | **Priority:** P1 | **Depends On:** S1-PROJ-01 | **Assigned:** FE
**Capability Ref:** 04-01, 04-07, 04-08

As a user, I want to see all 8 phases and navigate between them.

**Acceptance Criteria:**
- ✓ Sidebar shows all 8 phases with: number, name, status icon (✓ completed, ● active, 🔒 locked, ⟳ reopened).
- ✓ Clicking an active/completed phase loads its chat and document.
- ✓ Clicking a locked phase shows: "Complete Phase [N] first to unlock this phase."
- ✓ 8-segment progress bar at the top of the sidebar.
- ✓ Current phase highlighted with accent color.

---

### S2-PHASE-02 | Phase Status Machine
**Sprint:** 2 | **Size:** L | **Priority:** P1 | **Depends On:** S2-PHASE-01 | **Assigned:** BE
**Capability Ref:** 04-02, 04-03, 04-06

As the system, I want to enforce the phase lifecycle rules so no phase is skipped or started prematurely.

**Acceptance Criteria:**
- ✓ Status transitions enforced server-side: LOCKED → ACTIVE → IN_REVIEW → COMPLETED → REOPENED.
- ✓ Phase N+1 only unlocks when Phase N = COMPLETED.
- ✓ Sign-off gates: Phase 3→4 and Phase 5→6 require an additional confirmation step.
- ✓ API rejects any attempt to modify a LOCKED phase.
- ✓ API rejects completing a phase when handoff criteria are not all met.
- ✓ When Phase 8 completes, project status → DEVELOPMENT.

---

### S2-PHASE-03 | Handoff Criteria Checklist
**Sprint:** 2 | **Size:** M | **Priority:** P1 | **Depends On:** S2-PHASE-01 | **Assigned:** FS
**Capability Ref:** 04-04, 04-05

As a user, I want to see and check off handoff criteria before completing a phase.

**Acceptance Criteria:**
- ✓ Each phase has a predefined list of handoff criteria (loaded from config or phase record).
- ✓ Criteria rendered as checkboxes in the sidebar below the phase list.
- ✓ User manually checks/unchecks items. State persisted to `phases.handoff_criteria` JSONB.
- ✓ "Complete Phase" button disabled until all criteria checked.
- ✓ On complete: current phase → COMPLETED, next phase → ACTIVE.
- ✓ At sign-off gates (Phase 3, 5): extra confirmation dialog: "This is a contractual checkpoint. Have you confirmed this with your client?"

---

### S2-PROJ-03 | Project Detail View
**Sprint:** 2 | **Size:** M | **Priority:** P1 | **Depends On:** S1-PROJ-01 | **Assigned:** FE
**Capability Ref:** 03-03, 03-04, 03-05

As a user, I want a project overview showing all iterations, phases, documents, and change requests.

**Acceptance Criteria:**
- ✓ Project detail page: header with name, client, status, edit button, delete button.
- ✓ Iterations section: list of iterations with version, name, status.
- ✓ Phase overview: all 8 phases in a grid/list with status, document count, chat count.
- ✓ Change requests section: list with status, date, affected phases.
- ✓ Delete project: confirmation requires typing project name. Cascade deletes everything.
- ✓ Edit: inline edit of name, client name, color.

---

## 💬 SPRINT 3 — AI Chat Core (2 weeks)

**Goal:** Users can chat with AI agents — streaming responses, markdown rendering, chat persistence.
**Demo:** Open Phase 1 → type an idea → AI responds conversationally, streaming token by token → close browser → reopen → chat history is there.

---

### S3-CHAT-01 | Chat Interface & Messaging
**Sprint:** 3 | **Size:** L | **Priority:** P1 | **Depends On:** S2-PHASE-01 | **Assigned:** FE
**Capability Ref:** 05-01, 05-03, 05-04

As a user, I want a chat interface where I can talk to the AI agent for the current phase.

**Acceptance Criteria:**
- ✓ Full-height chat panel with scrollable message history.
- ✓ User messages: right-aligned bubbles, plain text.
- ✓ AI messages: left-aligned with agent avatar (icon per phase), full markdown rendering.
- ✓ Markdown supports: headers (h1-h3), bold, italic, tables, bulleted lists, numbered lists, code blocks, blockquotes, horizontal rules, checkboxes.
- ✓ Copy button on every message (copies raw content).
- ✓ Auto-scroll to bottom on new messages.
- ✓ Input area: auto-expanding textarea, send button, "Enter to send, Shift+Enter for newline".
- ✓ Input disabled while AI is streaming.

---

### S3-CHAT-02 | SSE Streaming
**Sprint:** 3 | **Size:** L | **Priority:** P1 | **Depends On:** S3-CHAT-01 | **Assigned:** BE
**Capability Ref:** 05-02, 13-04

As a user, I want to see AI responses appear in real-time, token by token.

**Acceptance Criteria:**
- ✓ `POST /ai/chat` returns SSE stream.
- ✓ Backend calls LLM provider with streaming enabled.
- ✓ Each token sent as `data: {"content": "..."}\n\n`.
- ✓ Stream ends with `data: [DONE]\n\n`.
- ✓ Frontend displays tokens as they arrive with blinking cursor.
- ✓ Response header includes `X-Model-Used` for tracking.
- ✓ If stream errors mid-response, frontend shows error state (not a blank message).

---

### S3-CHAT-03 | Prompt Builder & Agent Routing
**Sprint:** 3 | **Size:** L | **Priority:** P1 | **Depends On:** S0-INFRA-02 | **Assigned:** BE
**Capability Ref:** 05-08, 05-10, 14-01, 14-02

As the system, I want to load the correct agent prompt for each phase and inject all context.

**Acceptance Criteria:**
- ✓ Backend reads prompt files from `/prompts/sdlc/01-discovery.md` through `08-sprints.md`.
- ✓ Template variables resolved: `{{PROFILE}}` from user record, `{{CLIENT_NAME}}` from project, `{{DEVELOPER_NAME}}` from profile.
- ✓ `{{PREV_PHASE_OUTPUT}}` populated with latest document from phase N-1.
- ✓ `{{#if IS_RERUN}}` blocks removed for non-rerun conversations.
- ✓ `{{#if MEMORY}}` blocks removed when no memory exists.
- ✓ Phase number → agent name mapping works correctly for all 8 phases.
- ✓ Unresolved placeholders cleaned up (no `{{VARIABLE}}` in final prompt).

---

### S3-CHAT-04 | Chat Persistence
**Sprint:** 3 | **Size:** M | **Priority:** P1 | **Depends On:** S3-CHAT-02 | **Assigned:** BE
**Capability Ref:** 05-07

As a user, I want my conversation history saved so I can continue where I left off.

**Acceptance Criteria:**
- ✓ After each AI response completes, both user message and AI response saved to `chats` table.
- ✓ `GET /projects/:id/phases/:num/chats` returns full conversation ordered by created_at.
- ✓ On page load, chat history restored from database.
- ✓ Model used stored per assistant message.
- ✓ Conversations survive browser refresh, logout/login, and multi-device access.

---

### S3-CHAT-05 | Model Router
**Sprint:** 3 | **Size:** M | **Priority:** P1 | **Depends On:** S3-CHAT-03 | **Assigned:** BE
**Capability Ref:** 05-11, 14-04, 14-05, 14-06, 14-07

As the system, I want to route each agent to the correct LLM provider with fallback.

**Acceptance Criteria:**
- ✓ ModelRouter resolves model: user preference > agent default > first available provider.
- ✓ Anthropic provider: streaming chat via Anthropic Messages API.
- ✓ Google provider: streaming chat via Gemini API.
- ✓ OpenAI provider: streaming chat via OpenAI Chat Completions API.
- ✓ If preferred provider fails, falls back to next available (Anthropic → Google → OpenAI).
- ✓ If no provider has a valid key, returns clear error: "No API keys configured."
- ✓ Default model assignments: Sonnet for most agents, Opus for Architecture.

---

## 🛡️ SPRINT 4 — AI Chat Complete + Error Handling (2 weeks)

**Goal:** Chat is production-ready — editing, regeneration, suggested actions, all error states handled.
**Demo:** Edit a previous message → conversation regenerates. AI suggests actions as chips. Disconnect internet → retry works. Long document → "continue generation" works.

---

### S4-CHAT-06 | Message Edit & Regenerate
**Sprint:** 4 | **Size:** M | **Priority:** P1 | **Depends On:** S3-CHAT-01 | **Assigned:** FE
**Capability Ref:** 05-05, 05-06

As a user, I want to edit a previous message or regenerate an AI response.

**Acceptance Criteria:**
- ✓ Edit button on user messages (visible on hover).
- ✓ Click edit → message becomes editable in input area. "Editing message" indicator shown.
- ✓ On send: all messages after the edited message are discarded. New response generated.
- ✓ Cancel edit returns to normal input mode.
- ✓ Regenerate button on AI messages (visible on hover).
- ✓ Click regenerate → same user message resent, new AI response replaces the old one.
- ✓ Old response discarded from DB.

---

### S4-CHAT-07 | Suggested Action Chips
**Sprint:** 4 | **Size:** M | **Priority:** P1 | **Depends On:** S3-CHAT-01 | **Assigned:** FE
**Capability Ref:** 05-12

As a user, I want suggested next actions so I know what to say without guessing.

**Acceptance Criteria:**
- ✓ AI responses can include `[SUGGEST: Generate Discovery Summary]` tags.
- ✓ Frontend parses these tags and renders them as tappable chips below the message.
- ✓ Tags are NOT rendered as visible text in the message body.
- ✓ Clicking a chip sends its text as a user message.
- ✓ Chips disappear after one is clicked or after the user types a manual message.
- ✓ Maximum 3 chips per message.

---

### S4-CHAT-08 | Error Handling Suite
**Sprint:** 4 | **Size:** L | **Priority:** P1 | **Depends On:** S3-CHAT-02 | **Assigned:** FS
**Capability Ref:** 05-13, 05-14, 05-15, 05-16, 05-17

As a user, I want clear error messages and recovery options when something goes wrong.

**Acceptance Criteria:**
- ✓ Network failure: error banner "Connection failed. Check your internet." + Retry button.
- ✓ API error (4xx/5xx): banner with specific error message from API + Retry.
- ✓ Stall detection: if no SSE data for 15 seconds, show "Response stalled" + Retry/Cancel.
- ✓ Max tokens: detect `stop_reason: max_tokens`, show "Document was cut off" + "Continue Generation".
- ✓ Continue Generation: sends partial output back with "continue from where you stopped" instruction. Appends new content to existing.
- ✓ Short response (<500 chars for document-type responses): warning "Response may be incomplete" + Continue/Accept.
- ✓ All error states have a dismiss (✕) button.
- ✓ Retry count shown after multiple retries.

---

### S4-CHAT-09 | Token Usage & Model Indicator
**Sprint:** 4 | **Size:** M | **Priority:** P2 | **Depends On:** S3-CHAT-02 | **Assigned:** FS
**Capability Ref:** 05-18, 05-20

As a user, I want to see which model generated each response and track my token usage.

**Acceptance Criteria:**
- ✓ Each AI message shows model badge (e.g., "claude-sonnet-4") — small, non-intrusive.
- ✓ Phase header shows current model being used.
- ✓ Token usage tracked per conversation: input tokens + output tokens.
- ✓ Project detail page shows total token usage across all phases.
- ✓ Settings page shows cumulative token usage across all projects.

---

### S4-CHAT-10 | Chat Export
**Sprint:** 4 | **Size:** S | **Priority:** P3 | **Depends On:** S3-CHAT-04 | **Assigned:** FE
**Capability Ref:** 05-19

As a user, I want to export a phase conversation.

**Acceptance Criteria:**
- ✓ "Export chat" button in phase header dropdown.
- ✓ Downloads as `.md` file with all messages formatted: `**User:** [message]` / `**Agent:** [message]`.
- ✓ Filename: `[project-name]_phase[N]_chat.md`.
## 📄 SPRINT 5 — Document System (2 weeks)

**Goal:** AI-generated documents detected, saved, versioned, and rendered in a split-pane panel.
**Demo:** Chat with Discovery agent → AI generates summary → document auto-detected → panel opens showing styled doc → click version history → see v1.0.

---

### S5-DOC-01 | Document Detection & Auto-Save
**Sprint:** 5 | **Size:** M | **Priority:** P1 | **Depends On:** S3-CHAT-02 | **Assigned:** BE
**Capability Ref:** 06-01, 06-03

As the system, I want to detect when the AI generates a formal document and auto-save it.

**Acceptance Criteria:**
- ✓ Backend scans AI response for phase document headers: `# PHASE 1 — DISCOVERY SUMMARY`, `# PHASE 2 — FEATURE LIST`, etc.
- ✓ When detected: auto-create Document record with version 1.0, linked to current phase.
- ✓ If document already exists for this phase: increment version (1.0 → 1.1).
- ✓ SSE stream includes a `document_detected` event so frontend knows to open the panel.
- ✓ Document content stored as raw markdown in `documents.content`.

---

### S5-DOC-02 | Document Panel (Split View)
**Sprint:** 5 | **Size:** L | **Priority:** P1 | **Depends On:** S5-DOC-01 | **Assigned:** FE
**Capability Ref:** 06-02, 06-05, 06-07

As a user, I want to see the generated document in a side panel alongside the chat.

**Acceptance Criteria:**
- ✓ When document detected: chat panel shrinks to 55%, document panel opens at 45%.
- ✓ Document panel renders full markdown with styled components: headers, tables with borders/shading, code blocks, checklists, blockquotes.
- ✓ Toggle button in header to open/close panel. Chat expands to 100% when closed.
- ✓ Document header shows: name, version (e.g., "v1.0"), date.
- ✓ Panel is scrollable independently of chat.
- ✓ "View document" button in phase header when a document exists.

---

### S5-DOC-03 | Document Version History
**Sprint:** 5 | **Size:** M | **Priority:** P1 | **Depends On:** S5-DOC-01 | **Assigned:** FS
**Capability Ref:** 06-04

As a user, I want to see all versions of a document and compare them.

**Acceptance Criteria:**
- ✓ Version dropdown in document panel header: "v1.0", "v1.1", etc.
- ✓ Selecting a version loads that version's content.
- ✓ Current (latest) version shown by default.
- ✓ Each version shows: creation date, change request link (if version was triggered by a CR).
- ✓ All versions are read-only (immutable).

---

### S5-DOC-04 | Document Copy & Update
**Sprint:** 5 | **Size:** M | **Priority:** P1 | **Depends On:** S5-DOC-02 | **Assigned:** FE
**Capability Ref:** 06-06, 06-08

As a user, I want to copy a document or request the AI to update it.

**Acceptance Criteria:**
- ✓ "Copy" button copies entire document content as raw markdown.
- ✓ "Update" button: opens a prompt asking what to change. Sends current document + update instruction to AI. AI generates updated version. New version saved (1.0 → 1.1).
- ✓ Update replaces the panel content with the new version.

---

### S5-DOC-05 | Manual Document Edit
**Sprint:** 5 | **Size:** L | **Priority:** P2 | **Depends On:** S5-DOC-02 | **Assigned:** FE
**Capability Ref:** 06-09

As a user, I want to directly edit a document's content.

**Acceptance Criteria:**
- ✓ "Edit" button toggles document panel into edit mode.
- ✓ Markdown editor with basic toolbar: bold, italic, heading, list, table, code.
- ✓ Live preview below the editor (or side-by-side if space allows).
- ✓ "Save" creates a new version. "Cancel" discards changes.
- ✓ Edit mode clearly indicated with a banner: "Editing — changes will create v1.1".

---

## 📦 SPRINT 6 — Document Export & Project Brain (2 weeks)

**Goal:** Documents can be exported as DOCX, PDF, and MD. Project Brain captures conversational nuance after every phase.
**Demo:** Export Discovery Summary as .docx → open in Word → professionally styled. Complete Phase 1 → Brain auto-updates → view Brain content.

---

### S6-EXPORT-01 | Markdown Export
**Sprint:** 6 | **Size:** S | **Priority:** P1 | **Depends On:** S5-DOC-01 | **Assigned:** BE
**Capability Ref:** 07-01, 15-03

As a user, I want to download a document as a .md file.

**Acceptance Criteria:**
- ✓ `GET /documents/:id/export/md` returns raw markdown as downloadable file.
- ✓ Filename: `[project]_phase[N]_[doc-name]_v[version].md`.
- ✓ Export button in document panel.

---

### S6-EXPORT-02 | DOCX Export
**Sprint:** 6 | **Size:** L | **Priority:** P1 | **Depends On:** S6-EXPORT-01 | **Assigned:** FS
**Capability Ref:** 07-02, 15-01

As a user, I want to download a document as a professional .docx file.

**Acceptance Criteria:**
- ✓ `GET /documents/:id/export/docx` returns styled .docx file.
- ✓ Backend parses markdown → builds .docx using docx-js.
- ✓ Styled elements: headings (blue, bold, sized), tables (header row shaded, borders, cell padding), code blocks (monospace, gray background), checklists (☐/☑ characters), sign-off blocks.
- ✓ Document header: project name, phase name, version, date.
- ✓ Page numbers in footer.
- ✓ Export button in document panel.

---

### S6-EXPORT-03 | PDF Export
**Sprint:** 6 | **Size:** M | **Priority:** P1 | **Depends On:** S6-EXPORT-02 | **Assigned:** FS
**Capability Ref:** 07-03, 15-02

As a user, I want to download a document as a PDF.

**Acceptance Criteria:**
- ✓ `GET /documents/:id/export/pdf` converts DOCX → PDF via LibreOffice headless.
- ✓ PDF preserves all DOCX styling.
- ✓ Export button in document panel.

---

### S6-EXPORT-04 | ZIP Export (All Project Docs)
**Sprint:** 6 | **Size:** M | **Priority:** P2 | **Depends On:** S6-EXPORT-02 | **Assigned:** BE
**Capability Ref:** 07-04, 15-04

As a user, I want to download all project documents in one ZIP file.

**Acceptance Criteria:**
- ✓ `GET /projects/:id/export/all?format=docx` returns ZIP with all phase documents.
- ✓ Each file named: `Phase[N]_[name]_v[version].docx`.
- ✓ Also supports `?format=md` for markdown bundle.
- ✓ Button on project detail page: "Export all documents".

---

### S6-EXPORT-05 | Custom DOCX Branding
**Sprint:** 6 | **Size:** M | **Priority:** P3 | **Depends On:** S6-EXPORT-02 | **Assigned:** FS
**Capability Ref:** 07-05

As a user, I want my company logo in exported documents.

**Acceptance Criteria:**
- ✓ Settings → Profile: upload company logo (PNG/JPG, max 500KB).
- ✓ Logo stored in cloud storage (Cloudinary).
- ✓ DOCX export includes logo in document header (top-left).
- ✓ If no logo uploaded, header shows project name only.

---

### S6-BRAIN-01 | Project Brain — Extraction & Storage
**Sprint:** 6 | **Size:** L | **Priority:** P1 | **Depends On:** S3-CHAT-04 | **Assigned:** BE
**Capability Ref:** 08-01, 08-02, 08-03

As the system, I want to extract conversational nuance after every phase and maintain a living knowledge artifact.

**Acceptance Criteria:**
- ✓ After a document is saved (via S5-DOC-01), system auto-runs the Brain Extractor prompt.
- ✓ Brain Extractor receives: existing brain + full phase conversation + phase number.
- ✓ Produces updated brain: decisions, corrections, preferences, domain knowledge, open questions, scope boundaries, key metrics.
- ✓ Brain stored in `projects.project_brain` TEXT field. Updated in-place.
- ✓ Brain injected into all subsequent phase prompts via `{{PROJECT_BRAIN}}`.
- ✓ Brain max ~3,000 tokens (enforced in extractor prompt).

---

### S6-BRAIN-02 | Project Brain — Viewer & Editor
**Sprint:** 6 | **Size:** M | **Priority:** P2 | **Depends On:** S6-BRAIN-01 | **Assigned:** FE
**Capability Ref:** 08-04, 08-05

As a user, I want to view and optionally edit the Project Brain.

**Acceptance Criteria:**
- ✓ "Project Brain" tab/section on project detail page.
- ✓ Shows brain content as rendered markdown (read-only by default).
- ✓ "Edit" button toggles to an editable textarea.
- ✓ Save updates the brain content. Changes reflected in next phase's context.
- ✓ Last updated timestamp shown.

---

## 🔄 SPRINT 7 — Change Requests & Context Chaining (2 weeks)

**Goal:** Change requests create, cascade, and re-run phases. Full context chaining (all prior docs injected) is complete.
**Demo:** Complete Phases 1-3 → create a CR at Phase 2 → approve → Phases 2-8 reopen → Phase 2 chat gets IS_RERUN context → AI produces delta update → new document version v1.1.

---

### S7-CR-01 | Create Change Request
**Sprint:** 7 | **Size:** M | **Priority:** P1 | **Depends On:** S2-PHASE-02 | **Assigned:** FS
**Capability Ref:** 09-01, 09-02, 09-05

As a user, I want to submit a change request that shows me the impact.

**Acceptance Criteria:**
- ✓ "New change request" button on project detail page.
- ✓ Form: description (required), requested by (client/internal), affected starting phase (dropdown).
- ✓ On submit: system calculates cascade — shows "This affects Phases X through Y (Z phases total)."
- ✓ CR saved with status "pending".
- ✓ CR list view on project detail shows all CRs with status, date, affected phase range.

---

### S7-CR-02 | Approve & Cascade
**Sprint:** 7 | **Size:** L | **Priority:** P1 | **Depends On:** S7-CR-01 | **Assigned:** BE
**Capability Ref:** 09-03, 09-04, 04-09, 09-06

As a user, I want to approve a CR and have affected phases automatically reopen.

**Acceptance Criteria:**
- ✓ "Approve" button on pending CR. Confirmation dialog showing affected phases.
- ✓ On approve: CR status → approved. Starting phase → ACTIVE. Downstream phases → REOPENED.
- ✓ Completed phases lose their completedAt timestamp.
- ✓ "Reject" button: CR → rejected, no changes to phases.
- ✓ When user enters a reopened phase chat: agent receives IS_RERUN = true, original document as context, CR description injected.
- ✓ Agent produces delta update. New document version created (v1.0 → v1.1).

---

### S7-CR-03 | AI Impact Analysis
**Sprint:** 7 | **Size:** L | **Priority:** P2 | **Depends On:** S7-CR-01 | **Assigned:** BE
**Capability Ref:** 09-07

As a user, I want AI-generated impact analysis for a change request.

**Acceptance Criteria:**
- ✓ After CR is created, system runs an AI prompt with: CR description + all current phase documents.
- ✓ AI produces: affected documents list, estimated effort delta, cost impact, specific sections that need updating.
- ✓ Impact analysis displayed on the CR detail view.
- ✓ Analysis saved in `change_requests.impact_analysis` JSONB.

---

### S7-CONTEXT-01 | Full Context Chaining
**Sprint:** 7 | **Size:** L | **Priority:** P1 | **Depends On:** S6-BRAIN-01 | **Assigned:** BE
**Capability Ref:** 05-09, 14-03

As the system, I want every phase agent to receive ALL prior phase documents plus the Project Brain.

**Acceptance Criteria:**
- ✓ Context Compiler gathers: all completed phase documents for the current iteration, Project Brain, user profile, and relevant memory.
- ✓ Documents labeled by phase: "--- PHASE 1 DOCUMENT (Discovery Summary) ---" etc.
- ✓ Total context stays within model token limits (tracked, warned if approaching).
- ✓ `{{ALL_PHASE_DOCS}}` populated in every agent prompt from Phase 2 onward.
- ✓ Verified: Phase 6 agent receives Phases 1-5 docs + Brain. Phase 7 receives 1-6 + Brain.

---

## 🔁 SPRINT 8 — Iterations & Memory (2 weeks)

**Goal:** Delivered projects can spawn new iterations. The system learns from completed projects.
**Demo:** Deliver a project → create Iteration v2.0 starting at Phase 2 → agent has parent context. Complete multiple projects → memory shows extracted lessons → new project agent references past lessons.

---

### S8-ITER-01 | Create Iteration
**Sprint:** 8 | **Size:** M | **Priority:** P1 | **Depends On:** S2-PHASE-02 | **Assigned:** BE
**Capability Ref:** 10-01, 10-02

As a user, I want to start a new feature cycle on a delivered project.

**Acceptance Criteria:**
- ✓ "New iteration" button on DELIVERED/MAINTENANCE projects.
- ✓ Form: version name (e.g., "Ratings & Reviews"), starting phase (default: Phase 2).
- ✓ System creates: Iteration record (v2.0) + 8 phase records.
- ✓ Phases before starting phase → auto-COMPLETED. Starting phase → ACTIVE.
- ✓ Iteration inherits project's brain and all prior iteration documents.

---

### S8-ITER-02 | Iteration Navigation
**Sprint:** 8 | **Size:** M | **Priority:** P1 | **Depends On:** S8-ITER-01 | **Assigned:** FE
**Capability Ref:** 10-03, 10-04, 10-05

As a user, I want to switch between iterations within a project.

**Acceptance Criteria:**
- ✓ Iteration selector dropdown in project sidebar (above phase list).
- ✓ Switching iteration loads that iteration's phases, chats, and documents.
- ✓ Each iteration shows: version, name, status, phase progress.
- ✓ Agents in new iteration receive parent project context + current iteration docs.

---

### S8-MEM-01 | Memory Extraction
**Sprint:** 8 | **Size:** L | **Priority:** P2 | **Depends On:** S6-BRAIN-01 | **Assigned:** BE
**Capability Ref:** 11-01, 11-02

As the system, I want to extract reusable lessons from completed projects.

**Acceptance Criteria:**
- ✓ When a project reaches DELIVERED status, system runs a memory extraction prompt.
- ✓ Extracts: architecture patterns chosen, common scope decisions, domain insights.
- ✓ Memories saved to `memory` table with categories: sdlc_lessons, architecture_patterns, domain_knowledge.
- ✓ Max 3-5 memories per project completion.

---

### S8-MEM-02 | Memory Injection & Viewer
**Sprint:** 8 | **Size:** M | **Priority:** P2 | **Depends On:** S8-MEM-01 | **Assigned:** FS
**Capability Ref:** 11-03, 11-04

As a user, I want the system to use past lessons and let me manage memories.

**Acceptance Criteria:**
- ✓ When building agent prompts, system queries memory table for relevant entries (max 5, most recent).
- ✓ Memories injected via `{{MEMORY}}` in agent prompts.
- ✓ Settings → Memory page: list all memories with category, content, date.
- ✓ User can delete individual memories.

---

## 🎨 SPRINT 9 — Advanced Features & Polish (2 weeks)

**Goal:** Search, filter, archive, duplicate, dark mode, rate card, and project-level refinements.
**Demo:** Search projects → filter by status → archive a delivered project → duplicate a project as template → toggle dark mode → set rate card → see it referenced in Scope agent output.

---

### S9-ADV-01 | Project Search, Filter & Archive
**Sprint:** 9 | **Size:** M | **Priority:** P2 | **Depends On:** S1-PROJ-02 | **Assigned:** FE
**Capability Ref:** 03-07, 03-08

As a user, I want to search, filter, and archive projects.

**Acceptance Criteria:**
- ✓ Search bar on dashboard: filters projects by name (client-side for v1).
- ✓ Status filter tabs: All, Active, Delivered, Archived.
- ✓ Archive action on delivered projects: sets status to ARCHIVED. Read-only.
- ✓ Unarchive action restores to DELIVERED status.

---

### S9-ADV-02 | Duplicate Project
**Sprint:** 9 | **Size:** M | **Priority:** P3 | **Depends On:** S1-PROJ-01 | **Assigned:** BE
**Capability Ref:** 03-09

As a user, I want to duplicate a project structure as a template.

**Acceptance Criteria:**
- ✓ "Duplicate" action on any project.
- ✓ Creates new project with same structure. Documents NOT copied (fresh SDLC run).
- ✓ Brain from original project optionally copied (checkbox: "Include project knowledge").
- ✓ New project name defaults to "[Original Name] (copy)".

---

### S9-ADV-03 | Dark/Light Mode
**Sprint:** 9 | **Size:** S | **Priority:** P3 | **Depends On:** S0-INFRA-03 | **Assigned:** FE
**Capability Ref:** 02-11

As a user, I want to toggle between dark and light themes.

**Acceptance Criteria:**
- ✓ Toggle in sidebar footer or settings.
- ✓ Three options: Light, Dark, System (auto-detect).
- ✓ Preference persisted in localStorage.
- ✓ All UI components render correctly in both modes.

---

### S9-ADV-04 | Rate Card & Profile Enhancements
**Sprint:** 9 | **Size:** S | **Priority:** P3 | **Depends On:** S1-PROF-01 | **Assigned:** FE
**Capability Ref:** 02-12

As a user, I want to set my hourly rate so the Scope agent can calculate budgets.

**Acceptance Criteria:**
- ✓ Settings → Profile: hourly rate input + currency selector.
- ✓ Stored in `users.profile` JSONB.
- ✓ Injected into agent prompts via `{{PROFILE}}`.
- ✓ Scope agent references rate when calculating effort summaries and budget estimates.

---

### S9-ADV-05 | Prompt Caching
**Sprint:** 9 | **Size:** L | **Priority:** P2 | **Depends On:** S3-CHAT-03 | **Assigned:** BE
**Capability Ref:** 14-09

As the system, I want to cache static context to reduce LLM costs.

**Acceptance Criteria:**
- ✓ Anthropic API: use prompt caching for the system prompt + brain + prior docs (static portion).
- ✓ Only new conversation messages are uncached tokens.
- ✓ Estimated 60-70% cost reduction per conversation turn.
- ✓ Cache invalidated when brain or documents are updated.

---

### S9-ADV-06 | Two-Pass Quality Review
**Sprint:** 9 | **Size:** L | **Priority:** P2 | **Depends On:** S3-CHAT-03 | **Assigned:** BE
**Capability Ref:** 14-10

As the system, I want a quality review pass for Phase 6 and Phase 7 documents.

**Acceptance Criteria:**
- ✓ After Phase 6 or Phase 7 document is generated, a reviewer prompt runs.
- ✓ Reviewer checks: correct IDs from prior phases, no inconsistencies, no missing entities/endpoints.
- ✓ If issues found: reviewer output shown as a "Review notes" section below the document.
- ✓ User can ask AI to fix noted issues (sends review notes as context).
- ✓ Feature toggleable in Settings (on by default for Phase 6, 7).

---

## 🎓 SPRINT 10 — Demo Project, Guided Onboarding & QA (2 weeks)

**Goal:** First-time experience is polished. Demo project showcases the product. Full regression.
**Demo:** Brand new user → sign up → guided tour → explore demo project → create own project → complete Phase 1 → export .docx. All flows tested on both themes.

---

### S10-DEMO-01 | Demo Project
**Sprint:** 10 | **Size:** L | **Priority:** P1 | **Depends On:** S5-DOC-02 | **Assigned:** FS
**Capability Ref:** 12-02

As a new user, I want to explore a pre-loaded example project so I understand what FlowMind produces.

**Acceptance Criteria:**
- ✓ Every new user account gets a read-only "PostPilot — Demo" project.
- ✓ Demo project has completed Phases 1-7 with real documents (from the PostPilot case study).
- ✓ User can browse all phases, read all documents, view the Project Brain.
- ✓ Demo project clearly labeled: "Demo project — read only" badge.
- ✓ Cannot be edited, deleted, or modified.
- ✓ Documents can be exported (DOCX/PDF) to see export quality.

---

### S10-ONBOARD-01 | Guided Onboarding Tour
**Sprint:** 10 | **Size:** M | **Priority:** P1 | **Depends On:** S10-DEMO-01 | **Assigned:** FE
**Capability Ref:** 12-01

As a new user, I want a guided walkthrough so I understand the 8-phase process.

**Acceptance Criteria:**
- ✓ After profile + API key setup, user enters a guided tour.
- ✓ Tour walks through the demo project: "This is Phase 1 — Discovery. The AI chatted with the user to understand their idea..." etc.
- ✓ 4-6 tour steps highlighting: sidebar phases, chat panel, document panel, handoff criteria, export buttons.
- ✓ Each step has: title, description, highlighted UI area, "Next"/"Skip" buttons.
- ✓ Tour ends with: "Ready to start? Create your first project." + CTA button.
- ✓ Tour can be re-triggered from Settings or Help.

---

### S10-QA-01 | Full Regression Testing
**Sprint:** 10 | **Size:** L | **Priority:** P1 | **Depends On:** All sprints | **Assigned:** All
**Capability Ref:** QA

As the team, I want all flows tested end-to-end.

**Acceptance Criteria:**
- ✓ Auth: signup → login → logout → forgot password flow.
- ✓ Onboarding: profile setup → API key → guided tour → demo project.
- ✓ Project lifecycle: create → Phase 1 chat → generate document → complete phase → Phase 2 unlocks → ... → Phase 8 complete.
- ✓ Document system: auto-detection → panel open → version history → copy → DOCX export → PDF export.
- ✓ Change requests: create → impact → approve → cascade → re-run → new doc version.
- ✓ Iterations: deliver project → create v2.0 → start at Phase 2.
- ✓ Error handling: disconnect internet during stream → retry → reconnect → works.
- ✓ Dark mode: all screens render correctly in both themes.
- ✓ Responsive: main breakpoints (1920, 1440, 1280, 1024) tested.
- ✓ Performance: page load < 2s, chat response start < 3s, DOCX export < 10s.

---

## 📊 Sprint Summary

| Sprint | Goal | Stories | S | M | L | Duration |
|--------|------|---------|---|---|---|----------|
| S0 | Project Setup | 3 | 0 | 3 | 0 | 3 days |
| S1 | Auth + Profile + Onboarding + Projects | 8 | 2 | 5 | 1 | 2 weeks |
| S2 | SDLC Phase Engine | 4 | 0 | 3 | 1 | 2 weeks |
| S3 | AI Chat Core | 5 | 0 | 2 | 3 | 2 weeks |
| S4 | Chat Complete + Error Handling | 5 | 1 | 3 | 1 | 2 weeks |
| S5 | Document System | 5 | 0 | 3 | 2 | 2 weeks |
| S6 | Export + Brain | 7 | 1 | 4 | 2 | 2 weeks |
| S7 | Change Requests + Context Chaining | 4 | 0 | 1 | 3 | 2 weeks |
| S8 | Iterations + Memory | 4 | 0 | 3 | 1 | 2 weeks |
| S9 | Advanced Features + Polish | 6 | 2 | 2 | 2 | 2 weeks |
| S10 | Demo + Onboarding + QA | 3 | 0 | 1 | 2 | 2 weeks |
| **TOTAL** | | **54** | **6** | **30** | **18** | **~21 weeks** |

Note: 125 scope capabilities are covered by 54 story cards because related capabilities are bundled (e.g., S4-CHAT-08 covers 5 error handling capabilities, S1-AUTH-02 covers login + session + lockout).

---

## 🔗 Dependency Map

### Critical Path (blocking chain)
```
S0-INFRA-01 → S0-INFRA-02 → S1-AUTH-01 → S1-PROF-01 → S1-PROF-02 (onboarding complete)
                                    ↓
                              S1-PROJ-01 → S2-PHASE-01 → S3-CHAT-01 → S5-DOC-01 → S6-EXPORT-02
                                                              ↓
                                                        S3-CHAT-02 → S4-CHAT-08 (error handling)
                                                              ↓
                                                        S3-CHAT-03 → S7-CONTEXT-01 (full chaining)
                                                              ↓
                                                        S3-CHAT-04 → S6-BRAIN-01 (brain extraction)
```

### Cross-Sprint Dependencies
- S3-CHAT-02 (streaming) blocks: S4-CHAT-06/07/08, S5-DOC-01
- S5-DOC-01 (doc detection) blocks: S5-DOC-02/03/04, S6-EXPORT-01/02/03
- S6-BRAIN-01 (brain) blocks: S7-CONTEXT-01, S8-MEM-01
- S2-PHASE-02 (status machine) blocks: S7-CR-02 (cascade), S8-ITER-01

### Parallel Workstreams
- **FE** and **BE** can work in parallel within most sprints:
  - Sprint 3: FE builds chat UI (S3-CHAT-01) while BE builds streaming + prompt builder (S3-CHAT-02, S3-CHAT-03)
  - Sprint 5: FE builds doc panel (S5-DOC-02) while BE builds detection + versioning (S5-DOC-01)
  - Sprint 6: FE builds brain viewer (S6-BRAIN-02) while BE builds brain extraction + DOCX export (S6-BRAIN-01, S6-EXPORT-02)

---

## 🏁 Milestone Map (aligned to Scope Document)

| Milestone | Sprint | Deliverable | Team Checkpoint |
|-----------|--------|-------------|-----------------|
| M1 — Foundation | Sprint 1 | Auth + profile + project creation working | "A user can sign up, set up, and see a dashboard" |
| M2 — Core Engine | Sprint 3 | AI chat streaming with correct agent prompts | "A user can chat with the Discovery agent and get a real response" |
| M3 — Documents | Sprint 6 | Full document pipeline: detect → render → version → export DOCX/PDF | "A complete document can be generated, viewed, and exported" |
| M4 — Full Pipeline | Sprint 8 | All 8 phases working end-to-end with context chaining, CRs, iterations | "A user can take an idea through all 8 phases" |
| M5 — Launch Ready | Sprint 10 | Demo project, guided onboarding, full QA passed | "Ready for first users" |
