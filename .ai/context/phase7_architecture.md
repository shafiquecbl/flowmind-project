# PHASE 7 — TECHNICAL ARCHITECTURE DOCUMENT
## FlowMind — v1.0 · Pre-Development

**Date:** March 16, 2026
**Input:** Flow Documentation — Phase 6 (7 flows approved)
**Prepared By:** Architecture Review
**Covers:** Stack · Schema · Endpoints · Security · Infrastructure · Monitoring
**Next Phase:** Phase 8 — Sprint Planning (Sprint 1 begins after sign-off)

This document is the final gate before development begins. Every stack choice is justified. Every table is defined. Every environment variable is listed. A developer reading this document and the Phase 6 Flow Docs has everything needed to write the first line of production code.

---

## 1. System Architecture Overview

**Three-layer architecture. Strict separation of concerns.**

**Layer 1 — Next.js Web App (Browser):** The user interface. Handles all user interaction: auth, project management, phase navigation, chat, document viewing/editing, settings. Communicates with the backend exclusively via REST API + SSE. Never calls LLM providers directly. Never stores unencrypted sensitive data.

**Layer 2 — Node.js + Express Backend (Server):** The brain. REST API serving the frontend. Handles: authentication (JWT), project/phase CRUD, SDLC lifecycle logic (status machine, unlock rules, cascade), AI orchestration (prompt building, context compilation, model routing, provider calls), document storage and versioning, document export (markdown → DOCX → PDF), and Project Brain extraction. All business logic lives here. The frontend is a thin client.

**Layer 3 — External Services:** LLM providers (Anthropic, Google, OpenAI) via their respective APIs. Cloudinary for any future file storage needs. No email service in v1. No payment processor. No push notification service.

**Communication:**
- Frontend → Backend: REST API (JSON over HTTPS) for all CRUD. SSE (Server-Sent Events) for AI chat streaming.
- Backend → LLM Providers: HTTPS with streaming. User's encrypted API keys decrypted in-memory per request.
- Backend → Database: Prisma ORM over PostgreSQL connection.

---

## 2. Stack Decisions

Every decision was evaluated against: (1) best fit for the use case, (2) lowest operational overhead for a 3-person team, (3) fastest path to a shippable v1.

### Frontend

| Option | Chosen | Rationale |
|--------|--------|-----------|
| Next.js 15 (App Router) | ✅ | React-based. SSR for initial load speed. App Router for layouts. Native API route support for any edge logic. Huge ecosystem. Team has React/Next experience. |
| Remix | ❌ | Good alternative but smaller ecosystem. Less community support for complex layouts. |
| SvelteKit | ❌ | Excellent DX but team doesn't have Svelte experience. Hiring harder. |

**State management:** React Context + useReducer for global state (auth, theme). No Redux — overkill for this app. React Query (TanStack Query) for server state caching and invalidation.

**Styling:** Tailwind CSS. Utility-first. Consistent with design tokens from mockups. No CSS-in-JS runtime cost.

**Markdown rendering:** react-markdown with remark-gfm (tables, checkboxes) and rehype-highlight (code blocks). Custom components for styled headers, tables, sign-off blocks.

**SSE client:** Native EventSource API with reconnection logic. No library needed.

### Backend

| Option | Chosen | Rationale |
|--------|--------|-----------|
| Node.js + Express | ✅ | JavaScript end-to-end (shared types with frontend). Excellent streaming support for SSE. Massive ecosystem. Team has Node experience. |
| Fastify | ❌ | Faster benchmarks but Express ecosystem is larger. Performance is not the bottleneck (LLM calls are). |
| Python + FastAPI | ❌ | Good for AI workloads but adds a second language to the stack. Team is JS-first. |

**ORM:** Prisma. Type-safe queries. Auto-generated client from schema. Excellent migration system. First-class PostgreSQL support.

**Validation:** Zod. TypeScript-first schema validation. Used for request body validation on all endpoints. Shared types between validation and TypeScript interfaces.

### Database

| Option | Chosen | Rationale |
|--------|--------|-----------|
| PostgreSQL | ✅ | Relational data (users → projects → iterations → phases → documents → chats). Strong JSONB support for flexible fields (profile, handoff_criteria, api_keys_encrypted). Proven at scale. Excellent Prisma support. |
| MongoDB | ❌ | Flexible schema but our data is deeply relational. Phase unlock logic, cascade deletes, and document versioning are all relational operations. |
| SQLite | ❌ | Single-file DB. Not suitable for concurrent multi-user production. |

### AI Provider SDKs

| Provider | SDK | Streaming Support |
|----------|-----|-------------------|
| Anthropic | @anthropic-ai/sdk | Yes — Messages API with streaming |
| Google | @google/generative-ai | Yes — generateContentStream |
| OpenAI | openai | Yes — chat.completions.create with stream:true |

All three SDKs support streaming. The Model Router abstracts provider differences behind a unified interface.

### Document Export

| Component | Tool | Rationale |
|-----------|------|-----------|
| Markdown → DOCX | docx (npm package, aka docx-js) | Programmatic DOCX creation from JavaScript. Full control over styling. No external binary. |
| DOCX → PDF | LibreOffice headless | `soffice --headless --convert-to pdf`. Industry-standard conversion. Preserves all formatting. Requires LibreOffice installed on server. |

---

## 3. Database Schema

### Table: users

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| email | VARCHAR(255) | NO | — | Unique. Lowercase-normalized on insert. |
| password_hash | VARCHAR(255) | NO | — | bcrypt hash, cost 12. Never logged. |
| profile_type | VARCHAR(20) | YES | null | "individual" or "company". Set during onboarding. |
| profile | JSONB | YES | {} | { name, title, location, techStack[], companyName, companyTagline, hourlyRate, currency } |
| api_keys_encrypted | JSONB | YES | {} | { anthropic: {ciphertext, iv, tag}, google: {...}, openai: {...} } |
| model_preferences | JSONB | YES | {} | { discovery: "claude-sonnet-4", architecture: "claude-opus-4" } |
| is_onboarding_complete | BOOLEAN | NO | false | Set true after onboarding Step 3. |
| theme | VARCHAR(10) | NO | "system" | "light", "dark", or "system". |
| created_at | TIMESTAMP | NO | now() | |
| updated_at | TIMESTAMP | NO | now() | Auto-updated via Prisma. |

**Indexes:** email (unique), created_at

---

### Table: projects

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| user_id | UUID | NO | — | FK → users.id. ON DELETE CASCADE. |
| name | VARCHAR(200) | NO | — | Project name |
| client_name | VARCHAR(200) | YES | null | Client's name (optional) |
| color | VARCHAR(20) | NO | "#534AB7" | UI accent color |
| status | VARCHAR(20) | NO | "discovery" | discovery / in_progress / development / delivered / maintenance / archived |
| project_brain | TEXT | YES | null | Living knowledge artifact. Updated after every phase. |
| is_demo | BOOLEAN | NO | false | True for the pre-loaded demo project. |
| created_at | TIMESTAMP | NO | now() | |
| updated_at | TIMESTAMP | NO | now() | |

**Indexes:** user_id, status, updated_at (for dashboard sorting)

---

### Table: iterations

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| project_id | UUID | NO | — | FK → projects.id. ON DELETE CASCADE. |
| version | VARCHAR(10) | NO | "1.0" | "1.0", "2.0", etc. |
| name | VARCHAR(200) | NO | "Initial" | Iteration name |
| status | VARCHAR(20) | NO | "planning" | planning / in_progress / development / delivered |
| start_phase | INT | NO | 1 | Which phase this iteration starts at. |
| created_at | TIMESTAMP | NO | now() | |
| updated_at | TIMESTAMP | NO | now() | |

**Indexes:** project_id

---

### Table: phases

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| iteration_id | UUID | NO | — | FK → iterations.id. ON DELETE CASCADE. |
| phase_number | INT | NO | — | 1–8 |
| name | VARCHAR(50) | NO | — | "Discovery", "Feature Extraction", etc. |
| status | VARCHAR(20) | NO | "locked" | locked / active / in_review / completed / reopened |
| handoff_criteria | JSONB | NO | — | { items: [{ text: "...", met: false, metAt: null }], allMet: false } |
| completed_at | TIMESTAMP | YES | null | Set when status → completed. Cleared on reopen. |
| created_at | TIMESTAMP | NO | now() | |
| updated_at | TIMESTAMP | NO | now() | |

**Constraints:** UNIQUE(iteration_id, phase_number)
**Indexes:** iteration_id, status

---

### Table: documents

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| phase_id | UUID | NO | — | FK → phases.id. ON DELETE CASCADE. |
| name | VARCHAR(200) | NO | — | "Discovery Summary", "Feature List", etc. |
| content | TEXT | NO | — | Full markdown content |
| version | DECIMAL(3,1) | NO | 1.0 | 1.0, 1.1, 1.2, 2.0 |
| change_request_id | UUID | YES | null | FK → change_requests.id. Which CR triggered this version. |
| created_at | TIMESTAMP | NO | now() | Immutable once created. |

**Indexes:** phase_id, version

---

### Table: chats

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| phase_id | UUID | NO | — | FK → phases.id. ON DELETE CASCADE. |
| role | VARCHAR(10) | NO | — | "user" or "assistant" |
| content | TEXT | NO | — | Message content (markdown for assistant) |
| model_used | VARCHAR(50) | YES | null | e.g., "claude-sonnet-4". Null for user messages. |
| input_tokens | INT | YES | null | Token count for this turn. Null for user messages. |
| output_tokens | INT | YES | null | |
| created_at | TIMESTAMP | NO | now() | |

**Indexes:** phase_id + created_at (composite — chat history query)

---

### Table: change_requests

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| project_id | UUID | NO | — | FK → projects.id. ON DELETE CASCADE. |
| description | TEXT | NO | — | What changed and why |
| requested_by | VARCHAR(10) | NO | — | "client" or "internal" |
| affected_from_phase | INT | NO | — | 1–8. Earliest phase affected. |
| impact_analysis | JSONB | YES | null | { affectedPhases: [2,3,4,5,6,7,8], totalAffected: 7, aiAnalysis: "..." } |
| status | VARCHAR(20) | NO | "pending" | pending / approved / rejected / completed |
| created_at | TIMESTAMP | NO | now() | |
| resolved_at | TIMESTAMP | YES | null | |

**Indexes:** project_id, status

---

### Table: memory

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| user_id | UUID | NO | — | FK → users.id. ON DELETE CASCADE. |
| category | VARCHAR(30) | NO | — | sdlc_lessons / architecture_patterns / domain_knowledge / client_patterns |
| content | TEXT | NO | — | The extracted insight |
| source_project_id | UUID | YES | null | FK → projects.id. Which project this was extracted from. |
| created_at | TIMESTAMP | NO | now() | |

**Indexes:** user_id + category (composite)

---

### Table: login_attempts

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| id | UUID | NO | gen_random_uuid() | Primary key |
| email | VARCHAR(255) | NO | — | Email attempted (not FK — may not exist) |
| success | BOOLEAN | NO | — | Did login succeed? |
| ip_address | VARCHAR(45) | YES | null | |
| created_at | TIMESTAMP | NO | now() | |

**Indexes:** email + created_at (for lockout query: count failures in last 15 min)
**Retention:** Rows older than 30 days can be pruned via cron.

---

### Relationships

```
users           1 ──── N  projects
projects        1 ──── N  iterations
iterations      1 ──── N  phases (always 8 per iteration)
phases          1 ──── N  documents (versioned)
phases          1 ──── N  chats
projects        1 ──── N  change_requests
change_requests 1 ──── N  documents (via change_request_id)
users           1 ──── N  memory
```

---

## 4. API Architecture

**Style:** REST
**Versioning:** /api/v1/[resource]
**Auth:** JWT Bearer token in Authorization header
**Streaming:** SSE for POST /api/v1/ai/chat only
**Base URL:** https://api.flowmind.app (production)

### Error Response Standard

All non-2xx responses follow this format:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message."
  }
}
```

Validation errors add a `fields` object:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input.",
    "fields": { "email": "Invalid email format.", "password": "Minimum 8 characters." }
  }
}
```

### Complete Endpoint Registry

Compiled from all Phase 6 Flow Documents.

| # | Method | Endpoint | Auth | Purpose | Flow |
|---|--------|----------|------|---------|------|
| 1 | POST | /auth/signup | No | Create account | FLOW-001 |
| 2 | POST | /auth/login | No | Authenticate | FLOW-001 |
| 3 | GET | /auth/me | Yes | Validate token, get user | FLOW-001 |
| 4 | POST | /auth/logout | Yes | Invalidate session | FLOW-001 |
| 5 | PUT | /auth/profile | Yes | Update profile | FLOW-002 |
| 6 | PUT | /auth/api-keys | Yes | Add/update API key (encrypted) | FLOW-002 |
| 7 | GET | /auth/api-keys | Yes | Get masked keys + status | FLOW-002 |
| 8 | PUT | /auth/model-preferences | Yes | Update model preferences | FLOW-002 |
| 9 | PUT | /auth/password | Yes | Change password | FLOW-001 |
| 10 | DELETE | /auth/account | Yes | Delete account (GDPR cascade) | FLOW-001 |
| 11 | GET | /projects | Yes | List user's projects | FLOW-003 |
| 12 | POST | /projects | Yes | Create project + iteration + 8 phases | FLOW-003 |
| 13 | GET | /projects/:id | Yes | Full project detail | FLOW-003 |
| 14 | PATCH | /projects/:id | Yes | Update name, client, color, status | FLOW-003 |
| 15 | DELETE | /projects/:id | Yes | Delete project (cascade) | FLOW-003 |
| 16 | POST | /projects/:id/duplicate | Yes | Duplicate project | FLOW-003 |
| 17 | GET | /projects/:id/phases/:num/chats | Yes | Get phase chat history | FLOW-004 |
| 18 | POST | /ai/chat | Yes | Stream AI response (SSE) | FLOW-004 |
| 19 | GET | /ai/models | Yes | List available models per user | FLOW-004 |
| 20 | POST | /projects/:id/phases/:num/documents | Yes | Save/version document | FLOW-005 |
| 21 | GET | /projects/:id/phases/:num/documents | Yes | Get all doc versions | FLOW-005 |
| 22 | POST | /projects/:id/phases/:num/handoff | Yes | Update handoff criteria | FLOW-006 |
| 23 | POST | /projects/:id/phases/:num/complete | Yes | Complete phase + unlock next | FLOW-006 |
| 24 | GET | /documents/:id/export/md | Yes | Export as .md | FLOW-005 |
| 25 | GET | /documents/:id/export/docx | Yes | Export as .docx | FLOW-005 |
| 26 | GET | /documents/:id/export/pdf | Yes | Export as .pdf | FLOW-005 |
| 27 | GET | /projects/:id/export/all | Yes | Export all docs as ZIP | FLOW-005 |
| 28 | POST | /projects/:id/change-requests | Yes | Create change request | FLOW-007 |
| 29 | GET | /projects/:id/change-requests | Yes | List CRs | FLOW-007 |
| 30 | POST | /projects/:id/change-requests/:crId/approve | Yes | Approve + cascade | FLOW-007 |
| 31 | POST | /projects/:id/change-requests/:crId/reject | Yes | Reject | FLOW-007 |
| 32 | POST | /projects/:id/iterations | Yes | Create iteration | FLOW-003 |
| 33 | GET | /projects/:id/iterations | Yes | List iterations | FLOW-003 |
| 34 | GET | /memory | Yes | List user's memories | FLOW-002 |
| 35 | DELETE | /memory/:id | Yes | Delete a memory | FLOW-002 |
| 36 | GET | /health | No | Health check | — |

**Total: 36 endpoints** (33 authenticated, 3 public)
## 5. Security Architecture

### Authentication & Sessions

| Concern | Implementation |
|---------|---------------|
| Password hashing | bcrypt, cost factor 12. Never stored plain text. Never logged. |
| JWT signing | HS256 with JWT_SECRET env var. 7-day expiry. |
| JWT validation | Middleware on all protected routes. Extracts userId. Rejects expired/malformed tokens. |
| Session invalidation | On logout: delete session record server-side. On next request with old token: 401. |
| JWT_SECRET enforcement | **Server MUST NOT start** if JWT_SECRET is undefined, empty, or equals "dev-secret-change-me". Hard fail in startup. |
| Account lockout | 5 failed login attempts per email in 15 minutes → reject all logins for that email until window expires. Server-side enforcement via login_attempts table. |
| Login timing | bcrypt.compare runs even for non-existent emails (with a dummy hash) to prevent timing-based email enumeration. |

### Data Encryption

| Data | Method | Key | Notes |
|------|--------|-----|-------|
| User API keys | AES-256-GCM | ENCRYPTION_KEY env var | Encrypted at rest in JSONB. Decrypted in-memory only when making LLM calls. IV and auth tag stored alongside ciphertext. |
| Passwords | bcrypt (one-way) | — | Cost 12. |
| All other data | Plain text in DB | — | Chat messages, documents, brain — stored as plain text. DB access is the security boundary. |

**API key encryption flow:**
```
User enters key → HTTPS → Backend → encrypt(key, ENCRYPTION_KEY) → store {ciphertext, iv, tag} in JSONB
On use: load JSONB → decrypt(ciphertext, ENCRYPTION_KEY, iv, tag) → pass to LLM provider → discard from memory
Never logged. Never returned to frontend in full. Masked display: first 8 + last 4 chars.
```

**ENCRYPTION_KEY enforcement:** Server MUST NOT start if ENCRYPTION_KEY is undefined or empty. Rotation: if key changes, all existing encrypted keys become unreadable — users must re-enter their API keys. Document this in Settings UI.

### Rate Limiting

| Route Pattern | Limit | Window | Scope |
|---------------|-------|--------|-------|
| POST /auth/login | 5 requests | 15 min | per email |
| POST /auth/signup | 10 requests | 1 hour | per IP |
| POST /ai/chat | 60 requests | 1 min | per userId |
| All other authenticated routes | 200 requests | 1 min | per userId |
| All other public routes | 100 requests | 1 min | per IP |

**Implementation:** express-rate-limit middleware with Redis store (or in-memory for v1, upgrade to Redis when scaling). Key: userId for authenticated routes, IP for public.

### Authorization

- Every protected route extracts userId from JWT.
- Every data query includes `WHERE user_id = ?` — no cross-user data access possible via Prisma queries.
- Middleware validates ownership before any mutation: `project.userId === req.userId`.
- Demo projects are read-only: mutations rejected if `project.isDemoProject === true`.

### Input Validation

- Zod schemas on ALL request bodies. Middleware rejects invalid input before it reaches handlers.
- SQL injection prevented by Prisma ORM (parameterized queries).
- XSS prevented by: frontend renders markdown via react-markdown (sanitized by default). No raw HTML injection.
- File upload: v1 has no file upload (no Cloudinary). DOCX branding (logo upload) is the only file, validated: PNG/JPG only, max 500KB, MIME type checked.

### HTTPS

- Enforced on all environments (staging + production). 
- HSTS headers enabled via helmet middleware.
- Backend sets: `Strict-Transport-Security: max-age=31536000; includeSubDomains`.

---

## 6. Background Jobs

| Job | When | Timeout | Purpose |
|-----|------|---------|---------|
| Brain extraction | After document save (async) | 60s | Run brain extractor prompt against phase conversation. Update projects.project_brain. |
| Memory extraction | When project status → "delivered" | 60s | Extract reusable lessons. Insert into memory table. |
| AI impact analysis | After CR creation (async) | 60s | Run impact analysis prompt against CR + all docs. Update change_requests.impact_analysis. |
| Login attempts cleanup | Daily at 3am | 5min | Delete login_attempts older than 30 days. |

**Implementation:** v1 uses simple async functions triggered after the primary action (not a job queue). If a background task fails, it logs the error but does not block the user. The user sees a "Brain not yet updated" indicator and can manually trigger re-extraction.

**v1.1 upgrade:** Move to Bull (Redis-backed job queue) when background job volume or reliability requirements increase.

**Idempotency rules:** Brain extraction and memory extraction are idempotent — running twice with the same input produces the same output. Login cleanup is idempotent by nature (DELETE WHERE created_at < threshold).

---

## 7. Environment Variables

| Variable | Required | Example | Description |
|----------|----------|---------|-------------|
| DATABASE_URL | YES | postgresql://user:pass@host:5432/flowmind | PostgreSQL connection string |
| JWT_SECRET | YES | a1b2c3d4... (64-char hex) | Signs all JWTs. App MUST NOT start with default. |
| ENCRYPTION_KEY | YES | e5f6a7b8... (32-byte hex) | AES-256-GCM master key. App MUST NOT start without it. |
| FRONTEND_URL | YES | https://flowmind.app | CORS origin. Must match frontend domain. |
| PORT | NO | 4000 | Backend port. Default 4000. |
| NODE_ENV | YES | production | development / staging / production |
| SENTRY_DSN | YES (prod) | https://xxx@sentry.io/yyy | Error tracking. Optional in dev. |
| CLOUDINARY_URL | NO | cloudinary://key:secret@cloud | Only needed when logo upload is implemented. |
| LOG_LEVEL | NO | info | winston log level. Default: info. |

**Startup validation:** Backend runs environment validation on boot:
```javascript
const required = ['DATABASE_URL', 'JWT_SECRET', 'ENCRYPTION_KEY', 'FRONTEND_URL', 'NODE_ENV'];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`FATAL: ${key} is not set. Server cannot start.`);
    process.exit(1);
  }
}
if (process.env.JWT_SECRET === 'dev-secret-change-me') {
  console.error('FATAL: JWT_SECRET must be changed from default. Server cannot start.');
  process.exit(1);
}
```

---

## 8. Project Structure

### Monorepo Layout

```
flowmind/
├── apps/
│   └── web/                          # Next.js frontend
│       ├── app/                      # App Router pages
│       │   ├── (auth)/               # Auth group (login, signup, forgot)
│       │   │   ├── login/page.tsx
│       │   │   ├── signup/page.tsx
│       │   │   └── forgot-password/page.tsx
│       │   ├── (app)/                # Authenticated group (layout with sidebar)
│       │   │   ├── dashboard/page.tsx
│       │   │   ├── projects/[id]/
│       │   │   │   ├── page.tsx      # Project detail
│       │   │   │   ├── brain/page.tsx
│       │   │   │   └── phase/[num]/page.tsx  # Phase chat
│       │   │   └── settings/
│       │   │       ├── page.tsx       # Profile
│       │   │       ├── api-keys/page.tsx
│       │   │       ├── models/page.tsx
│       │   │       ├── memory/page.tsx
│       │   │       └── account/page.tsx
│       │   ├── onboarding/page.tsx
│       │   └── layout.tsx
│       ├── components/
│       │   ├── chat/                  # ChatPanel, MessageBubble, StreamingCursor, ActionChips
│       │   ├── documents/             # DocumentPanel, MarkdownRenderer, VersionHistory, Editor
│       │   ├── phases/                # PhaseSidebar, HandoffChecklist, ProgressBar
│       │   ├── projects/              # ProjectCard, ProjectModal, ProjectDetail
│       │   ├── settings/              # ApiKeyCard, ModelSelector, MemoryList
│       │   ├── onboarding/            # OnboardingSteps, GuidedTour
│       │   └── ui/                    # Button, Input, Modal, Toast, Badge, Dropdown
│       ├── lib/
│       │   ├── api.ts                 # API client (get, post, put, del, streamChat)
│       │   ├── auth.ts                # Auth context, useAuth hook
│       │   ├── hooks/                 # useProject, usePhase, useChat, useDocuments
│       │   └── utils.ts               # Formatters, validators
│       └── tailwind.config.ts
│
├── server/                            # Express backend
│   ├── src/
│   │   ├── index.ts                   # Server entry point + startup validation
│   │   ├── middleware/
│   │   │   ├── auth.ts                # JWT verification
│   │   │   ├── rateLimiter.ts         # Rate limiting
│   │   │   ├── validate.ts            # Zod validation
│   │   │   └── errorHandler.ts        # Global error handler
│   │   ├── routes/
│   │   │   ├── auth.ts                # /auth/* endpoints
│   │   │   ├── projects.ts            # /projects/* endpoints
│   │   │   ├── phases.ts              # /projects/:id/phases/* endpoints
│   │   │   ├── documents.ts           # /documents/* + export endpoints
│   │   │   ├── ai.ts                  # /ai/chat (SSE), /ai/models
│   │   │   ├── changeRequests.ts      # /projects/:id/change-requests/*
│   │   │   └── memory.ts              # /memory/*
│   │   ├── services/
│   │   │   ├── auth.service.ts        # Signup, login, token management
│   │   │   ├── project.service.ts     # Project CRUD, lifecycle
│   │   │   ├── phase.service.ts       # Phase status machine, handoff, completion
│   │   │   ├── chat.service.ts        # Chat persistence, message management
│   │   │   ├── document.service.ts    # Document CRUD, versioning, detection
│   │   │   ├── changeRequest.service.ts # CR creation, cascade, approval
│   │   │   └── memory.service.ts      # Memory extraction, injection
│   │   ├── ai/
│   │   │   ├── contextCompiler.ts     # Gather all phase docs + brain + memory
│   │   │   ├── promptBuilder.ts       # Load template, resolve variables
│   │   │   ├── modelRouter.ts         # Resolve provider + model, fallback chain
│   │   │   ├── brainExtractor.ts      # Post-phase brain extraction
│   │   │   ├── providers/
│   │   │   │   ├── anthropic.ts       # Anthropic Messages API (streaming)
│   │   │   │   ├── google.ts          # Gemini API (streaming)
│   │   │   │   └── openai.ts          # OpenAI Chat API (streaming)
│   │   │   └── prompts.ts             # Load and cache prompt templates
│   │   ├── export/
│   │   │   ├── docxGenerator.ts       # Markdown → DOCX using docx-js
│   │   │   ├── pdfConverter.ts        # DOCX → PDF via LibreOffice
│   │   │   └── zipBundler.ts          # Bundle all project docs into ZIP
│   │   ├── crypto/
│   │   │   └── encryption.ts          # AES-256-GCM encrypt/decrypt for API keys
│   │   └── utils/
│   │       ├── logger.ts              # Winston structured logging
│   │       └── validators.ts          # Zod schemas for all request bodies
│   ├── prisma/
│   │   ├── schema.prisma              # Database schema
│   │   ├── migrations/                # Versioned migrations
│   │   └── seed.ts                    # Seed script (demo project data)
│   └── tests/                         # Jest test files
│
├── prompts/
│   └── sdlc/
│       ├── 00-project-brain.md        # Brain extractor prompt
│       ├── 01-discovery.md            # Phase 1 agent
│       ├── 02-features.md             # Phase 2 agent
│       ├── 03-scope.md                # Phase 3 agent
│       ├── 04-user-stories.md         # Phase 4 agent
│       ├── 05-wireframes.md           # Phase 5 agent
│       ├── 06-flow-docs.md            # Phase 6 agent
│       ├── 07-architecture.md         # Phase 7 agent
│       └── 08-sprints.md              # Phase 8 agent
│
├── .github/
│   └── workflows/
│       ├── ci.yml                     # Lint + type-check on PR
│       └── deploy.yml                 # Deploy to staging/production
│
├── package.json                       # Workspace root
└── README.md
```

---

## 9. Infrastructure & Deployment

### Environments

| Environment | Backend | Frontend | Database |
|-------------|---------|----------|----------|
| Development | localhost:4000 | localhost:3000 | Local PostgreSQL |
| Staging | staging-api.flowmind.app | staging.flowmind.app | Railway PostgreSQL |
| Production | api.flowmind.app | flowmind.app | Railway PostgreSQL (dedicated) |

### Hosting

| Component | Provider | Rationale |
|-----------|----------|-----------|
| Backend (Node.js) | Railway | Simple deploy from GitHub. Auto-scaling. PostgreSQL addon. $5-20/month for v1 traffic. |
| Frontend (Next.js) | Vercel | Native Next.js host. Edge CDN. Instant deploys. Free tier sufficient for v1. |
| Database | Railway PostgreSQL | Managed. Auto-backups. Same network as backend (low latency). |

**Why Railway over alternatives:**
- Render: comparable but Railway has better PostgreSQL addon integration.
- AWS/GCP: overkill for v1. Operational overhead too high for 3-person team.
- Fly.io: good alternative. Railway chosen for simpler DX.

### CI/CD Pipeline

```
Developer pushes to feature/* branch
        ↓
GitHub Actions: lint (ESLint) + type-check (tsc) + unit tests (Jest)
        ↓
PR created → Code review
        ↓
Merge to develop
        ↓
Auto-deploy backend to Railway staging
Auto-deploy frontend to Vercel staging (preview URL)
        ↓
Manual QA on staging
        ↓
PR from develop → main
        ↓
Manual approval in GitHub Actions
        ↓
Deploy backend to Railway production
Deploy frontend to Vercel production
```

### LibreOffice on Railway

PDF export requires LibreOffice headless on the server. Railway supports custom Dockerfiles:

```dockerfile
FROM node:20-slim
RUN apt-get update && apt-get install -y libreoffice-writer && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY . .
RUN npm ci && npm run build
CMD ["node", "dist/index.js"]
```

This adds ~200MB to the Docker image but provides reliable DOCX→PDF conversion.

---

## 10. Monitoring & Observability

| Concern | Tool | Configuration |
|---------|------|--------------|
| Error tracking | Sentry | Backend + frontend. Alert on new unhandled errors. Source maps uploaded on deploy. |
| Uptime | UptimeRobot | Ping GET /api/health every 5 min. Alert after 2 consecutive failures. Email + Slack notification. |
| Logging | Winston | Structured JSON logs. Levels: error, warn, info. Log: endpoint, method, userId, status, responseTime. For AI calls: also log model, inputTokens, outputTokens, streamDuration. |
| Performance | Sentry Performance | Track: API response times (P50, P95), SSE stream duration, DOCX export time. Alert if P95 > 5s on non-AI routes. |

### Health Endpoint

```
GET /api/health

Response (200):
{
  "status": "ok",
  "version": "1.0.0",
  "database": "connected",
  "timestamp": "2026-03-16T12:00:00Z",
  "uptime": 86400
}

Response (503) — if DB connection fails:
{
  "status": "degraded",
  "database": "disconnected",
  "timestamp": "..."
}
```

### Key Metrics to Track Weekly

| Metric | Target | Alert Threshold |
|--------|--------|----------------|
| API P95 response time (non-AI) | < 500ms | > 2s |
| SSE stream start time | < 3s | > 8s |
| DOCX export time | < 10s | > 30s |
| Error rate | < 1% | > 5% |
| Uptime | 99.5% | < 99% |

---

## ✅ Tech Lead Sign-off — Required Before Sprint 1 Begins

- ☐ Section 1 — System architecture understood and approved
- ☐ Section 2 — All stack decisions approved (Next.js, Express, PostgreSQL, Prisma)
- ☐ Section 3 — Database schema reviewed — all 8 tables cover all flow requirements
- ☐ Section 4 — All 36 API endpoints reviewed and approved
- ☐ Section 5 — Security architecture reviewed (encryption, rate limiting, JWT enforcement)
- ☐ Section 6 — Background jobs and async strategy confirmed
- ☐ Section 7 — All environment variables listed and will be configured before Sprint 0
- ☐ Section 8 — Project structure approved
- ☐ Section 9 — CI/CD pipeline understood. Railway + Vercel accounts created.
- ☐ Section 10 — Sentry + UptimeRobot will be configured in Sprint 0
- ☐ LibreOffice Docker setup validated on Railway before Sprint 6

**Owner:** Muhammad Shafique Date: _____________ Signature: _____________
**Tech Lead:** _________________ Date: _____________ Signature: _____________
