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
    return required("JWT_SECRET");
  },
} as const;
