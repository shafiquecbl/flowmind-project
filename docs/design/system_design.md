# FLOWMIND — SYSTEM DESIGN DOCUMENT
## AI-Powered SDLC Workspace

**Version:** 1.0
**Date:** March 14, 2026
**Author:** Product & Architecture Review
**Status:** DRAFT — Awaiting Stakeholder Review

---

## Table of Contents

1. Product Vision & Problem Statement
2. User Types & Personas
3. Product Architecture Overview
4. The SDLC Engine — Core Product
5. AI Architecture — The Brain
6. Chat Experience — UX Specification
7. Document System — Generation, Rendering, Export
8. Project Lifecycle — States, Phases, Change Requests, Iterations
9. Data Model
10. API Architecture
11. Security Architecture
12. Infrastructure & Deployment
13. Freelancing Wing (Phase 2 Product)
14. Roadmap & Versioning Strategy

---

# 1. Product Vision & Problem Statement

## What FlowMind Is

FlowMind is an AI-powered SDLC workspace where anyone — a freelancer, a software company, a solo developer, a non-technical founder — can input a raw idea (even one sentence) and walk through a structured, conversational process with specialized AI agents that research the domain, extract requirements, derive unstated needs, and produce production-grade documents at each stage.

The user types: *"I want to build an app like Uber but for laundry."*

The AI doesn't generate a document. It starts a **conversation**. It asks about the business model. It probes for target users. It pushes back on vague answers. It surfaces domain knowledge the user didn't know they needed. When it has enough, it generates a Discovery Summary — not a template fill-in, but a custom deliverable that reflects everything discussed, including insights the user didn't think of.

Then Phase 2 begins. The system chains context: the Feature List agent receives the Discovery Summary plus a living Project Brain that captured the nuances of the Phase 1 conversation. Each phase feeds the next. Each agent is specialized. Each document is versioned. Change requests cascade correctly. The output at the end is so detailed that a developer — or an AI code generator — can build the system without asking a single question.

## The Problems Being Solved

**Problem 1 — People don't know the lifecycle.**
A freelancer gets a client's idea on WhatsApp. They jump to Figma or code. Three weeks later, scope explodes, requirements were wrong, and the client says "that's not what I meant." They never did discovery, features, scope definition, user stories, wireframes, flow documentation, or architecture. Not because they're lazy — because nobody taught them the process and the tools to do it are fragmented and manual.

**Problem 2 — People know the lifecycle but skip it.**
A company PM knows they should write a scope document and get sign-off. But doing it manually takes days. Discovery calls need to be transcribed and organized. Feature extraction requires deep domain understanding. So they shortcut it, do it in their head, and pay for it later in rework, disputes, and scope creep.

**Problem 3 — Research bottleneck.**
When a client from healthcare, logistics, or fintech walks in with an idea, the development team doesn't know that domain. They need to research competitors, understand regulations, identify technical constraints. This takes weeks and they still miss things. AI has that knowledge already — and it surfaces it through structured conversation in minutes.

**Problem 4 — Consistency and quality.**
Even when someone does the lifecycle properly, output quality varies depending on who does it. A senior BA produces a Feature List with 76 capabilities across 12 modules, each with unique IDs, phase classifications, and PM-derived flags. A junior BA produces a bullet list. FlowMind produces senior-level output consistently, every time, for every project.

**Problem 5 — The gap between documentation and development.**
Traditional SDLC documents are PDFs that sit in a folder. Nobody reads them during development. FlowMind's documents are structured data — capability IDs trace to story IDs trace to screen IDs trace to flow steps trace to API endpoints. When a change request comes in, the system knows which downstream documents are affected and can re-run only those phases.

## What Success Looks Like

A user with nothing but a vague idea completes all 8 phases in 2-4 hours of conversational interaction and walks away with:
- A Discovery Summary a client would sign
- A Feature List with 50-100 numbered capabilities
- A signed Scope Document with payment milestones and change request policy
- A Sprint-organized User Story Backlog with acceptance criteria
- A Screen-by-screen Wireframe Specification
- Flow Documents with step-by-step logic, error catalogues, and API contracts
- A Technical Architecture Document with schema, endpoints, and deployment plan
- A Sprint Plan with milestones and velocity tracking

Total output: 10,000–15,000 words of deeply specific, cross-referenced, production-grade documentation that any development team can execute against.

---

# 2. User Types & Personas

## Primary Users

### Freelance Developer
**Who:** Individual developer who takes client projects. Works solo or with 1-2 subcontractors.
**Pain:** Gets a vague idea from clients, jumps straight to code, scope creeps, disputes arise over "what was agreed."
**Gains from FlowMind:** Professional discovery process they can run with any client. Scope documents with sign-off blocks. Sprint plans with payment milestones. Looks like a senior consultancy, bills like one.
**Usage pattern:** Creates 2-5 projects per month. Runs Phases 1-3 with the client, Phases 4-8 internally. Exports documents as .docx to send to clients.

### Software Company / Agency
**Who:** 5-50 person development shop. Has PMs, BAs, developers, QA.
**Pain:** Inconsistent process across teams. Junior BAs produce weak documentation. Senior BAs are expensive and overbooked. Client onboarding takes 2-4 weeks.
**Gains from FlowMind:** Standardized process for every project. Junior team members produce senior-level output. Client onboarding compressed from weeks to days.
**Usage pattern:** Multiple concurrent projects. Multiple team members per project. Needs roles and permissions (future). Runs all 8 phases. Uses iterations for post-delivery features.

### Solo Developer (Building Own Product)
**Who:** Technical founder or developer with their own product idea. No PM, no BA, no design team.
**Pain:** Has a vision but can't articulate it in structured documents. Jumps to code, builds the wrong things, pivots repeatedly.
**Gains from FlowMind:** AI acts as their PM, BA, and domain consultant. Forces them through the full lifecycle before writing code. Surfaces risks and requirements they hadn't considered.
**Usage pattern:** 1 active project at a time. Long conversations in Phases 1-3. Values the AI's domain expertise and pushback.

### Non-Technical Founder
**Who:** Business person with a product idea. Zero technical background. Will hire a development team.
**Pain:** Can't communicate their vision in technical terms. Gets proposals from agencies they can't evaluate. Doesn't know what questions to ask.
**Gains from FlowMind:** The AI translates their vision into technical documents. They walk into an agency meeting with a scope document, feature list, and architecture recommendation. They can evaluate proposals against a concrete spec.
**Usage pattern:** 1 project. Intensive Phases 1-3 with lots of AI guidance. May not go beyond Phase 3 — hands the documents to an agency to execute.

## Secondary Users (Phase 2+)

### Project Manager (within a company)
Uses FlowMind to standardize project intake and documentation across their team.

### Technical Lead
Reviews architecture documents. Uses the system as a starting point, then refines.

### Client (read-only)
Receives documents for review and sign-off. Does not interact with the AI directly.

---

# 3. Product Architecture Overview

## System Layers

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT LAYER                          │
│                                                         │
│   Flutter Mobile App          Next.js Web App           │
│   (iOS + Android)             (Desktop browser)         │
│                                                         │
│   • Chat interface            • Chat interface           │
│   • Document viewer           • Document panel (split)   │
│   • Project navigation        • Admin features           │
│   • Offline draft support     • Full keyboard UX         │
└───────────────────────┬─────────────────────────────────┘
                        │ REST API + SSE (streaming)
┌───────────────────────┴─────────────────────────────────┐
│                    API LAYER                              │
│                  Node.js + Express                        │
│                                                         │
│   • Authentication (JWT)                                 │
│   • Project CRUD + lifecycle management                  │
│   • Phase management + handoff criteria                  │
│   • Document versioning + storage                        │
│   • Change request cascade engine                        │
│   • Chat persistence                                     │
│   • AI orchestration (prompt building + model routing)    │
│   • Document export (MD → DOCX/PDF conversion)           │
│   • Notification service                                 │
└───────────┬────────────────┬────────────────────────────┘
            │                │
┌───────────┴──┐  ┌─────────┴────────────────────────────┐
│   DATABASE    │  │          AI PROVIDER LAYER            │
│  PostgreSQL   │  │                                       │
│               │  │   Anthropic API (Claude)               │
│  • Users      │  │   Google AI (Gemini)                   │
│  • Projects   │  │   OpenAI (GPT)                        │
│  • Iterations │  │                                       │
│  • Phases     │  │   ┌─────────────────────────────┐     │
│  • Documents  │  │   │      Model Router            │     │
│  • Chats      │  │   │  • Per-agent model defaults   │     │
│  • Brain      │  │   │  • User preferences           │     │
│  • Memory     │  │   │  • Fallback chain             │     │
│  • Changes    │  │   │  • Prompt caching             │     │
│               │  │   └─────────────────────────────┘     │
└──────────────┘  └───────────────────────────────────────┘
```

## Platform Strategy

**Phase 1 (Launch):** Next.js web app only. Web-first because:
- SDLC work is done at a desk, not on a phone
- Long-form document reading and editing needs a large screen
- Split-pane (chat + document) requires desktop width
- Faster to ship one platform
- Easier to iterate on UX

**Phase 2:** Flutter mobile app for on-the-go project review, client approvals, notifications.

---
# 4. The SDLC Engine — Core Product

## The 8 Phases

| # | Phase | Mode | AI Behavior | Output Document |
|---|-------|------|------------|-----------------|
| 1 | Discovery | Conversational | Asks questions, probes, pushes back. Domain research. | Discovery Summary |
| 2 | Feature Extraction | Conversational | Works module-by-module. Derives unstated capabilities. | Feature List |
| 3 | Scope & MVP | Conversational | Negotiates scope. Anchors to success metrics. Signs off. | Scope Document |
| 4 | User Stories | Semi-generative | Works epic-by-epic. Probes edge cases. | Story Backlog |
| 5 | Wireframes | Semi-generative | Works flow-by-flow. Defines screens. | Wireframe Specification |
| 6 | Flow Documentation | Generative | Produces detailed flows with error paths and API contracts. | Flow Documents |
| 7 | Architecture | Conversational | Presents options with trade-offs. Confirms stack decisions. | Architecture Document |
| 8 | Sprint Planning | Semi-generative | Calibrates capacity, groups stories into sprints. | Sprint Plan |

**Conversational phases (1-3):** The AI actively chats — asking questions, acknowledging answers, probing deeper, pushing back on vagueness. The user is the primary input. The AI generates the formal document only when the user signals readiness.

**Semi-generative phases (4, 5, 8):** The AI works through sections one at a time (one epic, one flow, one sprint), confirms each, then moves on. Less back-and-forth than Phases 1-3, but still interactive.

**Generative phases (6, 7):** The AI has accumulated enough context to produce detailed technical output. Still interactive — the user reviews and can request changes — but the AI does the heavy lifting.

**The sign-off gate:** Phase 3 ends with an explicit sign-off. The Scope Document includes a change request policy, payment milestones, and dual signature blocks. This is the contractual boundary. Nothing after Phase 3 moves forward without this being confirmed.

## Phase Chaining — How Context Flows

```
Phase 1 → Discovery Summary           ─┐
Phase 2 → Feature List                 ─┤
Phase 3 → Scope Document              ─┤──→ ALL fed into every subsequent phase
Phase 4 → User Story Backlog          ─┤      via {{ALL_PHASE_DOCS}}
Phase 5 → Wireframe Specification     ─┤
Phase 6 → Flow Documents              ─┤
Phase 7 → Architecture Document       ─┤
Phase 8 → Sprint Plan                 ─┘

Additionally:
Project Brain (updated after every phase) → fed via {{PROJECT_BRAIN}}
User Profile (developer identity, stack) → fed via {{PROFILE}}
Memory (cross-project learnings)        → fed via {{MEMORY}}
```

Every phase agent receives:
1. **System prompt** — the phase-specific prompt (01-discovery.md through 08-sprints.md)
2. **Project Brain** — cumulative decisions, corrections, preferences from all prior conversations
3. **All phase documents** — every completed document from prior phases
4. **Previous phase output** — the direct input document (emphasized)
5. **Conversation history** — the current phase's chat messages
6. **User profile** — developer name, stack, location
7. **Memory** — relevant cross-project learnings (if any)

## Phase Status Machine

```
LOCKED → ACTIVE → IN_REVIEW → COMPLETED → REOPENED
                                              ↓
                                           ACTIVE (re-run)
```

| Status | Meaning | User Can |
|--------|---------|----------|
| LOCKED | Previous phase not complete | View only |
| ACTIVE | Currently being worked on | Chat with agent, request document generation |
| IN_REVIEW | Document generated, reviewing handoff criteria | Check off criteria, request changes, complete phase |
| COMPLETED | All handoff criteria met | View document, no edits (unless reopened) |
| REOPENED | Re-opened by a change request | Chat with agent for re-run |

## Phase Unlock Rules

| Phase | Unlocks When |
|-------|-------------|
| Phase 1 (Discovery) | Always active on project creation |
| Phase 2 (Features) | Phase 1 = COMPLETED |
| Phase 3 (Scope) | Phase 2 = COMPLETED |
| Phase 4 (User Stories) | Phase 3 = COMPLETED **+ sign-off confirmed** |
| Phase 5 (Wireframes) | Phase 4 = COMPLETED |
| Phase 6 (Flow Docs) | Phase 5 = COMPLETED **+ sign-off confirmed** |
| Phase 7 (Architecture) | Phase 6 = COMPLETED |
| Phase 8 (Sprint Plan) | Phase 7 = COMPLETED |

**Sign-off gates** at Phases 3→4 and 5→6 require explicit user confirmation because these are contractual checkpoints (scope agreement and wireframe approval).

## Handoff Criteria

Each phase has specific criteria that must be met before the phase can be marked COMPLETED. These are defined in the prompt and rendered as a checklist in the UI.

Example for Phase 1:
- ☐ Discovery Summary document is generated
- ☐ All 10 topics are covered (answered or flagged MISSING)
- ☐ Client has confirmed the summary (or user confirms on client's behalf)
- ☐ No critical open questions remain unaddressed

The user manually checks off criteria. The "Complete Phase" button is disabled until all are checked. This prevents rushing through phases.

---

# 5. AI Architecture — The Brain

## Overview

The AI system has five layers:

```
┌─────────────────────────────────────────┐
│  Layer 5: Model Router                   │
│  Resolves which LLM to call per agent   │
├─────────────────────────────────────────┤
│  Layer 4: Prompt Builder                 │
│  Assembles system prompt + context      │
├─────────────────────────────────────────┤
│  Layer 3: Project Brain                  │
│  Extracts and maintains knowledge       │
├─────────────────────────────────────────┤
│  Layer 2: Context Compiler               │
│  Gathers all phase docs + brain + memory│
├─────────────────────────────────────────┤
│  Layer 1: Agent Prompts                  │
│  8 phase prompts + 1 brain extractor    │
└─────────────────────────────────────────┘
```

## Layer 1: Agent Prompts

Nine prompt files in `/prompts/sdlc/`:

| File | Agent | Lines | Key Behavior |
|------|-------|-------|-------------|
| 00-project-brain.md | Brain Extractor | 99 | Runs after every phase. Extracts decisions, corrections, preferences into structured knowledge artifact. |
| 01-discovery.md | Discovery Specialist | 248 | Conversational. 10 topics. Domain research. One question at a time. |
| 02-features.md | Feature Extractor | 160 | Module-by-module. Derives ★ PM capabilities. Phase 1/2 classification. |
| 03-scope.md | Scope Analyst | 215 | MVP filter. Payment milestones. Change request policy. Sign-off. |
| 04-user-stories.md | Story Writer | 176 | Epic-by-epic. Sprint assignment. Acceptance criteria. Dependencies. |
| 05-wireframes.md | Wireframe Specialist | 155 | Flow-by-flow. Screen cards. Navigation map. |
| 06-flow-docs.md | Flow Documentation Writer | 245 | Step-by-step logic. Error catalogues. API contracts. AI agent instructions. |
| 07-architecture.md | Architecture Specialist | 290 | Stack decisions. Schema. Endpoints. Security. |
| 08-sprints.md | Sprint Planner | 215 | Sprint grouping. Milestones. Velocity tracking. |

## Layer 2: Context Compiler

When a user sends a message in a phase chat, the Context Compiler gathers:

```javascript
async function compileContext(phaseNumber, projectId, iterationId, userId) {
  // 1. Load all completed phase documents for this iteration
  const allDocs = await loadAllPhaseDocuments(iterationId);

  // 2. Load the Project Brain
  const brain = await loadProjectBrain(projectId);

  // 3. Load the user profile
  const profile = await loadUserProfile(userId);

  // 4. Load relevant memory
  const memory = await loadMemory(userId, 'sdlc_lessons', 5);

  // 5. Load the phase-specific prompt template
  const promptTemplate = loadPromptFile(phaseNumber);

  // 6. Resolve template variables
  return resolveTemplate(promptTemplate, {
    PROFILE: profile,
    PROJECT_BRAIN: brain,
    ALL_PHASE_DOCS: formatAllDocs(allDocs),
    PREV_PHASE_OUTPUT: allDocs[phaseNumber - 1] || '',
    MEMORY: memory,
    CLIENT_NAME: project.clientName,
    DEVELOPER_NAME: profile.name,
  });
}
```

**Token budget management:**
- System prompt (phase template): ~1,500-2,500 tokens
- Project Brain: ~2,000-3,000 tokens
- All phase documents: ~3,000-5,000 tokens per phase (grows as phases complete)
- Conversation history: ~2,000-10,000 tokens (grows during conversation)
- **Total at Phase 7:** ~30,000-40,000 tokens of context
- **Model context limit:** 200K tokens (Claude) — well within limits
- **Prompt caching:** Static context (system prompt + brain + docs) cached; only new messages are uncached

## Layer 3: Project Brain

The Project Brain is the key innovation that replaces the "accumulated conversational context" from claude.ai.

**When it runs:** Automatically after every phase conversation ends and a document is saved.

**What it extracts:**
- DECISIONS MADE — what was decided, why, which phase
- CORRECTIONS MADE — things the user corrected (reveals what not to assume)
- USER PREFERENCES — communication style, technical level, decision speed
- DOMAIN KNOWLEDGE — insights about the business domain the AI surfaced
- TECHNICAL CONSTRAINTS — confirmed flags with detail
- OPEN QUESTIONS — unresolved across all phases (removed as resolved)
- SCOPE BOUNDARIES — summary of in/deferred/out
- KEY METRICS — success metrics to anchor decisions to

**Size constraint:** Max ~3,000 tokens. Compressed for agent consumption, not human readability.

**Storage:** Stored as a text field on the Project model. Updated in-place after each phase.

**Implementation:**
```javascript
async function updateProjectBrain(projectId, phaseNumber, conversationHistory) {
  const existingBrain = await loadProjectBrain(projectId);
  const brainPrompt = loadPromptFile('00-project-brain');

  const response = await callLLM({
    system: brainPrompt,
    messages: [
      { role: 'user', content: `Existing Brain:\n${existingBrain}\n\nPhase ${phaseNumber} conversation:\n${conversationHistory}\n\nUpdate the Project Brain.` }
    ],
    maxTokens: 4000,
  });

  await saveProjectBrain(projectId, response);
}
```

## Layer 4: Prompt Builder

Takes the raw template, resolves all `{{VARIABLES}}`, handles conditional blocks (`{{#if IS_RERUN}}`), and produces the final system prompt.

**Key responsibilities:**
- Resolve `{{PROFILE}}` from user record
- Resolve `{{PROJECT_BRAIN}}` from project record
- Resolve `{{ALL_PHASE_DOCS}}` by loading and labeling all completed documents
- Handle `{{#if IS_RERUN}}` blocks for change request re-runs
- Clean up unresolved placeholders (remove `{{#if MEMORY}}` block if no memory exists)

## Layer 5: Model Router

Routes each agent to the appropriate LLM model.

**Default assignments:**

| Agent | Default Model | Rationale |
|-------|--------------|-----------|
| Discovery | Claude Sonnet | Conversational depth, domain knowledge |
| Features | Claude Sonnet | Structured extraction |
| Scope | Claude Sonnet | Negotiation, business reasoning |
| User Stories | Claude Sonnet | Structured generation |
| Wireframes | Claude Sonnet | UI/UX knowledge |
| Flow Docs | Claude Sonnet / Opus | Deep technical reasoning, cross-referencing |
| Architecture | Claude Opus | Complex technical decisions, schema design |
| Sprint Planning | Claude Sonnet | Structured planning |
| Brain Extractor | Claude Sonnet | Summarization, extraction |

**User overrides:** Users can select a different model per agent in Settings. The system falls back through available providers if the preferred model is unavailable.

**BYOK model:** Users provide their own API keys (Claude, Gemini, OpenAI). Keys are encrypted at rest (AES-256-GCM). The platform never uses a shared key in Phase 1.

## Document Detection

When the AI generates a formal phase deliverable (not just a conversational reply), the system must detect this to:
1. Save it as a versioned document
2. Open the document panel in the UI
3. Enable the "Complete Phase" flow

**Detection method:** The AI is instructed to begin formal documents with a specific header pattern:
- `# PHASE 1 — DISCOVERY SUMMARY`
- `# PHASE 2 — FEATURE LIST`
- etc.

The frontend and backend both check for this pattern. When detected:
- Backend: auto-saves as a Document record with version 1.0
- Frontend: splits to show document panel alongside chat

## Quality Assurance — Two-Pass Review

For Phase 6 (Flow Docs) and Phase 7 (Architecture), where cross-referencing accuracy is critical, an optional quality review pass runs:

1. Agent generates the document
2. A reviewer prompt receives: generated document + all previous phase documents + Project Brain
3. Reviewer checks: correct IDs referenced, no inconsistencies, no missing entities/endpoints
4. If issues found → fed back to the agent for correction
5. Corrected version saved

This is configurable — users can enable/disable it in Settings. It doubles the LLM cost for those phases but catches errors that single-pass generation misses.

---

# 6. Chat Experience — UX Specification

## Layout

### Web (Primary — Next.js)

```
┌──────────────────────────────────────────────────────┐
│ Top Bar: Logo | Project Name | Phase Badge | Status  │
├──────────┬───────────────────────────────────────────┤
│          │                                           │
│ Sidebar  │           Chat Panel                      │
│          │                                           │
│ Projects │  ┌─ AI Message ──────────────────────┐   │
│  • Proj1 │  │ Avatar | Markdown content         │   │
│  • Proj2 │  │        | [Copy] [Regenerate]      │   │
│           │  └──────────────────────────────────────┘   │
│ Phases   │                                           │
│  1 ✓     │        ┌─ User Message ────────────┐     │
│  2 ✓     │        │         Plain text | [Edit]│     │
│  3 ●     │        └──────────────────────────────┘     │
│  4 🔒    │                                           │
│  5 🔒    │  ┌─ AI Message ──────────────────────┐   │
│  6 🔒    │  │ [Document detected]               │   │
│  7 🔒    │  │ Full document renders here        │   │
│  8 🔒    │  │ [Save] [Export DOCX] [Export PDF]  │   │
│          │  └──────────────────────────────────────┘   │
│ Handoff  │                                           │
│ Criteria │                                           │
│  ☐ Item1 │  ┌─────────────────────────────────────┐ │
│  ☐ Item2 │  │ Input: [Type a message...] [Send]   │ │
│  ☐ Item3 │  └─────────────────────────────────────┘ │
│          │  "Enter to send · Shift+Enter for newline"│
│[Complete]│                                           │
└──────────┴───────────────────────────────────────────┘
```

**When a document is detected** (the AI generates a formal deliverable), the layout splits:

```
┌──────────┬─────────────────────┬─────────────────────┐
│ Sidebar  │    Chat Panel (55%) │  Document Panel (45%)│
│          │                     │                      │
│          │  Conversation       │  Rendered document    │
│          │  continues here     │  with full markdown   │
│          │                     │                      │
│          │                     │  [Copy] [DOCX] [PDF] │
│          │                     │  [Update] [Close]    │
│          │                     │                      │
│          │  Input area         │  Version: v1.0       │
└──────────┴─────────────────────┴─────────────────────┘
```

## Message Types & Rendering

### User Messages
- Right-aligned bubble with subtle background
- Plain text (no markdown rendering)
- Actions on hover: [Edit] — reopens message for editing, regenerates from that point

### AI Messages — Conversational
- Left-aligned with agent avatar (icon changes per phase)
- Full markdown rendering: headers, bold, italic, lists, tables, blockquotes, code blocks, horizontal rules
- Actions on hover: [Copy] — copies raw markdown

### AI Messages — Document
- Same rendering as conversational but with additional banner at top:
  "📄 Discovery Summary generated — v1.0"
- Actions: [Copy] [Save as Document] [Export .docx] [Export .pdf]
- "Save as Document" creates a versioned Document record and opens the document panel

### Streaming
- Text streams in token-by-token via SSE
- Blinking cursor at the end of the stream
- Once complete, actions become visible

### Suggested Actions
At key moments, the AI includes suggested actions in its response using a convention:
```
[SUGGEST: Generate Discovery Summary]
[SUGGEST: I have more to add]
```
The frontend parses these and renders them as tappable chips below the AI message. This guides users through the process without them needing to know what to say.

## Phase-Aware Navigation

### Sidebar — Phase List
Each phase shows:
- Phase number and name
- Status icon: ✓ completed, ● active, 🔒 locked, ⟳ reopened
- Chat message count badge
- Document indicator (if a document exists for this phase)

Clicking a phase switches the chat panel to that phase's conversation and document.

### Handoff Criteria Panel
Below the phase list, shows the current phase's handoff criteria as a checklist. User manually checks items. "Complete Phase" button is disabled until all are checked.

### Progress Bar
Visual indicator showing overall project progress: Phase 3 of 8 = 37.5%.

## Input Area

- Auto-expanding textarea (1 row → max 8 rows)
- Send button (primary color) — disabled when empty or streaming
- Keyboard shortcut: Enter to send, Shift+Enter for newline
- Hint text below: "Enter to send · Shift+Enter for new line"
- During streaming: input is disabled, shows "Generating..." state

## Error Handling in Chat

| Error | User Sees | Actions Available |
|-------|-----------|-------------------|
| API call fails (network) | Error banner: "Connection failed." | [Retry] |
| API returns error (4xx/5xx) | Error banner with specific message | [Retry] |
| Stream stalls (no data for 15s) | Error banner: "Response stalled." | [Retry] [Cancel] |
| Response too short (<500 chars) | Warning: "Response may be incomplete." | [Continue Generation] [Accept Anyway] |
| Max tokens hit | Warning: "Document was cut off." | [Continue Generation] — sends "continue from where you stopped" |

**Retry with continuation:** If partial content was generated (>200 chars), the retry sends the partial output back with instructions to continue — preserving what was already generated.

---

# 7. Document System

## Document Lifecycle

```
AI generates content in chat
        ↓
User clicks [Save as Document] (or auto-detected)
        ↓
Document record created: version 1.0
        ↓
User reviews in document panel
        ↓
User can: [Export .docx] [Export .pdf] [Export .md] [Copy]
        ↓
When phase is COMPLETED, document is locked
        ↓
If REOPENED by change request → new version created (1.1, 1.2)
```

## Document Versioning

| Version | Trigger | Rule |
|---------|---------|------|
| 1.0 | First document generated in a phase | Original |
| 1.1 | Change request updates the document | Increment minor |
| 1.2 | Another change request | Increment minor |
| 2.0 | New iteration (v2.0 of the project) | New major |

All versions are immutable once created. Viewing history shows all versions.

## Export Pipeline

The AI generates content as **markdown**. Export converts to the target format:

### Markdown → DOCX
Backend uses `docx-js` (Node.js) to:
1. Parse the markdown into structured sections
2. Map markdown elements to DOCX elements:
   - `#` → Heading 1, `##` → Heading 2, etc.
   - `**bold**` → Bold TextRun
   - `| table |` → Table with styled cells
   - `- list` → Bulleted paragraph
   - `☐` → Checkbox character
3. Apply professional styling: headers in dark blue, table headers shaded, sign-off blocks formatted
4. Add metadata: document title, date, version, project name

### Markdown → PDF
Backend converts DOCX → PDF via LibreOffice headless:
```bash
soffice --headless --convert-to pdf document.docx
```

### Markdown → MD
Direct download of the raw markdown content.

## In-App Document Rendering

The document panel renders the markdown as React components with styled classes:
- Headers with distinct sizing and color
- Tables with borders, header row shading, and cell padding
- Code blocks with syntax highlighting
- Checklists with styled checkboxes
- Horizontal rules as section dividers
- Blockquotes with left border accent

This rendering matches the exported DOCX styling so the user sees the same document in-app and in the export.

---
# 8. Project Lifecycle — States, Change Requests, Iterations

## Project States

```
DISCOVERY → IN_PROGRESS → DEVELOPMENT → DELIVERED → MAINTENANCE → ARCHIVED
                ↑               ↑            ↓            ↓
           CHANGE_REQ     CHANGE_REQ    ITERATION    BUG_FIX
```

| State | Meaning | Transitions To |
|-------|---------|---------------|
| DISCOVERY | Phase 1 active — first project state | IN_PROGRESS (when Phase 1 completes) |
| IN_PROGRESS | Phases 2-7 active | DEVELOPMENT (when Phase 7 completes) |
| DEVELOPMENT | Phase 8 active (sprints running) | DELIVERED (when all sprints complete) |
| DELIVERED | Project shipped | MAINTENANCE, ARCHIVED |
| MAINTENANCE | Post-delivery — bug reports, small tweaks, new iterations | DELIVERED (deactivate), ARCHIVED |
| ARCHIVED | Read-only. No edits. | None |

## Change Requests

### When Created
- Client asks for something new mid-project
- User realizes something was missed
- External constraint changes (budget, timeline, team)

### Change Request Flow

```
1. User creates CR: description, reason, affected_from_phase
        ↓
2. System calculates impact: which phases need to re-run
        ↓
3. User reviews impact → APPROVE or REJECT
        ↓
4. If APPROVED:
   → All phases from affected_from_phase onward → status REOPENED
   → The affected phase → status ACTIVE
   → Agent re-runs with IS_RERUN = true
   → New document version created (1.0 → 1.1)
   → Original version preserved (never overwritten)
        ↓
5. If REJECTED:
   → CR status = REJECTED, no changes
```

### Cascade Rules

| Change Made At | Phases That Re-Run | Why |
|----------------|-------------------|-----|
| Phase 1 (Discovery) | 1→2→3→4→5→6→7→8 | Everything depends on discovery |
| Phase 2 (Features) | 2→3→4→5→6→7→8 | New features affect all downstream |
| Phase 3 (Scope) | 3→4→5→6→7→8 | Scope change ripples through |
| Phase 4 (Stories) | 4→5→6→7 | New stories need screens and flows |
| Phase 5 (Wireframes) | 5→6→7 | New screens need flow docs |
| Phase 6 (Flow Docs) | 6→7 | New flows may need architecture |
| Phase 7 (Architecture) | 7→8 | Architecture affects sprint plan |
| Phase 8 (Sprints) | 8 only | Re-plan sprints |

### Re-Run Behavior

When a phase re-runs (IS_RERUN = true):
- Agent receives the **original document** + the **change request description**
- Agent produces a **delta update** — modifying only affected sections
- New document version created: v1.0 → v1.1
- Original version preserved in document history
- Project Brain updated to reflect the change

## Iterations (Post-Delivery Features)

After delivery, the client wants a new feature (e.g., "add ratings and reviews"). This is a new **iteration** — a mini-SDLC cycle.

### Iteration Rules
1. Iterations inherit context — the AI reads the parent project's existing documents
2. Iterations can skip phases — if discovery is done, start at Phase 2
3. Each iteration has its own scope and document set
4. Documents are namespaced: Iteration "v2.0: Ratings" has its own Phase 2-8 docs

### Creation Flow
```
1. User clicks "New Iteration" on a DELIVERED/MAINTENANCE project
2. System creates: new iteration record (v2.0) + 8 phase records
3. User selects starting phase (default: Phase 2)
4. Phases before start_phase → auto-COMPLETED (skipped)
5. Start phase → ACTIVE
6. SDLC agents run normally with parent project context
```

---

# 9. Data Model

## Entity Relationship Diagram

```
Users ──────┬── Projects ──── Iterations ──── Phases ──── Documents
            │                                    │
            │                                    ├──── Chats
            │                                    │
            ├── Jobs                             └──── HandoffCriteria (JSON)
            ├── Proposals
            ├── Clients          Projects ──── ChangeRequests
            └── Memory           Projects ──── BugReports
                                 Projects ──── ProjectBrain (JSON field)
```

## Core Tables

### users

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| email | VARCHAR UNIQUE | Login identifier |
| password_hash | VARCHAR | bcrypt hash |
| profile_type | VARCHAR | "individual" or "company" |
| profile | JSONB | { identity, techStack, rateCard, niche, company } |
| api_keys_encrypted | JSONB | { anthropic, openai, google } — AES-256-GCM |
| model_preferences | JSONB | { discovery: "claude-sonnet", architecture: "claude-opus" } |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### projects

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| user_id | UUID FK → users | Owner |
| name | VARCHAR | Project name |
| client_name | VARCHAR NULL | Client's name |
| status | VARCHAR | discovery / in_progress / development / delivered / maintenance / archived |
| project_brain | TEXT NULL | Living knowledge artifact — updated after every phase |
| color | VARCHAR | UI accent color |
| metadata | JSONB | Extra project data |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### iterations

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| project_id | UUID FK → projects | |
| version | VARCHAR | "1.0", "2.0" |
| name | VARCHAR | "Initial", "Ratings & Reviews" |
| status | VARCHAR | planning / in_progress / development / delivered |
| start_phase | INT | Which phase this iteration starts at (default 1) |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### phases

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| iteration_id | UUID FK → iterations | |
| phase_number | INT | 1-8 |
| name | VARCHAR | "Discovery", "Feature Extraction", etc. |
| status | VARCHAR | locked / active / in_review / completed / reopened |
| handoff_criteria | JSONB | { items: [{ text, met, met_at }], all_met: false } |
| completed_at | TIMESTAMP NULL | |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |
| **UNIQUE** | (iteration_id, phase_number) | |

### documents

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| phase_id | UUID FK → phases | |
| name | VARCHAR | "Discovery Summary", "Feature List" |
| content | TEXT | Markdown content |
| version | DECIMAL | 1.0, 1.1, 2.0 |
| change_request_id | UUID FK → change_requests NULL | Which CR triggered this version |
| created_at | TIMESTAMP | |

### chats

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| phase_id | UUID FK → phases | |
| role | VARCHAR | "user" / "assistant" / "system" |
| content | TEXT | Message content |
| model_used | VARCHAR NULL | "claude-sonnet-4", etc. |
| created_at | TIMESTAMP | |

### change_requests

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| project_id | UUID FK → projects | |
| description | TEXT | What changed |
| requested_by | VARCHAR | "client" / "internal" |
| impact_analysis | JSONB | { affected_phases, total_affected, note } |
| affected_from_phase | INT | Earliest phase affected |
| status | VARCHAR | pending / approved / rejected / completed |
| created_at | TIMESTAMP | |
| resolved_at | TIMESTAMP NULL | |

### memory

| Column | Type | Description |
|--------|------|-------------|
| id | UUID PK | |
| user_id | UUID FK → users | |
| category | VARCHAR | "sdlc_lessons" / "proposal_intelligence" / "client_patterns" |
| content | TEXT | Extracted insight |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

---

# 10. API Architecture

## Base Configuration

- **Style:** REST
- **Base URL:** /api/v1
- **Auth:** JWT Bearer token in Authorization header
- **Streaming:** SSE for AI chat responses
- **Error format:** `{ "error": { "code": "ERROR_CODE", "message": "Human-readable" } }`

## Endpoint Registry

### Authentication

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /auth/signup | No | Create account |
| POST | /auth/login | No | Authenticate |
| GET | /auth/me | Yes | Get current user |
| PUT | /auth/profile | Yes | Update profile |
| PUT | /auth/api-keys | Yes | Update API keys (encrypted) |
| GET | /auth/api-keys | Yes | Get masked API keys |
| PUT | /auth/model-preferences | Yes | Update model preferences |

### Projects

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /projects | Yes | List user's projects |
| POST | /projects | Yes | Create project (creates iteration + 8 phases) |
| GET | /projects/:id | Yes | Get project with iterations, phases, documents |
| PATCH | /projects/:id | Yes | Update project (name, client, status) |
| DELETE | /projects/:id | Yes | Delete project (cascades) |

### Phases & Chat

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /projects/:id/phases/:num/chats | Yes | Get phase info + chat history |
| POST | /projects/:id/phases/:num/complete | Yes | Complete phase + unlock next |
| POST | /projects/:id/phases/:num/documents | Yes | Save/version a document |
| GET | /projects/:id/phases/:num/documents | Yes | Get all document versions |
| POST | /projects/:id/phases/:num/handoff | Yes | Update handoff criteria |

### AI Chat

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /ai/chat | Yes | Stream AI response (SSE) |
| GET | /ai/models | Yes | List available models for user |

**POST /ai/chat payload:**
```json
{
  "messages": [{ "role": "user", "content": "..." }],
  "agent": "discovery",
  "phaseId": "uuid",
  "iterationId": "uuid",
  "phaseNumber": 1,
  "model": "claude-sonnet-4" // optional override
}
```

### Change Requests

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /projects/:id/change-requests | Yes | List CRs |
| POST | /projects/:id/change-requests | Yes | Create CR |
| POST | /projects/:id/change-requests/:crId/approve | Yes | Approve + cascade |
| POST | /projects/:id/change-requests/:crId/reject | Yes | Reject |

### Iterations

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /projects/:id/iterations | Yes | Create new iteration |
| GET | /projects/:id/iterations | Yes | List iterations |

### Document Export

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /documents/:id/export/docx | Yes | Export as .docx |
| GET | /documents/:id/export/pdf | Yes | Export as .pdf |
| GET | /documents/:id/export/md | Yes | Export as .md |

---

# 11. Security Architecture

## Authentication & Authorization

| Concern | Implementation |
|---------|---------------|
| Password storage | bcrypt, cost factor 12 |
| Session tokens | JWT (HS256), 24-hour expiry |
| Token invalidation | Server-side session table. Logout deletes session. |
| JWT secret | Required env variable. **App MUST NOT start** if JWT_SECRET is missing or is the default. |
| Authorization | User can only access their own projects. Middleware checks userId on every protected route. |

## Data Encryption

| Data | At Rest | In Transit | Key Management |
|------|---------|------------|---------------|
| User API keys (Anthropic, OpenAI, Google) | AES-256-GCM | HTTPS | Master key in env secrets |
| User passwords | bcrypt hash | HTTPS | N/A (one-way) |
| Chat messages | Plain text in DB | HTTPS | N/A |
| Documents | Plain text in DB | HTTPS | N/A |
| Project Brain | Plain text in DB | HTTPS | N/A |

**API key encryption flow:**
```
User enters key → Frontend sends over HTTPS → Backend encrypts with AES-256-GCM using ENCRYPTION_KEY env var → Stores ciphertext + IV + auth tag in JSONB → On use: decrypts in-memory, passes to LLM API, never logs
```

## Rate Limiting

| Route | Limit | Window |
|-------|-------|--------|
| POST /auth/login | 5 attempts | per 15 min (per IP) |
| POST /auth/signup | 10 | per hour (per IP) |
| POST /ai/chat | 60 | per minute (per user) |
| All other routes | 200 | per minute (per user) |

## Input Validation

- All request bodies validated with Zod schemas
- SQL injection prevented by Prisma ORM (parameterized queries)
- XSS prevented by not rendering raw HTML from user input (markdown only)
- File upload: image-only (JPEG, PNG), max 5MB, validated MIME type

---

# 12. Infrastructure & Deployment

## Environments

| Environment | Backend | Database | Purpose |
|-------------|---------|----------|---------|
| Development | localhost:4000 | Local PostgreSQL | Local dev |
| Staging | staging.flowmind.app | Railway PostgreSQL | QA, demos |
| Production | api.flowmind.app | Railway PostgreSQL (dedicated) | Live users |

## CI/CD Pipeline

```
Developer pushes to feature branch
        ↓
GitHub Actions: lint + type-check + unit tests
        ↓
PR review + merge to develop
        ↓
Auto-deploy to staging
        ↓
Manual QA on staging
        ↓
PR from develop → main
        ↓
Manual approval → deploy to production
```

## Hosting

| Component | Provider | Rationale |
|-----------|----------|-----------|
| Backend (Node.js) | Railway | Simple deployment, auto-scaling, PostgreSQL addon |
| Frontend (Next.js) | Vercel | Native Next.js support, edge CDN, instant deploys |
| Database | Railway PostgreSQL | Managed, auto-backups, same network as backend |
| File storage | Cloudinary | Image upload + CDN + compression. Free tier: 25GB. |
| Push notifications | N/A for web v1 | Add FCM when mobile app launches |

## Monitoring

| Concern | Tool | Configuration |
|---------|------|--------------|
| Error tracking | Sentry | Backend + frontend. Alerts on new errors. |
| Uptime | UptimeRobot | Ping /api/health every 5 min. Alert on 2 failures. |
| Logging | Winston (structured JSON) | Info, warn, error levels. Log AI model used, response time, token count per request. |
| Performance | Sentry Performance | Track API response times, slowest endpoints. |

## Health Endpoint

```
GET /api/health
Response: {
  "status": "ok",
  "version": "1.0.0",
  "database": "connected",
  "timestamp": "2026-03-14T12:00:00Z"
}
```

---

# 13. Freelancing Wing (Phase 2 Product — Design Only)

The Freelancing Wing is a separate product area within FlowMind for managing the business side of freelancing. It is **deferred to Phase 2** of the FlowMind product itself. Documented here for completeness.

## Modules

| Module | Purpose | Priority |
|--------|---------|----------|
| Job Feed | Paste job URLs, get AI fit-score analysis | Phase 2 |
| Proposal Writer | AI-generated proposals with tone hooks | Phase 2 |
| Chat Manager | Client message analysis + reply suggestions | Phase 2 |
| Negotiation | Pushback handling strategies | Phase 2 |
| CRM | Client tracking + relationship management | Phase 2 |
| Portfolio Builder | AI-curated project showcases | Phase 3 |

These modules reuse the same AI infrastructure (Model Router, prompt system, streaming) but with their own prompt files in `/prompts/freelancing/`.

---

# 14. Roadmap & Versioning Strategy

## Version Philosophy

Each version must be **shippable and usable** on its own. No half-built features.

## v1.0 — Core SDLC Engine (Launch)

**Goal:** A user can take a raw idea through all 8 phases and produce a complete documentation set.

### Must-Have Features

| Feature | Description |
|---------|-------------|
| Auth | Email/password signup, login, password reset |
| Project CRUD | Create, view, edit, delete projects |
| Phase navigation | 8 phases with status, locking, unlocking |
| AI chat per phase | Streaming chat with specialized agent per phase |
| Document generation | AI generates document, user saves it |
| Document versioning | Version tracking (1.0, 1.1, etc.) |
| Document export | Export as .docx, .pdf, .md |
| Project Brain | Auto-extraction after every phase |
| Context chaining | All phase docs + brain injected into each agent |
| Handoff criteria | Per-phase checklist, gate before completion |
| BYOK model | Users provide their own API keys |
| Model selection | Choose model per agent |
| Settings | Profile, API keys, model preferences |
| Responsive web UI | Works on desktop browsers |

### Should-Have (v1.0 if time allows)

| Feature | Description |
|---------|-------------|
| Change requests | Create, impact analysis, approve, cascade |
| Onboarding flow | Guided first-project experience |
| Demo project | Pre-loaded example project to explore |
| Dark/light mode | Theme toggle |

### Explicitly Not in v1.0

| Feature | Reason |
|---------|--------|
| Iterations | Requires delivered projects. Phase 2. |
| Freelancing wing | Separate product area. Phase 2. |
| Mobile app | Web-first. Mobile in Phase 2. |
| Team/collaboration | Multi-user requires permissions, sharing, roles. Phase 2. |
| Payment/billing | BYOK in Phase 1. SaaS billing in Phase 2. |
| AI-powered code generation | Out of scope. FlowMind produces docs, not code. |

## v1.1 — Refinement

- Change request system (create, approve, cascade, re-run)
- Iteration support (new feature cycles on delivered projects)
- Quality review pass (two-pass generation for Phase 6, 7)
- Memory system (cross-project learnings)
- Improved prompt caching for cost reduction
- Bug report module (maintenance mode)

## v2.0 — Growth

- Freelancing wing (Job Feed, Proposals, CRM)
- Flutter mobile app
- Team/collaboration features (roles, shared projects)
- SaaS billing (Stripe) — users can choose BYOK or platform-provided AI
- Template projects (pre-built SDLC patterns for common app types)
- Public API for programmatic access

## v3.0 — Intelligence

- Cross-project analytics (which patterns work, which features get deferred most)
- AI-suggested scope based on similar past projects
- Automated change request impact prediction
- Integration with Jira/Linear (export stories directly)
- Integration with Figma (export wireframes as Figma components)

---

# Appendix A: Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| DATABASE_URL | YES | PostgreSQL connection string |
| JWT_SECRET | YES | 64-char random hex. App MUST NOT start with default. |
| ENCRYPTION_KEY | YES | 32-byte hex for AES-256-GCM. API key encryption. |
| FRONTEND_URL | YES | CORS origin (e.g., https://flowmind.app) |
| PORT | NO | Backend port (default 4000) |
| SENTRY_DSN | YES (prod) | Error tracking |
| CLOUDINARY_URL | YES | Image upload |
| NODE_ENV | YES | development / staging / production |

---

# Appendix B: Key Technical Decisions Log

| Decision | Rationale | Alternatives Considered |
|----------|-----------|----------------------|
| Next.js web-first (not Flutter) | SDLC work is desktop. Split-pane needs width. Faster to ship. | Flutter web — possible but Next.js has better SSR, SEO, and streaming support |
| PostgreSQL (not MongoDB) | Relational data: projects→iterations→phases→documents. Versioning is relational. | MongoDB — flexible schema but relationships are central |
| SSE streaming (not WebSockets) | One-directional (server→client) is sufficient for AI responses. Simpler than WS. | WebSocket — overkill for streaming text responses |
| Markdown as AI output (not structured JSON) | AI produces better quality free-form markdown. Backend parses for structure. | JSON — more parseable but AI output quality drops significantly |
| BYOK first (not platform keys) | Eliminates billing, cost risk, and payment infrastructure from v1 | Platform keys + subscription — requires Stripe, usage tracking, cost management |
| Project Brain (not full chat history injection) | Chat history is too long and noisy. Brain is compressed to ~3K tokens with high-signal content. | Full chat history — token-expensive, includes noise, degrades model focus |
| Prompt caching | 60-70% of each API call is static context (system prompt + brain + docs). Caching reduces cost. | No caching — works but 3-5x more expensive per conversation turn |

---

# Appendix C: Open Questions for Stakeholder Review

1. **Pricing model for v2.0** — BYOK only, or platform-provided AI with subscription? What price point?
2. **Target market priority** — Freelancers first, or companies/agencies first? Marketing and onboarding differ.
3. **Domain name** — flowmind.app? flowmind.ai? flowmind.dev?
4. **Self-hosted option** — Should FlowMind be available as a self-hosted open-source product in addition to SaaS?
5. **White-label** — Should agencies be able to white-label FlowMind for their clients?
6. **Regulatory** — Any data residency requirements for storing client project data?

---

**END OF SYSTEM DESIGN DOCUMENT**

**Next Steps:**
1. Stakeholder review of this document
2. Confirm v1.0 feature set
3. Begin Phase 2 — Feature Extraction (running FlowMind through its own SDLC)
4. UI/UX design sprint
5. Development begins
