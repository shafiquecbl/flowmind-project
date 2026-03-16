import { Router } from 'express';
import { auth, AuthRequest } from '../middleware/auth';
import { aiChatLimiter } from '../middleware/rateLimiter';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-004 (most complex flow)
// This is the core product endpoint.

export const aiRouter = Router();

aiRouter.post('/chat', auth, aiChatLimiter, async (req: AuthRequest, res, next) => {
  // TODO: Implement full AI chat pipeline:
  // 1. Load prompt template (promptBuilder.ts)
  // 2. Run context compiler (contextCompiler.ts)
  // 3. Resolve model (modelRouter.ts)
  // 4. Decrypt API key (encryption.ts)
  // 5. Call provider with streaming (providers/*.ts)
  // 6. Pipe SSE tokens to response
  // 7. On completion: save messages to DB
  // 8. Check for document header → auto-save document
  // 9. If document saved → trigger brain extraction (async)
  //
  // See FLOW-004 for complete step-by-step logic
  // See FLOW-004 Error Catalogue for all 9 error codes

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.write(`data: ${JSON.stringify({ error: { code: 'NOT_IMPLEMENTED', message: 'AI chat not yet implemented.' } })}\n\n`);
  res.end();
});

aiRouter.get('/models', auth, async (req: AuthRequest, res, next) => {
  // TODO: Return available models based on user's configured API keys
  res.json({ models: [] });
});
