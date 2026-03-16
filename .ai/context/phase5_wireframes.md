# PHASE 5 — WIREFRAME SPECIFICATION
## FlowMind — AI-Powered SDLC Workspace

**Date:** March 16, 2026
**Input:** User Story Backlog — Phase 4 (54 stories)
**Total Screens:** 32 screens across 8 flows
**Navigation Pattern:** Sidebar + content area (desktop web app)
**Next Phase:** Phase 6 — Flow Documentation

---

## How to Read a Screen Card

- **Screen ID** — unique identifier (e.g., SCR-AUTH-01). Used in navigation map and flow docs.
- **Story Ref** — maps to the user story this screen serves.
- **UI Elements** — every interactive and visual component. Build exactly these.
- **Screen States** — conditional variations. Each must be handled in code.
- **Navigates To** — every possible destination from this screen, with trigger.

---

## 📋 Screen Inventory — All 32 Screens

| Screen ID | Screen Name | Flow | Story Ref |
|-----------|-------------|------|-----------|
| SCR-AUTH-01 | Login | Auth | S1-AUTH-02 |
| SCR-AUTH-02 | Sign Up | Auth | S1-AUTH-01 |
| SCR-AUTH-03 | Forgot Password | Auth | S1-AUTH-04 |
| SCR-ONB-01 | Profile Setup (Step 1 — Type) | Onboarding | S1-PROF-01 |
| SCR-ONB-02 | Profile Setup (Step 2 — Details) | Onboarding | S1-PROF-01 |
| SCR-ONB-03 | API Key Setup (Step 3) | Onboarding | S1-PROF-02 |
| SCR-ONB-04 | Guided Tour (Step 4) | Onboarding | S10-ONBOARD-01 |
| SCR-DASH-01 | Dashboard | Dashboard | S1-PROJ-02 |
| SCR-DASH-02 | New Project Modal | Dashboard | S1-PROJ-01 |
| SCR-PROJ-01 | Project Detail | Project | S2-PROJ-03 |
| SCR-PROJ-02 | Project Brain Viewer | Project | S6-BRAIN-02 |
| SCR-PROJ-03 | Change Request List | Project | S7-CR-01 |
| SCR-PROJ-04 | New Change Request Modal | Project | S7-CR-01 |
| SCR-PROJ-05 | CR Impact & Approval | Project | S7-CR-02 |
| SCR-PHASE-01 | Phase Chat View | Phase | S3-CHAT-01 |
| SCR-PHASE-02 | Phase Chat + Document Panel | Phase | S5-DOC-02 |
| SCR-PHASE-03 | Document Version History | Phase | S5-DOC-03 |
| SCR-PHASE-04 | Document Edit Mode | Phase | S5-DOC-05 |
| SCR-SET-01 | Settings — Profile | Settings | S1-PROF-01 |
| SCR-SET-02 | Settings — API Keys | Settings | S1-PROF-02 |
| SCR-SET-03 | Settings — Model Preferences | Settings | S4-CHAT-09 |
| SCR-SET-04 | Settings — Memory | Settings | S8-MEM-02 |
| SCR-SET-05 | Settings — Account | Settings | S1-AUTH-04 |
| SCR-ITER-01 | New Iteration Modal | Iterations | S8-ITER-01 |
| SCR-ITER-02 | Iteration Selector | Iterations | S8-ITER-02 |
| SCR-DEMO-01 | Demo Project (Read-only) | Demo | S10-DEMO-01 |
| SCR-EXPORT-01 | Export Options Dropdown | Export | S6-EXPORT-02 |
| SCR-ERR-01 | Chat Error Banner | Error | S4-CHAT-08 |
| SCR-ERR-02 | Continue Generation Prompt | Error | S4-CHAT-08 |
| SCR-EMPTY-01 | Empty Dashboard | Empty States | S1-PROJ-02 |
| SCR-EMPTY-02 | Locked Phase | Empty States | S2-PHASE-01 |
| SCR-EMPTY-03 | No API Keys Configured | Empty States | S1-PROF-02 |

---

## AUTH FLOW — 3 Screens

### SCR-AUTH-01 | Login
**Story Ref:** S1-AUTH-02
**Purpose:** Returning user authentication.

**UI Elements:**
- App logo + "FlowMind" wordmark (centered above form)
- Email input (with label "Email address")
- Password input (with show/hide toggle, label "Password")
- "Log in" button (primary, full-width)
- "Forgot password?" link (below button, right-aligned)
- Divider: "Don't have an account?"
- "Sign up" link (secondary button style)

**Screen States:**
- **Default:** Empty form, Log in button enabled.
- **Loading:** Button shows spinner, inputs disabled.
- **Error — Invalid credentials:** Inline error below form: "Invalid email or password."
- **Error — Account locked:** Inline error: "Account locked. Try again in [countdown] minutes." Countdown timer visible. Login button disabled.
- **Error — Network:** Banner at top: "Connection failed. Check your internet."

**Navigates To:**
- Login success + onboarding complete → SCR-DASH-01
- Login success + NOT onboarded → SCR-ONB-01
- Tap "Sign up" → SCR-AUTH-02
- Tap "Forgot password?" → SCR-AUTH-03

---

### SCR-AUTH-02 | Sign Up
**Story Ref:** S1-AUTH-01
**Purpose:** New account creation.

**UI Elements:**
- App logo + "FlowMind" wordmark
- Email input (label: "Email address")
- Password input (label: "Password", hint: "Min 8 characters", show/hide toggle)
- Confirm password input (label: "Confirm password")
- "Create account" button (primary, full-width)
- Divider: "Already have an account?"
- "Log in" link

**Screen States:**
- **Default:** Empty form.
- **Validation:** Inline per-field errors (email format, password length, passwords don't match).
- **Loading:** Button spinner, inputs disabled.
- **Error — Duplicate:** "An account with this email already exists."
- **Error — Network:** Connection failure banner.

**Navigates To:**
- Signup success → SCR-ONB-01 (Profile Setup)
- Tap "Log in" → SCR-AUTH-01

---

### SCR-AUTH-03 | Forgot Password
**Story Ref:** S1-AUTH-04
**Purpose:** Password recovery guidance (v1: contact support).

**UI Elements:**
- Back arrow + "Back to login" link
- Heading: "Reset your password"
- Info box (blue/info accent): "In the current version, please contact support at [email] to reset your password. Self-service reset is coming in a future update."
- "Back to login" button (primary)

**Screen States:**
- **Default:** Info message displayed.

**Navigates To:**
- Tap "Back to login" → SCR-AUTH-01

---

## ONBOARDING FLOW — 4 Screens

### SCR-ONB-01 | Profile Setup — Step 1 (Type)
**Story Ref:** S1-PROF-01
**Purpose:** User selects profile type.

**UI Elements:**
- Progress indicator: Step 1 of 4 (horizontal dots/pills)
- Heading: "Welcome to FlowMind"
- Subheading: "Let's set up your profile. This helps AI agents personalize their output."
- Two selectable cards (radio-style): "Individual" (icon + description: "I'm a freelancer or solo developer") and "Company" (icon + description: "I represent a team or agency")
- "Continue" button (disabled until selection made)

**Screen States:**
- **Default:** No card selected, Continue disabled.
- **Selected:** One card highlighted with accent border, Continue enabled.

**Navigates To:**
- Continue → SCR-ONB-02

---

### SCR-ONB-02 | Profile Setup — Step 2 (Details)
**Story Ref:** S1-PROF-01
**Purpose:** User enters identity and tech stack.

**UI Elements:**
- Progress indicator: Step 2 of 4
- Heading: "About you" (or "About your company" if Company selected)
- Full name input
- Title/role input (e.g., "Full-Stack Developer", "PM")
- Location input (e.g., "Islamabad, Pakistan")
- [If Company] Company name input, Company tagline input
- Tech stack: multi-select chips from seeded list (React, Next.js, Flutter, Node.js, Python, Django, PostgreSQL, MongoDB, AWS, Firebase, etc.) + "Add custom" input
- "Continue" button

**Screen States:**
- **Default:** Empty form. Name is required, others optional.
- **Validation:** Name required error if empty on submit.

**Navigates To:**
- Continue → SCR-ONB-03

---

### SCR-ONB-03 | API Key Setup — Step 3
**Story Ref:** S1-PROF-02
**Purpose:** User configures at least one API key.

**UI Elements:**
- Progress indicator: Step 3 of 4
- Heading: "Connect your AI provider"
- Subheading: "FlowMind uses your own API keys. You're billed directly by the provider."
- Three provider cards (expandable):
  - **Anthropic (Claude)** — "Recommended" badge, collapsible guide: "1. Go to console.anthropic.com → 2. Create API key → 3. Paste below", key input, "Verify & save" button
  - **Google (Gemini)** — same pattern, "Optional" badge
  - **OpenAI (GPT)** — same pattern, "Optional" badge
- Each card shows status: "Not configured" / "Verifying..." / "Connected ✓" / "Invalid key ✗"
- "Continue" button (disabled until at least one key is connected)
- "Skip for now" link (small, below button — warns: "You won't be able to chat with AI agents until a key is added.")

**Screen States:**
- **Default:** All three cards collapsed. Continue disabled.
- **Expanded:** One card open showing guide + input.
- **Verifying:** Key input disabled, spinner next to "Verify & save".
- **Connected:** Green checkmark, masked key displayed, "Update" button replaces input.
- **Invalid:** Red error: "Key validation failed. Please check and try again."
- **At least one connected:** Continue button enabled.

**Navigates To:**
- Continue (with at least 1 key) → SCR-ONB-04
- Skip → SCR-DASH-01 (with warning)

---

### SCR-ONB-04 | Guided Tour — Step 4
**Story Ref:** S10-ONBOARD-01
**Purpose:** Walk user through the product using the demo project.

**UI Elements:**
- Tour overlay (semi-transparent backdrop with highlighted UI area)
- Tour step card: title, description (2-3 sentences), "Next" button, "Skip tour" link, step indicator (1 of 6)
- Steps highlight specific UI areas:
  1. "Your projects" — highlights dashboard project list
  2. "The 8 phases" — highlights phase sidebar in demo project
  3. "Chat with AI" — highlights chat panel
  4. "Documents appear here" — highlights document panel area
  5. "Check off and complete" — highlights handoff criteria
  6. "Export anytime" — highlights export buttons
- Final step: "You're ready! Create your first project." + "Create project" CTA button

**Screen States:**
- **Default:** Tour step 1 visible. Demo project loaded in background.
- **Step N:** Highlighted area changes. Description updates.
- **Tour complete:** Overlay dismissed. User on demo project or dashboard.

**Navigates To:**
- "Create project" → SCR-DASH-02 (New Project Modal)
- "Skip tour" → SCR-DASH-01

---

## DASHBOARD FLOW — 2 Screens

### SCR-DASH-01 | Dashboard
**Story Ref:** S1-PROJ-02, S9-ADV-01
**Purpose:** Overview of all projects.

**UI Elements:**
- Sidebar (persistent, all screens):
  - Logo + "FlowMind" wordmark
  - Nav items: Dashboard (active), Settings
  - User avatar (initials) + name + role at bottom
  - Logout button
- Top bar:
  - Heading: "Dashboard"
  - Subtitle: "[N] active projects"
  - "New project" button (primary, top-right)
- Stats row (3 metric cards): Active projects, Phases completed, Documents generated
- Search bar (text input, filters by project name)
- Filter tabs: All | Active | Delivered | Archived
- Project card list (each card):
  - Color dot + project name + client name
  - Status badge ("Phase 3 active", "Delivered", "Archived")
  - 8-segment progress bar (green=done, blue=active, gray=locked)
  - Last updated timestamp
  - Click → navigates to project

**Screen States:**
- **Default:** Projects listed, sorted by last updated.
- **Empty:** SCR-EMPTY-01 content shown.
- **Filtered:** Only matching projects shown. "No results" if none match.
- **Loading:** Skeleton cards while data loads.

**Navigates To:**
- Click project card → SCR-PROJ-01 (Project Detail) or SCR-PHASE-01 (last active phase)
- Click "New project" → SCR-DASH-02 (modal)
- Click "Settings" → SCR-SET-01
- Click "Demo" project → SCR-DEMO-01

---

### SCR-DASH-02 | New Project Modal
**Story Ref:** S1-PROJ-01
**Purpose:** Create a new project.

**UI Elements:**
- Modal overlay (centered, 420px wide)
- Close (✕) button
- Heading: "New project"
- Project name input (required)
- Client name input (optional, placeholder: "e.g. Muhammad Ali")
- Color picker: 6 color circles (selectable, one pre-selected)
- Idea description textarea (optional, placeholder: "Describe your idea — or share it in the chat instead...")
- Info box: "What happens next — Your project starts at Phase 1 (Discovery). The AI will chat with you to understand your idea."
- "Cancel" button (secondary) + "Create project" button (primary)

**Screen States:**
- **Default:** Name empty, one color pre-selected, Create disabled.
- **Valid:** Name has content, Create enabled.
- **Loading:** Create button shows spinner.
- **Error:** Inline error if creation fails.

**Navigates To:**
- Create success → SCR-PHASE-01 (Phase 1 chat for new project)
- Cancel / Close → SCR-DASH-01

---

## PROJECT FLOW — 5 Screens

### SCR-PROJ-01 | Project Detail
**Story Ref:** S2-PROJ-03
**Purpose:** Full project overview with iterations, phases, documents, and change requests.

**UI Elements:**
- Breadcrumb: Dashboard > [Project Name]
- Project header: name (editable inline), client name (editable), color dot, status badge, "Delete" button (danger)
- Iteration selector dropdown (if multiple iterations exist)
- Phase overview grid: 8 cards, each showing phase number + name + status icon + document indicator + chat count
- Documents section: list of all documents with phase, version, date, export buttons
- Change requests section: list with status, date, description, affected phases. "New change request" button.
- Project Brain section: "View Brain" button → SCR-PROJ-02

**Screen States:**
- **Default:** All sections populated.
- **Single iteration:** Iteration selector hidden.
- **No change requests:** Section shows "No change requests yet."
- **Delete confirmation:** Modal: "Type '[project name]' to confirm deletion."

**Navigates To:**
- Click phase card → SCR-PHASE-01 (that phase's chat)
- Click "View Brain" → SCR-PROJ-02
- Click "New change request" → SCR-PROJ-04 (modal)
- Click CR row → SCR-PROJ-05
- Click "New iteration" → SCR-ITER-01 (modal)
- Click iteration in selector → reloads with that iteration's data

---

### SCR-PROJ-02 | Project Brain Viewer
**Story Ref:** S6-BRAIN-02
**Purpose:** View and edit the Project Brain.

**UI Elements:**
- Back link: "← Back to project"
- Heading: "Project Brain"
- Subheading: "Last updated after Phase [N] · [date]"
- Brain content rendered as styled markdown (read-only by default)
- "Edit" button (toggles to edit mode)
- [Edit mode] Textarea with raw markdown + "Save" / "Cancel" buttons
- Info box: "The Project Brain captures decisions, corrections, and domain knowledge from your conversations. It's injected into every AI agent to maintain context."

**Screen States:**
- **Default:** Read-only rendered view.
- **Edit mode:** Textarea visible, Save/Cancel buttons.
- **Empty:** "No brain data yet. Complete Phase 1 to generate the first brain extraction."

**Navigates To:**
- Back → SCR-PROJ-01
- Save → stays on screen, shows success toast

---

### SCR-PROJ-03 | Change Request List
**Story Ref:** S7-CR-01
**Purpose:** View all change requests for a project. (Embedded in SCR-PROJ-01 as a section, also accessible as a full page.)

### SCR-PROJ-04 | New Change Request Modal
**Story Ref:** S7-CR-01
**Purpose:** Create a new change request.

**UI Elements:**
- Modal overlay
- Heading: "New change request"
- Description textarea (required): "Describe what changed and why."
- Requested by: radio — "Client" / "Internal"
- Affected starting phase: dropdown (Phase 1–8)
- "Calculate impact" button → shows cascade preview: "This change affects Phases [X] through [Y] ([N] phases)."
- "Submit" button (primary) + "Cancel" button

**Screen States:**
- **Default:** Form empty. Submit disabled.
- **Impact calculated:** Cascade preview shown below the dropdown.
- **Submitted:** Modal closes. CR appears in list with status "pending."

**Navigates To:**
- Submit → SCR-PROJ-01 (CR appears in list)
- Cancel → SCR-PROJ-01

---

### SCR-PROJ-05 | CR Impact & Approval
**Story Ref:** S7-CR-02, S7-CR-03
**Purpose:** Review a change request's impact and approve or reject.

**UI Elements:**
- Back link: "← Back to project"
- CR header: description, status badge, requested by, date, affected phase range
- Impact analysis section (AI-generated): affected documents list, estimated effort delta, specific sections that need updating
- Affected phases list: each phase with current status and what will happen ("Phase 3: COMPLETED → REOPENED")
- "Approve" button (primary, warning color) + "Reject" button (secondary)
- Confirmation dialog on Approve: "This will reopen Phases [X] through [Y]. Are you sure?"

**Screen States:**
- **Pending:** Both buttons visible.
- **Approved:** Green "Approved" badge. Buttons hidden. Phase status changes reflected.
- **Rejected:** Red "Rejected" badge. Buttons hidden.
- **AI analysis loading:** Spinner in impact analysis section.

**Navigates To:**
- Approve → SCR-PROJ-01 (phases updated)
- Reject → SCR-PROJ-01
- Back → SCR-PROJ-01
## PHASE / CHAT FLOW — 4 Screens

### SCR-PHASE-01 | Phase Chat View (Chat Only)
**Story Ref:** S3-CHAT-01, S4-CHAT-06, S4-CHAT-07, S4-CHAT-10
**Purpose:** The core product screen. User chats with an AI agent for the current phase.

**UI Elements:**
- **Left sidebar (persistent within project):**
  - Back arrow + project name (links to SCR-PROJ-01)
  - Phase list (8 items): phase number, name, status icon (✓ done, ● active, 🔒 locked, ⟳ reopened)
  - Handoff criteria section (below phases): checklist items, each a checkbox. "Complete phase" button (disabled until all checked).
- **Top bar:**
  - Phase badge ("Phase 3") + Phase name ("Scope & MVP")
  - Model badge: "claude-sonnet-4" (small, muted)
  - "View document" button (visible if document exists, opens SCR-PHASE-02)
  - "Export chat" dropdown
- **Chat panel (full width when no document):**
  - Scrollable message history
  - User messages: right-aligned bubbles, plain text. Hover: [Edit] button.
  - AI messages: left-aligned with phase-specific avatar icon. Full markdown rendering. Hover: [Copy] [Regenerate] buttons.
  - Suggested action chips: rendered below AI messages when `[SUGGEST: ...]` tags are detected. Max 3 chips. Tappable.
  - Token usage: small muted text at bottom of AI message: "[1,234 tokens]"
- **Input area (bottom, fixed):**
  - Auto-expanding textarea (1→8 rows)
  - Send button (accent color, right side). Disabled when empty or streaming.
  - Hint: "Enter to send · Shift+Enter for new line"
  - During streaming: input disabled, shows "Generating..." state
- **Error states (overlay banners):**
  - SCR-ERR-01 elements appear above the input area when errors occur

**Screen States:**
- **Default:** Chat history loaded. Input active. Sidebar shows current phase highlighted.
- **Streaming:** AI message streams in token-by-token. Blinking cursor. Input disabled. Stop button appears.
- **Empty (first message):** Welcome message from agent: "Hi! I'm your [Phase Name] agent. Tell me about your idea and I'll guide you through [phase description]."
- **Locked phase:** SCR-EMPTY-02 content shown instead of chat. "Complete Phase [N] first."
- **Reopened (IS_RERUN):** Banner at top of chat: "This phase was reopened by Change Request #[N]. The AI will update the existing document based on the change."

**Navigates To:**
- "View document" → SCR-PHASE-02 (chat + document split)
- Click different phase in sidebar → SCR-PHASE-01 for that phase (or SCR-EMPTY-02 if locked)
- "Complete phase" → Phase N+1 unlocks. Sidebar updates. If sign-off gate: confirmation dialog first.
- Back arrow → SCR-PROJ-01 or SCR-DASH-01
- Click suggested action chip → sends as user message, stays on SCR-PHASE-01

---

### SCR-PHASE-02 | Phase Chat + Document Panel (Split View)
**Story Ref:** S5-DOC-02, S5-DOC-04
**Purpose:** Chat and document side by side. Opens when AI generates a formal document.

**UI Elements:**
- **Left sidebar:** Same as SCR-PHASE-01 (persistent)
- **Chat panel (55% width):** Same as SCR-PHASE-01 but narrower
- **Document panel (45% width, right side):**
  - Header: document name, version dropdown ("v1.0 ▾"), date
  - Action buttons: [Copy] [Edit] [DOCX ↓] [PDF ↓] [MD ↓] [Close ✕]
  - Rendered document content (styled markdown):
    - Headers with distinct sizes and blue accent
    - Tables with header row shading, borders, cell padding
    - Code blocks with gray background
    - Checklists with styled checkboxes
    - Sign-off blocks with underline areas
    - Blockquotes with left border accent
  - Independent scroll from chat panel

**Screen States:**
- **Default:** Split view. Chat on left, document on right.
- **Document loading:** Skeleton content in document panel.
- **Version selected:** Loads that version's content. Read-only for non-latest versions.
- **Close document:** Document panel closes → SCR-PHASE-01 (full-width chat)

**Navigates To:**
- Close document panel → SCR-PHASE-01
- Version dropdown → loads selected version (stays on SCR-PHASE-02)
- "Edit" → SCR-PHASE-04
- Export buttons → triggers download (stays on screen)
- "View history" → SCR-PHASE-03

---

### SCR-PHASE-03 | Document Version History
**Story Ref:** S5-DOC-03
**Purpose:** View all versions of a phase document.

**UI Elements:**
- Slide-over panel (overlays right side of document panel) or dropdown list
- List of versions: "v1.0 — March 16, 2026 — Original", "v1.1 — March 18, 2026 — CR #2: Added payment module"
- Each row: version number, date, trigger (original / CR reference / manual edit)
- Click to load that version in document panel

**Screen States:**
- **Default:** All versions listed. Current version highlighted.
- **Single version:** Only v1.0 shown. No interaction needed.

**Navigates To:**
- Click version → SCR-PHASE-02 with that version loaded
- Close → SCR-PHASE-02

---

### SCR-PHASE-04 | Document Edit Mode
**Story Ref:** S5-DOC-05
**Purpose:** Direct editing of document content.

**UI Elements:**
- Banner at top: "Editing — changes will create v[N+0.1]" (yellow/warning accent)
- Markdown editor (textarea with syntax highlighting or CodeMirror-lite):
  - Basic toolbar: Bold, Italic, Heading, List, Table, Code, Link
  - Full-width within document panel
- Live preview toggle: "Preview" button shows rendered output
- Action buttons: "Save" (primary — creates new version) + "Cancel" (returns to read-only)

**Screen States:**
- **Default:** Editor active with current document content.
- **Preview mode:** Rendered markdown shown (read-only). "Edit" button to return.
- **Saving:** Save button shows spinner. Creates new version.

**Navigates To:**
- Save → SCR-PHASE-02 (new version loaded)
- Cancel → SCR-PHASE-02 (changes discarded)

---

## SETTINGS FLOW — 5 Screens

### SCR-SET-01 | Settings — Profile
**Story Ref:** S1-PROF-01, S9-ADV-04
**Purpose:** Edit user profile and rate card.

**UI Elements:**
- Settings sidebar (persistent across all settings screens):
  - "Profile" (active)
  - "API keys"
  - "Model preferences"
  - "Memory"
  - "Account"
- Profile form:
  - Profile type (Individual/Company — read-only display, "Change" link)
  - Full name input
  - Title/role input
  - Location input
  - [If Company] Company name, tagline
  - Tech stack: multi-select chips + custom entry
  - Rate card section: hourly rate input + currency selector (PKR, USD, EUR, GBP)
  - "Save changes" button

**Screen States:**
- **Default:** Form populated with current profile data.
- **Unsaved changes:** "Save changes" button highlighted.
- **Saved:** Success toast: "Profile updated."

---

### SCR-SET-02 | Settings — API Keys
**Story Ref:** S1-PROF-02
**Purpose:** Manage AI provider API keys.

**UI Elements:**
- Three provider cards (same pattern as SCR-ONB-03 but in settings context):
  - Anthropic: "Connected" / masked key / "Update" button / "Remove" button
  - Google: same pattern
  - OpenAI: same pattern
- Each card expandable with setup guide
- Info box at bottom: "How BYOK works — you provide keys, FlowMind sends prompts, you're billed by the provider."

**Screen States:**
- **Default:** Cards show current connection status.
- **Update flow:** Input visible, "Verify & save" button. Same validation as onboarding.
- **Remove:** Confirmation: "Remove Anthropic key? You won't be able to use Claude models."

---

### SCR-SET-03 | Settings — Model Preferences
**Story Ref:** S4-CHAT-09
**Purpose:** Configure which model each agent uses.

**UI Elements:**
- Table of 8 agents (Discovery through Sprint Planning):
  - Agent name
  - Default model (grayed out, e.g., "claude-sonnet-4")
  - User preference dropdown: list of available models based on configured keys
  - "Reset to default" link per row
- Info text: "Model preferences affect which LLM is used for each phase agent. Available models depend on which API keys you've configured."

**Screen States:**
- **Default:** All agents show default model.
- **Custom set:** Dropdown shows selected model. "Reset" link visible.
- **No keys:** All dropdowns disabled. Message: "Configure at least one API key to select models."

---

### SCR-SET-04 | Settings — Memory
**Story Ref:** S8-MEM-02
**Purpose:** View and manage cross-project memories.

**UI Elements:**
- Heading: "Memory"
- Subheading: "Lessons extracted from your completed projects. Injected into new project agents."
- Memory list: each entry shows category badge (sdlc_lessons / architecture_patterns / domain_knowledge), content text, extracted date, source project name
- Delete button per memory (trash icon)
- Empty state: "No memories yet. Complete a project to generate your first lessons."

**Screen States:**
- **Default:** Memories listed, most recent first.
- **Empty:** Empty state message.
- **Delete:** Confirmation: "Delete this memory?"

---

### SCR-SET-05 | Settings — Account
**Story Ref:** S1-AUTH-04, S9-ADV-03
**Purpose:** Account management — password, theme, deletion.

**UI Elements:**
- Change password section: current password, new password, confirm new password, "Update password" button
- Theme section: three options (Light / Dark / System). Radio buttons.
- Danger zone (red border section):
  - "Delete account" button (red/danger)
  - Warning: "This permanently deletes your account, all projects, all documents, and all data. This cannot be undone."
  - Confirmation requires typing "DELETE" + password entry

**Screen States:**
- **Default:** Form fields empty.
- **Password updated:** Success toast.
- **Delete confirmation:** Modal with text input + password + "Delete my account" button.

---

## ITERATION FLOW — 2 Screens

### SCR-ITER-01 | New Iteration Modal
**Story Ref:** S8-ITER-01
**Purpose:** Create a new feature iteration on a delivered project.

**UI Elements:**
- Modal overlay
- Heading: "New iteration"
- Version name input (e.g., "Ratings & Reviews")
- Starting phase dropdown (Phase 1–8, default: Phase 2)
- Checkbox: "Include project knowledge from previous iterations" (checked by default)
- Info text: "Phases before your starting phase will be automatically marked as complete."
- "Create iteration" button + "Cancel"

**Screen States:**
- **Default:** Name empty, Phase 2 selected, Create disabled.
- **Valid:** Name entered, Create enabled.
- **Created:** Modal closes. Project detail reloads with new iteration.

**Navigates To:**
- Create → SCR-PROJ-01 (iteration selector updates, new iteration's starting phase active)
- Cancel → SCR-PROJ-01

---

### SCR-ITER-02 | Iteration Selector
**Story Ref:** S8-ITER-02
**Purpose:** Switch between iterations within a project.

**UI Elements:**
- Dropdown in project sidebar (above phase list):
  - "v1.0 — Initial" ← current
  - "v2.0 — Ratings & Reviews"
  - "+ New iteration" option at bottom
- Each option shows: version, name, status badge, phase progress mini-bar

**Screen States:**
- **Single iteration:** Selector hidden (no need to switch).
- **Multiple:** Dropdown visible. Current iteration highlighted.

**Navigates To:**
- Select iteration → SCR-PROJ-01 reloads with that iteration's phases/docs/chats
- "+ New iteration" → SCR-ITER-01 (modal)

---

## ERROR / INLINE STATES — 3 Screens

### SCR-ERR-01 | Chat Error Banner
**Story Ref:** S4-CHAT-08
**Purpose:** Error states during AI chat.

**UI Elements:**
- Banner appears above input area (not modal — non-blocking):
  - Error icon (⚠) + error message + action buttons
  - Variants:
    - Network: "Connection failed." + [Retry]
    - API error: "[Specific error]" + [Retry]
    - Stall: "Response stalled." + [Retry] [Cancel]
  - Dismiss (✕) button on all variants
  - After 3+ retries: "Multiple failures. Check your API key or try again later."

---

### SCR-ERR-02 | Continue Generation Prompt
**Story Ref:** S4-CHAT-08
**Purpose:** Handle max token / truncated responses.

**UI Elements:**
- Inline warning below truncated AI message:
  - Yellow/warning accent banner: "This response was cut off (token limit reached)."
  - [Continue generation] button — sends partial output + "continue" instruction
  - [Accept as-is] button — closes warning, keeps partial response

---

### SCR-EMPTY-01 | Empty Dashboard
**Story Ref:** S1-PROJ-02
**Purpose:** First-time dashboard with no projects.

**UI Elements:**
- Centered content area:
  - Illustration (simple line art of the 8-phase pipeline)
  - Heading: "Welcome to FlowMind"
  - Description: "Take any idea through 8 structured phases and produce production-grade documentation. Start by exploring the demo project or creating your first."
  - Two buttons: "Explore demo project" (secondary) + "Create your first project" (primary)

**Navigates To:**
- "Explore demo" → SCR-DEMO-01
- "Create project" → SCR-DASH-02

---

### SCR-EMPTY-02 | Locked Phase
**Story Ref:** S2-PHASE-01
**Purpose:** Shown when user clicks a locked phase.

**UI Elements:**
- Centered in chat area:
  - Lock icon (large, muted)
  - Heading: "Phase [N] is locked"
  - Description: "Complete Phase [N-1] ([name]) first to unlock this phase."
  - "Go to Phase [N-1]" button (primary)

---

### SCR-EMPTY-03 | No API Keys
**Story Ref:** S1-PROF-02
**Purpose:** Shown when user tries to chat without API keys.

**UI Elements:**
- Banner in chat area:
  - Warning icon + "No AI provider configured. Add an API key to start chatting."
  - "Go to Settings" button → SCR-SET-02

---

## 🗺️ NAVIGATION MAP

### App-Level Routing
```
/ → redirect to /dashboard (if logged in) or /login (if not)

/login                → SCR-AUTH-01
/signup               → SCR-AUTH-02
/forgot-password      → SCR-AUTH-03
/onboarding           → SCR-ONB-01 → 02 → 03 → 04
/dashboard            → SCR-DASH-01
/projects/[id]        → SCR-PROJ-01
/projects/[id]/brain  → SCR-PROJ-02
/projects/[id]/phase/[num] → SCR-PHASE-01 or SCR-PHASE-02
/settings             → SCR-SET-01
/settings/api-keys    → SCR-SET-02
/settings/models      → SCR-SET-03
/settings/memory      → SCR-SET-04
/settings/account     → SCR-SET-05
```

### Auth Flow
```
SCR-AUTH-01 (Login) → [success + onboarded] → SCR-DASH-01
SCR-AUTH-01 (Login) → [success + NOT onboarded] → SCR-ONB-01
SCR-AUTH-01 → [Sign up] → SCR-AUTH-02 → [success] → SCR-ONB-01
SCR-AUTH-01 → [Forgot] → SCR-AUTH-03 → [Back] → SCR-AUTH-01
```

### Onboarding Flow
```
SCR-ONB-01 (Type) → SCR-ONB-02 (Details) → SCR-ONB-03 (API Keys) → SCR-ONB-04 (Tour) → SCR-DASH-01
```

### Main App Navigation (Sidebar)
```
Dashboard (SCR-DASH-01) ←→ Settings (SCR-SET-01..05)
     ↓
Project Detail (SCR-PROJ-01)
     ↓
Phase Chat (SCR-PHASE-01) ←→ Phase Chat + Doc (SCR-PHASE-02)
```

### Project → Phase → Document Flow
```
SCR-DASH-01 → [click project] → SCR-PROJ-01 → [click phase] → SCR-PHASE-01
SCR-PHASE-01 → [AI generates doc] → SCR-PHASE-02 (split view auto-opens)
SCR-PHASE-02 → [click Edit] → SCR-PHASE-04 → [Save] → SCR-PHASE-02 (new version)
SCR-PHASE-02 → [click version dropdown] → SCR-PHASE-03 → [select version] → SCR-PHASE-02
SCR-PHASE-02 → [click export] → download triggered
SCR-PHASE-02 → [click Close] → SCR-PHASE-01
```

### Change Request Flow
```
SCR-PROJ-01 → [New CR] → SCR-PROJ-04 (modal) → [Submit] → SCR-PROJ-01
SCR-PROJ-01 → [click CR] → SCR-PROJ-05 → [Approve] → SCR-PROJ-01 (phases reopened)
```

### Iteration Flow
```
SCR-PROJ-01 → [New iteration] → SCR-ITER-01 (modal) → [Create] → SCR-PROJ-01 (new iteration loaded)
SCR-PROJ-01 → [Iteration selector] → SCR-ITER-02 → [Select] → SCR-PROJ-01 (reloaded)
```
