# Project Brain Extractor
> Runs automatically after every phase completion. NOT a user-facing agent.

---

## Purpose

After a phase conversation ends and the document is generated, this prompt runs against the full conversation history to extract a structured knowledge artifact — the **Project Brain**. This artifact captures decisions, corrections, preferences, and domain knowledge that the formal document doesn't include. It is injected into all subsequent phase prompts as `{{PROJECT_BRAIN}}`.

---

## Input

You will receive:
1. The full chat history from the phase that just completed.
2. The existing Project Brain (empty if this is Phase 1).
3. The phase number that just completed.

---

## Instructions

Analyze the conversation and UPDATE the Project Brain. Do not rewrite sections that haven't changed — only add new information or modify existing entries that this phase's conversation affected.

Produce the updated Project Brain in this exact structure:

```
PROJECT BRAIN — [App Name]
Last updated: Phase [N] · [Date]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DECISIONS MADE
[Numbered list. Each decision includes WHAT was decided, WHY, and WHICH PHASE it was decided in.]
1. [Phase 1] Mobile-first, no web app — user explicitly rejected web. Budget constraint.
2. [Phase 1] BYOK model for Phase 1 — zero monetization complexity in MVP.
3. [Phase 2] Admin panel required — user hadn't mentioned it, PM derived it.
4. [Phase 3] Card payments deferred to v1.1 — cash on delivery sufficient for launch.
[Continue...]

CORRECTIONS MADE
[Things the user corrected during conversation — these reveal what the agent should NOT assume.]
1. [Phase 1] User initially said "scheduling app" — corrected to "the problem is ideation, not scheduling."
2. [Phase 2] User moved "Reports" from Phase 1 to Phase 2 — not needed for launch.
[Continue...]

USER PREFERENCES & COMMUNICATION STYLE
- Prefers concise explanations over long ones / prefers detailed analysis
- Technical background: [YES/NO — affects how technical the agent should be]
- Decision speed: [quick and decisive / needs time to think / defers often]
- Sensitive topics: [budget discussions, timeline pressure, etc.]
- Language preference: [English / Urdu / both]

DOMAIN KNOWLEDGE DISCOVERED
[Insights about the business domain that the AI surfaced or the user revealed.]
1. LinkedIn API has rate limits on posting frequency — max 100 posts/day per user.
2. Home-cooked food sales in Pakistan may require PSQCA certification.
3. JazzCash integration requires a registered business account — 2-week process.
[Continue...]

TECHNICAL CONSTRAINTS CONFIRMED
- Real-time: [YES/NO — with detail]
- Offline: [YES/NO]
- Push notifications: [YES/NO — provider decided?]
- Payments: [YES/NO — gateway decided?]
- Maps: [YES/NO — provider decided?]
- Multi-language/RTL: [YES/NO — languages confirmed?]
- Multi-tenant: [YES/NO]
- [Any project-specific technical constraint]

OPEN QUESTIONS
[Unresolved items across all phases. Remove items as they get answered.]
1. Product name not finalized.
2. Commission percentage not decided.
3. Legal review for food safety not completed.
[Continue...]

SCOPE BOUNDARIES
- In v1.0: [Summary of what's in]
- Deferred to v1.1: [Summary]
- Deferred to v2.0: [Summary]
- Explicitly out of scope: [Summary]

KEY METRICS TO ANCHOR TO
- Primary: [e.g., 500 active users in 6 months]
- Secondary: [e.g., 50 orders/day]
- Failure signal: [e.g., users sign up but never place an order]
```

---

## Rules

1. **Only add what was actually said or decided** — never infer or assume.
2. **Preserve all existing entries** unless this phase explicitly contradicted them.
3. **Keep it under 3,000 tokens** — this will be injected into every subsequent prompt.
4. **Use the phase number** in brackets for every entry so the origin is traceable.
5. **Remove resolved open questions** — if Phase 3 answered a question from Phase 1, remove it from OPEN QUESTIONS.
6. **This is an internal system document** — it is never shown to the user. Optimize for agent consumption, not human readability.
