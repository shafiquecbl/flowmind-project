import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { AppError } from './errorHandler';

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const fields: Record<string, string> = {};
      for (const issue of result.error.issues) {
        fields[issue.path.join('.')] = issue.message;
      }
      return next(new AppError('VALIDATION_ERROR', 'Invalid input.', 400, fields));
    }
    req.body = result.data;
    next();
  };
}
