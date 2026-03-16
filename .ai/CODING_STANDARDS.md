# Coding Standards — FlowMind

## General
- TypeScript strict mode in both frontend and backend.
- No `any` types. Define interfaces for all data structures.
- Use early returns over nested if/else.
- Max function length: ~50 lines. Extract helpers if longer.
- Conventional commits: `feat:`, `fix:`, `refactor:`, `test:`, `chore:`.

## Backend (Express + Prisma)

### File Organization
- Routes in `server/src/routes/` — thin handlers that call services.
- Business logic in `server/src/services/` — never in route handlers.
- AI logic in `server/src/ai/` — prompt building, context compiling, model routing, providers.
- Validation schemas in `server/src/utils/validators.ts` — Zod schemas.
- Crypto in `server/src/crypto/encryption.ts` — AES-256-GCM only.

### Route Pattern
```typescript
// Route handler — thin, delegates to service
router.post('/projects', auth, validate(createProjectSchema), async (req, res, next) => {
  try {
    const result = await projectService.create(req.userId, req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});
```

### Service Pattern
```typescript
// Service — all business logic here
export const projectService = {
  async create(userId: string, data: CreateProjectInput) {
    // 1. Create project
    // 2. Create iteration
    // 3. Create 8 phases
    // 4. Return result
  }
};
```

### Error Handling
```typescript
// Throw AppError — caught by global error handler
throw new AppError('EMAIL_EXISTS', 'An account with this email already exists.', 409);
```

### Database Queries
- Always use Prisma client. No raw SQL.
- Always include `where: { userId }` on queries for user-owned resources.
- Use transactions for multi-table operations.

## Frontend (Next.js + Tailwind)

### File Organization
- Pages in `apps/web/app/` — App Router structure.
- Reusable components in `apps/web/components/` — grouped by feature.
- Hooks in `apps/web/lib/hooks/` — custom React hooks.
- API client in `apps/web/lib/api.ts`.

### Component Pattern
```tsx
// Functional component with explicit types
interface Props {
  project: Project;
  onDelete: (id: string) => void;
}

export function ProjectCard({ project, onDelete }: Props) {
  // hooks first, then handlers, then render
}
```

### Styling
- Tailwind utility classes only. No inline `style={}` except for dynamic values.
- Use CSS variables for theme colors: `text-[var(--color-text-primary)]` or Tailwind's built-in dark mode.
- Responsive: mobile-first not required (desktop web app), but test at 1920, 1440, 1280, 1024.

### State Management
- React Context + useReducer for auth state and theme.
- TanStack Query (React Query) for all server state. No manual fetch + useState.
- No Redux.

### API Calls
```typescript
// Always use the api utility — never raw fetch
import { api } from '@/lib/api';

const projects = await api.get<Project[]>('/projects');
const result = await api.post<CreateProjectResponse>('/projects', { name, clientName, color });
```

## Testing
- Backend: Jest for unit tests. Supertest for API integration tests.
- Frontend: React Testing Library for component tests.
- Every service function should have at least one happy-path test.
- Every error code in the error catalogue should have a test that triggers it.
