import { z } from 'zod';
import { STATUSES } from '../models/Application.js';

const optionalDate = z
  .union([z.string().trim().min(1), z.null(), z.literal('')])
  .optional()
  .transform((v, ctx) => {
    if (v === undefined) return undefined;
    if (v === null || v === '') return null;
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Enter a valid date' });
      return z.NEVER;
    }
    return d;
  });

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === '' || /^https?:\/\/\S+\.\S+/.test(v), 'Enter a full link starting with http:// or https://')
  .optional();

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(60),
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

const applicationFields = {
  company: z.string({ required_error: 'Company is required' }).trim().min(1, 'Company is required').max(80),
  role: z.string({ required_error: 'Role is required' }).trim().min(1, 'Role is required').max(80),
  status: z.enum(STATUSES),
  location: z.string().trim().max(80),
  jobUrl: optionalUrl,
  appliedDate: optionalDate,
  followUpDate: optionalDate,
  notes: z.string().trim().max(2000),
};

export const createApplicationSchema = z
  .object({ ...applicationFields, status: applicationFields.status.optional(), location: applicationFields.location.optional(), notes: applicationFields.notes.optional() })
  .strict();

export const updateApplicationSchema = z
  .object(applicationFields)
  .partial()
  .strict()
  .refine((v) => Object.keys(v).length > 0, 'Send at least one field to update');

export const statusSchema = z.object({ status: z.enum(STATUSES) }).strict();

export const listQuerySchema = z.object({
  status: z.enum(STATUSES).optional(),
  search: z.string().trim().max(80).optional(),
  sort: z.enum(['updated', 'company', 'followUp']).default('updated'),
});
