/**
 * Server-side session helpers for Server Components & route handlers (issue #4).
 * Reads the session cookie via `next/headers`. Node.js runtime only.
 */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE,
  verifySession,
  type SessionPayload,
} from "@/lib/session";

/** Returns the current session payload, or `null` if not authenticated. */
export async function getCurrentUser(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  return verifySession(token);
}

/**
 * Guard for protected Server Components / pages. Returns the session or
 * redirects to `/login` when there is none.
 */
export async function requireUser(): Promise<SessionPayload> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
