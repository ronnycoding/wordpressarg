/**
 * Centralized, type-safe access to environment variables.
 * Downstream issues (#3 DB, #4 Auth) should read config from here rather than
 * touching `process.env` directly, so missing vars fail fast and loudly.
 */

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  /** PostgreSQL connection string (consumed by Prisma in #3). */
  get DATABASE_URL(): string {
    return required("DATABASE_URL");
  },
  /** Secret used to sign JWT session tokens (consumed by auth in #4). */
  get JWT_SECRET(): string {
    const value = required("JWT_SECRET");
    if (value.length < 32 || value === "change-me-to-a-long-random-secret") {
      throw new Error(
        "JWT_SECRET must be a strong random value of at least 32 characters. " +
          "Generate one with: openssl rand -base64 32",
      );
    }
    return value;
  },
} as const;
