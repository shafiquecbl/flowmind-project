# CLAUDE.md — Auto-loaded by Claude Code

## Project
FlowMind — AI-powered SDLC workspace. Monorepo: apps/web (Next.js 15), server (Express + Prisma + PostgreSQL), prompts/sdlc (8 phase agent prompts).

## Before doing anything
Read `.ai/AGENT_GUIDE.md` for full context, then `.ai/TASK_QUEUE.md` for current tasks.

## Commands
```bash
# Backend
cd server && npm run dev          # Start dev server (port 4000)
cd server && npx prisma migrate dev  # Run migrations
cd server && npx prisma db seed   # Seed demo data
cd server && npm run lint         # ESLint
cd server && npm run typecheck    # TypeScript check

# Frontend
cd apps/web && npm run dev        # Start Next.js (port 3000)
cd apps/web && npm run lint
cd apps/web && npm run typecheck
```

## Rules
- Always run `npm run lint && npm run typecheck` after changes
- All API endpoints must match contracts in `.ai/context/phase6_flows.md`
- All UI screens must match specs in `.ai/context/phase5_wireframes.md`
- Database schema is defined in `.ai/context/phase7_architecture.md` Section 3
- Use Zod for all request body validation
- Use Prisma for all database queries — no raw SQL
- API keys encrypted with AES-256-GCM — never logged, never returned in full
- JWT_SECRET must never have a fallback default — server must crash if missing

## After completing work
1. Update `.ai/TASK_QUEUE.md` — mark completed tasks as DONE
2. Update `.ai/HANDOFF_LOG.md` with what you did and how to continue
3. Commit with conventional format: `feat:`, `fix:`, `refactor:`, `test:`
