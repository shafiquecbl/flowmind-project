# PHASE 8 — SPRINT PLAN
## FlowMind — AI-Powered SDLC Workspace

**Date:** March 16, 2026
**Sprint Duration:** 2 weeks
**Team:** 3 developers — FE (Frontend), BE (Backend), FS (Full-stack floater)
**Capacity:** ~80 hrs/sprint (3 devs × ~27 hrs productive/week × 2 weeks, accounting for meetings/reviews)
**Total Sprints:** S0 + 10 sprints
**Estimated Delivery:** August 22, 2026
**Status:** COMPLETE

---

## Sprint 0: Project Setup (3 days — March 17–19, 2026)

**Goal:** All infrastructure ready. Sprint 1 begins with zero blockers.

| Task | Story Ref | Assigned | Est. Hours |
|------|-----------|----------|------------|
| GitHub monorepo setup + branch strategy | S0-INFRA-01 | FS | 3 |
| CI/CD pipeline (GitHub Actions → Railway + Vercel) | S0-INFRA-01 | FS | 5 |
| PostgreSQL setup (local + Railway staging) | S0-INFRA-02 | BE | 3 |
| Prisma schema + initial migration + seed script | S0-INFRA-02 | BE | 5 |
| Express server boilerplate + health endpoint | S0-INFRA-02 | BE | 3 |
| Next.js scaffold + routing + Tailwind + auth context | S0-INFRA-03 | FE | 5 |
| Sentry + UptimeRobot configuration | — | FS | 2 |
| Environment variables configured on Railway + Vercel | — | FS | 1 |
| **Sprint 0 Total** | | | **27 hrs** |

**Sprint Demo:** Health endpoint responds on staging. Next.js loads on Vercel preview. CI runs green.

---

## Sprint 1: Auth + Profile + Onboarding + Projects (March 20 — April 2)

**Goal:** New user can sign up, complete onboarding, configure API keys, and create a project.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S1-AUTH-01 | Sign Up | FS | M | 3 |
| S1-AUTH-02 | Log In (+ session + lockout) | FS | S | 2 |
| S1-AUTH-03 | Log Out | FE | S | 1 |
| S1-AUTH-04 | Forgot Password (v1: support contact) | BE | S | 1 |
| S1-PROF-01 | Profile Setup (onboarding steps 1-2) | FE | M | 3 |
| S1-PROF-02 | API Key Setup (onboarding step 3) | FS | L | 5 |
| S1-PROJ-01 | Create Project | BE | M | 3 |
| S1-PROJ-02 | Project Dashboard + empty state | FE | M | 3 |
| **Sprint 1 Total** | | | | **21 pts** |

**Sprint Demo:** Sign up → onboarding → add API key → see dashboard → create a project → project card appears.

**QA Focus:** Auth edge cases (lockout, invalid credentials, duplicate email), API key validation, onboarding flow completion.

---

## Sprint 2: SDLC Phase Engine (April 3 — April 16)

**Goal:** The 8-phase lifecycle is functional — locking, unlocking, handoff criteria, sign-off gates.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S2-PHASE-01 | Phase List & Navigation | FE | M | 3 |
| S2-PHASE-02 | Phase Status Machine | BE | L | 5 |
| S2-PHASE-03 | Handoff Criteria Checklist + Complete Phase | FS | M | 3 |
| S2-PROJ-03 | Project Detail View (+ edit + delete) | FE | M | 3 |
| **Sprint 2 Total** | | | | **14 pts** |

**Sprint Demo:** Open project → see 8 phases → Phase 1 active → check off handoff criteria → complete Phase 1 → Phase 2 unlocks. Try Phase 3 → locked.

**QA Focus:** Phase transition correctness, sign-off gate at Phase 3, cascade unlock behavior.

---

## Sprint 3: AI Chat — Core (April 17 — April 30)

**Goal:** Users can chat with AI agents — streaming, markdown rendering, correct prompts, persistence.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S3-CHAT-01 | Chat Interface & Markdown Rendering | FE | L | 5 |
| S3-CHAT-02 | SSE Streaming Endpoint | BE | L | 5 |
| S3-CHAT-03 | Prompt Builder & Agent Routing | BE | L | 5 |
| S3-CHAT-04 | Chat Persistence | BE | M | 3 |
| S3-CHAT-05 | Model Router (3 providers) | BE | M | 3 |
| **Sprint 3 Total** | | | | **21 pts** |

**Sprint Demo:** Open Phase 1 → type "I want to build an app for home food sharing" → AI Discovery agent responds, streaming token by token → markdown tables render → close browser → reopen → conversation is there.

**QA Focus:** Streaming reliability, markdown rendering edge cases (large tables, code blocks, nested lists), conversation restore on page load.

**⚠️ This is the riskiest sprint.** AI orchestration (prompt building + context compiler + model routing) is novel engineering. Budget 2 extra days for debugging. If needed, defer model router fallback logic to Sprint 4.

---

## Sprint 4: AI Chat — Complete + Errors (May 1 — May 14)

**Goal:** Chat is production-ready — edit, regenerate, suggested actions, all error handling.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S4-CHAT-06 | Message Edit & Regenerate | FE | M | 3 |
| S4-CHAT-07 | Suggested Action Chips | FE | M | 3 |
| S4-CHAT-08 | Error Handling Suite (5 error types) | FS | L | 5 |
| S4-CHAT-09 | Token Usage & Model Indicator | FS | M | 3 |
| S4-CHAT-10 | Chat Export (.md) | FE | S | 1 |
| **Sprint 4 Total** | | | | **15 pts** |

**Sprint Demo:** Edit a previous message → conversation regenerates from that point. AI suggests actions as chips → click one → sends as message. Kill network → retry banner appears → reconnect → retry works. Long document generation → "continue" works.

**QA Focus:** Edit/regenerate state management, error recovery (all 9 CHAT error codes), continue generation flow.

---

## Sprint 5: Document System (May 15 — May 28)

**Goal:** Documents detected, saved, versioned, and rendered in a split-pane panel.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S5-DOC-01 | Document Detection & Auto-Save | BE | M | 3 |
| S5-DOC-02 | Document Panel (Split View) | FE | L | 5 |
| S5-DOC-03 | Document Version History | FS | M | 3 |
| S5-DOC-04 | Document Copy & AI Update | FE | M | 3 |
| S5-DOC-05 | Manual Document Edit | FE | L | 5 |
| **Sprint 5 Total** | | | | **19 pts** |

**Sprint Demo:** Chat with Discovery agent → AI generates summary → panel auto-opens with styled document → check version history (v1.0) → ask AI to update → v1.1 created → manually edit → v1.2 created.

**QA Focus:** Document detection regex accuracy, panel toggle, version creation on every save path, edit mode state management.

---

## Sprint 6: Document Export + Project Brain (May 29 — June 11)

**Goal:** DOCX and PDF export working. Project Brain captures conversational knowledge.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S6-EXPORT-01 | Markdown Export | BE | S | 1 |
| S6-EXPORT-02 | DOCX Export (docx-js) | FS | L | 5 |
| S6-EXPORT-03 | PDF Export (LibreOffice) | FS | M | 3 |
| S6-EXPORT-04 | ZIP Export (all project docs) | BE | M | 3 |
| S6-EXPORT-05 | Custom DOCX Branding (logo) | FS | M | 3 |
| S6-BRAIN-01 | Brain Extraction & Storage | BE | L | 5 |
| S6-BRAIN-02 | Brain Viewer & Editor | FE | M | 3 |
| **Sprint 6 Total** | | | | **23 pts** |

**Sprint Demo:** Export Discovery Summary as .docx → open in Word → professionally styled with tables, headers, sign-off blocks. Export as PDF. Download all docs as ZIP. Complete Phase 1 → view Project Brain → see extracted decisions.

**QA Focus:** DOCX styling quality (tables, headers, special characters), PDF fidelity, brain extraction accuracy, LibreOffice Docker performance on Railway.

**⚠️ Second riskiest sprint.** DOCX generation quality requires iteration. LibreOffice on Railway needs Docker validation. Budget 2 extra days.

---

## Sprint 7: Change Requests + Full Context Chaining (June 12 — June 25)

**Goal:** Change requests cascade correctly. Every agent has full context from all prior phases.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S7-CR-01 | Create Change Request + Impact | FS | M | 3 |
| S7-CR-02 | Approve, Reject & Cascade | BE | L | 5 |
| S7-CR-03 | AI Impact Analysis | BE | L | 5 |
| S7-CONTEXT-01 | Full Context Chaining (ALL_PHASE_DOCS) | BE | L | 5 |
| **Sprint 7 Total** | | | | **18 pts** |

**Sprint Demo:** Complete Phases 1-3 → create CR at Phase 2 → see impact ("affects Phases 2-8") → approve → Phases 2-8 reopen → open Phase 2 → agent has IS_RERUN context → generates delta update → v1.1 created. Verify Phase 6 agent receives ALL docs from Phases 1-5 + Brain.

**QA Focus:** Cascade correctness (which phases reopen), re-run document versioning, context injection verification (manually check agent receives all prior docs).

---

## Sprint 8: Iterations + Memory (June 26 — July 9)

**Goal:** Delivered projects can spawn iterations. System learns from completed projects.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S8-ITER-01 | Create Iteration | BE | M | 3 |
| S8-ITER-02 | Iteration Navigation & Context Inheritance | FE | M | 3 |
| S8-MEM-01 | Memory Extraction | BE | L | 5 |
| S8-MEM-02 | Memory Injection & Viewer | FS | M | 3 |
| **Sprint 8 Total** | | | | **14 pts** |

**Sprint Demo:** Deliver a project (complete all 8 phases) → create Iteration v2.0 starting at Phase 2 → agent has parent context. Complete multiple projects → memories extracted → start new project → agent references past lessons.

**QA Focus:** Iteration phase setup (auto-complete skipped phases), context inheritance across iterations, memory injection in agent prompts.

---

## Sprint 9: Advanced Features + Polish (July 10 — July 23)

**Goal:** Search, filter, archive, duplicate, dark mode, rate card, prompt caching, quality review.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S9-ADV-01 | Project Search, Filter & Archive | FE | M | 3 |
| S9-ADV-02 | Duplicate Project | BE | M | 3 |
| S9-ADV-03 | Dark/Light Mode | FE | S | 1 |
| S9-ADV-04 | Rate Card + Profile Enhancements | FE | S | 1 |
| S9-ADV-05 | Prompt Caching (Anthropic) | BE | L | 5 |
| S9-ADV-06 | Two-Pass Quality Review | BE | L | 5 |
| **Sprint 9 Total** | | | | **18 pts** |

**Sprint Demo:** Search projects → filter by status → archive a delivered project → duplicate as template → toggle dark mode → set rate card → Phase 3 agent references rate in budget calculation. Run Phase 7 → quality review catches a missing endpoint → review notes shown.

**QA Focus:** Dark mode on all 32 screens, prompt caching cost verification, quality review accuracy.

---

## Sprint 10: Demo Project + Guided Onboarding + QA (July 24 — August 8)

**Goal:** First-time experience is polished. Full regression. Launch prep.

| Story | Title | Assigned | Size | Points |
|-------|-------|----------|------|--------|
| S10-DEMO-01 | Demo Project (PostPilot pre-loaded) | FS | L | 5 |
| S10-ONBOARD-01 | Guided Onboarding Tour | FE | M | 3 |
| S10-QA-01 | Full Regression Testing | All | L | 8 |
| **Sprint 10 Total** | | | | **16 pts** |

**Sprint Demo:** Brand new user → sign up → guided tour highlights phases/chat/docs → explore PostPilot demo project (7 phases with real docs) → create own project → Phase 1 chat → generate Discovery Summary → export as DOCX. All flows tested on both themes.

**QA Focus:** Complete regression (see S10-QA-01 acceptance criteria from Phase 4 stories). Performance targets: page load < 2s, stream start < 3s, DOCX export < 10s.

---

## Buffer Week: August 9–15

**Purpose:** Bug fixes from QA, performance optimization, any scope that slipped.

---

## Launch Week: August 16–22

**Purpose:** Final deploy to production. DNS configuration. Monitoring verified. Soft launch to initial users.

| Task | Assigned | Est. Hours |
|------|----------|------------|
| Production environment final configuration | FS | 4 |
| DNS setup (flowmind.app → Vercel, api.flowmind.app → Railway) | FS | 2 |
| SSL certificate verification | FS | 1 |
| Production seed (demo project data) | BE | 2 |
| Smoke testing on production | All | 4 |
| Monitoring dashboards review (Sentry, UptimeRobot) | FS | 2 |
| Soft launch — invite first 10 users | All | — |

---

## 📊 Project Summary

| Metric | Value |
|--------|-------|
| Total Sprints | S0 + 10 + buffer + launch = ~23 weeks |
| Total Story Points | 179 |
| Average Points per Sprint | ~18 |
| Total Estimated Hours | ~2,000 (3 devs × ~80 hrs/sprint × 10 sprints + S0 + buffer) |
| Estimated Delivery | August 22, 2026 |
| Team | 3 developers (FE + BE + FS) |

---

## 🏁 Milestone Map

| Milestone | Sprint | Deliverable | Checkpoint |
|-----------|--------|-------------|------------|
| **M1 — Foundation** | Sprint 1 | Auth + onboarding + project creation | "A user can sign up, set up, and create a project" |
| **M2 — Core Engine** | Sprint 3 | AI chat streaming with correct prompts | "A user can chat with the Discovery agent and get a real streaming response" |
| **M3 — Documents** | Sprint 6 | Full doc pipeline: detect → render → version → export | "A document can be generated, viewed, versioned, and exported as DOCX" |
| **M4 — Full Pipeline** | Sprint 8 | All 8 phases with context, CRs, iterations, memory | "A user can take an idea through all 8 phases" |
| **M5 — Launch Ready** | Sprint 10 | Demo project, guided tour, full QA | "Ready for first users" |

---

## ⚠️ Risks & Buffer

| Risk | Sprint | Buffer | Mitigation |
|------|--------|--------|------------|
| AI orchestration complexity (prompt builder, context compiler, model router) | S3 | +2 days | Spike early in sprint. Defer model router fallback to S4 if needed. |
| DOCX export quality (styling, tables, special chars) | S6 | +2 days | Start with basic converter, iterate styling. Accept "good enough" for v1. |
| LibreOffice on Railway Docker | S6 | +1 day | Test Docker build in Sprint 5. Fallback: skip PDF, offer DOCX only. |
| Full context chaining token management | S7 | +1 day | Monitor token counts. If approaching 200K limit, summarize older docs instead of full injection. |
| Scope too large — falling behind | S5 checkpoint | Cut MOD-09, 10, 11 | If velocity < 70% of planned by Sprint 5, cut Change Requests, Iterations, Memory from v1. Core product works without them. |

---

## 📋 Velocity Tracking

| Sprint | Planned Pts | Completed | Velocity | Cumulative | Notes |
|--------|------------|-----------|----------|------------|-------|
| Sprint 1 | 21 | — | — | — | |
| Sprint 2 | 14 | — | — | — | |
| Sprint 3 | 21 | — | — | — | ⚠️ Riskiest sprint |
| Sprint 4 | 15 | — | — | — | |
| Sprint 5 | 19 | — | — | — | ⚠️ Scope cut checkpoint |
| Sprint 6 | 23 | — | — | — | ⚠️ Second riskiest sprint |
| Sprint 7 | 18 | — | — | — | |
| Sprint 8 | 14 | — | — | — | |
| Sprint 9 | 18 | — | — | — | |
| Sprint 10 | 16 | — | — | — | |

**After Sprint 2:** Calculate avg velocity. If < 14 pts/sprint, raise an early flag.
**After Sprint 5:** If cumulative completed < 60 pts (target: 90), trigger scope reduction contingency.

---

## Notes

- All estimates include 20% buffer baked into story point sizing.
- Sprint demos happen at the end of every sprint — stakeholder must be scheduled.
- QA runs in parallel with development starting Sprint 1 — not only at the end.
- The velocity table is the single source of truth for "are we on track." Update weekly.
- If scope is cut mid-project, the cut modules (CR, iterations, memory) become the first items for v1.1.
