import { Router } from 'express';
import { auth, AuthRequest } from '../middleware/auth';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-003
// All endpoints: docs/sdlc-phases/phase7_architecture.md Section 4, rows 11-16

export const projectRouter = Router();

projectRouter.get('/', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — list projects
  res.json({ projects: [] });
});

projectRouter.post('/', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — create project + iteration + 8 phases
  // See FLOW-003 Path A
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

projectRouter.get('/:id', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — full project detail
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

projectRouter.patch('/:id', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — update project
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

projectRouter.delete('/:id', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — delete with cascade
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

projectRouter.post('/:id/duplicate', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — duplicate project
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

projectRouter.post('/:id/iterations', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement — create iteration
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

projectRouter.get('/:id/iterations', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement
  res.json({ iterations: [] });
});
