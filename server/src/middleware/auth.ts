import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from './errorHandler';

// Reference: docs/sdlc-phases/phase6_flows.md FLOW-001

export interface AuthRequest extends Request {
  userId?: string;
}

export function auth(req: AuthRequest, _res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return next(new AppError('UNAUTHORIZED', 'No token provided.', 401));
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch {
    next(new AppError('INVALID_TOKEN', 'Session expired. Please log in again.', 401));
  }
}
