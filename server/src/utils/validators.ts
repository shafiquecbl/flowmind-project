import { z } from 'zod';

// Zod schemas for request validation.
// Reference: docs/sdlc-phases/phase6_flows.md (API contracts per flow)

export const signupSchema = z.object({
  email: z.string().email('Invalid email format.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, 'Password is required.'),
});

export const createProjectSchema = z.object({
  name: z.string().min(1, 'Project name is required.').max(200),
  clientName: z.string().max(200).optional(),
  color: z.string().default('#534AB7'),
  ideaDescription: z.string().optional(),
});

export const updateProfileSchema = z.object({
  profileType: z.enum(['individual', 'company']).optional(),
  name: z.string().min(1).optional(),
  title: z.string().optional(),
  location: z.string().optional(),
  techStack: z.array(z.string()).optional(),
  companyName: z.string().optional(),
  companyTagline: z.string().optional(),
  hourlyRate: z.number().positive().optional(),
  currency: z.enum(['PKR', 'USD', 'EUR', 'GBP']).optional(),
  isOnboardingComplete: z.boolean().optional(),
});

export const apiKeySchema = z.object({
  provider: z.enum(['anthropic', 'google', 'openai']),
  key: z.string().min(10, 'API key is too short.'),
});

export const chatMessageSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().min(1),
  })),
  phaseId: z.string().uuid(),
  iterationId: z.string().uuid(),
  phaseNumber: z.number().int().min(1).max(8),
  model: z.string().optional(),
});
