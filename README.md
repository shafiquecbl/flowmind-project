# FlowMind — AI-Powered SDLC Workspace

From raw idea → 8 structured phases → production-grade documentation.

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp server/.env.example server/.env
# Edit .env with your DATABASE_URL, JWT_SECRET, ENCRYPTION_KEY

# Database
cd server && npx prisma migrate dev && npx prisma db seed

# Run development
npm run dev
# → Backend: http://localhost:4000
# → Frontend: http://localhost:3000
```

## Project Structure

```
flowmind/
├── .ai/                  # AI agent brain (context, tasks, handoff)
├── apps/web/             # Next.js 15 frontend
├── server/               # Express + Prisma backend
├── prompts/sdlc/         # 8 phase agent prompts + brain extractor
├── docs/                 # SDLC phase outputs, case studies, design docs
└── .github/workflows/    # CI/CD
```

## For AI Coding Agents

If you're an AI agent (Claude Code, Cursor, Augment, etc.), start by reading:
1. `.ai/AGENT_GUIDE.md` — master instructions
2. `.ai/TASK_QUEUE.md` — current tasks
3. `.ai/CODING_STANDARDS.md` — how to write code

## Tech Stack

- **Frontend:** Next.js 15 (App Router) + Tailwind CSS + React Query
- **Backend:** Node.js + Express + TypeScript + Prisma
- **Database:** PostgreSQL
- **AI Providers:** Anthropic (Claude), Google (Gemini), OpenAI (GPT)
- **Export:** docx-js (DOCX), LibreOffice (PDF)

## Documentation

All SDLC phase outputs live in `docs/`:
- [System Design](docs/design/system_design.md)
- [Feature List](docs/sdlc-phases/phase2_features.md)
- [Scope Document](docs/sdlc-phases/phase3_scope.md)
- [User Stories](docs/sdlc-phases/phase4_stories.md)
- [Wireframes](docs/sdlc-phases/phase5_wireframes.md)
- [Flow Documentation](docs/sdlc-phases/phase6_flows.md)
- [Architecture](docs/sdlc-phases/phase7_architecture.md)
- [Sprint Plan](docs/sdlc-phases/phase8_sprint_plan.md)
- [AI Agent Strategy](docs/design/ai_agent_dev_strategy.md)
