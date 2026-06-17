import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    user: { findUnique: vi.fn(), create: vi.fn() },
  },
}));

const cookieStore = { get: vi.fn() };
vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => cookieStore),
}));

import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { signSession, SESSION_COOKIE } from "@/lib/session";
import { POST as register } from "@/app/api/auth/register/route";
import { POST as login } from "@/app/api/auth/login/route";
import { GET as me } from "@/app/api/auth/me/route";

const findUnique = prisma.user.findUnique as unknown as Mock;
const create = prisma.user.create as unknown as Mock;

function postJson(body: unknown): Request {
  return new Request("http://localhost/api", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  cookieStore.get.mockReturnValue(undefined);
});

describe("POST /api/auth/register", () => {
  it("creates a user, returns 201 and sets a session cookie", async () => {
    findUnique.mockResolvedValue(null);
    create.mockResolvedValue({ id: "u1", email: "a@b.com" });

    const res = await register(postJson({ email: "a@b.com", password: "Password123!" }));
    expect(res.status).toBe(201);
    expect((await res.json()).user).toEqual({ id: "u1", email: "a@b.com" });
    expect(res.cookies.get(SESSION_COOKIE)?.value).toBeTruthy();
  });

  it("returns 409 for a duplicate email", async () => {
    findUnique.mockResolvedValue({ id: "u1" });
    const res = await register(postJson({ email: "a@b.com", password: "Password123!" }));
    expect(res.status).toBe(409);
  });

  it("returns 400 for invalid input", async () => {
    const res = await register(postJson({ email: "nope", password: "x" }));
    expect(res.status).toBe(400);
  });
});

describe("POST /api/auth/login", () => {
  it("returns 200 + cookie for valid credentials", async () => {
    findUnique.mockResolvedValue({
      id: "u1",
      email: "a@b.com",
      passwordHash: await hashPassword("Password123!"),
    });
    const res = await login(postJson({ email: "a@b.com", password: "Password123!" }));
    expect(res.status).toBe(200);
    expect(res.cookies.get(SESSION_COOKIE)?.value).toBeTruthy();
  });

  it("returns a generic 401 for a wrong password", async () => {
    findUnique.mockResolvedValue({
      id: "u1",
      email: "a@b.com",
      passwordHash: await hashPassword("Password123!"),
    });
    const res = await login(postJson({ email: "a@b.com", password: "wrong-pass-1" }));
    expect(res.status).toBe(401);
    expect((await res.json()).error).toBe("Invalid email or password");
  });

  it("returns a generic 401 for an unknown email (no enumeration)", async () => {
    findUnique.mockResolvedValue(null);
    const res = await login(postJson({ email: "ghost@b.com", password: "Password123!" }));
    expect(res.status).toBe(401);
    expect((await res.json()).error).toBe("Invalid email or password");
  });
});

describe("GET /api/auth/me", () => {
  it("returns the user for a valid session", async () => {
    const token = await signSession({ sub: "u1", email: "a@b.com" });
    cookieStore.get.mockReturnValue({ value: token });
    findUnique.mockResolvedValue({ id: "u1", email: "a@b.com" });

    const res = await me();
    expect(res.status).toBe(200);
    expect((await res.json()).user).toEqual({ id: "u1", email: "a@b.com" });
  });

  it("returns 401 with no session", async () => {
    const res = await me();
    expect(res.status).toBe(401);
  });
});
