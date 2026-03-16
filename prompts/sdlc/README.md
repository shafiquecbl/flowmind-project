# FlowMind SDLC Prompts — Refined for API Use

## What Changed and Why

### Problem: Context Starvation
The original prompts only injected `{{PREV_PHASE_OUTPUT}}` — the document from the immediately previous phase. In claude.ai, the full conversation history gave the model accumulated context. Via API, each phase is a separate call chain, so Phase 6 (Flow Docs) only saw Phase 5 (Wireframes) — missing Discovery decisions, Feature IDs, Scope rationale, and Story acceptance criteria.

### Solution: Three-Layer Context Injection
Every prompt now receives:

1. **{{PROJECT_BRAIN}}** — A living knowledge artifact updated after every phase. Captures decisions, corrections, user preferences, domain knowledge, technical flags, and open questions. Compressed to ~2,000-3,000 tokens. This is what replaces the "conversational nuance" that claude.ai had.

2. **{{ALL_PHASE_DOCS}}** — All completed phase documents concatenated. Phase 6 gets Discovery + Features + Scope + Stories + Wireframes. Token-heavy but within 200K context limits.

3. **{{PREV_PHASE_OUTPUT}}** — Still the primary input from the immediately previous phase. Kept for backward compatibility and emphasis.

### Problem: Shallow Output via API
Templates said "[2-3 sentence summary]" and the model produced exactly that. In claude.ai, the long conversation naturally pushed depth.

### Solution: Explicit Depth Instructions
Every document template now specifies minimum depth: "2-3 rich paragraphs", "at least 5-6 specific risks", "detailed persona analysis". Output quality instructions are explicit rather than implied.

### Problem: No Cross-Phase Traceability
Capability IDs, Screen IDs, Story IDs, and API endpoints are generated as prose. The backend can't reliably parse them for cross-referencing.

### Solution: Structured Data Markers
Each prompt's output template includes consistent formatting that the backend can regex-parse: `MOD-01`, `01-01`, `SCR-AUTH-01`, `S1-AUTH-01`, `FLOW-001`, etc. These are enforced in the template structure.

---

## New Files

| File | Purpose |
|------|---------|
| `00-project-brain.md` | Extraction prompt — runs after every phase to update the Project Brain |
| `01-discovery.md` | Refined — fixed topic count, expanded template, added risks section |
| `02-features.md` | Refined — added Phase column, PM-derived flags, summary table |
| `03-scope.md` | Refined — minor improvements, explicit success metric anchoring |
| `04-user-stories.md` | Major expansion — sprint goals, demo descriptions, summary table |
| `05-wireframes.md` | Refined — added navigation map, screen inventory index |
| `06-flow-docs.md` | Refined — added DB records, prompt engineering template section |
| `07-architecture.md` | Refined — cumulative context, cron safety emphasis |
| `08-sprints.md` | Refined — milestone alignment, velocity tracking |

## Template Variables (Backend Must Resolve)

| Variable | Source | Description |
|----------|--------|-------------|
| `{{PROFILE}}` | User profile JSON | Developer name, stack, location |
| `{{DEVELOPER_NAME}}` | User profile | Display name |
| `{{CLIENT_NAME}}` | Project record | Client name |
| `{{PROJECT_BRAIN}}` | Brain extraction after each phase | Cumulative knowledge artifact |
| `{{ALL_PHASE_DOCS}}` | All completed phase documents | Concatenated, labeled by phase |
| `{{PREV_PHASE_OUTPUT}}` | Latest doc from phase N-1 | Direct input for this phase |
| `{{IS_RERUN}}` | Change request state | "true" if re-running after a CR |
| `{{CHANGE_REQUEST}}` | CR record | Description of the change |
| `{{RERUN_REASON}}` | CR record | Why this phase is re-running |
| `{{MEMORY}}` | Memory table | Relevant past lessons |
