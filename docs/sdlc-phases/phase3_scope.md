# PHASE 3 — SCOPE DOCUMENT v1.0
## FlowMind — AI-Powered SDLC Workspace

**Date:** March 16, 2026
**Version:** 1.0
**Client / Owner:** Muhammad Shafique
**Developer:** TBD
**Status:** COMPLETE — Awaiting Sign-off
**Next Phase:** Phase 4 — User Stories

---

## Decisions Applied From Client Review

| # | Decision | Impact |
|---|---------|--------|
| 1 | **Simplify auth** — signup + login only, no email verification, no third-party email services | Removed 01-02 (Email Verification). Auth is email+password, no OTP. Reduces 1 capability + eliminates need for email service provider. |
| 2 | **Demo project included** — guided onboarding with pre-loaded example project | 12-02 confirmed Phase 1. Guided walkthrough of 8 phases using demo project. |
| 3 | **DOCX export in Phase 1** — essential for client-facing documents | 07-02 confirmed Phase 1. Requires docx-js + LibreOffice headless for PDF. |
| 4 | **Streaming only** — SSE streaming, no polling fallback | Simplifies implementation. One streaming path. |
| 5 | **Guided onboarding** — walkthrough of 8 phases with demo project | 12-01 expanded to include guided tour. |
| 6 | **All Phase 2 items moved to Phase 1** except Google OAuth | 25 capabilities promoted from Phase 2 → Phase 1. Google OAuth (01-06) remains the only deferred item. |

---

## Scope Summary

| Category | Count |
|----------|-------|
| **Phase 1 (v1.0)** | **125 capabilities** |
| **Deferred (v2.0)** | **1 capability** (Google OAuth) |
| **Removed** | **1 capability** (Email Verification — replaced by direct signup) |
| **Explicitly out of scope** | **7 items** |
| **Modules** | **16** |

---

## ✅ IN SCOPE — Version 1.0 (125 Capabilities)

### MOD-01 — Authentication (6 capabilities)

Simplified: email + password signup and login. No email verification. No third-party email service.

| ID | Capability | Size | Notes |
|----|-----------|------|-------|
| 01-01 | Sign Up (email + password) | M | No OTP. Account active immediately after signup. |
| 01-03 | Log In | S | JWT token issued. |
| 01-04 | Forgot Password | M | Password reset via a reset link or in-app flow (no email OTP — use a simple security question or token-based reset without email service). |
| 01-05 | Log Out | S | Server-side session invalidation. |
| 01-07 | Session Persistence ★ | S | 7-day token expiry. Stays logged in across sessions. |
| 01-08 | Account Lockout ★ | S | 5 failed attempts → 15-min lockout. No third-party needed. |

**Note on 01-04 (Forgot Password):** Without an email service, password reset needs an alternative: either a security question set during signup, or a reset token flow that works through the app (user logs in on another device, or contacts support). Recommend: for v1, users who forget their password contact support. Implement self-service reset in v1.1 when an email service is added. This avoids all third-party email dependencies.

### MOD-02 — User Profile & Settings (12 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 02-01 | Profile Setup (Onboarding) | M |
| 02-02 | Profile Type Selection (Individual/Company) | S |
| 02-03 | Edit Profile | S |
| 02-04 | API Key Management | L |
| 02-05 | API Key Encryption (AES-256-GCM) ★ | M |
| 02-06 | Masked Key Display ★ | S |
| 02-07 | Model Preferences (per agent) | M |
| 02-08 | Available Models List ★ | S |
| 02-09 | Change Password | S |
| 02-10 | Delete Account (GDPR) ★ | M |
| 02-11 | Dark/Light Mode Toggle ★ | S |
| 02-12 | Rate Card (hourly rate, currency) ★ | S |

### MOD-03 — Project Management (9 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 03-01 | Create Project | M |
| 03-02 | Project List (Dashboard) | M |
| 03-03 | Project Detail View | M |
| 03-04 | Edit Project | S |
| 03-05 | Delete Project (cascade) | S |
| 03-06 | Project Stats ★ | S |
| 03-07 | Project Search/Filter ★ | S |
| 03-08 | Archive Project ★ | S |
| 03-09 | Duplicate Project ★ | M |

### MOD-04 — SDLC Phase Engine (9 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 04-01 | Phase List View | M |
| 04-02 | Phase Status Machine | L |
| 04-03 | Phase Unlock Logic ★ | M |
| 04-04 | Handoff Criteria Checklist | M |
| 04-05 | Complete Phase Action | M |
| 04-06 | Sign-off Gate ★ | S |
| 04-07 | Phase Navigation | S |
| 04-08 | Phase Progress Bar ★ | S |
| 04-09 | Phase Reopening (via CR) ★ | M |

### MOD-05 — AI Chat System (20 capabilities)

The largest module — this IS the product.

| ID | Capability | Size |
|----|-----------|------|
| 05-01 | Phase Chat Interface | L |
| 05-02 | Streaming Responses (SSE) | L |
| 05-03 | Message Rendering (Markdown) | M |
| 05-04 | Message Copy Action | S |
| 05-05 | Message Edit (User) | M |
| 05-06 | Message Regenerate (AI) ★ | S |
| 05-07 | Chat Persistence | M |
| 05-08 | System Prompt Builder | L |
| 05-09 | Context Compiler ★ | L |
| 05-10 | Agent-Per-Phase Routing ★ | M |
| 05-11 | Model Routing | M |
| 05-12 | Suggested Action Chips ★ | M |
| 05-13 | Error Handling — Network | S |
| 05-14 | Error Handling — API Error | S |
| 05-15 | Error Handling — Stall Detection ★ | S |
| 05-16 | Error Handling — Max Tokens ★ | M |
| 05-17 | Retry with Continuation ★ | M |
| 05-18 | Model Used Indicator ★ | S |
| 05-19 | Chat Export ★ | S |
| 05-20 | Token Usage Tracking ★ | M |

### MOD-06 — Document System (9 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 06-01 | Document Detection ★ | M |
| 06-02 | Document Panel (Split View) | L |
| 06-03 | Document Save | M |
| 06-04 | Document Version History | M |
| 06-05 | Document Rendering ★ | M |
| 06-06 | Document Copy | S |
| 06-07 | Document Panel Toggle | S |
| 06-08 | Document Update | M |
| 06-09 | Manual Document Edit ★ | L |

### MOD-07 — Document Export (5 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 07-01 | Export as Markdown (.md) | S |
| 07-02 | Export as DOCX | L |
| 07-03 | Export as PDF | M |
| 07-04 | Export All Project Docs (ZIP) ★ | M |
| 07-05 | Custom DOCX Branding (logo) ★ | M |

### MOD-08 — Project Brain (5 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 08-01 | Brain Extraction | L |
| 08-02 | Brain Storage | S |
| 08-03 | Brain Injection | M |
| 08-04 | Brain Viewer ★ | S |
| 08-05 | Brain Manual Edit ★ | M |

### MOD-09 — Change Requests (7 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 09-01 | Create Change Request | M |
| 09-02 | Impact Analysis ★ | M |
| 09-03 | Approve Change Request | M |
| 09-04 | Reject Change Request | S |
| 09-05 | CR List View | S |
| 09-06 | Phase Re-Run (IS_RERUN) ★ | L |
| 09-07 | AI Impact Analysis ★ | L |

### MOD-10 — Iterations (5 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 10-01 | Create Iteration | M |
| 10-02 | Iteration Phase Setup ★ | M |
| 10-03 | Iteration Context Inheritance ★ | M |
| 10-04 | Iteration List View | S |
| 10-05 | Iteration Navigation | M |

### MOD-11 — Memory System (4 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 11-01 | Memory Extraction ★ | L |
| 11-02 | Memory Categories ★ | S |
| 11-03 | Memory Injection ★ | M |
| 11-04 | Memory Viewer ★ | M |

### MOD-12 — Onboarding & Demo (4 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 12-01 | Guided Onboarding Flow | M |
| 12-02 | Demo Project (pre-loaded) | L |
| 12-03 | Empty State Guidance ★ | S |
| 12-04 | API Key Setup Guide ★ | M |

### MOD-13 — API Server / Backend (8 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 13-01 | Express Server Setup | S |
| 13-02 | JWT Auth Middleware | M |
| 13-03 | Prisma ORM + PostgreSQL | M |
| 13-04 | SSE Streaming Endpoint | L |
| 13-05 | Rate Limiting ★ | M |
| 13-06 | Input Validation (Zod) ★ | M |
| 13-07 | Error Handler Middleware ★ | S |
| 13-08 | Request Logging ★ | S |

### MOD-14 — AI Orchestration / Backend (10 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 14-01 | Prompt Template Loader | S |
| 14-02 | Template Variable Resolution | L |
| 14-03 | Context Compiler | L |
| 14-04 | Model Router | M |
| 14-05 | Anthropic Provider | M |
| 14-06 | Google Provider | M |
| 14-07 | OpenAI Provider | M |
| 14-08 | Brain Extraction Runner ★ | M |
| 14-09 | Prompt Caching ★ | L |
| 14-10 | Two-Pass Quality Review ★ | L |

### MOD-15 — Document Export Service (4 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 15-01 | Markdown → DOCX Converter | L |
| 15-02 | DOCX → PDF Converter | M |
| 15-03 | Export API Endpoints | M |
| 15-04 | ZIP Export ★ | M |

### MOD-16 — Data & Security / Backend (8 capabilities)

| ID | Capability | Size |
|----|-----------|------|
| 16-01 | User Account CRUD | M |
| 16-02 | Project + Phase CRUD | M |
| 16-03 | API Key Encryption ★ | M |
| 16-04 | JWT Secret Enforcement ★ | S |
| 16-05 | Encryption Key Enforcement ★ | S |
| 16-06 | Account Deletion (GDPR) ★ | M |
| 16-07 | Database Migrations ★ | S |
| 16-08 | Health Endpoint | S |

---

## ⏭️ DEFERRED — v2.0 (1 Capability)

| ID | Capability | Why Deferred |
|----|-----------|-------------|
| 01-06 | Google OAuth Sign-In | Requires Google Cloud project setup, OAuth consent screen review, and third-party dependency. Email+password works for all users. Add when user base justifies the OAuth overhead. |

---

## 🚫 EXPLICITLY OUT OF SCOPE

| Item | Reason |
|------|--------|
| Mobile app (Flutter) | Web-first product. SDLC work is desktop work. Mobile in v2. |
| Team / collaboration features | Multi-user requires roles, permissions, sharing. Single-user product in v1. |
| Payment / SaaS billing | BYOK model. Users bring own API keys. No subscription infrastructure. |
| AI code generation | FlowMind produces documentation, not code. Code generation is a different product. |
| Freelancing wing (Jobs, Proposals, CRM) | Separate product area. Builds on SDLC engine but not part of core launch. |
| Email service integration | No email provider. No OTP. No email notifications. Avoids third-party dependency. |
| Public API / programmatic access | Internal product first. API for third-party integrations is v2. |

---

## ⚖️ Effort Summary

| Size | Meaning | Count | Approx Time |
|------|---------|-------|-------------|
| S | Simple — hours to half a day | 38 | 0.5–1 day each |
| M | Medium — 1 to 3 days | 62 | 1–3 days each |
| L | Large — 3 to 7 days | 25 | 3–7 days each |
| XL | Extra Large — 1+ week | 0 | — |

**Effort estimate:**
- S: 38 × 0.75 days avg = ~29 developer-days
- M: 62 × 2 days avg = ~124 developer-days
- L: 25 × 5 days avg = ~125 developer-days
- **Raw total: ~278 developer-days**
- **With 20% buffer: ~334 developer-days**

**Team and timeline scenarios:**

| Team Size | Weekly Capacity | Duration | Calendar |
|-----------|----------------|----------|----------|
| 1 developer (full-time) | 5 days/week | 67 weeks | Not viable |
| 2 developers (full-time) | 10 days/week | 34 weeks (~8 months) | Tight but possible |
| 3 developers (full-time) | 15 days/week | 23 weeks (~6 months) | Recommended |
| 4 developers (full-time) | 20 days/week | 17 weeks (~4 months) | Aggressive but achievable |

**Recommendation:** 3 developers × 6 months is the sweet spot. Composition: 1 full-stack frontend (Next.js), 1 backend (Node.js + AI orchestration), 1 full-stack who floats between frontend and backend + handles DOCX export, DevOps, and integration testing.

**Cost estimate (at market rates):**

| Scenario | Rate | Cost |
|----------|------|------|
| 3 senior devs (Pakistan/remote) | $25-35/hr | $50,000–$70,000 |
| 3 senior devs (agency) | $40-60/hr | $80,000–$120,000 |
| Solo developer (part-time, 20hr/week) | — | 16+ months — not recommended |

---

## 🗓️ Indicative Sprint Plan (3-Developer Team, 2-Week Sprints)

| Sprint | Duration | Goal | Key Modules |
|--------|----------|------|-------------|
| S0 | 3 days | Project setup — repo, CI/CD, environments, DB schema | MOD-13, MOD-16 |
| S1 | 2 weeks | Auth + Profile + Onboarding + Project CRUD | MOD-01, MOD-02, MOD-03, MOD-12 |
| S2 | 2 weeks | SDLC Phase Engine — status machine, locking, handoff criteria | MOD-04 |
| S3 | 2 weeks | AI Chat — streaming, markdown rendering, prompt builder, context compiler | MOD-05 (core), MOD-14 |
| S4 | 2 weeks | AI Chat — error handling, retry, suggested actions, model routing | MOD-05 (complete), MOD-14 |
| S5 | 2 weeks | Document system — detection, panel, versioning, rendering | MOD-06 |
| S6 | 2 weeks | Document export — DOCX, PDF, ZIP + Project Brain | MOD-07, MOD-08, MOD-15 |
| S7 | 2 weeks | Change requests + Iterations | MOD-09, MOD-10 |
| S8 | 2 weeks | Memory system + Token tracking + Search/filter + Advanced features | MOD-11, MOD-05 (remaining), MOD-03 (remaining) |
| S9 | 2 weeks | Demo project + Guided onboarding + Dark mode + Polish | MOD-12, MOD-02 (remaining) |
| S10 | 2 weeks | Full QA + Bug fixes + Performance + Launch prep | All modules |

**Total: Sprint 0 + 10 sprints = ~21 weeks (5.25 months)**

---

## 🚨 Change Request Policy

Any addition, removal, or modification to this scope document after sign-off requires a formal Change Request containing:

1. A written description of the change.
2. The reason for the change.
3. A revised effort estimate.
4. Impact on timeline and budget — acknowledged in writing.

Verbal change requests will not be actioned. This policy protects both parties.

---

## ⚠️ Risks

| # | Risk | Severity | Mitigation |
|---|------|----------|------------|
| 1 | **Scope is large** — 125 capabilities is ambitious for a v1 launch. | HIGH | Ruthless sprint prioritization. If behind by Sprint 5, cut from MOD-09, MOD-10, MOD-11 (change requests, iterations, memory). These are valuable but the core product works without them. |
| 2 | **AI orchestration complexity** — Context compiler, prompt caching, brain extraction, two-pass review are all novel engineering. | HIGH | Spike these in Sprint 3. If prompt caching or two-pass review proves too complex, defer to v1.1 — the product works without them. |
| 3 | **DOCX export quality** — Converting markdown to professional .docx with styled tables, headers, and sign-off blocks is non-trivial. | MEDIUM | Start with a basic converter in Sprint 6. Iterate styling over Sprints 7-10. |
| 4 | **No email service** — Without email, no password reset flow, no notifications, no account recovery. | MEDIUM | Accept for v1. Users who forget passwords contact support or create new accounts. Add email service in v1.1. |
| 5 | **LLM provider changes** — API pricing, rate limits, or model deprecation could affect the product. | MEDIUM | Multi-provider support (3 providers) provides redundancy. Model Router handles fallback. |
| 6 | **Three-developer coordination** — Parallel work on frontend/backend/AI requires clear API contracts and communication. | MEDIUM | Define API contracts in Sprint 0. Use feature branches. Sprint demos force integration every 2 weeks. |

---

## ✍️ Sign-off — Required Before Phase 4 Begins

By signing below, all parties confirm:

- ☐ The 125 in-scope capabilities accurately represent Version 1.0 of FlowMind.
- ☐ The 1 deferred capability (Google OAuth) is acknowledged but not committed.
- ☐ The 7 explicitly out-of-scope items will not be built without a new agreement.
- ☐ The estimated timeline of ~5 months with a 3-developer team is understood.
- ☐ Any scope change after this sign-off requires a formal Change Request.
- ☐ The risk of scope reduction mid-development (cutting MOD-09, MOD-10, MOD-11 if behind) is accepted as a contingency.

**Owner:** Muhammad Shafique Date: _____________ Signature: _____________
**Tech Lead:** _________________ Date: _____________ Signature: _____________

This document is version-controlled. Any revision after sign-off creates v1.1 and requires fresh sign-off.
