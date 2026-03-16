import { Router } from 'express';
import { auth } from '../middleware/auth';

// Reference: docs/sdlc-phases/phase7_architecture.md Section 4, rows 24-27

export const documentRouter = Router();

documentRouter.get('/:id/export/md', auth, async (req, res, next) => {
  // TODO: Implement — return raw markdown
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

documentRouter.get('/:id/export/docx', auth, async (req, res, next) => {
  // TODO: Implement — markdown → DOCX via docx-js. See server/src/export/docxGenerator.ts
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});

documentRouter.get('/:id/export/pdf', auth, async (req, res, next) => {
  // TODO: Implement — DOCX → PDF via LibreOffice headless
  res.status(501).json({ error: { code: 'NOT_IMPLEMENTED', message: 'Not yet implemented.' } });
});
