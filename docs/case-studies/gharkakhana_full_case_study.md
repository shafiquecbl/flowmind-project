# FlowMind — Full SDLC Case Study
## GharKa Khana — Neighborhood Meal Sharing Platform

**Model:** Claude Sonnet 4 (simulated locally — same model, same prompts)
**Prompts Used:** Refined prompts from `/refined-prompts/sdlc/`
**Date:** March 14, 2026

> This document demonstrates all 8 phases of the FlowMind SDLC pipeline running end-to-end on a single idea. Each phase shows the abbreviated conversation followed by the generated document.

---

# PHASE 1 — DISCOVERY SUMMARY
## GharKa Khana (working title)

**Date:** March 14, 2026
**Client:** Unnamed Client — Business Background, Islamabad
**Developer:** Ahmad Raza — Freelancer, Islamabad
**Status:** COMPLETE — Awaiting Client Confirmation

---

## 1. App Concept

GharKa Khana is a hyper-local mobile platform where home cooks in residential neighborhoods can share excess home-cooked food with nearby neighbors. When a household cooks more than they need — whether it's biryani after a family gathering, extra parathas from breakfast, or surplus nihari from a weekend cook — they post it on the app with a photo, description, ingredient list, portion count, and either a price or a "free" label.

Neighbors within a configurable radius (1–2 km) see available meals on a map-based feed, claim a portion, and pick it up directly from the cook's location. The platform is not a restaurant, a delivery service, or a catering marketplace — it is a peer-to-peer food sharing platform that digitizes something already happening informally in South Asian communities: sharing food with your neighbors.

The core problem is twofold: **food waste** (large-quantity cooking is culturally ingrained in Pakistani households, and excess routinely gets thrown away or given to domestic staff) and **meal access** (working professionals and busy families want home-cooked food but don't have time to cook and find restaurant delivery expensive and unhealthy by comparison). GharKa Khana bridges these two unmet needs through a simple, location-aware mobile experience.

---

## 2. Target Users

**Cook (Poster):** Families in residential areas of Pakistani cities, particularly those who cook in large quantities for cultural or practical reasons. This includes households preparing for gatherings (dawats), families with a tradition of bulk cooking, or simply cooks who made too much on a given day. They currently waste excess food, give it to domestic staff, or occasionally share with immediate neighbors by hand. They would prefer to share it more broadly and potentially earn a small amount. Demographics: primarily women aged 25–55 who manage household cooking, comfortable with smartphones but not necessarily tech-savvy.

**Buyer (Claimer):** Neighboring residents who want home-cooked food. Two sub-segments emerge: (a) families who enjoy variety and would love to try a neighbor's specialty — the "I wish I could have Aunty's biryani" factor, and (b) working professionals living alone or in small households who don't cook regularly, find restaurant delivery expensive at PKR 500–1,500 per meal, and prefer home food for health and taste reasons. Demographics: ages 20–45, urban professionals, students in hostels near residential areas.

**Phase 1 Focus:** Individual households in 2–3 residential neighborhoods in Islamabad (e.g., F-sectors, G-sectors). Team/commercial accounts (home-based food businesses, caterers) are explicitly deferred to Phase 2 to keep the scope manageable and the product focused on genuine surplus sharing rather than commercial selling.

---

## 3. Business Model

**Dual-mode marketplace with commission revenue:**

- **Paid meals:** The cook sets a price per portion (expected range: PKR 100–500). The platform takes a commission on each paid transaction. Commission percentage not yet finalized — industry standard for food marketplaces is 10–20%. Recommendation: start at 10% to encourage early adoption, increase to 15% after supply-side growth is healthy.
- **Free meals:** The cook marks the food as free. No transaction, no commission. This serves the food waste reduction mission and drives user engagement and community goodwill. Free listings also increase supply diversity and attract price-sensitive buyers who may later convert to paid transactions.
- **Phase 1 monetization:** Commission on paid meals only. Cash on pickup is the primary payment method to reduce friction. No subscription fees, no premium tiers, no delivery fees.
- **Phase 2 candidates:** Digital payment integration (JazzCash/Easypaisa), delivery fee (when rider network is introduced), promoted listings for frequent cooks, "GharKa Premium" subscription for unlimited claims or priority access.
- **Payment processing:** Phase 1 is cash-on-pickup. Phase 2 requires a Pakistan-compatible payment gateway. JazzCash (50M+ users) and Easypaisa (30M+ users) are the most widely used mobile wallets. Stripe is available in Pakistan but less common for consumer transactions. Cash-on-pickup eliminates payment integration complexity from v1 entirely.

---

## 4. Platform

- **Decision:** iOS + Android mobile app. No web application in Phase 1.
- **Rationale:** The product is inherently mobile — cooks post from their kitchen using their phone camera, buyers browse nearby food on the go using GPS. A web app adds development cost without clear demand.
- **Recommended approach:** Cross-platform framework (Flutter or React Native) to ship both platforms from a single codebase. Native development for two platforms would exceed the budget.

---

## 5. Competitors & Differentiator

- **Too Good To Go:** Restaurant and bakery surplus at discount prices. Active in Europe and North America. Not available in Pakistan. Commercial food only — no home-cooked meals. Requires POS integration with food businesses.
- **OLIO:** Free food sharing platform based in the UK. Supports both commercial and household food. Minimal presence in Pakistan. No payment functionality — everything is free. Not focused on home-cooked meals specifically.
- **Foodpanda / Cheetay:** Restaurant delivery platforms active in Pakistan. They serve commercial restaurants, not home cooks. Average order PKR 500–1,500. Not community-oriented. High delivery fees.
- **Informal WhatsApp groups:** Some neighborhoods have WhatsApp groups where people occasionally share food. No structure, no discovery, no payments, no map-based browsing, no ratings, no photo galleries. Works only for people already in the group.

**Positioning Statement:** "The only platform where your neighbor's homemade biryani is one tap away — GharKa Khana turns every kitchen into a neighborhood restaurant."

---

## 6. Existing Assets

None. Starting completely from scratch. No backend, no design, no prototype, no brand, no domain, no existing users, no data. The client brings domain knowledge, the product vision, and community access in Islamabad neighborhoods for initial user acquisition.

---

## 7. Budget

- **Stated range:** $10,000 – $15,000 USD
- **Assessment:** For a two-platform mobile app with maps, user verification, push notifications, image upload, ratings system, RTL/Urdu support, and a backend — $10K is tight for a polished MVP. $15K is realistic if scope is disciplined. Cash-on-pickup (no payment gateway in v1) saves $2–3K in integration complexity.
- **Recommendation:** Target $12–15K total. Allocation: $8–10K development, $1–2K UI/UX design, $1–2K infrastructure (hosting, maps API, push notifications, cloud storage) for first 6 months.

---

## 8. Timeline

- **Target:** 3–4 months from development start
- **Hard deadlines:** None. No investor demo or event tied to launch.
- **Assessment:** 3 months is achievable for a disciplined MVP with a 2-person team. 4 months is more realistic including QA, App Store/Play Store submission, and scope adjustments. Recommend planning for 14–16 weeks.

---

## 9. Success Metrics (6 Months Post-Launch)

- **Primary target:** 500–1,000 active users across 2–3 neighborhoods in Islamabad
- **Active definition:** User has either posted food or claimed food at least once in the last 30 days
- **Secondary targets:** 50 meals shared per day. Cook-to-buyer ratio of at least 1:5 (minimum 100 active cooks for 500 buyers).
- **Revenue:** Not a priority in Phase 1. Concept validation first.
- **Failure signal:** Users sign up but never post or claim a meal — indicating onboarding friction, insufficient supply, or trust concerns.

---

## 10. Team Structure

- **Client:** Business and product owner. Non-technical. Handles go-to-market, community building, and neighborhood-level user acquisition.
- **Development:** To be hired. Need a full-stack developer or small team experienced with cross-platform mobile development + backend.
- **Design:** Not on the team. Recommend including UI/UX design in the development agency scope or hiring a freelance designer for the initial design sprint.
- **Roles needed:** Mobile developer, backend developer (or full-stack), UI/UX designer.

---

## 11. Technical Flags

| Requirement | Status | Impact |
|------------|--------|--------|
| Real-time (WebSockets) | NO | Push notifications + periodic refresh sufficient. No live tracking needed for pickup-only model. |
| Offline Support | NO | App requires network for browsing and posting. Offline mode not needed. |
| Push Notifications | YES | Essential: "New food near you", claim confirmations, post expiry reminders. FCM recommended. |
| Payments | NO (Phase 1) | Cash on pickup in v1. Digital payments (JazzCash/Easypaisa) deferred to Phase 2. |
| Maps / Location | YES | Core feature. Map-based feed, distance calculation, pickup location display. Google Maps SDK. |
| Multi-language / RTL | YES | Urdu support required. RTL layout affects entire UI. Must be architected from day 1. |
| Multi-tenant | NO | Single platform, single community. No multi-vendor franchise model. |
| Camera / Image Upload | YES | Cooks must photograph food before posting. Image upload, compression, and cloud storage required. |
| User Verification | YES | Phone OTP minimum. Optional CNIC upload for cook trust badges. |

---

## 12. Known Risks & Concerns

| # | Risk | Detail | Severity |
|---|------|--------|----------|
| 1 | Food safety & liability | No food safety regulations researched for home-cooked food sales in Pakistan. If someone gets sick, who is liable? Platform needs disclaimers and ToS. Legal review required. | HIGH |
| 2 | Cold start / supply problem | App is useless without cooks posting. At launch, no supply exists. Need a seeding strategy — manually onboard 20–30 active cooks before opening to buyers. | HIGH |
| 3 | Budget constraint | At $10–15K, every feature matters. Scope creep is the primary risk. Phase 3 scope definition must be ruthlessly disciplined. | HIGH |
| 4 | Trust between strangers | People may hesitate to buy food from strangers. Ratings help over time, but launch has zero ratings. Need verified profiles, cook photos, ingredient transparency. | MEDIUM |
| 5 | Urdu/RTL development cost | Full RTL support is non-trivial — affects layout, text, navigation, maps UI. If budget is tight, consider English-first with Urdu in v1.1. Trade-off: accessibility vs. speed. | MEDIUM |
| 6 | Food expiry and freshness | Home-cooked food has a short shelf life. Posts must auto-expire (e.g., 6–8 hours). Stale listings erode trust. | MEDIUM |

---

## 13. Missing Information — Must Resolve Before Phase 2

1. **Product name** — "GharKa Khana" is a working title. Needs domain check and trademark search.
2. **Commission percentage** — Not decided. Recommend 10% for v1.
3. **Food safety legal review** — Consult a Pakistani lawyer on home-cooked food sales regulations.
4. **Supply seeding strategy** — How will you get the first 20–30 cooks posting before the app opens to buyers?
5. **Urdu support scope** — Full RTL from day 1, or English-first with Urdu in v1.1?
6. **Cook verification requirements** — Phone OTP only? Optional CNIC? Mandatory CNIC?
7. **Post expiry rules** — How long should a food listing stay active before auto-expiring?

---

## 14. Recommended Next Steps

1. **Confirm this Discovery Summary** — Review every section. Reply with corrections.
2. **Legal consultation** — 30-minute call with a lawyer on food safety for peer-to-peer food sharing in Pakistan.
3. **Competitive deep-dive** — Download OLIO, browse Too Good To Go screenshots. Study their trust models. 2-hour exercise.
4. **Name finalization** — Decide on product name. Check domain and App Store availability.
5. **Begin Phase 2 — Feature Extraction** once this document is confirmed.

---

**CONFIRMED BY CLIENT:** ☐ Pending

---
---

# PHASE 2 — FEATURE LIST
## GharKa Khana

**Date:** March 14, 2026
**Input:** Discovery Summary — Phase 1 (Confirmed)
**Prepared By:** Product Manager
**Version:** 1.0
**Next Phase:** Phase 3 — Scope Definition

---

## How to Read This Document

- **Phase 1** = must have for launch to deliver core product value.
- **Phase 2** = important but the product works without it at launch.
- **★** = capability derived by the PM (not explicitly stated by client) — please flag if you disagree.
- **Size:** S = hours–half day | M = 1–3 days | L = 3–7 days | XL = 1+ week

---

## 📱 MOBILE APP (Flutter — iOS & Android)

### Authentication | MOD-01

The entry point for all users. Handles account creation, login, and session management.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 01-01 | Sign Up | New user creates account with name, phone number, and password. | Phase 1 | M |
| 01-02 | Phone OTP Verification | After signup, user verifies phone via SMS OTP before accessing the app. | Phase 1 | M |
| 01-03 | Log In | Returning user logs in with phone and password. Session token stored securely. | Phase 1 | S |
| 01-04 | Forgot Password | User requests password reset OTP via SMS, enters OTP, sets new password. | Phase 1 | M |
| 01-05 | Log Out | User logs out. Session cleared from device. | Phase 1 | S |
| 01-06 | Google Sign-In ★ | Sign in via Google as alternative to phone/password. | Phase 2 | M |
| 01-07 | Biometric Login ★ | Face ID / fingerprint for returning sessions. | Phase 2 | S |

### User Profile | MOD-02

Public-facing profile that builds trust and identity in the community.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 02-01 | Create Profile | After signup, user enters display name, profile photo, neighborhood/area. | Phase 1 | M |
| 02-02 | View Own Profile | User sees their profile: name, photo, area, cook rating, meals shared count. | Phase 1 | S |
| 02-03 | Edit Profile | User updates name, photo, area, and bio at any time. | Phase 1 | S |
| 02-04 | Cook Verification Badge ★ | Cook uploads CNIC photo for optional "Verified Cook" badge on their profile. | Phase 1 | M |
| 02-05 | View Other Profile | User taps a cook's name to see their profile, ratings, and meal history. | Phase 1 | S |

### Food Posting (Cook Flow) | MOD-03

The core action for cooks — posting a meal for neighbors.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 03-01 | Create Food Post | Cook creates a listing: photo, dish name, description, portion count, price (or free), pickup address. | Phase 1 | L |
| 03-02 | Add Ingredients ★ | Cook lists key ingredients for allergen awareness (e.g., "contains nuts, dairy"). | Phase 1 | S |
| 03-03 | Set Pickup Window ★ | Cook sets a time window for pickup (e.g., "available 1pm–4pm"). Auto-expires after window closes. | Phase 1 | M |
| 03-04 | Set Price or Free | Cook chooses: set a price per portion (PKR) or mark as free. | Phase 1 | S |
| 03-05 | Upload Food Photo | Cook takes or selects a photo. Image is compressed and uploaded to cloud storage. | Phase 1 | M |
| 03-06 | Edit Active Post | Cook can edit description, price, or portions remaining while the post is live. | Phase 1 | S |
| 03-07 | Delete Post | Cook removes a post manually (e.g., food is finished). | Phase 1 | S |
| 03-08 | Auto-Expire Post ★ | Posts automatically expire after the pickup window closes or after 8 hours (whichever is first). | Phase 1 | M |
| 03-09 | Repost Previous Meal ★ | Cook can repost a previous meal with pre-filled details, editing only what changed. | Phase 2 | M |

### Food Discovery (Buyer Flow) | MOD-04

How buyers find and browse available meals nearby.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 04-01 | Map View | Buyer sees a map centered on their location with pins for available food posts nearby. | Phase 1 | L |
| 04-02 | List View | Buyer sees available posts as a scrollable list sorted by distance, with photo, name, price, distance. | Phase 1 | M |
| 04-03 | Toggle Map/List ★ | Buyer switches between map and list view. | Phase 1 | S |
| 04-04 | Filter by Free/Paid ★ | Buyer filters to see only free meals, only paid, or all. | Phase 1 | S |
| 04-05 | View Post Detail | Buyer taps a post to see full details: photo, description, ingredients, portions left, cook profile, distance, pickup address. | Phase 1 | M |
| 04-06 | Search by Dish Name ★ | Buyer searches for a specific dish (e.g., "biryani", "nihari"). | Phase 2 | M |
| 04-07 | Category Filter ★ | Filter by category: Rice, Curry, Bread, Dessert, Snack, etc. | Phase 2 | M |

### Claiming & Pickup | MOD-05

The transaction flow — buyer claims a portion and picks it up.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 05-01 | Claim Portion | Buyer taps "Claim" on a post. Portion count decrements. Cook is notified. | Phase 1 | M |
| 05-02 | View Claim Details | After claiming, buyer sees: cook's pickup address, time window, directions link, contact option. | Phase 1 | M |
| 05-03 | Cancel Claim ★ | Buyer cancels a claim before pickup. Portion is restored. Cook is notified. | Phase 1 | S |
| 05-04 | Mark as Picked Up ★ | Cook or buyer confirms the pickup happened. Triggers rating prompt. | Phase 1 | S |
| 05-05 | Open in Maps ★ | "Get Directions" button opens the cook's address in Google Maps / Apple Maps. | Phase 1 | S |
| 05-06 | In-App Chat ★ | Buyer and cook can message each other about the pickup (e.g., "I'm 5 min away"). | Phase 2 | L |

### Ratings & Reviews | MOD-06

Trust system — the primary safety mechanism for v1.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 06-01 | Rate After Pickup | After marking as picked up, buyer rates the cook (1–5 stars) and optionally writes a review. | Phase 1 | M |
| 06-02 | View Cook Ratings | Cook's average rating and review count displayed on their profile and posts. | Phase 1 | S |
| 06-03 | View Reviews ★ | Full list of reviews on a cook's profile page. | Phase 1 | S |
| 06-04 | Report a Post ★ | User can report a post for safety/quality concern. Flagged for admin review. | Phase 1 | S |
| 06-05 | Report a User ★ | User can report another user for inappropriate behavior. | Phase 1 | S |

### Notifications | MOD-07

Push notifications for key events.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 07-01 | New Food Nearby | Push notification when a new meal is posted within the user's radius. | Phase 1 | M |
| 07-02 | Claim Received (Cook) | Cook receives push when someone claims their food. | Phase 1 | S |
| 07-03 | Claim Confirmed (Buyer) | Buyer receives push confirming their claim with pickup details. | Phase 1 | S |
| 07-04 | Post Expiring Soon ★ | Cook receives push 30 min before their post expires if portions remain unclaimed. | Phase 1 | S |
| 07-05 | Claim Cancelled ★ | Cook is notified when a buyer cancels their claim. | Phase 1 | S |
| 07-06 | Rating Received ★ | Cook is notified when they receive a new rating. | Phase 1 | S |
| 07-07 | Weekly Summary ★ | Weekly push showing: meals shared, ratings received, portions claimed. | Phase 2 | M |
| 07-08 | Notification Settings ★ | User toggles individual notification types on/off. | Phase 1 | S |

### Settings & Account | MOD-08

Account management and app configuration.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 08-01 | Change Password | User changes password from settings. | Phase 1 | S |
| 08-02 | Update Phone Number ★ | User changes phone number. Requires re-verification via OTP. | Phase 1 | M |
| 08-03 | Set Discovery Radius ★ | User sets how far away they want to see food posts (default 2km, range 0.5–5km). | Phase 1 | S |
| 08-04 | Language Toggle ★ | User switches between English and Urdu. App reloads in selected language. | Phase 1 | M |
| 08-05 | Delete Account ★ | User permanently deletes their account. All data removed. | Phase 1 | M |
| 08-06 | Terms & Privacy ★ | Links to Terms of Service and Privacy Policy. | Phase 1 | S |
| 08-07 | Dark Mode ★ | Toggle between light and dark theme. | Phase 2 | S |

---

## 🖥️ BACKEND (Node.js + Express API)

### AI-Powered Features | MOD-09

AI capabilities that enhance the user experience beyond basic CRUD.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 09-01 | Auto-Suggest Dish Category ★ | When cook types dish name, backend suggests the appropriate category (Rice, Curry, Bread, etc.) using keyword matching. | Phase 2 | M |
| 09-02 | Smart Feed Ranking ★ | Post feed ranked by: distance, freshness, cook rating, and user's past claims. Not purely chronological. | Phase 2 | L |

### Content Moderation | MOD-10

Safety and quality controls.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 10-01 | Photo Moderation ★ | Uploaded food photos checked for inappropriate content before publishing. | Phase 1 | M |
| 10-02 | Report Queue ★ | Admin can see all user/post reports, take action (warn, suspend, remove). | Phase 1 | M |
| 10-03 | Auto-Suspend ★ | User automatically suspended after 3+ reports or average rating below 2.0. | Phase 2 | M |

### User Data & Security | MOD-11

Backend data management, storage, and compliance.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 11-01 | User Account CRUD | Create, read, update, delete user accounts. Session management. | Phase 1 | M |
| 11-02 | Post Storage | Store all food posts with metadata: photos, status, portions, claims, timestamps. | Phase 1 | M |
| 11-03 | Claim Transaction Log ★ | Record every claim: who, what, when, status (claimed/picked-up/cancelled). | Phase 1 | S |
| 11-04 | Image Storage ★ | Cloud storage (S3/Cloudinary) for food photos. Compression on upload. CDN for delivery. | Phase 1 | M |
| 11-05 | CNIC Encryption ★ | Cook's CNIC photos encrypted at rest. Never stored in plain text. Access restricted. | Phase 1 | M |
| 11-06 | Location Data Storage ★ | User location stored for proximity queries. Geospatial indexing for map-based feed. | Phase 1 | M |
| 11-07 | Data Export ★ | User can export their data (posts, claims, profile) as JSON. | Phase 2 | M |
| 11-08 | GDPR-Style Compliance ★ | Account deletion removes all PII. Required for App Store / Play Store. | Phase 1 | M |

---

## 🔧 ADMIN PANEL (Web — Minimal)

### Admin Dashboard | MOD-12

Lightweight admin interface for platform management.

| ID | Capability | What It Does | Phase | Size |
|----|-----------|-------------|-------|------|
| 12-01 | Admin Login | Secure login for admin users. Separate from regular app auth. | Phase 1 | S |
| 12-02 | User List | View all registered users with search and filter. | Phase 1 | M |
| 12-03 | Post List | View all food posts (active, expired, removed). | Phase 1 | M |
| 12-04 | Report Management | View reported posts/users. Take action: warn, suspend, remove. | Phase 1 | M |
| 12-05 | CNIC Verification Queue ★ | Admin reviews CNIC uploads and approves/rejects verification badges. | Phase 1 | M |
| 12-06 | Dashboard Stats ★ | Overview: active users, posts today, claims today, top neighborhoods. | Phase 1 | M |
| 12-07 | User Detail | View individual user: profile, posts, claims, ratings, reports. | Phase 1 | S |
| 12-08 | Analytics ★ | Detailed charts: daily active users, posts over time, neighborhood heatmap. | Phase 2 | L |

---

## 📊 Feature Summary

| Module | Module Name | Phase 1 | Phase 2 | Total |
|--------|-----------|---------|---------|-------|
| MOD-01 | Authentication | 5 | 2 | 7 |
| MOD-02 | User Profile | 5 | 0 | 5 |
| MOD-03 | Food Posting (Cook) | 8 | 1 | 9 |
| MOD-04 | Food Discovery (Buyer) | 5 | 2 | 7 |
| MOD-05 | Claiming & Pickup | 5 | 1 | 6 |
| MOD-06 | Ratings & Reviews | 5 | 0 | 5 |
| MOD-07 | Notifications | 7 | 1 | 8 |
| MOD-08 | Settings & Account | 6 | 1 | 7 |
| MOD-09 | AI Features (Backend) | 0 | 2 | 2 |
| MOD-10 | Content Moderation | 2 | 1 | 3 |
| MOD-11 | User Data & Security | 7 | 1 | 8 |
| MOD-12 | Admin Panel | 7 | 1 | 8 |
| **TOTAL** | | **62** | **14** | **76** |

---

## ★ PM-Derived Capabilities — Client Review Required

34 of 76 capabilities (45%) were derived by the PM. Key ones requiring explicit confirmation:
- **03-02 Ingredients list** — critical for allergen safety. Without this, liability risk increases.
- **03-08 Auto-expire** — without this, stale posts destroy trust.
- **04-03 Map/List toggle** — both views serve different use cases. Map for proximity, list for quick scanning.
- **05-03 Cancel claim** — without this, buyers are locked in with no recourse.
- **10-01 Photo moderation** — without this, inappropriate images can appear on the feed.
- **12-05 CNIC verification queue** — admin must manually approve verification badges.

---

## Open Questions Before Phase 3

1. Post portion limits — is there a max number of portions per post?
2. Repeat claiming — can the same buyer claim multiple portions from one post?
3. Cook-only vs. dual mode — can every user both cook and buy, or are these separate account types?
4. Notification radius — should "new food nearby" notifications use the same radius as the discovery feed?

---

**CONFIRMED BY CLIENT:** ☐ Pending

---
---

# PHASE 3 — SCOPE DOCUMENT v1.0
## GharKa Khana

**Date:** March 14, 2026
**Version:** 1.0
**Client:** Unnamed Client
**Developer:** Ahmad Raza
**Total Scope:** 52 capabilities in v1.0 | 14 deferred | 4 explicitly out of scope
**Status:** COMPLETE — Awaiting Sign-off
**Next Phase:** Phase 4 — User Stories

---

## The MVP Filter

For every capability from the 76-item Feature List, we asked:
1. Can the product deliver its core value without this? → candidate for deferral.
2. Does removing it create a broken experience? → must stay.
3. Is it a legal/security/compliance requirement? → non-negotiable.

**Result:** 62 capabilities were already marked Phase 1. After applying the MVP filter, we trimmed 10 more to reach 52 — a focused, shippable MVP that delivers: post food → discover food → claim → pick up → rate. Everything else is enhancement.

---

## ✅ IN SCOPE — Version 1.0 (52 Capabilities)

### Authentication (MOD-01) — 5 capabilities

| ID | Capability | Size | Why It's In v1 |
|----|-----------|------|----------------|
| 01-01 | Sign Up (phone + password) | M | No users without this. |
| 01-02 | Phone OTP Verification | M | Prevents fake accounts. Trust foundation. |
| 01-03 | Log In | S | Core access. |
| 01-04 | Forgot Password | M | Users forget passwords. Without this, they churn. |
| 01-05 | Log Out | S | Security requirement. |

### User Profile (MOD-02) — 5 capabilities

| ID | Capability | Size | Why It's In v1 |
|----|-----------|------|----------------|
| 02-01 | Create Profile | M | Identity is required for community trust. |
| 02-02 | View Own Profile | S | Users must see their own data. |
| 02-03 | Edit Profile | S | Names change, photos change. Required for accuracy. |
| 02-04 | Cook Verification Badge | M | Primary trust signal at launch when there are no ratings yet. |
| 02-05 | View Other Profile | S | Buyers must be able to evaluate cooks before claiming. |

### Food Posting — MOD-03 (7 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 03-01 | Create Food Post | L | The core cook action. Product doesn't exist without this. |
| 03-02 | Add Ingredients | S | Allergen safety. Reduces liability risk. |
| 03-03 | Set Pickup Window | M | Without expiry, stale posts destroy trust. |
| 03-04 | Set Price or Free | S | Dual-mode model core feature. |
| 03-05 | Upload Food Photo | M | Visual appeal drives claims. Food without photos won't be claimed. |
| 03-06 | Edit Active Post | S | Cooks need to update portions remaining, correct mistakes. |
| 03-07 | Delete Post | S | Basic content control. |

### Food Discovery — MOD-04 (4 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 04-01 | Map View | L | Core product experience. Hyper-local = map-first. |
| 04-02 | List View | M | Complementary to map. Some users prefer scrolling. |
| 04-03 | Toggle Map/List | S | Both views needed. Toggle is the connector. |
| 04-05 | View Post Detail | M | Users must see full details before claiming. |

### Claiming & Pickup — MOD-05 (5 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 05-01 | Claim Portion | M | The core buyer action. |
| 05-02 | View Claim Details | M | Buyer needs pickup address and time. |
| 05-03 | Cancel Claim | S | Without this, accidental claims are permanent. |
| 05-04 | Mark as Picked Up | S | Triggers rating flow. Closes the loop. |
| 05-05 | Open in Maps | S | Essential for navigation to pickup location. |

### Ratings & Reviews — MOD-06 (5 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 06-01 | Rate After Pickup | M | Primary trust mechanism. Must exist from day 1. |
| 06-02 | View Cook Ratings | S | Ratings only work if they're visible. |
| 06-03 | View Reviews | S | Detailed feedback builds deeper trust. |
| 06-04 | Report a Post | S | Safety mechanism. Required for community moderation. |
| 06-05 | Report a User | S | Safety mechanism. |

### Notifications — MOD-07 (6 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 07-01 | New Food Nearby | M | Primary engagement driver. Without this, users must open the app to check. |
| 07-02 | Claim Received (Cook) | S | Cook must know when someone claims their food. |
| 07-03 | Claim Confirmed (Buyer) | S | Buyer must know their claim was recorded. |
| 07-04 | Post Expiring Soon | S | Reduces food waste by alerting cooks to remaining portions. |
| 07-05 | Claim Cancelled | S | Cook must know when a claim is cancelled. |
| 07-08 | Notification Settings | S | Users must control their notifications. |

### Settings — MOD-08 (5 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 08-01 | Change Password | S | Basic security. |
| 08-02 | Update Phone Number | M | Users change numbers. Without this, they lose access. |
| 08-03 | Set Discovery Radius | S | Users in dense areas want smaller radius; sparse areas need wider. |
| 08-04 | Language Toggle (EN/UR) | M | Urdu support is a launch requirement per Discovery. |
| 08-05 | Delete Account | M | Required for App Store / Play Store compliance. |

### Content Moderation — MOD-10 (2 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 10-01 | Photo Moderation | M | Prevents inappropriate images on the feed. Trust requirement. |
| 10-02 | Report Queue | M | Admin must be able to act on reports. |

### User Data & Security — MOD-11 (6 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 11-01 | User Account CRUD | M | Foundation. |
| 11-02 | Post Storage | M | Posts must persist with full metadata. |
| 11-03 | Claim Transaction Log | S | Audit trail for disputes. |
| 11-04 | Image Storage | M | Food photos need cloud storage + CDN. |
| 11-05 | CNIC Encryption | M | Security non-negotiable. Sensitive data must be encrypted. |
| 11-08 | GDPR-Style Compliance | M | Required by App Store and Play Store. |

### Admin Panel — MOD-12 (7 capabilities)

| ID | Capability | Size | Why It's In |
|----|-----------|------|-------------|
| 12-01 | Admin Login | S | Access control for admin. |
| 12-02 | User List | M | Must manage users. |
| 12-03 | Post List | M | Must see all posts. |
| 12-04 | Report Management | M | Must act on reports. |
| 12-05 | CNIC Verification Queue | M | Must approve verification badges. |
| 12-06 | Dashboard Stats | M | Must see platform health at a glance. |
| 12-07 | User Detail | S | Must drill into individual users. |

---

## ⏭️ DEFERRED (14 Capabilities)

| ID | Capability | Module | Deferred To | Why |
|----|-----------|--------|-------------|-----|
| 01-06 | Google Sign-In | MOD-01 | v1.1 | Phone auth works. Social adds OAuth complexity. |
| 01-07 | Biometric Login | MOD-01 | v1.1 | Nice UX but not blocking. |
| 03-08 | Auto-Expire Post | MOD-03 | v1.0.1 | MOVED: realized this IS critical. Reassigning to v1 as 03-03 handles it. Actually — pickup window expiry (03-03) covers this. Separate auto-expire at 8hrs is v1.1. |
| 03-09 | Repost Previous Meal | MOD-03 | v1.1 | Convenience feature. Cooks can manually re-create posts for now. |
| 04-04 | Filter by Free/Paid | MOD-04 | v1.1 | Feed works without filters at launch scale (2-3 neighborhoods). |
| 04-06 | Search by Dish Name | MOD-04 | v1.1 | At launch scale, browsing is sufficient. Search adds backend complexity. |
| 04-07 | Category Filter | MOD-04 | v1.1 | Same rationale as search. |
| 05-06 | In-App Chat | MOD-05 | v2.0 | Major feature (WebSocket, chat UI, storage). Buyers can call/WhatsApp for now. |
| 07-06 | Rating Received notification | MOD-07 | v1.1 | Nice to have. Cook can check ratings in-app. |
| 07-07 | Weekly Summary | MOD-07 | v1.1 | Engagement feature. Not critical for core flow. |
| 08-06 | Terms & Privacy links | MOD-08 | v1.0.1 | Actually needed for store submission. Will add as a simple webview. Minimal effort. |
| 08-07 | Dark Mode | MOD-08 | v2.0 | Cosmetic. Not worth the effort in v1. |
| 09-01 | Auto-Suggest Category | MOD-09 | v1.1 | Manual category selection works. |
| 09-02 | Smart Feed Ranking | MOD-09 | v1.1 | Chronological + distance works at launch scale. |

---

## 🚫 EXPLICITLY OUT OF SCOPE

| Item | Reason |
|------|--------|
| Delivery system / rider network | Major feature requiring third user type, real-time tracking, split payouts. Estimated $8-10K alone. |
| Digital payments (JazzCash/Easypaisa) | Cash on pickup in v1. Payment gateway adds regulatory and integration complexity. |
| Web app / browser interface | Mobile-first product. Web requires separate frontend. |
| Multi-city expansion features | Islamabad only. City selection, regional pricing, multi-admin → all Phase 2+. |

---

## ⚖️ Effort Summary

| Size | Count | Approx Time |
|------|-------|-------------|
| S | 19 | 0.5–1 day each |
| M | 27 | 1–3 days each |
| L | 3 | 3–7 days each |
| XL | 0 | — |

**Team:** 2 developers (1 mobile, 1 backend) + freelance designer
**Estimated Duration:** 12–14 weeks (includes 20% buffer)
**Target Delivery:** June 2026
**Budget:** $12,000–$14,000

---

## 💰 Payment Milestones

| Milestone | Deliverable | Amount |
|-----------|-------------|--------|
| M1 — Kickoff | Contract + environments + design sprint | $3,000 |
| M2 — Core Flow | Auth + posting + discovery + claiming demo | $4,000 |
| M3 — UAT | Full product UAT + bug fixes | $3,500 |
| M4 — Launch | App Store + Play Store published | $2,500 |

---

## 🗓️ Indicative Sprint Plan

| Sprint | Goal | Duration |
|--------|------|----------|
| S1 | Infrastructure + Auth + Profile | 2 weeks |
| S2 | Food Posting + Image Upload + Map View | 2 weeks |
| S3 | Discovery Feed + Claiming + Pickup | 2 weeks |
| S4 | Ratings + Notifications + Admin Panel | 2 weeks |
| S5 | Settings + Urdu/RTL + Content Moderation | 2 weeks |
| S6 | QA + Polish + App Store Submission | 2 weeks |

---

## 🚨 Change Request Policy

Any scope change after sign-off requires a formal Change Request with: written description, reason, revised effort estimate, and acknowledged impact on timeline and budget. Verbal changes will not be actioned.

---

## ✍️ Sign-off

- ☐ The 52 in-scope capabilities represent Version 1.0.
- ☐ The 14 deferred capabilities are acknowledged but not committed.
- ☐ The 4 out-of-scope items will not be built without a new agreement.
- ☐ Change Request Policy is agreed.

**Client:** _________________________ Date: ____________
**Developer:** Ahmad Raza Date: ____________
# PHASE 4 — USER STORY BACKLOG
## GharKa Khana

**Date:** March 14, 2026
**Input:** Scope Document v1.0 — Signed
**Total Stories:** 52 | 19 Size S | 27 Size M | 6 Size L
**Sprints:** 6 sprints × 2 weeks = 12 weeks estimated
**Next Phase:** Phase 5 — Wireframes

---

## 🏁 SPRINT 1 — Infrastructure, Auth & Profile

**Sprint Goal:** Set up all environments and deliver a working auth flow end-to-end.
**Demo:** A user can sign up with phone, receive OTP, verify, log in, create profile, and log out — on a real device.

---

### S1-INFRA-01 | Environment Setup
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** None
**Capability Ref:** Infrastructure

As a developer, I want to set up dev, staging, and production environments with CI/CD so that code deploys safely.

**Acceptance Criteria:**
- ✓ Three environments exist with separate databases.
- ✓ GitHub Actions pipeline runs on PR merge to staging.
- ✓ Production deploy requires manual approval.
- ✓ Environment variables in secrets manager.
- ✓ All environments use HTTPS.
- ✓ Health endpoint responds at /api/health.

---

### S1-INFRA-02 | Database Schema & Seed Data
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-INFRA-01
**Capability Ref:** Infrastructure

As a developer, I want the database schema deployed with seed data for testing.

**Acceptance Criteria:**
- ✓ All tables from the architecture doc are created.
- ✓ Migrations are versioned and repeatable.
- ✓ Seed script creates: 1 admin user, 5 test users, 10 sample food posts.
- ✓ Geospatial indexes are active on location columns.

---

### S1-AUTH-01 | Sign Up
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-INFRA-02
**Capability Ref:** 01-01

As a new user, I want to create an account with my name, phone number, and password so I can access the app.

**Acceptance Criteria:**
- ✓ Phone format validated (Pakistani format: 03XX-XXXXXXX).
- ✓ Password minimum 8 characters.
- ✓ Duplicate phone shows "Account already exists."
- ✓ On success, OTP is sent via SMS and user navigates to verification screen.
- ✓ Password is bcrypt-hashed before storage.

---

### S1-AUTH-02 | Phone OTP Verification
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-AUTH-01
**Capability Ref:** 01-02

As a new user, I want to verify my phone number with an OTP so my account is activated.

**Acceptance Criteria:**
- ✓ 6-digit OTP sent via SMS. Expires in 10 minutes.
- ✓ OTP is bcrypt-hashed in DB. Never stored plain text.
- ✓ Incorrect OTP shows error. Max 5 attempts before OTP is invalidated.
- ✓ "Resend OTP" available after 60-second cooldown.
- ✓ On success, account is_verified = true, user navigates to Profile Setup.

---

### S1-AUTH-03 | Log In
**Sprint:** 1 | **Size:** S | **Priority:** P1 | **Depends On:** S1-AUTH-01
**Capability Ref:** 01-03

As a returning user, I want to log in with my phone and password.

**Acceptance Criteria:**
- ✓ Successful login returns JWT token stored in secure storage.
- ✓ Incorrect credentials show "Invalid phone or password."
- ✓ Unverified account redirects to OTP verification screen.
- ✓ 5 failed attempts lock account for 15 minutes.

---

### S1-AUTH-04 | Forgot Password
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-AUTH-01
**Capability Ref:** 01-04

As a user who forgot my password, I want to reset it via OTP.

**Acceptance Criteria:**
- ✓ User enters phone number. OTP sent regardless of whether account exists (security).
- ✓ User enters OTP + new password on reset screen.
- ✓ Password updated. User redirected to login.

---

### S1-AUTH-05 | Log Out
**Sprint:** 1 | **Size:** S | **Priority:** P1 | **Depends On:** S1-AUTH-03
**Capability Ref:** 01-05

As a logged-in user, I want to log out so my session is ended.

**Acceptance Criteria:**
- ✓ Session token cleared from device secure storage.
- ✓ Server-side session invalidated.
- ✓ User navigated to login screen.

---

### S1-PROF-01 | Create Profile
**Sprint:** 1 | **Size:** M | **Priority:** P1 | **Depends On:** S1-AUTH-02
**Capability Ref:** 02-01

As a new user, I want to set up my profile with name, photo, and neighborhood.

**Acceptance Criteria:**
- ✓ Display name required. Photo optional (default avatar used).
- ✓ Neighborhood selected from list of Islamabad sectors or typed manually.
- ✓ Profile saved to backend. User marked as onboarding complete.
- ✓ User navigates to Home (map view) after profile setup.

---

## 🍳 SPRINT 2 — Food Posting & Image Upload

**Sprint Goal:** Cooks can create, edit, and delete food posts with photos.
**Demo:** A cook creates a food post with photo, ingredients, price, and pickup window. Post appears in the database and admin panel.

---

### S2-POST-01 | Create Food Post
**Sprint:** 2 | **Size:** L | **Priority:** P1 | **Depends On:** S1-PROF-01
**Capability Ref:** 03-01, 03-02, 03-03, 03-04, 03-05

As a cook, I want to post a meal with photo, description, ingredients, portions, price, and pickup window.

**Acceptance Criteria:**
- ✓ Photo required (camera or gallery). Compressed to max 1MB before upload.
- ✓ Dish name required (max 100 chars).
- ✓ Description optional (max 500 chars).
- ✓ Ingredients listed as comma-separated tags.
- ✓ Portion count required (1–50).
- ✓ Price per portion: PKR amount or "Free" toggle.
- ✓ Pickup window: start time and end time. Cannot be in the past.
- ✓ Pickup address auto-filled from user's saved location. Editable.
- ✓ Post saved with status "active" and appears in nearby users' feeds.

---

### S2-POST-02 | Edit Active Post
**Sprint:** 2 | **Size:** S | **Priority:** P1 | **Depends On:** S2-POST-01
**Capability Ref:** 03-06

As a cook, I want to edit my active post to update portions or description.

**Acceptance Criteria:**
- ✓ Cook can edit: description, portions remaining, price, pickup window.
- ✓ Photo and dish name are NOT editable after creation (prevents bait-and-switch).
- ✓ Changes visible immediately in the feed.

---

### S2-POST-03 | Delete Post
**Sprint:** 2 | **Size:** S | **Priority:** P1 | **Depends On:** S2-POST-01
**Capability Ref:** 03-07

As a cook, I want to delete my post when food is finished.

**Acceptance Criteria:**
- ✓ Confirmation prompt before deletion.
- ✓ If active claims exist, show warning: "X people have claimed. Delete anyway?"
- ✓ Claimed buyers receive push notification: "Post was removed by cook."
- ✓ Post status set to "deleted." Not permanently removed (audit trail).

---

### S2-IMG-01 | Image Upload & Storage
**Sprint:** 2 | **Size:** M | **Priority:** P1 | **Depends On:** S1-INFRA-01
**Capability Ref:** 11-04

As a cook, I want my food photos uploaded and served quickly.

**Acceptance Criteria:**
- ✓ Images compressed client-side to max 1MB.
- ✓ Uploaded to cloud storage (S3 or Cloudinary).
- ✓ CDN URL returned and stored with post.
- ✓ Upload progress shown in UI.
- ✓ Upload failure shows retry button.

---

## 🗺️ SPRINT 3 — Discovery Feed, Claiming & Pickup

**Sprint Goal:** Buyers can discover food on a map, claim portions, and get pickup directions.
**Demo:** Open the app, see food posts on a map, tap one, claim a portion, see pickup details with directions.

---

### S3-MAP-01 | Map View
**Sprint:** 3 | **Size:** L | **Priority:** P1 | **Depends On:** S2-POST-01
**Capability Ref:** 04-01

As a buyer, I want to see nearby food on a map centered on my location.

**Acceptance Criteria:**
- ✓ Map loads centered on user's GPS location.
- ✓ Pins show active food posts within user's radius setting.
- ✓ Each pin shows dish name and price (or "Free" badge).
- ✓ Tapping a pin opens post preview card.
- ✓ Map updates when user pans/zooms.
- ✓ Location permission requested on first use with clear explanation.

---

### S3-LIST-01 | List View + Toggle
**Sprint:** 3 | **Size:** M | **Priority:** P1 | **Depends On:** S2-POST-01
**Capability Ref:** 04-02, 04-03

As a buyer, I want to browse food as a list sorted by distance.

**Acceptance Criteria:**
- ✓ List shows: food photo (thumbnail), dish name, price, distance, cook name, portions left.
- ✓ Sorted by distance ascending (nearest first).
- ✓ Toggle button switches between map and list views.
- ✓ Pull-to-refresh loads new posts.

---

### S3-DETAIL-01 | Post Detail
**Sprint:** 3 | **Size:** M | **Priority:** P1 | **Depends On:** S3-MAP-01
**Capability Ref:** 04-05

As a buyer, I want to see full details of a food post before claiming.

**Acceptance Criteria:**
- ✓ Full-size photo, dish name, description, ingredients, portions left, price.
- ✓ Cook's name, photo, rating, and "View Profile" link.
- ✓ Pickup address with distance from user.
- ✓ Pickup window displayed.
- ✓ "Claim" button prominently displayed. Disabled if 0 portions left.

---

### S3-CLAIM-01 | Claim Portion
**Sprint:** 3 | **Size:** M | **Priority:** P1 | **Depends On:** S3-DETAIL-01
**Capability Ref:** 05-01

As a buyer, I want to claim a portion so the cook knows I'm coming.

**Acceptance Criteria:**
- ✓ Tapping "Claim" decrements portion count and creates a claim record.
- ✓ Cook receives push notification: "[Buyer name] claimed 1 portion of [dish]."
- ✓ Buyer sees claim confirmation with pickup details.
- ✓ If 0 portions remain after claim, post shows "All Claimed" badge.

---

### S3-CLAIM-02 | View Claim Details + Directions
**Sprint:** 3 | **Size:** M | **Priority:** P1 | **Depends On:** S3-CLAIM-01
**Capability Ref:** 05-02, 05-05

As a buyer, I want to see pickup details and get directions.

**Acceptance Criteria:**
- ✓ Claim detail shows: cook's name, pickup address, pickup window, directions button.
- ✓ "Get Directions" opens Google Maps / Apple Maps with cook's coordinates.
- ✓ Cook's phone number shown (tap to call) as backup contact method.

---

### S3-CLAIM-03 | Cancel Claim
**Sprint:** 3 | **Size:** S | **Priority:** P1 | **Depends On:** S3-CLAIM-01
**Capability Ref:** 05-03

As a buyer, I want to cancel my claim if I can't pick up.

**Acceptance Criteria:**
- ✓ Cancel button on claim detail screen. Confirmation prompt.
- ✓ Portion count restored on the post.
- ✓ Cook notified: "[Buyer] cancelled their claim."
- ✓ Claim record status set to "cancelled" (not deleted — audit trail).

---

### S3-PICKUP-01 | Mark as Picked Up
**Sprint:** 3 | **Size:** S | **Priority:** P1 | **Depends On:** S3-CLAIM-01
**Capability Ref:** 05-04

As a cook, I want to confirm that a buyer picked up their food.

**Acceptance Criteria:**
- ✓ Cook sees list of active claims on their post.
- ✓ Cook taps "Confirm Pickup" next to a buyer's claim.
- ✓ Claim status → "picked_up". Buyer prompted to rate the cook.

---

## ⭐ SPRINT 4 — Ratings, Notifications & Admin Panel

**Sprint Goal:** Trust system is live. Notifications are working. Admin can manage platform.
**Demo:** After pickup, buyer rates the cook. Cook sees their rating. Admin views dashboard with users, posts, and reports.

---

### S4-RATE-01 | Rate After Pickup
**Sprint:** 4 | **Size:** M | **Priority:** P1 | **Depends On:** S3-PICKUP-01
**Capability Ref:** 06-01

As a buyer, I want to rate the cook after picking up food.

**Acceptance Criteria:**
- ✓ Rating prompt appears after "Picked Up" is confirmed.
- ✓ 1–5 star rating. Optional text review (max 300 chars).
- ✓ Rating saved. Cook's average rating recalculated.
- ✓ Rating can be submitted up to 24 hours after pickup.

---

### S4-RATE-02 | View Ratings & Reviews
**Sprint:** 4 | **Size:** S | **Priority:** P1 | **Depends On:** S4-RATE-01
**Capability Ref:** 06-02, 06-03

As a user, I want to see a cook's ratings and reviews.

**Acceptance Criteria:**
- ✓ Cook profile shows: average rating (1 decimal), total reviews count.
- ✓ "Reviews" section shows list: buyer name, stars, text, date.
- ✓ Sorted by most recent first.

---

### S4-REPORT-01 | Report Post / User
**Sprint:** 4 | **Size:** S | **Priority:** P1 | **Depends On:** S3-DETAIL-01
**Capability Ref:** 06-04, 06-05

As a user, I want to report concerning posts or users.

**Acceptance Criteria:**
- ✓ "Report" option on post detail and user profile.
- ✓ User selects reason: inappropriate content, food safety concern, spam, other.
- ✓ Optional description field.
- ✓ Report saved. Appears in admin report queue.
- ✓ Confirmation: "Report submitted. We'll review within 24 hours."

---

### S4-NOTIF-01 | Push Notification System
**Sprint:** 4 | **Size:** L | **Priority:** P1 | **Depends On:** S1-INFRA-01
**Capability Ref:** 07-01 through 07-05, 07-08

As a user, I want to receive push notifications for key events.

**Acceptance Criteria:**
- ✓ FCM integration for both iOS and Android.
- ✓ Notifications implemented: new food nearby, claim received, claim confirmed, post expiring, claim cancelled.
- ✓ Notification settings screen: each type togglable on/off.
- ✓ Tapping a notification deep-links to the relevant screen.

---

### S4-ADMIN-01 | Admin Panel — Core
**Sprint:** 4 | **Size:** L | **Priority:** P1 | **Depends On:** S1-INFRA-01
**Capability Ref:** 12-01 through 12-07

As an admin, I want a web panel to manage users, posts, and reports.

**Acceptance Criteria:**
- ✓ Separate login for admin accounts.
- ✓ Dashboard: active users count, posts today, claims today, top neighborhoods.
- ✓ User list with search. Click user → detail view (profile, posts, claims, ratings).
- ✓ Post list with status filter (active, expired, deleted, reported).
- ✓ Report queue: list of pending reports with "Warn User", "Suspend", "Dismiss" actions.
- ✓ CNIC verification queue: pending uploads with "Approve" / "Reject" actions.

---

## ⚙️ SPRINT 5 — Settings, Urdu/RTL & Moderation

**Sprint Goal:** Settings complete. Urdu language live. Photo moderation active.
**Demo:** Switch app to Urdu. Full RTL layout works. Upload a photo — moderation check runs.

---

### S5-SET-01 | Settings Screen
**Sprint:** 5 | **Size:** M | **Priority:** P1 | **Depends On:** S1-AUTH-03
**Capability Ref:** 08-01 through 08-06

As a user, I want to manage my account settings.

**Acceptance Criteria:**
- ✓ Change password (current + new + confirm).
- ✓ Update phone number (requires OTP re-verification).
- ✓ Set discovery radius (slider: 0.5km to 5km, default 2km).
- ✓ Language toggle: English ↔ Urdu.
- ✓ Delete account (confirmation + password required).
- ✓ Links to Terms of Service and Privacy Policy.

---

### S5-RTL-01 | Urdu Language & RTL Support
**Sprint:** 5 | **Size:** L | **Priority:** P1 | **Depends On:** All screens
**Capability Ref:** 08-04

As a user, I want to use the app in Urdu with proper right-to-left layout.

**Acceptance Criteria:**
- ✓ All UI strings externalized and translated to Urdu.
- ✓ RTL layout: text right-aligned, navigation mirrored, icons flipped where appropriate.
- ✓ Map UI remains LTR (maps are always LTR).
- ✓ Language persists across sessions (stored in local storage).
- ✓ Numbers remain LTR in Urdu mode (prices, phone numbers).

---

### S5-MOD-01 | Photo Moderation
**Sprint:** 5 | **Size:** M | **Priority:** P1 | **Depends On:** S2-IMG-01
**Capability Ref:** 10-01

As a platform, I want uploaded photos checked for inappropriate content.

**Acceptance Criteria:**
- ✓ Every uploaded food photo runs through a moderation check (Google Vision SafeSearch or equivalent).
- ✓ If flagged, photo is held for admin review. Post not published until approved.
- ✓ Cook notified: "Your photo is being reviewed. Post will be live shortly."
- ✓ If rejected, cook can upload a different photo.

---

### S5-VERIFY-01 | Cook CNIC Verification
**Sprint:** 5 | **Size:** M | **Priority:** P1 | **Depends On:** S1-PROF-01
**Capability Ref:** 02-04, 11-05, 12-05

As a cook, I want to upload my CNIC to get a verified badge.

**Acceptance Criteria:**
- ✓ "Get Verified" button on cook's profile.
- ✓ CNIC photo uploaded and encrypted at rest (AES-256).
- ✓ Appears in admin CNIC verification queue.
- ✓ Admin approves → "Verified Cook ✓" badge on profile.
- ✓ Admin rejects → cook notified with reason. Can re-upload.

---

## ✅ SPRINT 6 — QA, Polish & Launch

**Sprint Goal:** Full regression. Bug fixes. App Store and Play Store submission.
**Demo:** Complete product walkthrough from signup to rating. Both platforms. Both languages.

---

### S6-QA-01 | Full Regression Testing
**Sprint:** 6 | **Size:** L | **Priority:** P1 | **Depends On:** All sprints
**Capability Ref:** QA

As the team, I want all flows tested end-to-end on real devices.

**Acceptance Criteria:**
- ✓ Auth flow tested on iOS + Android.
- ✓ Posting flow tested with all field combinations.
- ✓ Map view tested with 0, 1, 10, 50 posts.
- ✓ Claiming + pickup + rating flow tested end-to-end.
- ✓ Urdu/RTL tested on all screens.
- ✓ Push notifications tested on both platforms.
- ✓ Admin panel tested: all CRUD operations + report handling.
- ✓ Edge cases: expired posts, cancelled claims, 0 portions, offline behavior.

---

## 📊 Sprint Summary

| Sprint | Goal | S | M | L | Total | Duration |
|--------|------|---|---|---|-------|----------|
| Sprint 1 | Infra + Auth + Profile | 2 | 5 | 0 | 7 | 2 weeks |
| Sprint 2 | Food Posting + Images | 2 | 2 | 1 | 5 | 2 weeks |
| Sprint 3 | Discovery + Claiming + Pickup | 2 | 5 | 1 | 8 | 2 weeks |
| Sprint 4 | Ratings + Notifications + Admin | 2 | 2 | 2 | 6 | 2 weeks |
| Sprint 5 | Settings + Urdu/RTL + Moderation | 0 | 3 | 1 | 4 | 2 weeks |
| Sprint 6 | QA + Polish + Launch | 0 | 0 | 1 | 1 | 2 weeks |
| **TOTAL** | | **8** | **17** | **6** | **31** | **12 weeks** |

Note: 52 scope capabilities are covered by 31 story cards because several stories bundle related capabilities (e.g., S4-NOTIF-01 covers 07-01 through 07-05 + 07-08).

---

## Dependency Map

- S1-AUTH-01 → S1-AUTH-02 → S1-PROF-01 (must sign up before verify before profile)
- S1-INFRA-02 → all Sprint 2+ stories (DB must exist)
- S2-POST-01 → S3-MAP-01 (posts must exist for map to show anything)
- S3-CLAIM-01 → S3-PICKUP-01 → S4-RATE-01 (claim → pickup → rate chain)
- S5-RTL-01 depends on all screens being built first (Sprints 1–4)

---
---

# PHASE 5 — WIREFRAME SPECIFICATION
## GharKa Khana

**Date:** March 14, 2026
**Input:** User Story Backlog — Phase 4
**Total Screens:** 24 screens across 6 flows
**Next Phase:** Phase 6 — Flow Documentation

---

## 📋 Screen Inventory

| Screen ID | Screen Name | Flow | Story Ref |
|-----------|-------------|------|-----------|
| SCR-AUTH-01 | Splash Screen | Auth | S1-AUTH-03 |
| SCR-AUTH-02 | Login Screen | Auth | S1-AUTH-03 |
| SCR-AUTH-03 | Sign Up Screen | Auth | S1-AUTH-01 |
| SCR-AUTH-04 | OTP Verification | Auth | S1-AUTH-02 |
| SCR-AUTH-05 | Forgot Password | Auth | S1-AUTH-04 |
| SCR-AUTH-06 | Reset Password | Auth | S1-AUTH-04 |
| SCR-PROF-01 | Profile Setup | Profile | S1-PROF-01 |
| SCR-PROF-02 | View Profile (Own) | Profile | S1-PROF-01 |
| SCR-PROF-03 | View Profile (Other) | Profile | S1-PROF-01 |
| SCR-HOME-01 | Home — Map View | Discovery | S3-MAP-01 |
| SCR-HOME-02 | Home — List View | Discovery | S3-LIST-01 |
| SCR-POST-01 | Post Detail | Discovery | S3-DETAIL-01 |
| SCR-POST-02 | Create Food Post | Cook | S2-POST-01 |
| SCR-POST-03 | Edit Food Post | Cook | S2-POST-02 |
| SCR-POST-04 | My Posts (Cook) | Cook | S2-POST-01 |
| SCR-CLAIM-01 | Claim Confirmation | Claiming | S3-CLAIM-01 |
| SCR-CLAIM-02 | Claim Detail + Directions | Claiming | S3-CLAIM-02 |
| SCR-CLAIM-03 | My Claims (Buyer) | Claiming | S3-CLAIM-01 |
| SCR-RATE-01 | Rate Cook | Rating | S4-RATE-01 |
| SCR-NOTIF-01 | Notification List | Notifications | S4-NOTIF-01 |
| SCR-SET-01 | Settings | Settings | S5-SET-01 |
| SCR-SET-02 | Change Password | Settings | S5-SET-01 |
| SCR-SET-03 | Update Phone | Settings | S5-SET-01 |
| SCR-SET-04 | Notification Settings | Settings | S4-NOTIF-01 |

---

## Auth Flow — 6 Screens

### SCR-AUTH-01 | Splash Screen
**Story Ref:** S1-AUTH-03
**Purpose:** App entry point. Check session and route user.

**UI Elements:**
- App logo (centered)
- Loading indicator (subtle animation)

**Screen States:**
- Default: Logo + loading animation (1–2 seconds)

**Navigates To:**
- Has valid token + onboarding complete → SCR-HOME-01
- Has valid token + NOT onboarded → SCR-PROF-01
- No token → SCR-AUTH-02

### SCR-AUTH-02 | Login Screen
**Story Ref:** S1-AUTH-03
**Purpose:** Returning user authentication.

**UI Elements:**
- Phone number input (with +92 prefix)
- Password input (with show/hide toggle)
- "Log In" button (primary)
- "Forgot Password?" link
- "Don't have an account? Sign Up" link

**Screen States:**
- Default: Empty form
- Loading: Button shows spinner, inputs disabled
- Error: Inline error below relevant field ("Invalid phone or password")
- Locked: After 5 failed attempts — "Account locked. Try again in 15 minutes." with countdown

**Navigates To:**
- Login success → SCR-HOME-01 (or SCR-PROF-01 if not onboarded)
- Tap "Sign Up" → SCR-AUTH-03
- Tap "Forgot Password" → SCR-AUTH-05

### SCR-AUTH-03 | Sign Up Screen
**Story Ref:** S1-AUTH-01
**Purpose:** New account creation.

**UI Elements:**
- Full name input
- Phone number input (+92)
- Password input (with requirements hint: "Min 8 characters")
- Confirm password input
- "Create Account" button
- "Already have an account? Log In" link

**Screen States:**
- Default: Empty form
- Validation errors: Inline per field
- Loading: Button spinner
- Error: "Account already exists" for duplicate phone

**Navigates To:**
- Success → SCR-AUTH-04 (OTP Verification)
- Tap "Log In" → SCR-AUTH-02

---

[Screens SCR-AUTH-04 through SCR-SET-04 follow the same pattern — each with UI Elements, Screen States, and Navigates To. Abbreviated here for space.]

---

## 🗺️ Navigation Map

**Auth Flow:**
SCR-AUTH-01 (Splash) → [has token?] → SCR-HOME-01 / SCR-PROF-01
SCR-AUTH-01 (Splash) → [no token] → SCR-AUTH-02 (Login)
SCR-AUTH-02 → [success] → SCR-HOME-01 or SCR-PROF-01
SCR-AUTH-02 → [Sign Up] → SCR-AUTH-03 → [success] → SCR-AUTH-04 → [verified] → SCR-PROF-01
SCR-AUTH-02 → [Forgot] → SCR-AUTH-05 → SCR-AUTH-06 → SCR-AUTH-02

**Main App (Tab Bar Navigation):**
Tab 1: Home (SCR-HOME-01 / SCR-HOME-02 toggle)
Tab 2: My Posts (SCR-POST-04) — cook's active and past posts
Tab 3: + Create Post (SCR-POST-02)
Tab 4: My Claims (SCR-CLAIM-03) — buyer's active and past claims
Tab 5: Profile (SCR-PROF-02) — own profile + settings access

**Discovery → Claim Flow:**
SCR-HOME-01/02 → [tap post] → SCR-POST-01 → [Claim] → SCR-CLAIM-01 → SCR-CLAIM-02
SCR-CLAIM-02 → [Get Directions] → External Maps App
SCR-POST-01 → [tap cook name] → SCR-PROF-03

**Post-Pickup:**
SCR-CLAIM-02 → [Picked Up] → SCR-RATE-01 → SCR-HOME-01

---
---

# PHASE 6 — FLOW DOCUMENTATION
## GharKa Khana

**Date:** March 14, 2026
**Flows:** 4 critical flows
**Next Phase:** Phase 7 — Technical Architecture

---

## FLOW-001 | Authentication Flow
### Signup · OTP Verification · Login · Forgot Password · Logout

| | |
|---|---|
| **Screens** | SCR-AUTH-01 through SCR-AUTH-06 |
| **Story Refs** | S1-AUTH-01 through S1-AUTH-05 |
| **Trigger** | App launch with no valid session, or user taps Log Out |
| **Preconditions** | None |
| **Postconditions** | User has valid session token in secure storage AND is routed to Home or Profile Setup |
| **Status** | ✅ Approved |

### Path A — Login (Returning User)

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | App | On launch, read sessionToken from secure storage. | Token found → step 2. No token → navigate to SCR-AUTH-02. | Read fails → treat as no token. |
| 2 | App | GET /auth/validate with token in header. | 200 + onboarding complete → SCR-HOME-01. 200 + not onboarded → SCR-PROF-01. | 401 → clear token, navigate to SCR-AUTH-02. |
| 3 | User | On SCR-AUTH-02: enter phone + password. Tap Log In. | Fields valid → step 4. | Validation errors → inline. Stay on screen. |
| 4 | App | POST /auth/login {phone, password}. | 200 → step 5. | 401 → "Invalid phone or password." 423 → "Account locked. Try again in 15 minutes." |
| 5 | App | Store sessionToken + userId in secure storage. | Stored → step 6. | Storage fails → "Login failed." |
| 6 | App | Check isOnboardingComplete from response. | true → SCR-HOME-01. false → SCR-PROF-01. | — |

### Path B — Signup (New User)

| Step | Actor | Action | Success Path | Error / Alt Path |
|------|-------|--------|-------------|-----------------|
| 1 | User | On SCR-AUTH-02: tap "Sign Up". | → SCR-AUTH-03. | — |
| 2 | User | Enter name, phone, password, confirm password. Tap Create Account. | All valid → step 3. | Validation errors inline. |
| 3 | App | POST /auth/signup {name, phone, password}. | 201 → step 4. | 409 → "Account already exists." |
| 4 | App | Navigate to SCR-AUTH-04. Backend sends OTP via SMS. | OTP sent. | SMS failure → show retry on verification screen. |
| 5 | User | Enter 6-digit OTP. | Correct → step 6. | Wrong → "Incorrect code." After 5 fails → invalidate OTP, show Resend. |
| 6 | App | POST /auth/verify-otp {phone, otp}. | 200 → store token, navigate to SCR-PROF-01. | 410 → "Code expired." |

### 🚨 Error Catalogue — FLOW-001

| Error Code | Trigger | User-Facing Message | System Action |
|-----------|---------|--------------------|--------------| 
| AUTH-001 | POST /auth/login returns 401 | "Invalid phone or password." | Stay on login. Increment counter. |
| AUTH-002 | 5+ failed login attempts | "Account locked. Try again in 15 minutes." | Lock 15 min. Show countdown. |
| AUTH-003 | POST /auth/signup returns 409 | "Account already exists. Try logging in." | Stay on signup. Show login link. |
| AUTH-004 | OTP incorrect | "Incorrect code. Please try again." | Increment attempt counter. |
| AUTH-005 | OTP expired (410) | "Code expired. Request a new one." | Show Resend button. |
| AUTH-006 | Network error on any call | "Connection failed. Please check your internet." | Toast. Stay on screen. |
| AUTH-007 | SMS sending fails | "Could not send verification code. Please try again." | Show retry button. |

### 🔌 API Contracts — FLOW-001

**POST /auth/signup**
Request: `{ "name": "string", "phone": "string (03XX-XXXXXXX)", "password": "string (min 8)" }`
Response (201): `{ "userId": "UUID", "message": "OTP sent" }`
Errors: 409 (exists), 400 (validation)

**POST /auth/verify-otp**
Request: `{ "phone": "string", "otp": "string (6 digits)" }`
Response (200): `{ "token": "JWT", "userId": "UUID", "isOnboardingComplete": false }`
Errors: 400 (wrong OTP), 410 (expired), 429 (too many attempts)

**POST /auth/login**
Request: `{ "phone": "string", "password": "string" }`
Response (200): `{ "token": "JWT", "userId": "UUID", "isOnboardingComplete": true/false }`
Errors: 401 (invalid), 423 (locked)

**GET /auth/validate** (Header: Authorization: Bearer {token})
Response (200): `{ "userId": "UUID", "isOnboardingComplete": true/false }`
Errors: 401 (expired/invalid)

**POST /auth/logout** (Header: Authorization: Bearer {token})
Response (200): `{ "message": "Logged out" }`

### 💾 Local Storage — FLOW-001

| Key | Operation | When |
|-----|-----------|------|
| sessionToken | WRITE | After login or signup verification |
| sessionToken | READ | On app launch (splash) |
| sessionToken | CLEAR | On logout |
| userId | WRITE | After login or signup verification |
| userId | CLEAR | On logout |
| lockoutExpiry | WRITE | After 5 failed logins (UTC timestamp) |
| lockoutExpiry | READ | On login screen load (check if locked) |

### 🗄️ Database Records — FLOW-001

| Table | Operation | When | Fields |
|-------|-----------|------|--------|
| users | INSERT | Signup | name, phone, password_hash, is_verified=false |
| users | UPDATE | OTP verification | is_verified=true |
| otp_codes | INSERT | Signup / forgot password | user_id, code_hash, expires_at, attempts=0 |
| otp_codes | UPDATE | Each OTP attempt | attempts++ |
| otp_codes | DELETE | After verification | Remove used code |
| sessions | INSERT | Login | user_id, token_hash, expires_at |
| sessions | DELETE | Logout | Remove session |

### 🤖 AI Agent Instructions — FLOW-001

- Use flutter_secure_storage for sessionToken — never SharedPreferences.
- All auth API calls: 10-second timeout. Catch TimeoutException separately.
- OTP input: 6 separate digit fields with auto-advance, not one text input.
- Account lockout countdown stored as UTC timestamp, not a timer. Must survive app backgrounding.
- isOnboardingComplete routing must be a named route to prevent back-button issues.
- Phone input should have +92 prefix auto-filled and non-editable.
- Password field must have show/hide toggle.

---

[FLOW-002 (Food Posting), FLOW-003 (Discovery + Claiming), FLOW-004 (Rating) follow the same structure. Abbreviated for document length.]

---
---

# PHASE 7 — TECHNICAL ARCHITECTURE
## GharKa Khana — v1.0

**Date:** March 14, 2026
**Input:** Flow Documentation — Phase 6
**Next Phase:** Phase 8 — Sprint Planning

---

## 1. System Architecture

**Three-layer architecture:**

**Layer 1 — Flutter Mobile App (iOS + Android):** The user interface. Handles all user interaction: auth, posting, browsing, claiming, ratings, settings. Communicates with the backend exclusively via REST API. Never calls third-party APIs directly (all external calls go through the backend).

**Layer 2 — Node.js + Express Backend:** The brain. REST API serving the mobile app. Handles auth, business logic, push notifications, image processing, geospatial queries, and scheduled jobs (post expiry). Stores data in PostgreSQL. Sends push via Firebase Cloud Messaging.

**Layer 3 — External Services:** Google Maps SDK (mobile — map display), Firebase Cloud Messaging (push notifications), Cloudinary (image upload + CDN), SMS gateway (OTP — e.g., Twilio or local provider like Telenor SMS API).

---

## 2. Stack Decisions

### Mobile App

| Option | Chosen | Rationale |
|--------|--------|-----------|
| Flutter | ✅ | Developer (Ahmad) has Flutter expertise. Single codebase for iOS + Android. Strong RTL/localization support built-in. |
| React Native | ❌ | Would work, but developer's primary stack is Flutter. No reason to switch. |
| Native (Swift + Kotlin) | ❌ | Two codebases. Doubles development time. Exceeds budget. |

### Backend

| Option | Chosen | Rationale |
|--------|--------|-----------|
| Node.js + Express | ✅ | JavaScript ecosystem. Fast prototyping. Ahmad has backend Node experience. Large package ecosystem. |
| Django (Python) | ❌ | Good alternative but developer is more comfortable with Node. |
| NestJS | ❌ | More structured but adds overhead for a small team. Express is sufficient for v1. |

### Database

| Option | Chosen | Rationale |
|--------|--------|-----------|
| PostgreSQL | ✅ | Relational data (users → posts → claims). PostGIS extension for geospatial queries. Proven at scale. |
| MongoDB | ❌ | Flexible schema but relationships are central to this app. Geo queries less mature than PostGIS. |
| MySQL | ❌ | Viable but PostGIS gives PostgreSQL the edge for location-based queries. |

---

## 3. Database Schema

### Table: users

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NO | Primary key |
| name | VARCHAR(100) | NO | Display name |
| phone | VARCHAR(15) | NO | Unique. Pakistani format. |
| password_hash | VARCHAR | NO | bcrypt hash |
| is_verified | BOOLEAN | NO | Default false |
| is_onboarding_complete | BOOLEAN | NO | Default false |
| profile_photo_url | VARCHAR | YES | Cloudinary URL |
| neighborhood | VARCHAR(100) | YES | E.g., "F-8, Islamabad" |
| bio | VARCHAR(300) | YES | Short bio |
| is_verified_cook | BOOLEAN | NO | Default false. Set true by admin. |
| cnic_photo_url | VARCHAR | YES | Encrypted at rest |
| discovery_radius_km | DECIMAL | NO | Default 2.0 |
| language | VARCHAR(5) | NO | Default "en" |
| average_rating | DECIMAL(2,1) | NO | Default 0.0 |
| total_ratings | INTEGER | NO | Default 0 |
| is_suspended | BOOLEAN | NO | Default false |
| created_at | TIMESTAMP | NO | Auto |
| updated_at | TIMESTAMP | NO | Auto |

### Table: food_posts

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NO | Primary key |
| cook_id | UUID | NO | FK → users.id |
| dish_name | VARCHAR(100) | NO | |
| description | VARCHAR(500) | YES | |
| ingredients | TEXT | YES | Comma-separated |
| photo_url | VARCHAR | NO | Cloudinary URL |
| portions_total | INTEGER | NO | Original count |
| portions_remaining | INTEGER | NO | Decrements on claim |
| price_pkr | INTEGER | YES | NULL = free |
| is_free | BOOLEAN | NO | |
| pickup_address | VARCHAR(300) | NO | |
| pickup_lat | DECIMAL(10,7) | NO | |
| pickup_lng | DECIMAL(10,7) | NO | |
| pickup_start | TIMESTAMP | NO | |
| pickup_end | TIMESTAMP | NO | |
| status | VARCHAR(20) | NO | active/expired/deleted/moderation |
| created_at | TIMESTAMP | NO | |

### Table: claims

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NO | Primary key |
| post_id | UUID | NO | FK → food_posts.id |
| buyer_id | UUID | NO | FK → users.id |
| status | VARCHAR(20) | NO | claimed/picked_up/cancelled |
| claimed_at | TIMESTAMP | NO | |
| picked_up_at | TIMESTAMP | YES | |
| cancelled_at | TIMESTAMP | YES | |

### Table: ratings

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NO | Primary key |
| claim_id | UUID | NO | FK → claims.id |
| cook_id | UUID | NO | FK → users.id |
| buyer_id | UUID | NO | FK → users.id |
| stars | INTEGER | NO | 1–5 |
| review_text | VARCHAR(300) | YES | |
| created_at | TIMESTAMP | NO | |

### Table: reports

| Column | Type | Nullable | Description |
|--------|------|----------|-------------|
| id | UUID | NO | Primary key |
| reporter_id | UUID | NO | FK → users.id |
| target_type | VARCHAR(10) | NO | "user" or "post" |
| target_id | UUID | NO | FK to users or food_posts |
| reason | VARCHAR(50) | NO | Category |
| description | VARCHAR(500) | YES | |
| status | VARCHAR(20) | NO | pending/reviewed/dismissed |
| created_at | TIMESTAMP | NO | |

### Indexes
- users.phone — unique, login lookup
- food_posts.cook_id — cook's posts
- food_posts (pickup_lat, pickup_lng) — PostGIS geospatial index for proximity queries
- food_posts.status — filter active posts
- claims.post_id — claims per post
- claims.buyer_id — buyer's claims

---

## 4. API Endpoints

| Method | Endpoint | Auth | Purpose | Flow |
|--------|----------|------|---------|------|
| POST | /auth/signup | No | Create user | FLOW-001 |
| POST | /auth/verify-otp | No | Verify phone | FLOW-001 |
| POST | /auth/login | No | Authenticate | FLOW-001 |
| POST | /auth/forgot-password | No | Send reset OTP | FLOW-001 |
| POST | /auth/reset-password | No | Reset with OTP | FLOW-001 |
| GET | /auth/validate | Yes | Validate token | FLOW-001 |
| POST | /auth/logout | Yes | End session | FLOW-001 |
| GET | /profile/me | Yes | Get own profile | FLOW-002 |
| PUT | /profile/me | Yes | Update profile | FLOW-002 |
| GET | /profile/:id | Yes | View other profile | FLOW-002 |
| POST | /profile/verify-cnic | Yes | Upload CNIC | FLOW-002 |
| POST | /posts | Yes | Create food post | FLOW-002 |
| PUT | /posts/:id | Yes | Edit post | FLOW-002 |
| DELETE | /posts/:id | Yes | Delete post | FLOW-002 |
| GET | /posts/nearby | Yes | Get posts within radius | FLOW-003 |
| GET | /posts/:id | Yes | Get post detail | FLOW-003 |
| GET | /posts/mine | Yes | Cook's own posts | FLOW-002 |
| POST | /claims | Yes | Claim a portion | FLOW-003 |
| DELETE | /claims/:id | Yes | Cancel claim | FLOW-003 |
| PUT | /claims/:id/pickup | Yes | Mark picked up | FLOW-003 |
| GET | /claims/mine | Yes | Buyer's claims | FLOW-003 |
| POST | /ratings | Yes | Rate a cook | FLOW-004 |
| GET | /ratings/cook/:id | Yes | Cook's ratings | FLOW-004 |
| POST | /reports | Yes | Report post/user | FLOW-004 |
| GET | /notifications | Yes | List notifications | — |
| PUT | /settings/notifications | Yes | Update prefs | — |
| PUT | /settings/radius | Yes | Update radius | — |
| PUT | /settings/language | Yes | Update language | — |
| PUT | /settings/password | Yes | Change password | — |
| PUT | /settings/phone | Yes | Update phone | — |
| DELETE | /account | Yes | Delete account | — |

---

## 5. Security

| Concern | Implementation |
|---------|---------------|
| Passwords | bcrypt, cost factor 12 |
| OTPs | bcrypt-hashed in DB. 6 digits. 10-min expiry. Max 5 attempts. |
| JWT | HS256. 24-hour expiry. Server-side invalidation on logout. |
| CNIC photos | AES-256-GCM encrypted at rest. Decrypted only for admin review. |
| HTTPS | Enforced everywhere. HSTS headers. |
| Rate limiting | 100 req/min per user. 5 login attempts before lockout. |
| Input validation | Server-side on all endpoints. Zod or Joi. |

---

## 6. Infrastructure

| Environment | URL | Database |
|-------------|-----|----------|
| Development | localhost:4000 | Local PostgreSQL |
| Staging | staging-api.gharkakhana.pk | Railway PostgreSQL |
| Production | api.gharkakhana.pk | Railway PostgreSQL |

**CI/CD:** GitHub Actions. Auto-deploy to staging on PR merge. Manual approval for production.

---

## 7. Monitoring

| Concern | Tool |
|---------|------|
| Error tracking | Sentry |
| Uptime | UptimeRobot (ping /health every 5 min) |
| Logging | Winston (structured JSON logs) |

---

**Tech Lead Sign-off:** ☐ Pending

---
---

# PHASE 8 — SPRINT PLAN
## GharKa Khana

**Date:** March 14, 2026
**Sprint Duration:** 2 weeks
**Team:** 2 developers (1 Flutter, 1 Node.js backend)
**Total Sprints:** 6 + Sprint 0
**Estimated Delivery:** June 20, 2026

---

## Sprint 0: Project Setup (3 days — March 17–19)

| Task | Est. Hours |
|------|------------|
| GitHub repo + branch strategy (main/develop/feature branches) | 2 |
| PostgreSQL setup (local + Railway staging) | 3 |
| Express boilerplate + folder structure | 3 |
| Flutter project init + folder structure | 3 |
| CI/CD pipeline (GitHub Actions → staging) | 4 |
| Sentry + UptimeRobot setup | 2 |
| **Total** | **17 hrs** |

---

## Sprint 1: Infrastructure + Auth + Profile (March 20 — April 2)

**Goal:** Working auth flow on real devices.
**Stories:** S1-INFRA-01, S1-INFRA-02, S1-AUTH-01–05, S1-PROF-01
**Demo:** User signs up, verifies phone, logs in, sets up profile, logs out.

---

## Sprint 2: Food Posting + Images (April 3 — April 16)

**Goal:** Cooks can create posts with photos.
**Stories:** S2-POST-01–03, S2-IMG-01
**Demo:** Cook creates a food post with photo, ingredients, price. Visible in database.

---

## Sprint 3: Discovery + Claiming (April 17 — April 30)

**Goal:** Buyers can find and claim food.
**Stories:** S3-MAP-01, S3-LIST-01, S3-DETAIL-01, S3-CLAIM-01–03, S3-PICKUP-01
**Demo:** Open app → see food on map → tap → claim → get directions → mark picked up.

---

## Sprint 4: Ratings + Notifications + Admin (May 1 — May 14)

**Goal:** Trust system + notifications + admin panel.
**Stories:** S4-RATE-01–02, S4-REPORT-01, S4-NOTIF-01, S4-ADMIN-01
**Demo:** Rate a cook after pickup. Admin views dashboard, manages reports.

---

## Sprint 5: Settings + Urdu + Moderation (May 15 — May 28)

**Goal:** Settings complete. Urdu/RTL live. Photo moderation active.
**Stories:** S5-SET-01, S5-RTL-01, S5-MOD-01, S5-VERIFY-01
**Demo:** Switch app to Urdu. Full RTL works. Upload photo — moderation runs.

---

## Sprint 6: QA + Polish + Launch (May 29 — June 12)

**Goal:** Full regression. Bug fixes. Store submission.
**Stories:** S6-QA-01
**Demo:** Complete walkthrough on both platforms, both languages.
**Buffer:** 1 week (June 13–20) for App Store review and fixes.

---

## 🏁 Milestone Map

| Milestone | Sprint | Deliverable | Payment |
|-----------|--------|-------------|---------|
| M1 — Kickoff | Sprint 0 | Environments ready | $3,000 |
| M2 — Core Flow | Sprint 3 | Post → discover → claim → pickup | $4,000 |
| M3 — UAT | Sprint 6 | Full product UAT passed | $3,500 |
| M4 — Launch | Post-Sprint 6 | Published to stores | $2,500 |

---

## 📋 Velocity Tracking

| Sprint | Planned Pts | Completed | Velocity | Notes |
|--------|------------|-----------|----------|-------|
| Sprint 1 | 7 | — | — | — |
| Sprint 2 | 5 | — | — | — |
| Sprint 3 | 8 | — | — | — |
| Sprint 4 | 6 | — | — | — |
| Sprint 5 | 4 | — | — | — |
| Sprint 6 | 1 | — | — | — |
