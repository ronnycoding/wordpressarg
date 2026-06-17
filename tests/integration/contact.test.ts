import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";

vi.mock("@/lib/prisma", () => ({
  prisma: { contact: { create: vi.fn() } },
}));

const cookieStore = { get: vi.fn() };
vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => cookieStore),
}));

import { prisma } from "@/lib/prisma";
import { signSession } from "@/lib/session";
import { POST as contact } from "@/app/api/contact/route";

const create = prisma.contact.create as unknown as Mock;

function postJson(body: unknown): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  cookieStore.get.mockReturnValue(undefined);
});

describe("POST /api/contact", () => {
  it("persists an anonymous submission (userId null) and returns 201", async () => {
    create.mockResolvedValue({ id: "c1" });
    const res = await contact(
      postJson({ name: "Ada", email: "ada@b.com", message: "Hello" }),
    );
    expect(res.status).toBe(201);
    expect((await res.json()).id).toBe("c1");
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ userId: null }) }),
    );
  });

  it("associates the submission with the authenticated user", async () => {
    create.mockResolvedValue({ id: "c2" });
    cookieStore.get.mockReturnValue({
      value: await signSession({ sub: "u1", email: "a@b.com" }),
    });
    const res = await contact(
      postJson({ name: "Ada", email: "ada@b.com", message: "Hi" }),
    );
    expect(res.status).toBe(201);
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ userId: "u1" }) }),
    );
  });

  it("returns 400 for invalid input", async () => {
    const res = await contact(postJson({ name: "", email: "bad", message: "" }));
    expect(res.status).toBe(400);
    expect(create).not.toHaveBeenCalled();
  });
});
