import { z } from "zod";

// Messages are internal markers, not user-facing copy — callers map a
// failed field to its own localized string (see CtaForm's requiredError).
export const leadSchema = z.object({
  name: z.string().trim().min(1).max(200),
  contact: z.string().trim().min(3).max(200),
  project: z.string().trim().min(1).max(4000),
  category: z.string().max(50).optional().default(""),
  // Honeypot: real visitors never see or fill this field. Any value here
  // means a bot filled the form — accept silently, forward nowhere.
  company: z.string().max(0).optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;
