import { Router } from 'express';
import { auth, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { loginLimiter } from '../middleware/rateLimiter';
import { signupSchema, loginSchema } from '../utils/validators';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-001
// All endpoints: docs/sdlc-phases/phase7_architecture.md Section 4, rows 1-10

export const authRouter = Router();

authRouter.post('/signup', validate(signupSchema), async (req, res, next) => {
  // TODO: Implement — see FLOW-001 Path A
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Signup not yet implemented.' } });
});

authRouter.post('/login', loginLimiter, validate(loginSchema), async (req, res, next) => {
  // TODO: Implement — see FLOW-001 Path B
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Login not yet implemented.' } });
});

authRouter.get('/me', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — see FLOW-001 Path B step 2
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

authRouter.post('/logout', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — see FLOW-001 Path C
  res.status(200).json({ message: 'Logged out successfully.' });
});

authRouter.put('/profile', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — see FLOW-002 step 5
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

authRouter.put('/api-keys', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — see FLOW-002 step 8
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

authRouter.get('/api-keys', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — see FLOW-002 API contracts
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

authRouter.put('/model-preferences', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

authRouter.put('/password', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

authRouter.delete('/account', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — GDPR cascade delete
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});
