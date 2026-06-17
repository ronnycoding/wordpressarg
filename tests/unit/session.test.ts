import { describe, it, expect } from "vitest";
import { SignJWT } from "jose";
import { signSession, verifySession } from "@/lib/session";

describe("session tokens", () => {
  it("signs and verifies a session round-trip", async () => {
    const token = await signSession({ sub: "user-1", email: "a@b.com" });
    const payload = await verifySession(token);
    expect(payload).toEqual({ sub: "user-1", email: "a@b.com" });
  });

  it("returns null for an undefined token", async () => {
    expect(await verifySession(undefined)).toBeNull();
  });

  it("returns null for a tampered token", async () => {
    const token = await signSession({ sub: "user-1", email: "a@b.com" });
    expect(await verifySession(token + "tampered")).toBeNull();
  });

  it("rejects a token signed with a different secret", async () => {
    const forged = await new SignJWT({ email: "a@b.com" })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject("user-1")
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode("a-completely-different-secret-value-xyz"));
    expect(await verifySession(forged)).toBeNull();
  });

  it("rejects an expired token", async () => {
    const expired = await new SignJWT({ email: "a@b.com" })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject("user-1")
      .setExpirationTime("-1s")
      .sign(new TextEncoder().encode(process.env.JWT_SECRET!));
    expect(await verifySession(expired)).toBeNull();
  });
});
