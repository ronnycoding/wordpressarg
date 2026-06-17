/**
 * Session tokens & cookie config (issue #4).
 *
 * Edge-safe: uses `jose` for JWT signing/verification (works in both the
 * Node.js and Edge runtimes) and contains NO bcrypt or Prisma imports, so it
 * can be used from middleware. Keep it that way.
 */
import { SignJWT, jwtVerify } from "jose";
import { env } from "@/lib/env";

export const SESSION_COOKIE = "session";

/** Token lifetime: 7 days. Mirror this in the cookie maxAge. */
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface SessionPayload {
  /** User id (JWT `sub`). */
  sub: string;
  email: string;
}

function secret(): Uint8Array {
  return new TextEncoder().encode(env.JWT_SECRET);
}

export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ email: payload.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secret());
}

/** Verify a token. Returns the payload, or `null` if invalid/expired. */
export async function verifySession(
  token: string | undefined,
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), {
      algorithms: ["HS256"],
    });
    if (typeof payload.sub !== "string" || typeof payload.email !== "string") {
      return null;
    }
    return { sub: payload.sub, email: payload.email };
  } catch {
    return null;
  }
}

/** Cookie attributes shared by the set/clear helpers and route handlers. */
export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};
