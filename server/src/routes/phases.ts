import { Router } from 'express';
import { auth, AuthRequest } from '../middleware/auth';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-006
// Endpoints: docs/sdlc-phases/phase7_architecture.md Section 4, rows 17, 20-23

export const phaseRouter = Router();

phaseRouter.get('/:id/phases/:num/chats', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — get chat history for phase
  res.json({ chats: [] });
});

phaseRouter.post('/:id/phases/:num/documents', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — save/version document. See FLOW-005
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

phaseRouter.get('/:id/phases/:num/documents', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — get all document versions
  res.json({ documents: [] });
});

phaseRouter.post('/:id/phases/:num/handoff', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — update handoff criteria. See FLOW-006
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

phaseRouter.post('/:id/phases/:num/complete', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — complete phase + unlock next. See FLOW-006
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});
