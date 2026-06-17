/**
 * Shared zod validation schemas (issue #4 auth, extended in #6 contact).
 * Centralized so route handlers and the UI can share the same contracts.
 */
import { z } from "zod";

// bcrypt only considers the first 72 bytes of a password; cap length so the
// limit is explicit and to avoid unbounded hashing work.
export const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address").max(254),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(72, "Password must be at most 72 characters"),
});

export type Credentials = z.infer<typeof credentialsSchema>;

// Contact-form submission (issue #6). Lengths are bounded to avoid abuse;
// React escapes output on render, so no HTML sanitization is needed here.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().toLowerCase().email("Invalid email address").max(254),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
