import { Router } from 'express';
import { auth, AuthRequest } from '../middleware/auth';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-007

export const changeRequestRouter = Router();

changeRequestRouter.get('/:id/change-requests', auth, async (req: AuthRequest, res, next) => {
  res.json({ changeRequests: [] });
});

changeRequestRouter.post('/:id/change-requests', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — create CR + calculate cascade. See FLOW-007 steps 1-5
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

changeRequestRouter.post('/:id/change-requests/:crId/approve', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — approve + cascade. See FLOW-007 steps 8-11
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

changeRequestRouter.post('/:id/change-requests/:crId/reject', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});
