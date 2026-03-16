# Task Queue — Sprint 0

## Status Legend
- READY: Available to work on
- IN_PROGRESS: Currently being built
- REVIEW: Code written, needs testing
- DONE: Merged and verified
- BLOCKED: Waiting on dependency

## Tasks

| # | Task | Story Ref | Status | Agent | Files | Notes |
|---|------|-----------|--------|-------|-------|-------|
| 0.1 | Create monorepo structure (apps/web, server, prompts, .ai) | S0-INFRA-01 | READY | — | Root package.json, workspace config | Use npm workspaces |
| 0.2 | Initialize Next.js 15 app with App Router + Tailwind | S0-INFRA-03 | READY | — | apps/web/* | Use `create-next-app` with TypeScript |
| 0.3 | Initialize Express server with TypeScript | S0-INFRA-02 | READY | — | server/src/index.ts, tsconfig.json | Include CORS, JSON parsing, helmet |
| 0.4 | Create Prisma schema (all 8 tables) | S0-INFRA-02 | BLOCKED | — | server/prisma/schema.prisma | Depends on 0.3. Schema from phase7_architecture.md Section 3 |
| 0.5 | Run initial migration + create seed script | S0-INFRA-02 | BLOCKED | — | server/prisma/seed.ts | Depends on 0.4. Seed: 1 admin user, demo project data |
| 0.6 | Health endpoint (GET /api/health) | S0-INFRA-02 | BLOCKED | — | server/src/routes/health.ts | Depends on 0.3. Returns { status, version, db, timestamp } |
| 0.7 | Startup validation (JWT_SECRET, ENCRYPTION_KEY) | S0-INFRA-02 | BLOCKED | — | server/src/index.ts | Depends on 0.3. Hard crash if missing. |
| 0.8 | Frontend routing structure | S0-INFRA-03 | BLOCKED | — | apps/web/app/* | Depends on 0.2. All routes from phase5_wireframes.md nav map |
| 0.9 | Auth context provider + API client utility | S0-INFRA-03 | BLOCKED | — | apps/web/lib/auth.ts, api.ts | Depends on 0.2 |
| 0.10 | GitHub Actions CI (lint + typecheck) | S0-INFRA-01 | READY | — | .github/workflows/ci.yml | Can do immediately |
| 0.11 | .env.example files + Sentry + UptimeRobot config | S0-INFRA-01 | READY | — | .env.example files | Document all env vars from phase7 Section 7 |

## Parallel Tracks
- **Track A (Backend):** 0.3 → 0.4 → 0.5 → 0.6 → 0.7
- **Track B (Frontend):** 0.2 → 0.8 → 0.9
- **Track C (DevOps):** 0.1, 0.10, 0.11 (no dependencies)
