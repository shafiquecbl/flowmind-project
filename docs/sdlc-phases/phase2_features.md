# PHASE 2 — FEATURE LIST
## FlowMind — AI-Powered SDLC Workspace

**Date:** March 16, 2026
**Input:** System Design Document v1.0 + Discovery conversations
**Prepared By:** Product Manager
**Version:** 1.0
**Next Phase:** Phase 3 — Scope Definition (pending confirmation of this document)

---

## How to Read This Document

- **Phase 1** = must have for launch to deliver core product value.
- **Phase 2** = important but the product works without it at launch.
- **★** = capability derived by the PM (not explicitly stated) — flag if you disagree.
- **Size:** S = hours–half day | M = 1–3 days | L = 3–7 days | XL = 1+ week

---

## 🌐 WEB APP (Next.js — Desktop Browser)

### Authentication | MOD-01

Entry point for all users. Account creation, login, and session management.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 01-01 | Sign Up (Email + Password) | New user creates account with email and password. Email validation. | Phase 1 | M |
| 01-02 | Email Verification ★ | After signup, user verifies email via OTP or magic link before full access. | Phase 1 | M |
| 01-03 | Log In | Returning user logs in. JWT token issued and stored. | Phase 1 | S |
| 01-04 | Forgot Password | User requests password reset via email. OTP or link. Sets new password. | Phase 1 | M |
| 01-05 | Log Out | Session token cleared. Server-side invalidation. | Phase 1 | S |
| 01-06 | Google OAuth Sign-In ★ | Sign in via Google as alternative to email/password. | Phase 2 | M |
| 01-07 | Session Persistence ★ | Token stored securely. User stays logged in across browser sessions (7-day expiry). | Phase 1 | S |
| 01-08 | Account Lockout ★ | After 5 failed login attempts, lock account for 15 minutes. | Phase 1 | S |

### User Profile & Settings | MOD-02

User identity, preferences, and configuration.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 02-01 | Profile Setup (Onboarding) | After first login, user enters: name, title (e.g. "Freelancer", "PM"), tech stack, location. | Phase 1 | M |
| 02-02 | Profile Type Selection | User selects "Individual" or "Company". Company adds company name, tagline. | Phase 1 | S |
| 02-03 | Edit Profile | User can update all profile fields at any time from Settings. | Phase 1 | S |
| 02-04 | API Key Management | User adds/updates/removes API keys for Anthropic, Google, OpenAI. Keys validated on save. | Phase 1 | L |
| 02-05 | API Key Encryption ★ | Keys encrypted at rest with AES-256-GCM. Decrypted in-memory only for LLM calls. Never logged. | Phase 1 | M |
| 02-06 | Masked Key Display ★ | Settings page shows keys as `sk-ant-a...Xk4m` — never in full. | Phase 1 | S |
| 02-07 | Model Preferences | User selects preferred model per agent (e.g., "Opus for Architecture, Sonnet for Discovery"). | Phase 1 | M |
| 02-08 | Available Models List ★ | Settings shows which models are available based on which API keys are configured. | Phase 1 | S |
| 02-09 | Change Password | User changes password from Settings. Requires current password. | Phase 1 | S |
| 02-10 | Delete Account ★ | User permanently deletes account. All data removed. Confirmation required. | Phase 1 | M |
| 02-11 | Dark/Light Mode Toggle ★ | User switches between dark and light theme. Persisted across sessions. | Phase 2 | S |
| 02-12 | Rate Card ★ | User enters hourly rate, currency. Used by Scope agent for budget/effort calculations. | Phase 2 | S |

### Project Management | MOD-03

Create, view, edit, and organize projects.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 03-01 | Create Project | User creates a new project: name, client name (optional), color. System creates Iteration v1.0 + 8 locked phases. Phase 1 auto-set to ACTIVE. | Phase 1 | M |
| 03-02 | Project List (Dashboard) | User sees all projects as cards: name, client, status, current phase, progress bar (8 segments), last updated. | Phase 1 | M |
| 03-03 | Project Detail View | User sees full project: all iterations, all phases with status, all documents, change request history. | Phase 1 | M |
| 03-04 | Edit Project | User updates project name, client name, color. | Phase 1 | S |
| 03-05 | Delete Project | User deletes project. Cascades to all iterations, phases, documents, chats. Confirmation with project name typed. | Phase 1 | S |
| 03-06 | Project Stats ★ | Dashboard shows: total active projects, total phases completed, total documents generated. | Phase 1 | S |
| 03-07 | Project Search/Filter ★ | Filter projects by status (active, delivered, archived). Search by name. | Phase 2 | S |
| 03-08 | Archive Project ★ | User archives a delivered project. Read-only. Can be unarchived. | Phase 2 | S |
| 03-09 | Duplicate Project ★ | Create a new project pre-filled with an existing project's structure (for template reuse). | Phase 2 | M |

### SDLC Phase Engine | MOD-04

The core product — 8-phase lifecycle management with status, locking, and handoff criteria.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 04-01 | Phase List View | Within a project, user sees all 8 phases with: number, name, status icon (locked/active/completed/reopened), document indicator, chat count. | Phase 1 | M |
| 04-02 | Phase Status Machine | Phases transition through: LOCKED → ACTIVE → IN_REVIEW → COMPLETED → REOPENED. Rules enforced server-side. | Phase 1 | L |
| 04-03 | Phase Unlock Logic ★ | Phase N+1 unlocks only when Phase N = COMPLETED. Sign-off gates at Phase 3→4 and Phase 5→6. | Phase 1 | M |
| 04-04 | Handoff Criteria Checklist | Each phase has specific criteria rendered as a checklist. User manually checks items. "Complete Phase" disabled until all checked. | Phase 1 | M |
| 04-05 | Complete Phase Action | User clicks "Complete Phase". Current phase → COMPLETED. Next phase → ACTIVE. If Phase 8, project status → DEVELOPMENT. | Phase 1 | M |
| 04-06 | Sign-off Gate ★ | At Phase 3→4 and 5→6 transitions, user must explicitly confirm sign-off before advancing (extra confirmation dialog). | Phase 1 | S |
| 04-07 | Phase Navigation | Click any phase in sidebar to view its chat and document. Locked phases show "Phase locked — complete Phase N first." | Phase 1 | S |
| 04-08 | Phase Progress Bar ★ | Visual progress indicator: 8 segments, colored by status (green=done, blue=active, gray=locked). Shown in project list and detail. | Phase 1 | S |
| 04-09 | Phase Reopening (via CR) ★ | When a Change Request is approved, affected phases reopen. Status → REOPENED for downstream phases, ACTIVE for the starting phase. | Phase 1 | M |

### AI Chat System | MOD-05

The conversation engine — streaming chat with specialized agents per phase.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 05-01 | Phase Chat Interface | Each phase has a dedicated chat. User types messages, AI responds. Full-page chat layout with message history. | Phase 1 | L |
| 05-02 | Streaming Responses (SSE) | AI responses stream token-by-token via Server-Sent Events. Blinking cursor during generation. | Phase 1 | L |
| 05-03 | Message Rendering (Markdown) | AI messages render full markdown: headers, bold, italic, tables, lists, code blocks, blockquotes, horizontal rules. | Phase 1 | M |
| 05-04 | Message Copy Action | Each message (user + AI) has a "Copy" button that copies raw content to clipboard. | Phase 1 | S |
| 05-05 | Message Edit (User) | User can edit a previous message. Conversation regenerates from that point (messages after edit are discarded). | Phase 1 | M |
| 05-06 | Message Regenerate (AI) ★ | User can regenerate the last AI response (same prompt, new output). | Phase 1 | S |
| 05-07 | Chat Persistence | All messages persisted to database. Chat history restored when user returns to a phase. | Phase 1 | M |
| 05-08 | System Prompt Builder | Backend loads phase-specific prompt, resolves all template variables ({{PROFILE}}, {{PROJECT_BRAIN}}, {{ALL_PHASE_DOCS}}, etc.). | Phase 1 | L |
| 05-09 | Context Compiler ★ | Backend gathers all completed phase documents + Project Brain + memory and injects into every agent call. | Phase 1 | L |
| 05-10 | Agent-Per-Phase Routing ★ | Each phase uses a different system prompt (01-discovery.md through 08-sprints.md). Backend selects based on phase number. | Phase 1 | M |
| 05-11 | Model Routing | Backend routes to the correct LLM provider based on: user preference > agent default > first available. Fallback chain. | Phase 1 | M |
| 05-12 | Suggested Action Chips ★ | AI includes `[SUGGEST: ...]` tags in responses. Frontend parses and renders as tappable buttons below the message. | Phase 1 | M |
| 05-13 | Error Handling — Network | On network failure: show error banner with "Retry" button. | Phase 1 | S |
| 05-14 | Error Handling — API Error | On 4xx/5xx: show specific error message from API with "Retry" button. | Phase 1 | S |
| 05-15 | Error Handling — Stall Detection ★ | If no data received for 15 seconds during streaming, show "Response stalled" with Retry/Cancel. | Phase 1 | S |
| 05-16 | Error Handling — Max Tokens ★ | If model hits token limit mid-generation, detect `stop_reason: max_tokens` and offer "Continue Generation". | Phase 1 | M |
| 05-17 | Retry with Continuation ★ | On retry after partial generation, send partial output back with "continue from where you stopped" instruction. | Phase 1 | M |
| 05-18 | Model Used Indicator ★ | Show which model generated each response (e.g., "claude-sonnet-4" badge on AI messages or in header). | Phase 1 | S |
| 05-19 | Chat Export ★ | Export entire phase conversation as markdown or text file. | Phase 2 | S |
| 05-20 | Token Usage Tracking ★ | Track and display token consumption per conversation and per project. | Phase 2 | M |

### Document System | MOD-06

Generation, versioning, rendering, and management of SDLC documents.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 06-01 | Document Detection ★ | When AI generates a formal document (detected by header pattern: "# PHASE N — ..."), system auto-saves and opens document panel. | Phase 1 | M |
| 06-02 | Document Panel (Split View) | Document renders in a right-side panel alongside chat. Shows full markdown with styled rendering. | Phase 1 | L |
| 06-03 | Document Save | Document saved as a versioned record (version 1.0). Linked to the current phase. | Phase 1 | M |
| 06-04 | Document Version History | User can see all versions of a phase's document (1.0, 1.1, 1.2). Click to view any version. | Phase 1 | M |
| 06-05 | Document Rendering ★ | Rich in-app rendering: styled headers, tables with borders and shading, code blocks with highlighting, checklists, blockquotes. | Phase 1 | M |
| 06-06 | Document Copy | Copy entire document content as raw markdown. | Phase 1 | S |
| 06-07 | Document Panel Toggle | User can open/close the document panel. Chat panel expands to full width when closed. | Phase 1 | S |
| 06-08 | Document Update | User can request AI to update a document (sends current doc + update instruction). Creates new version. | Phase 1 | M |
| 06-09 | Manual Document Edit ★ | User can directly edit document content in an inline editor. Saves as new minor version. | Phase 2 | L |

### Document Export | MOD-07

Convert documents to downloadable formats.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 07-01 | Export as Markdown (.md) | Download document as raw .md file. | Phase 1 | S |
| 07-02 | Export as DOCX | Backend converts markdown → professional .docx using docx-js. Styled headers, tables, sign-off blocks. | Phase 1 | L |
| 07-03 | Export as PDF | Backend converts DOCX → PDF via LibreOffice headless. | Phase 1 | M |
| 07-04 | Export All Project Docs ★ | Download all phase documents for a project as a ZIP (one file per phase). | Phase 2 | M |
| 07-05 | Custom DOCX Branding ★ | User uploads company logo. Exported DOCX includes logo in header. | Phase 2 | M |

### Project Brain | MOD-08

The living knowledge artifact that captures conversational nuance across phases.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 08-01 | Brain Extraction | After every phase document is saved, system runs the Brain Extractor prompt against the phase conversation. Extracts decisions, corrections, preferences, domain knowledge, open questions. | Phase 1 | L |
| 08-02 | Brain Storage | Brain stored as a text field on the Project record. Updated in-place after each phase. | Phase 1 | S |
| 08-03 | Brain Injection | Brain content injected into every subsequent phase agent via {{PROJECT_BRAIN}} template variable. | Phase 1 | M |
| 08-04 | Brain Viewer ★ | User can view the current Project Brain from the project detail page. Read-only. | Phase 1 | S |
| 08-05 | Brain Manual Edit ★ | User can edit the Project Brain directly (add a decision, correct a fact). | Phase 2 | M |

### Change Requests | MOD-09

Formal scope change management with cascade logic.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 09-01 | Create Change Request | User creates a CR: description, requested by (client/internal), affected starting phase. | Phase 1 | M |
| 09-02 | Impact Analysis ★ | System calculates which phases are affected (cascade rules). Shows: "This change affects Phases X through Y." | Phase 1 | M |
| 09-03 | Approve Change Request | User approves CR. All affected phases reopened. Starting phase → ACTIVE. | Phase 1 | M |
| 09-04 | Reject Change Request | User rejects CR. No changes. CR marked rejected. | Phase 1 | S |
| 09-05 | CR List View | Project detail shows all change requests with status, date, affected phases. | Phase 1 | S |
| 09-06 | Phase Re-Run (IS_RERUN) ★ | When a phase is reopened by a CR, the agent receives the original document + CR description. Produces a delta update, not a full rewrite. New document version created. | Phase 1 | L |
| 09-07 | AI Impact Analysis ★ | AI generates a detailed impact analysis: affected documents, estimated effort, cost impact. | Phase 2 | L |

### Iterations | MOD-10

Post-delivery feature cycles — mini-SDLC runs on existing projects.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 10-01 | Create Iteration | User creates a new iteration (e.g., "v2.0 — Ratings & Reviews") on a DELIVERED/MAINTENANCE project. Selects starting phase. | Phase 2 | M |
| 10-02 | Iteration Phase Setup ★ | System creates 8 phase records. Phases before start_phase → auto-COMPLETED. Start phase → ACTIVE. | Phase 2 | M |
| 10-03 | Iteration Context Inheritance ★ | Iteration agents receive parent project context (all prior iteration documents + brain). | Phase 2 | M |
| 10-04 | Iteration List View | Project detail shows all iterations with version, name, status. | Phase 2 | S |
| 10-05 | Iteration Navigation | User can switch between iterations within a project. Each iteration has its own phase/chat/document set. | Phase 2 | M |

### Memory System | MOD-11

Cross-project learning — the system gets smarter over time.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 11-01 | Memory Extraction ★ | After key interactions (phase completion, project delivery), system extracts reusable insights and saves as memory entries. | Phase 2 | L |
| 11-02 | Memory Categories ★ | Memories categorized: sdlc_lessons, architecture_patterns, client_patterns, domain_knowledge. | Phase 2 | S |
| 11-03 | Memory Injection ★ | Relevant memories injected into agent prompts via {{MEMORY}} — max 5 recent memories per call. | Phase 2 | M |
| 11-04 | Memory Viewer ★ | User can view and manage their memories in Settings. Delete irrelevant ones. | Phase 2 | M |

### Onboarding & Demo | MOD-12

First-time user experience.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 12-01 | Onboarding Flow | After first signup, guided setup: profile type, name, tech stack, first API key. Then first project creation. | Phase 1 | M |
| 12-02 | Demo Project ★ | Pre-loaded example project (e.g., PostPilot or GharKa Khana) with completed phases and documents. User can explore without creating a project. | Phase 1 | L |
| 12-03 | Empty State Guidance ★ | When project list is empty, show "Create your first project" with explanation of the 8-phase process. | Phase 1 | S |
| 12-04 | API Key Setup Guidance ★ | Step-by-step guide in Settings for getting API keys from Anthropic, Google, OpenAI. Links to provider dashboards. | Phase 1 | M |

---

## 🖥️ BACKEND (Node.js + Express)

### API Server | MOD-13

Core backend infrastructure.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 13-01 | Express Server Setup | Server with CORS, JSON parsing, health endpoint, error handler. | Phase 1 | S |
| 13-02 | JWT Authentication Middleware | Verifies Bearer token on all protected routes. Extracts userId. | Phase 1 | M |
| 13-03 | Prisma ORM + PostgreSQL | Database client with all models. Migrations. | Phase 1 | M |
| 13-04 | SSE Streaming Endpoint | POST /ai/chat returns Server-Sent Events for streaming AI responses. | Phase 1 | L |
| 13-05 | Rate Limiting ★ | Per-user rate limits: 60 req/min for AI chat, 200 req/min for other routes, 5 login attempts per 15 min. | Phase 1 | M |
| 13-06 | Input Validation ★ | Zod schemas on all request bodies. Reject malformed input. | Phase 1 | M |
| 13-07 | Error Handler Middleware ★ | Global error handler. Structured error responses: `{ error: { code, message } }`. | Phase 1 | S |
| 13-08 | Request Logging ★ | Log: endpoint, method, userId, status, response time. For AI calls: also log model used and token count. | Phase 1 | S |

### AI Orchestration | MOD-14

Prompt building, model routing, and LLM provider integration.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 14-01 | Prompt Template Loader | Read phase-specific .md files from /prompts/sdlc/. | Phase 1 | S |
| 14-02 | Template Variable Resolution | Replace {{PROFILE}}, {{PROJECT_BRAIN}}, {{ALL_PHASE_DOCS}}, {{PREV_PHASE_OUTPUT}}, {{MEMORY}}, {{CLIENT_NAME}}, {{DEVELOPER_NAME}}. Handle {{#if}} conditionals. | Phase 1 | L |
| 14-03 | Context Compiler | Gather all completed phase documents, Project Brain, and memory. Concatenate with labels. Manage token budget. | Phase 1 | L |
| 14-04 | Model Router | Resolve model per agent: user preference > default > first available. Fallback chain (Anthropic → Google → OpenAI). | Phase 1 | M |
| 14-05 | Anthropic Provider | Chat completions via Anthropic API. Streaming support. Error handling. | Phase 1 | M |
| 14-06 | Google Provider | Chat completions via Google Gemini API. Streaming support. | Phase 1 | M |
| 14-07 | OpenAI Provider | Chat completions via OpenAI API. Streaming support. | Phase 1 | M |
| 14-08 | Brain Extraction Runner ★ | After phase document save, auto-runs brain extractor prompt against conversation. Updates Project Brain. | Phase 1 | M |
| 14-09 | Prompt Caching ★ | Cache static context (system prompt + brain + docs) to reduce cost on subsequent messages within same conversation. | Phase 2 | L |
| 14-10 | Two-Pass Quality Review ★ | For Phase 6 and 7, run a quality reviewer pass after generation. Check cross-references, flag inconsistencies. | Phase 2 | L |

### Document Export Service | MOD-15

Server-side document format conversion.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 15-01 | Markdown → DOCX Converter | Parse markdown, build professional .docx using docx-js. Styled tables, headers, sign-off blocks. | Phase 1 | L |
| 15-02 | DOCX → PDF Converter | Convert .docx to .pdf via LibreOffice headless. | Phase 1 | M |
| 15-03 | Export API Endpoints | GET /documents/:id/export/docx, /export/pdf, /export/md. Auth required. | Phase 1 | M |
| 15-04 | ZIP Export ★ | GET /projects/:id/export/all — returns ZIP with all phase documents. | Phase 2 | M |

### Data & Security | MOD-16

Backend data management, encryption, and compliance.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 16-01 | User Account CRUD | Create, read, update, delete user accounts. | Phase 1 | M |
| 16-02 | Project + Phase CRUD | Full CRUD for projects, iterations, phases, documents, chats. Cascade deletes. | Phase 1 | M |
| 16-03 | API Key Encryption ★ | AES-256-GCM encryption/decryption for user API keys. Master key from environment variable. | Phase 1 | M |
| 16-04 | JWT Secret Enforcement ★ | Server MUST NOT start if JWT_SECRET is missing or equals the default placeholder. | Phase 1 | S |
| 16-05 | Encryption Key Enforcement ★ | Server MUST NOT start if ENCRYPTION_KEY is missing. | Phase 1 | S |
| 16-06 | Account Deletion (GDPR) ★ | DELETE /account removes all PII: user record, all projects, all chats, all documents. | Phase 1 | M |
| 16-07 | Database Migrations ★ | Prisma migrations versioned in repo. Seed script for dev data. | Phase 1 | S |
| 16-08 | Health Endpoint | GET /api/health returns: status, version, db connection, timestamp. | Phase 1 | S |

---

## 📊 FEATURE SUMMARY

| Module | Module Name | Phase 1 | Phase 2 | Total |
|--------|-----------|---------|---------|-------|
| MOD-01 | Authentication | 7 | 1 | 8 |
| MOD-02 | User Profile & Settings | 9 | 3 | 12 |
| MOD-03 | Project Management | 6 | 3 | 9 |
| MOD-04 | SDLC Phase Engine | 9 | 0 | 9 |
| MOD-05 | AI Chat System | 18 | 2 | 20 |
| MOD-06 | Document System | 8 | 1 | 9 |
| MOD-07 | Document Export | 3 | 2 | 5 |
| MOD-08 | Project Brain | 4 | 1 | 5 |
| MOD-09 | Change Requests | 6 | 1 | 7 |
| MOD-10 | Iterations | 0 | 5 | 5 |
| MOD-11 | Memory System | 0 | 4 | 4 |
| MOD-12 | Onboarding & Demo | 4 | 0 | 4 |
| MOD-13 | API Server (Backend) | 8 | 0 | 8 |
| MOD-14 | AI Orchestration (Backend) | 8 | 2 | 10 |
| MOD-15 | Document Export Service | 3 | 1 | 4 |
| MOD-16 | Data & Security (Backend) | 8 | 0 | 8 |
| **TOTAL** | | **101** | **26** | **127** |

---

## ★ PM-Derived Capabilities — Review Required

65 of 127 capabilities (51%) were derived by the PM. Critical ones requiring explicit confirmation:

- **05-09 Context Compiler** — The core differentiator. Without this, Phase 6+ agents get no context from Phases 1-5 and output quality drops dramatically.
- **05-15/16/17 Error handling trio** — Stall detection, max token handling, and retry with continuation. Without these, long document generation fails silently. We validated this problem in our API testing.
- **08-01 Brain Extraction** — The Project Brain is the mechanism that replaces claude.ai's accumulated conversation context. Without it, output quality via API is 80% of case study level. With it, ~95%.
- **04-06 Sign-off Gate** — Phases 3 and 5 are contractual checkpoints. The sign-off gate prevents users from accidentally skipping scope confirmation.
- **12-02 Demo Project** — First-time users need to see what FlowMind produces before creating their own project. Without a demo, the value proposition is invisible.
- **16-04/16-05 Secret Enforcement** — The old codebase had `'dev-secret-change-me'` as JWT fallback. This must be a hard failure, not a silent default.

---

## Deferred to Phase 2 (26 Capabilities)

| ID | Capability | Why Deferred |
|----|-----------|-------------|
| 01-06 | Google OAuth | Email auth works. Social adds OAuth complexity. |
| 02-11 | Dark/Light Mode | Cosmetic. Default to system preference. |
| 02-12 | Rate Card | Nice for scope agent but not blocking. |
| 03-07 | Search/Filter | At launch scale (<50 projects per user), browsing is sufficient. |
| 03-08 | Archive Project | Delete works for now. Archive is a refinement. |
| 03-09 | Duplicate Project | Template reuse is v2 feature. |
| 05-19 | Chat Export | Document export covers the primary use case. |
| 05-20 | Token Usage | Cost visibility is important but not launch-blocking. |
| 06-09 | Manual Doc Edit | AI regeneration covers most edit needs. Direct editing is v1.1. |
| 07-04 | ZIP Export All | Single-doc export works. Bulk is convenience. |
| 07-05 | Custom DOCX Branding | Nice for agencies but not individual freelancers. |
| 08-05 | Brain Manual Edit | View-only brain works for v1. |
| 09-07 | AI Impact Analysis | Manual impact (phase cascade count) works. AI-generated analysis is v1.1. |
| 10-01 to 10-05 | Iterations (all 5) | Requires delivered projects to exist. Phase 2 feature. |
| 11-01 to 11-04 | Memory System (all 4) | Requires multiple completed projects. Phase 2 feature. |
| 14-09 | Prompt Caching | Optimization. Works without it (just costs more). |
| 14-10 | Two-Pass Quality Review | Quality improvement. Single-pass works for v1. |
| 15-04 | ZIP Export | Single-doc export works for v1. |

---

## Open Questions Before Phase 3

1. **Phase 1 scope count** — 101 capabilities is substantial for a v1. Do we need to trim further? The case study (GharKa Khana) had 52 — though FlowMind is a more complex product.
2. **Demo project content** — Should we use PostPilot or GharKa Khana as the demo project? PostPilot has real case study documents. GharKa Khana was generated in this process.
3. **DOCX export priority** — Is DOCX export truly Phase 1, or can v1 launch with markdown-only export and add DOCX in v1.1?
4. **SSE streaming vs polling** — Our API testing showed streaming fails in some environments. Should we implement both streaming and a non-streaming fallback?
5. **Onboarding depth** — How much hand-holding does the onboarding flow need? Minimal (profile + API key + go) or guided (walkthrough of the 8 phases with the demo project)?

---

**CONFIRMED BY CLIENT:** ☐ Pending
