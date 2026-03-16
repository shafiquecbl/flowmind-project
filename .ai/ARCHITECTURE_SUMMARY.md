# Architecture Summary (Condensed — for quick agent reference)

Full details: `.ai/context/phase7_architecture.md`

## Stack
- **Frontend:** Next.js 15 (App Router) + Tailwind CSS + React Query (TanStack)
- **Backend:** Node.js + Express + TypeScript
- **ORM:** Prisma
- **Database:** PostgreSQL
- **AI SDKs:** @anthropic-ai/sdk, @google/generative-ai, openai
- **Export:** docx (npm) for DOCX, LibreOffice headless for PDF
- **Validation:** Zod
- **Auth:** JWT (HS256, 7-day expiry)
- **Encryption:** AES-256-GCM for API keys

## Database (8 tables)

**users:** id(UUID PK), email(UNIQUE), password_hash, profile_type, profile(JSONB), api_keys_encrypted(JSONB), model_preferences(JSONB), is_onboarding_complete(BOOL), theme, created_at, updated_at

**projects:** id(UUID PK), user_id(FK→users CASCADE), name, client_name, color, status(discovery/in_progress/development/delivered/maintenance/archived), project_brain(TEXT), is_demo(BOOL), created_at, updated_at

**iterations:** id(UUID PK), project_id(FK→projects CASCADE), version, name, status, start_phase(INT), created_at, updated_at

**phases:** id(UUID PK), iteration_id(FK→iterations CASCADE), phase_number(INT 1-8), name, status(locked/active/in_review/completed/reopened), handoff_criteria(JSONB), completed_at, created_at, updated_at. UNIQUE(iteration_id, phase_number).

**documents:** id(UUID PK), phase_id(FK→phases CASCADE), name, content(TEXT), version(DECIMAL 1.0), change_request_id(FK→change_requests NULL), created_at

**chats:** id(UUID PK), phase_id(FK→phases CASCADE), role(user/assistant), content(TEXT), model_used, input_tokens(INT), output_tokens(INT), created_at

**change_requests:** id(UUID PK), project_id(FK→projects CASCADE), description(TEXT), requested_by(client/internal), affected_from_phase(INT), impact_analysis(JSONB), status(pending/approved/rejected/completed), created_at, resolved_at

**memory:** id(UUID PK), user_id(FK→users CASCADE), category, content(TEXT), source_project_id(FK→projects NULL), created_at

**login_attempts:** id(UUID PK), email, success(BOOL), ip_address, created_at

## API (36 endpoints)

**Auth (10):** POST signup, POST login, GET me, POST logout, PUT profile, PUT api-keys, GET api-keys, PUT model-preferences, PUT password, DELETE account

**Projects (6):** GET list, POST create, GET detail, PATCH update, DELETE remove, POST duplicate

**Phases (4):** GET chats, POST handoff, POST complete, GET+POST documents

**AI (2):** POST /ai/chat (SSE streaming), GET /ai/models

**Export (4):** GET md, GET docx, GET pdf, GET zip

**Change Requests (4):** GET list, POST create, POST approve, POST reject

**Iterations (2):** POST create, GET list

**Memory (2):** GET list, DELETE remove

**Health (1):** GET /health

## Key Patterns

- **SSE streaming:** POST /ai/chat returns `text/event-stream`. Each token: `data: {"content":"..."}\n\n`. End: `data: {"done":true,"model":"...","usage":{...}}\n\n`
- **Error format:** `{ "error": { "code": "ERROR_CODE", "message": "..." } }`
- **Auth middleware:** Extract userId from JWT. Every query filters by userId.
- **Phase status machine:** LOCKED → ACTIVE → IN_REVIEW → COMPLETED → REOPENED. Sign-off gates at Phase 3→4 and 5→6.
- **Document detection:** Regex `/^# PHASE \d+ —/m` in AI response. Auto-save as document.
- **Brain extraction:** After document save, async run brain extractor prompt. Update projects.project_brain.
- **Change request cascade:** CR at Phase N reopens Phases N through 8.

## Environment Variables (required)
DATABASE_URL, JWT_SECRET, ENCRYPTION_KEY, FRONTEND_URL, NODE_ENV, SENTRY_DSN (prod)

## Hosting
Backend: Railway | Frontend: Vercel | Database: Railway PostgreSQL
