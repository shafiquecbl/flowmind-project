# PHASE 6 — FLOW DOCUMENTATION
## FlowMind — AI-Powered SDLC Workspace

**Date:** March 16, 2026
**Input:** Wireframe Specification — Phase 5 (32 screens)
**Flows Covered:** 7 major flows
**Next Phase:** Phase 7 — Technical Architecture

---

## How to Read a Flow Document

- **Step Table** — Actor (who acts), Action (what happens), Success Path, Error Path.
- **Actor legend:** User = human | App = Next.js frontend | Backend = Express server | LLM = AI provider API
- **Error Catalogue** — all error states with user-facing messages and system actions.
- **API Contracts** — every endpoint with request/response shapes.
- **Database Records** — what gets created, updated, or deleted.
- **Local Storage** — browser-side state.
- **AI Agent Instructions** — directives for AI-assisted code generation.

---

## FLOW-001 | Authentication
### Signup · Login · Logout · Forgot Password

| | |
|---|---|
| **Screens** | SCR-AUTH-01 through SCR-AUTH-03 |
| **Story Refs** | S1-AUTH-01 through S1-AUTH-04 |
| **Capability Refs** | 01-01, 01-03, 01-04, 01-05, 01-07, 01-08 |
| **Trigger** | User navigates to /login or /signup |
| **Preconditions** | None (public routes) |
| **Postconditions** | User has valid JWT in localStorage AND is routed to dashboard or onboarding |
| **Status** | ✅ Approved |

---

### Path A — Signup (New User)

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | On SCR-AUTH-02: enter email, password, confirm password. Tap "Create account." | All fields valid → step 2. | Client-side validation errors inline (email format, password < 8 chars, passwords don't match). Stay on screen. |
| 2 | App | POST /api/v1/auth/signup { email, password } | 201 → step 3. | 409 → "An account with this email already exists." 400 → validation errors. |
| 3 | App | Store JWT token in localStorage. Store userId. | Stored → step 4. | Storage fails → "Login failed. Please try again." |
| 4 | App | Navigate to /onboarding (SCR-ONB-01). | Screen loads. | — |

### Path B — Login (Returning User)

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | App | On app load: check localStorage for JWT token. | Token found → step 2. No token → show SCR-AUTH-01. | — |
| 2 | App | GET /api/v1/auth/me (Bearer token in header). | 200 → step 3. | 401 → clear token, show SCR-AUTH-01. |
| 3 | App | Check isOnboardingComplete from response. | true → /dashboard. false → /onboarding. | — |
| 4 | User | On SCR-AUTH-01: enter email + password. Tap "Log in." | Fields valid → step 5. | Inline validation errors. |
| 5 | App | POST /api/v1/auth/login { email, password } | 200 → step 6. | 401 → AUTH-001. 423 → AUTH-002. Network error → AUTH-006. |
| 6 | App | Store JWT + userId in localStorage. | Stored → step 7. | — |
| 7 | App | Check isOnboardingComplete. | true → /dashboard (SCR-DASH-01). false → /onboarding (SCR-ONB-01). | — |

### Path C — Logout

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | Click "Log out" in sidebar. | → step 2. | — |
| 2 | App | POST /api/v1/auth/logout (Bearer token). | 200 → step 3. | Network error → still proceed to step 3 (clear local state anyway). |
| 3 | App | Clear localStorage: token, userId, all cached data. | Cleared → step 4. | — |
| 4 | App | Navigate to /login (SCR-AUTH-01). | — | — |

### Path D — Forgot Password (v1)

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | On SCR-AUTH-01: tap "Forgot password?" | → SCR-AUTH-03. | — |
| 2 | User | Reads support contact info. Taps "Back to login." | → SCR-AUTH-01. | — |

---

### 🚨 Error Catalogue — FLOW-001

| Code | Trigger | User-Facing Message | System Action |
|------|---------|--------------------|--------------| 
| AUTH-001 | POST /auth/login returns 401 | "Invalid email or password." | Stay on login. Increment failed_attempts counter. |
| AUTH-002 | failed_attempts >= 5 | "Account locked. Try again in [countdown] minutes." | Show 15-min countdown. Disable login button. Server rejects all login attempts for this email for 15 min. |
| AUTH-003 | POST /auth/signup returns 409 | "An account with this email already exists." | Stay on signup. Show "Log in" link. |
| AUTH-004 | POST /auth/signup returns 400 | "[Field-specific error]" | Inline error per field. |
| AUTH-005 | POST /auth/login returns 423 | "Account locked. Try again in [N] minutes." | Same as AUTH-002. |
| AUTH-006 | Network error on any auth call | "Connection failed. Please check your internet." | Toast. Stay on screen. |

---

### 🔌 API Contracts — FLOW-001

**POST /api/v1/auth/signup**
```
Purpose: Create new user account
Auth: No

Request:
{
  "email": "string — required, valid email format",
  "password": "string — required, min 8 characters"
}

Response (201):
{
  "token": "string (JWT)",
  "userId": "string (UUID)",
  "isOnboardingComplete": false
}

Errors:
  409: { error: { code: "EMAIL_EXISTS", message: "An account with this email already exists." } }
  400: { error: { code: "VALIDATION_ERROR", message: "...", fields: { email: "...", password: "..." } } }
```

**POST /api/v1/auth/login**
```
Purpose: Authenticate user
Auth: No

Request:
{
  "email": "string — required",
  "password": "string — required"
}

Response (200):
{
  "token": "string (JWT, 7-day expiry)",
  "userId": "string (UUID)",
  "isOnboardingComplete": true/false,
  "profile": { ...user profile JSONB }
}

Errors:
  401: { error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password." } }
  423: { error: { code: "ACCOUNT_LOCKED", message: "Account locked.", lockoutExpiresAt: "ISO timestamp" } }
```

**GET /api/v1/auth/me**
```
Purpose: Validate token and get current user
Auth: Yes (Bearer token)

Response (200):
{
  "userId": "string (UUID)",
  "email": "string",
  "isOnboardingComplete": true/false,
  "profile": { ...JSONB },
  "modelPreferences": { ...JSONB },
  "hasApiKeys": { anthropic: true, google: false, openai: false }
}

Errors:
  401: { error: { code: "INVALID_TOKEN", message: "Session expired. Please log in again." } }
```

**POST /api/v1/auth/logout**
```
Purpose: Invalidate session
Auth: Yes

Response (200):
{ "message": "Logged out successfully." }
```

---

### 💾 Local Storage — FLOW-001

| Key | Operation | When | Notes |
|-----|-----------|------|-------|
| fm_token | WRITE | After signup or login | JWT string. 7-day expiry. |
| fm_token | READ | On every app load (check auth) | If present, validate with GET /auth/me. |
| fm_token | CLEAR | On logout, on 401 response | Must clear ALL fm_* keys on logout. |
| fm_userId | WRITE | After signup or login | UUID string. |
| fm_userId | CLEAR | On logout | — |
| fm_theme | READ/WRITE | On theme toggle | "light" / "dark" / "system". Persists across sessions. |

---

### 🗄️ Database Records — FLOW-001

| Table | Operation | When | Fields |
|-------|-----------|------|--------|
| users | INSERT | Signup (step 2) | email, password_hash, profile_type=null, is_onboarding_complete=false |
| users | UPDATE | After profile setup | profile (JSONB), is_onboarding_complete=true |
| sessions | INSERT | Login/Signup | user_id, token_hash, expires_at (now + 7 days), ip_address |
| sessions | DELETE | Logout | Remove by token_hash |
| login_attempts | INSERT | Every login attempt | user_email, success (bool), ip_address, created_at |
| login_attempts | QUERY | Before login | Count failed attempts in last 15 min. If >= 5, reject. |

---

### 🤖 AI Agent Instructions — FLOW-001

- Use bcrypt cost factor 12 for password hashing.
- JWT signed with HS256 using JWT_SECRET env var. 7-day expiry.
- Server MUST refuse to start if JWT_SECRET is missing or equals "dev-secret-change-me".
- Token stored in localStorage (not httpOnly cookie) because SSE streaming needs to send token in URL params.
- All auth routes rate-limited: 5 login attempts per 15 min per email. Lockout stored server-side.
- Never reveal whether email exists on login failure. Always "Invalid email or password."
- Signup does NOT send email. Account is immediately active.

---
---

## FLOW-002 | Onboarding
### Profile Type · Profile Details · API Key Setup · Guided Tour

| | |
|---|---|
| **Screens** | SCR-ONB-01 through SCR-ONB-04 |
| **Story Refs** | S1-PROF-01, S1-PROF-02, S10-ONBOARD-01 |
| **Capability Refs** | 02-01, 02-02, 02-04, 02-05, 02-06, 12-01, 12-02, 12-04 |
| **Trigger** | User completes signup OR logs in with isOnboardingComplete = false |
| **Preconditions** | User is authenticated. isOnboardingComplete = false. |
| **Postconditions** | Profile populated, at least 1 API key configured, isOnboardingComplete = true, demo project assigned. |
| **Status** | ✅ Approved |

---

### Steps

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | App | Navigate to /onboarding. Show SCR-ONB-01 (Step 1: Profile Type). | Screen loads. | — |
| 2 | User | Select "Individual" or "Company". Tap "Continue." | Selection stored in local state → step 3. | Continue disabled until selection made. |
| 3 | App | Show SCR-ONB-02 (Step 2: Profile Details). | Screen loads. | — |
| 4 | User | Enter name (required), title, location, tech stack. [If Company] company name, tagline. Tap "Continue." | Name provided → step 5. | "Name is required" inline error. |
| 5 | App | PUT /api/v1/auth/profile { profileType, name, title, location, techStack, company... } | 200 → step 6. | 400 → validation errors. |
| 6 | App | Show SCR-ONB-03 (Step 3: API Keys). | Screen loads. | — |
| 7 | User | Expand Anthropic card. Follow guide. Paste API key. Tap "Verify & save." | → step 8. | — |
| 8 | App | PUT /api/v1/auth/api-keys { provider: "anthropic", key: "sk-ant-..." } Backend validates key by making a test API call. | 200 → card shows "Connected ✓". | 400 → "Key validation failed. Please check and try again." |
| 9 | User | (Optional) Configure Google / OpenAI keys. Tap "Continue." | At least 1 key connected → step 10. | "Skip for now" → step 10 with warning. |
| 10 | App | PUT /api/v1/auth/profile { isOnboardingComplete: true }. Create demo project for user. | 200 → step 11. | — |
| 11 | App | Show SCR-ONB-04 (Step 4: Guided Tour). Load demo project in background. | Tour starts. | — |
| 12 | User | Walk through 6 tour steps: projects → phases → chat → document → handoff → export. | → step 13. | "Skip tour" → step 13. |
| 13 | User | Tour complete. Tap "Create your first project." | → SCR-DASH-02 (New Project Modal). | "Go to dashboard" → SCR-DASH-01. |

---

### 🔌 API Contracts — FLOW-002

**PUT /api/v1/auth/profile**
```
Purpose: Update user profile
Auth: Yes

Request:
{
  "profileType": "individual" | "company",
  "name": "string — required",
  "title": "string — optional",
  "location": "string — optional",
  "techStack": ["string"] — optional,
  "companyName": "string — optional (required if company)",
  "companyTagline": "string — optional",
  "hourlyRate": number — optional,
  "currency": "string — optional (PKR/USD/EUR/GBP)",
  "isOnboardingComplete": boolean — optional
}

Response (200):
{
  "userId": "string",
  "profile": { ...updated JSONB }
}
```

**PUT /api/v1/auth/api-keys**
```
Purpose: Add or update an API key (encrypted)
Auth: Yes

Request:
{
  "provider": "anthropic" | "google" | "openai",
  "key": "string — the raw API key"
}

Backend:
  1. Makes a minimal test call to the provider to validate the key.
     - Anthropic: POST /v1/messages with model=claude-haiku-4-5, max_tokens=10, message="Hi"
     - Google: POST /v1/models/gemini-flash:generateContent with minimal input
     - OpenAI: POST /v1/chat/completions with model=gpt-4o-mini, max_tokens=10
  2. If valid: encrypt key with AES-256-GCM, store in users.api_keys_encrypted JSONB.
  3. If invalid: return 400 with specific error.

Response (200):
{
  "provider": "anthropic",
  "status": "connected",
  "maskedKey": "sk-ant-a...Xk4m"
}

Errors:
  400: { error: { code: "INVALID_KEY", message: "Key validation failed. The provider returned: [specific error]." } }
```

**GET /api/v1/auth/api-keys**
```
Purpose: Get masked keys and connection status
Auth: Yes

Response (200):
{
  "keys": [
    { "provider": "anthropic", "status": "connected", "maskedKey": "sk-ant-a...Xk4m" },
    { "provider": "google", "status": "not_configured", "maskedKey": null },
    { "provider": "openai", "status": "not_configured", "maskedKey": null }
  ]
}
```

---

### 🗄️ Database Records — FLOW-002

| Table | Operation | When | Fields |
|-------|-----------|------|--------|
| users | UPDATE | Step 5 (profile save) | profile (JSONB), profile_type |
| users | UPDATE | Step 8 (API key save) | api_keys_encrypted (JSONB — encrypted key added) |
| users | UPDATE | Step 10 (onboarding complete) | is_onboarding_complete = true |
| projects | INSERT | Step 10 (demo project) | name="PostPilot — Demo", user_id, status="delivered", is_demo=true |
| iterations | INSERT | Step 10 | project_id, version="1.0", name="Initial", status="delivered" |
| phases | INSERT (×8) | Step 10 | iteration_id, phase_number 1-8, status="completed" for all |
| documents | INSERT (×7) | Step 10 | phase_id, content (pre-loaded PostPilot case study), version=1.0 |

---
---

## FLOW-003 | Project Creation & Lifecycle
### Create Project · View Dashboard · Edit · Delete · Archive

| | |
|---|---|
| **Screens** | SCR-DASH-01, SCR-DASH-02, SCR-PROJ-01 |
| **Story Refs** | S1-PROJ-01, S1-PROJ-02, S2-PROJ-03, S9-ADV-01 |
| **Capability Refs** | 03-01 through 03-09 |
| **Trigger** | User clicks "New project" or navigates to /dashboard |
| **Preconditions** | User authenticated. isOnboardingComplete = true. |
| **Postconditions** | Project created with Iteration v1.0 and 8 phases. Phase 1 = ACTIVE. |
| **Status** | ✅ Approved |

---

### Path A — Create Project

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | On SCR-DASH-01: click "New project." | SCR-DASH-02 modal opens. | — |
| 2 | User | Enter project name (required), client name (optional), select color, optionally describe idea. Tap "Create project." | Name provided → step 3. | Name empty → "Project name is required." |
| 3 | App | POST /api/v1/projects { name, clientName, color, ideaDescription } | 201 → step 4. | 400 → validation error. |
| 4 | Backend | Create project + iteration + 8 phases. Phase 1 → ACTIVE. If ideaDescription provided, save as first user chat message in Phase 1. | Created → step 5. | — |
| 5 | App | Navigate to /projects/[id]/phase/1 (SCR-PHASE-01). | Phase 1 chat loads. If idea was provided, it appears as first user message and AI starts responding. | — |

---

### 🔌 API Contracts — FLOW-003

**POST /api/v1/projects**
```
Purpose: Create a new project with full scaffolding
Auth: Yes

Request:
{
  "name": "string — required",
  "clientName": "string — optional",
  "color": "string — hex color or preset name",
  "ideaDescription": "string — optional (becomes first chat message)"
}

Backend creates:
  1. Project record (name, client_name, color, status="discovery", user_id)
  2. Iteration record (project_id, version="1.0", name="Initial", status="planning")
  3. 8 Phase records (iteration_id, phase_number 1-8):
     - Phase 1: status="active", handoff_criteria preset for Discovery
     - Phases 2-8: status="locked", handoff_criteria preset per phase
  4. If ideaDescription provided: Chat record (phase_id for phase 1, role="user", content=ideaDescription)

Response (201):
{
  "projectId": "UUID",
  "iterationId": "UUID",
  "phases": [{ "phaseId": "UUID", "phaseNumber": 1, "status": "active" }, ...]
}
```

**GET /api/v1/projects**
```
Purpose: List user's projects
Auth: Yes

Query params: ?status=active|delivered|archived (optional filter)

Response (200):
{
  "projects": [
    {
      "id": "UUID",
      "name": "string",
      "clientName": "string|null",
      "color": "string",
      "status": "string",
      "currentPhase": { "number": 3, "name": "Scope & MVP", "status": "active" },
      "phasesCompleted": 2,
      "documentsCount": 2,
      "updatedAt": "ISO timestamp"
    }
  ]
}
```

**GET /api/v1/projects/:id**
```
Purpose: Full project detail
Auth: Yes (ownership enforced)

Response (200):
{
  "project": {
    "id": "UUID", "name": "string", "clientName": "string|null",
    "status": "string", "color": "string", "projectBrain": "string|null",
    "createdAt": "ISO", "updatedAt": "ISO"
  },
  "iterations": [
    { "id": "UUID", "version": "1.0", "name": "Initial", "status": "string" }
  ],
  "phases": [
    { "id": "UUID", "phaseNumber": 1, "name": "Discovery", "status": "completed",
      "handoffCriteria": { "items": [...], "allMet": true },
      "documentsCount": 1, "chatsCount": 14, "completedAt": "ISO" }
  ],
  "documents": [
    { "id": "UUID", "phaseId": "UUID", "phaseNumber": 1, "name": "Discovery Summary",
      "version": 1.0, "createdAt": "ISO" }
  ],
  "changeRequests": [
    { "id": "UUID", "description": "...", "status": "pending", "affectedFromPhase": 2,
      "createdAt": "ISO" }
  ]
}
```

**PATCH /api/v1/projects/:id**
```
Purpose: Update project name, client, color, status
Auth: Yes (ownership)

Request: { "name": "string", "clientName": "string", "color": "string", "status": "string" }
Response (200): { "project": { ...updated } }
```

**DELETE /api/v1/projects/:id**
```
Purpose: Delete project and all associated data
Auth: Yes (ownership)

Backend cascades: project → iterations → phases → documents → chats → change_requests
Response (200): { "message": "Project deleted." }
```

---

### 🗄️ Database Records — FLOW-003

| Table | Operation | When | Fields |
|-------|-----------|------|--------|
| projects | INSERT | Create project | name, client_name, color, status="discovery", user_id |
| iterations | INSERT | Create project | project_id, version="1.0", name="Initial", status="planning" |
| phases | INSERT (×8) | Create project | iteration_id, phase_number, name, status, handoff_criteria (JSONB preset) |
| chats | INSERT | If ideaDescription provided | phase_id (phase 1), role="user", content=ideaDescription |
| projects | UPDATE | Edit project | name, client_name, color |
| projects | UPDATE | Archive | status="archived" |
| projects + cascade | DELETE | Delete project | All related records removed |
## FLOW-004 | AI Chat & Phase Conversation
### Send Message · Stream Response · Prompt Building · Context Injection · Edit · Regenerate

| | |
|---|---|
| **Screens** | SCR-PHASE-01, SCR-ERR-01, SCR-ERR-02 |
| **Story Refs** | S3-CHAT-01 through S3-CHAT-05, S4-CHAT-06 through S4-CHAT-10 |
| **Capability Refs** | 05-01 through 05-20, 14-01 through 14-08 |
| **Trigger** | User types a message in phase chat and presses Enter/Send |
| **Preconditions** | User authenticated. Phase is ACTIVE or REOPENED. At least one API key configured. |
| **Postconditions** | Message + response saved. Document auto-detected if generated. Brain updated if document saved. |
| **Status** | ✅ Approved |

---

### Path A — Normal Chat (Send + Stream)

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | Types message in input area. Presses Enter or clicks Send. | Message not empty → step 2. | Empty → send button disabled. |
| 2 | App | Display user message in chat (right-aligned bubble). Disable input. Show streaming indicator. | → step 3. | — |
| 3 | App | POST /api/v1/ai/chat (SSE) with: message, phaseId, iterationId, phaseNumber, model (optional override). | Stream opens → step 4. | Network error → CHAT-001. |
| 4 | Backend | Load phase prompt template for phaseNumber from /prompts/sdlc/[NN]-[name].md. | File loaded → step 5. | File missing → CHAT-005. |
| 5 | Backend | **Context Compiler** gathers: all completed phase documents for this iteration, Project Brain, user profile, relevant memory (max 5). | Context assembled → step 6. | — |
| 6 | Backend | **Prompt Builder** resolves template variables: {{PROFILE}}, {{PROJECT_BRAIN}}, {{ALL_PHASE_DOCS}}, {{PREV_PHASE_OUTPUT}}, {{MEMORY}}, {{CLIENT_NAME}}, {{DEVELOPER_NAME}}. Remove unresolved {{#if}} blocks. | System prompt ready → step 7. | — |
| 7 | Backend | **Model Router** resolves model: user preference → agent default → first available provider. | Model + provider resolved → step 8. | No valid provider → CHAT-002. |
| 8 | Backend | Decrypt user's API key for resolved provider (AES-256-GCM in-memory). | Key decrypted → step 9. | Decryption fails → CHAT-003. |
| 9 | Backend | Call LLM provider with streaming enabled: system prompt + conversation history + new user message. | Stream starts → step 10. | Provider error (4xx/5xx) → CHAT-004. |
| 10 | Backend | Stream tokens as SSE events: `data: {"content":"token"}\n\n` | Tokens flowing → step 11. | Stream stalls (15s no data) → CHAT-007. |
| 11 | App | Append each token to AI message bubble. Blinking cursor at end. Auto-scroll. | Streaming continues. | — |
| 12 | Backend | Stream ends. Send `data: {"done":true, "model":"claude-sonnet-4", "usage":{"input":1234,"output":567}}\n\n` | → step 13. | stop_reason = max_tokens → step 15. |
| 13 | Backend | Save both messages to chats table: user message (role="user") + AI response (role="assistant", model_used, token counts). | Saved → step 14. | — |
| 14 | App | Re-enable input. Parse response for `[SUGGEST: ...]` tags → render as chips below AI message. Parse for document header `# PHASE N —` → trigger FLOW-005 (Document Detection). Hide streaming indicator. Show model badge + token count on AI message. | Done. | — |
| 15 | App | **Max tokens hit:** Show SCR-ERR-02 warning: "This response was cut off." + [Continue generation] [Accept as-is]. | → step 16 if Continue, or done if Accept. | — |
| 16 | App | User clicks "Continue generation." App sends new message: previous partial response + "Continue from where you stopped." | → step 3 (re-enter stream loop). Backend appends to previous AI message. | — |

### Path B — Edit Previous Message

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | Hover over a previous user message. Click [Edit]. | → step 2. | — |
| 2 | App | Message content loaded into input area. "Editing message" indicator shown. All messages after this one dimmed. | → step 3. | "Cancel edit" returns to normal. |
| 3 | User | Modifies message. Presses Send. | → step 4. | Cancel → discard changes, restore original. |
| 4 | App | DELETE all messages after the edited one from UI + database. | → step 5. | — |
| 5 | App | Send edited message through Path A (normal chat flow). | New response generated. | — |

### Path C — Regenerate AI Response

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | Hover over AI message. Click [Regenerate]. | → step 2. | — |
| 2 | App | Delete the AI message from UI + database. | → step 3. | — |
| 3 | App | Re-send the user message that preceded it through Path A. | New response generated. | — |

---

### 🚨 Error Catalogue — FLOW-004

| Code | Trigger | User-Facing Message | System Action |
|------|---------|--------------------|--------------| 
| CHAT-001 | Network error on POST /ai/chat | "Connection failed. Check your internet." | Show SCR-ERR-01 banner + [Retry]. |
| CHAT-002 | No valid API key for any provider | "No AI provider configured. Add an API key in Settings." | Show SCR-EMPTY-03 with link to settings. |
| CHAT-003 | API key decryption fails | "API key error. Please re-enter your key in Settings." | Link to SCR-SET-02. |
| CHAT-004 | LLM provider returns 4xx/5xx | "AI provider error: [specific message]." | Show banner + [Retry]. Log error details. |
| CHAT-005 | Prompt template file not found | "System error: agent configuration missing." | Log critical error. Show generic retry. |
| CHAT-006 | Response < 500 chars (document context) | "Response may be incomplete." | Show [Continue generation] [Accept]. |
| CHAT-007 | No SSE data for 15 seconds | "Response stalled." | Show [Retry] [Cancel]. |
| CHAT-008 | stop_reason = max_tokens | "This response was cut off (token limit)." | Show SCR-ERR-02 with [Continue] [Accept]. |
| CHAT-009 | 3+ consecutive retries failed | "Multiple failures. Check your API key or try again later." | Show persistent error. Suggest checking Settings. |

---

### 🔌 API Contracts — FLOW-004

**POST /api/v1/ai/chat**
```
Purpose: Stream AI agent response
Auth: Yes
Response type: text/event-stream (SSE)

Request:
{
  "messages": [
    { "role": "user", "content": "I want to build an app for..." }
  ],
  "phaseId": "UUID",
  "iterationId": "UUID",
  "phaseNumber": 1,
  "model": "claude-sonnet-4" // optional override
}

SSE Events:
  data: {"content":"token text"}\n\n          // repeated per token
  data: {"content":"token text"}\n\n
  data: {"done":true,"model":"claude-sonnet-4","stopReason":"end_turn","usage":{"inputTokens":1234,"outputTokens":567}}\n\n

Error Events:
  data: {"error":{"code":"PROVIDER_ERROR","message":"Rate limit exceeded."}}\n\n

Backend Flow:
  1. Load prompt template for phaseNumber
  2. Run Context Compiler (all docs + brain + memory)
  3. Run Prompt Builder (resolve all {{VARIABLES}})
  4. Run Model Router (resolve provider + model)
  5. Decrypt API key
  6. Call provider with streaming
  7. Pipe tokens to SSE
  8. On completion: save both messages to DB
  9. Check for document header → if found, create/update Document record, emit document_detected event
  10. If document saved, trigger Brain Extraction (async, non-blocking)
```

---

### 💾 Local Storage — FLOW-004

| Key | Operation | When | Notes |
|-----|-----------|------|-------|
| fm_token | READ | On every /ai/chat call | Sent as Bearer token. |
| fm_draft_[phaseId] | WRITE | On every keystroke in input | Auto-save draft. Cleared after send. |
| fm_draft_[phaseId] | READ | On phase load | Restore unsent draft. |
| fm_draft_[phaseId] | CLEAR | After successful send | — |

---

### 🗄️ Database Records — FLOW-004

| Table | Operation | When | Fields |
|-------|-----------|------|--------|
| chats | INSERT | After stream completes (step 13) | phase_id, role="user", content |
| chats | INSERT | After stream completes (step 13) | phase_id, role="assistant", content (full response), model_used, input_tokens, output_tokens |
| chats | DELETE | Edit message (Path B step 4) | Delete all chats after the edited message for this phase |
| chats | DELETE | Regenerate (Path C step 2) | Delete the AI message being regenerated |
| documents | INSERT/UPDATE | Document detection (step 14) | See FLOW-005 |
| projects | UPDATE | Brain extraction (step 14) | project_brain (TEXT) — async after doc save |

---

### 🤖 AI Agent Instructions — FLOW-004

- **SSE format must be standard:** `data: {json}\n\n`. Use `text/event-stream` content type. Include `Cache-Control: no-cache` and `Connection: keep-alive`.
- **Token-level streaming:** Send each token as it arrives from the provider. Do NOT buffer sentences.
- **Conversation history:** Send ALL previous messages for this phase (from chats table) plus the new message. This gives the model conversation continuity.
- **Context budget:** System prompt (~2K tokens) + brain (~3K) + all docs (~15-25K at Phase 7) + conversation (~5-10K) ≈ 25-40K input tokens. Well within 200K limits.
- **Prompt caching (v1.1):** The static portion (system prompt + brain + docs) can be cached using Anthropic's prompt caching. Only new messages are uncached. This reduces cost 60-70%.
- **Suggested action parsing:** AI response may contain `[SUGGEST: Generate Discovery Summary]`. Frontend regex: `/\[SUGGEST:\s*(.+?)\]/g`. Extract text, remove tags from rendered message, show as chips.
- **Document detection regex:** `/^# PHASE \d+ —/m`. If matched, trigger document save flow.
- **Draft auto-save:** Save input content to `fm_draft_[phaseId]` on every keystroke (debounced 500ms). On page load, restore draft if exists. Clear after successful send.
- **Model badge:** Show small `claude-sonnet-4` text below AI messages. Non-intrusive, 10px font.

---
---

## FLOW-005 | Document Detection, Save & Version
### Auto-Detect · Save · Version · Update

| | |
|---|---|
| **Screens** | SCR-PHASE-01 → SCR-PHASE-02 |
| **Story Refs** | S5-DOC-01 through S5-DOC-05 |
| **Capability Refs** | 06-01 through 06-09 |
| **Trigger** | AI response contains phase document header pattern |
| **Preconditions** | AI chat stream completed. Response contains `# PHASE N —` header. |
| **Postconditions** | Document record created/updated. Document panel opens. |
| **Status** | ✅ Approved |

---

### Steps

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | Backend | Scan completed AI response for header: `/^# PHASE \d+ —/m` | Match found → step 2. | No match → normal chat message, no document action. |
| 2 | Backend | Check if Document already exists for this phase. | Exists → step 3a. | Not exists → step 3b. |
| 3a | Backend | Create new version: increment minor (1.0 → 1.1). INSERT new document record. | → step 4. | — |
| 3b | Backend | Create first version: INSERT document record with version=1.0. | → step 4. | — |
| 4 | Backend | Include `document_detected` event in SSE stream: `data: {"documentDetected":true,"documentId":"UUID","version":1.0}\n\n` | → step 5. | — |
| 5 | App | Receive `documentDetected` event. Transition layout: SCR-PHASE-01 → SCR-PHASE-02 (split view). Load document in right panel. | Panel opens with rendered document. | — |
| 6 | App | Document panel shows: name, version, date, action buttons (Copy, Edit, DOCX, PDF, MD, Close). | User can interact. | — |

---

### 🔌 API Contracts — FLOW-005

**POST /api/v1/projects/:id/phases/:num/documents**
```
Purpose: Manually save/update a document (also called internally by chat handler)
Auth: Yes

Request:
{
  "content": "string — full markdown content",
  "name": "string — e.g. 'Discovery Summary'",
  "changeRequestId": "UUID — optional (if triggered by a CR)"
}

Backend:
  1. Check if document exists for this phase.
  2. If exists: new version = current + 0.1. INSERT new record.
  3. If not: version = 1.0. INSERT.
  4. Trigger brain extraction (async).

Response (201):
{
  "documentId": "UUID",
  "version": 1.0,
  "name": "Discovery Summary",
  "createdAt": "ISO"
}
```

**GET /api/v1/projects/:id/phases/:num/documents**
```
Purpose: Get all document versions for a phase
Auth: Yes

Response (200):
{
  "documents": [
    { "id": "UUID", "name": "...", "version": 1.0, "content": "...", "createdAt": "ISO", "changeRequestId": null },
    { "id": "UUID", "name": "...", "version": 1.1, "content": "...", "createdAt": "ISO", "changeRequestId": "UUID" }
  ]
}
```

---
---

## FLOW-006 | Phase Completion & Unlock
### Check Criteria · Complete Phase · Unlock Next · Sign-off Gates

| | |
|---|---|
| **Screens** | SCR-PHASE-01 sidebar |
| **Story Refs** | S2-PHASE-01 through S2-PHASE-03 |
| **Capability Refs** | 04-01 through 04-09 |
| **Trigger** | User checks all handoff criteria and clicks "Complete phase" |
| **Preconditions** | Phase is ACTIVE or IN_REVIEW. All handoff criteria met. |
| **Postconditions** | Current phase = COMPLETED. Next phase = ACTIVE. |
| **Status** | ✅ Approved |

---

### Steps

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | In sidebar, check off handoff criteria items one by one. | Each check → PUT /api/v1/.../handoff to update. | — |
| 2 | App | When all criteria checked, enable "Complete phase" button. | Button enabled → user can proceed. | If unchecked, button re-disables. |
| 3 | User | Click "Complete phase." | → step 4. | — |
| 4 | App | Check: is this a sign-off gate (Phase 3 or 5)? | Yes → step 4a. No → step 5. | — |
| 4a | App | Show confirmation dialog: "This is a contractual checkpoint. Have you confirmed this scope/wireframe with your client?" + [Yes, proceed] [Cancel]. | User confirms → step 5. | Cancel → return, no action. |
| 5 | App | POST /api/v1/projects/:id/phases/:num/complete | 200 → step 6. | 400 → "Handoff criteria not met." |
| 6 | Backend | Set current phase → COMPLETED (completed_at = now). Set next phase → ACTIVE. If Phase 8: set project status → "development". | → step 7. | — |
| 7 | App | Sidebar updates: current phase shows ✓, next phase shows ●. If next phase was selected, load its chat. | Phase transition visible. | — |

---

### 🔌 API Contracts — FLOW-006

**POST /api/v1/projects/:id/phases/:num/handoff**
```
Purpose: Update handoff criteria check state
Auth: Yes

Request:
{
  "items": [
    { "text": "Discovery Summary generated", "met": true },
    { "text": "All 10 topics covered", "met": true },
    { "text": "Client confirmed", "met": false }
  ]
}

Response (200):
{ "allMet": false }
```

**POST /api/v1/projects/:id/phases/:num/complete**
```
Purpose: Complete a phase and unlock the next
Auth: Yes

Backend:
  1. Verify all handoff criteria met (allMet = true).
  2. Set phase status = "completed", completed_at = now.
  3. Set next phase status = "active" (if exists).
  4. If phase 8: set project status = "development".
  5. Update iteration status if needed.

Response (200):
{
  "completedPhase": { "phaseNumber": 1, "status": "completed" },
  "unlockedPhase": { "phaseNumber": 2, "status": "active" }
}

Errors:
  400: { error: { code: "CRITERIA_NOT_MET", message: "All handoff criteria must be checked." } }
  400: { error: { code: "PHASE_NOT_ACTIVE", message: "Phase is not in an active state." } }
```

---
---

## FLOW-007 | Change Request & Cascade
### Create CR · Calculate Impact · Approve · Cascade · Re-Run

| | |
|---|---|
| **Screens** | SCR-PROJ-04, SCR-PROJ-05 |
| **Story Refs** | S7-CR-01 through S7-CR-03 |
| **Capability Refs** | 09-01 through 09-07, 04-09 |
| **Trigger** | User clicks "New change request" on project detail |
| **Preconditions** | Project has at least one COMPLETED phase. |
| **Postconditions** | If approved: affected phases reopened, starting phase ACTIVE, ready for re-run. |
| **Status** | ✅ Approved |

---

### Steps

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | On SCR-PROJ-01: click "New change request." | SCR-PROJ-04 modal opens. | — |
| 2 | User | Enter description, select "Client" or "Internal", select affected starting phase. Click "Calculate impact." | → step 3. | Description empty → validation error. |
| 3 | App | POST /api/v1/projects/:id/change-requests { description, requestedBy, affectedFromPhase } | 201 → step 4. | — |
| 4 | Backend | Calculate cascade: all phases from affectedFromPhase to 8 (that are COMPLETED) will be affected. Return count. | Impact calculated → step 5. | — |
| 5 | App | Show cascade preview: "This change affects Phases [X] through [Y] ([N] phases will be reopened)." | User sees impact. | — |
| 6 | App | (Optional) Trigger AI impact analysis: send CR + all docs to analysis prompt. | AI analysis shown: affected sections, effort delta. | Skippable / async. |
| 7 | User | Reviews impact. Clicks "Submit." Modal closes. CR appears in list with status "pending." | → SCR-PROJ-01. | — |
| 8 | User | Clicks pending CR row → SCR-PROJ-05. Reviews full impact. Clicks "Approve." | Confirmation dialog → step 9. | "Reject" → CR status = rejected, no changes. |
| 9 | Backend | POST /api/v1/.../change-requests/:crId/approve | → step 10. | — |
| 10 | Backend | Cascade: set affectedFromPhase → ACTIVE. All phases after it (that were COMPLETED) → REOPENED. Clear their completedAt. Link CR to the cascade. | Phases updated → step 11. | — |
| 11 | App | SCR-PROJ-01 reloads. Affected phases show ⟳ status. Starting phase shows ● active. | User can navigate to reopened phase to start re-run. | — |
| 12 | User | Navigates to reopened phase. Chat shows banner: "Reopened by CR #[N]." Agent has IS_RERUN = true, original doc, and CR description in context. | AI produces delta update when user engages. | — |

---

### 🔌 API Contracts — FLOW-007

**POST /api/v1/projects/:id/change-requests**
```
Request:
{
  "description": "string — required",
  "requestedBy": "client" | "internal",
  "affectedFromPhase": 2
}

Response (201):
{
  "id": "UUID",
  "status": "pending",
  "impactAnalysis": {
    "affectedPhases": [2, 3, 4, 5, 6, 7, 8],
    "totalAffected": 7,
    "note": "Phases 2 through 8 will be reopened."
  }
}
```

**POST /api/v1/projects/:id/change-requests/:crId/approve**
```
Response (200):
{
  "changeRequest": { "id": "UUID", "status": "approved" },
  "phasesReopened": [3, 4, 5, 6, 7, 8],
  "phaseActivated": 2
}
```

**POST /api/v1/projects/:id/change-requests/:crId/reject**
```
Response (200):
{ "changeRequest": { "id": "UUID", "status": "rejected" } }
```

---

### 🗄️ Database Records — FLOW-007

| Table | Operation | When | Fields |
|-------|-----------|------|--------|
| change_requests | INSERT | Step 3 | project_id, description, requested_by, affected_from_phase, status="pending", impact_analysis (JSONB) |
| change_requests | UPDATE | Approve | status="approved", resolved_at |
| change_requests | UPDATE | Reject | status="rejected", resolved_at |
| phases | UPDATE | Approve cascade | Starting phase: status="active". Downstream completed phases: status="reopened", completed_at=null |
| documents | INSERT | After re-run generates new doc | New version (1.1), change_request_id linked |

---

### 🔧 Prompt Engineering Template — Re-Run Context

When a phase is reopened by a CR, the prompt builder injects this block into the system prompt:

```
### ⚠️ RE-RUN — Change Request
**Change Request:** {{CHANGE_REQUEST}}
**Reason for re-run:** This phase was reopened because a scope change was approved.

Review the original document below. Update **only** the sections affected by the change request. Do NOT rewrite from scratch.

**Original Document:**
{{PREV_PHASE_OUTPUT}}
```

The agent receives the full original document and produces a delta update — modifying only the affected sections while preserving everything else. The result is saved as a new document version (e.g., v1.1).
