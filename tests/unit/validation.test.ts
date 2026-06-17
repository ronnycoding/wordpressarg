import { describe, it, expect } from "vitest";
import { credentialsSchema, contactSchema } from "@/lib/validation";

describe("credentialsSchema", () => {
  it("accepts valid credentials and normalizes email", () => {
    const result = credentialsSchema.safeParse({
      email: "  USER@Example.COM ",
      password: "Password123!",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("user@example.com");
  });

  it("rejects an invalid email", () => {
    expect(credentialsSchema.safeParse({ email: "nope", password: "Password1" }).success).toBe(false);
  });

  it("rejects a short password", () => {
    expect(credentialsSchema.safeParse({ email: "a@b.com", password: "short" }).success).toBe(false);
  });

  it("rejects a password longer than 72 chars (bcrypt limit)", () => {
    expect(
      credentialsSchema.safeParse({ email: "a@b.com", password: "x".repeat(73) }).success,
    ).toBe(false);
  });
});

describe("contactSchema", () => {
  it("accepts a valid submission", () => {
    expect(
      contactSchema.safeParse({ name: "Ada", email: "ada@b.com", message: "Hi" }).success,
    ).toBe(true);
  });

  it("rejects empty name and message", () => {
    const result = contactSchema.safeParse({ name: "", email: "ada@b.com", message: "" });
    expect(result.success).toBe(false);
  });

  it("rejects a message over 2000 chars", () => {
    expect(
      contactSchema.safeParse({ name: "Ada", email: "ada@b.com", message: "x".repeat(2001) }).success,
    ).toBe(false);
  });
});
