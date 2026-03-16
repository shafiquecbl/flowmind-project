import { Router } from 'express';
import { auth, AuthRequest } from '../middleware/auth';

export const memoryRouter = Router();

memoryRouter.get('/', auth, async (req: AuthRequest, res, next) => {
  res.json({ memories: [] });
});

memoryRouter.delete('/:id', auth, async (req: AuthRequest, res, next) => {
  // TODO: Implement
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});
