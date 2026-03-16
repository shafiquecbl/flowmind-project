import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { PrismaClient } from '@prisma/client';
import { logger } from './utils/logger';
import { errorHandler } from './middleware/errorHandler';
import { authRouter } from './routes/auth';
import { projectRouter } from './routes/projects';
import { phaseRouter } from './routes/phases';
import { aiRouter } from './routes/ai';
import { documentRouter } from './routes/documents';
import { changeRequestRouter } from './routes/changeRequests';
import { memoryRouter } from './routes/memory';

// ─── Startup Validation ─────────────────────────────────────
// Server MUST NOT start without required env vars.
// Reference: docs/sdlc-phases/phase7_architecture.md Section 7

const required = ['DATABASE_URL', 'JWT_SECRET', 'ENCRYPTION_KEY', 'FRONTEND_URL', 'NODE_ENV'];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`FATAL: ${key} is not set. Server cannot start.`);
    process.exit(1);
  }
}
if (process.env.JWT_SECRET === 'dev-secret-change-me' || process.env.JWT_SECRET === 'CHANGE_ME_TO_64_CHAR_RANDOM_HEX_STRING') {
  console.error('FATAL: JWT_SECRET must be changed from default. Server cannot start.');
  process.exit(1);
}

// ─── Initialize ─────────────────────────────────────────────

export const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 4000;

// ─── Middleware ──────────────────────────────────────────────

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: '5mb' }));

// ─── Routes ─────────────────────────────────────────────────

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      status: 'ok',
      version: '1.0.0',
      database: 'connected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  } catch {
    res.status(503).json({
      status: 'degraded',
      database: 'disconnected',
      timestamp: new Date().toISOString(),
    });
  }
});

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/projects', projectRouter);
app.use('/api/v1/projects', phaseRouter);
app.use('/api/v1/ai', aiRouter);
app.use('/api/v1/documents', documentRouter);
app.use('/api/v1/projects', changeRequestRouter);
app.use('/api/v1/memory', memoryRouter);

// ─── Error Handler ──────────────────────────────────────────

app.use(errorHandler);

// ─── Start ──────────────────────────────────────────────────

app.listen(PORT, () => {
  logger.info(`FlowMind server running on port ${PORT} (${process.env.NODE_ENV})`);
});

export default app;
