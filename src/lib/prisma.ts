/**
 * Prisma client singleton (issue #3).
 *
 * Prisma 7 uses the "client" query engine, which connects through a driver
 * adapter — here `@prisma/adapter-pg` (node-postgres). We cache the instance on
 * `globalThis` in non-production so Next.js hot-reload doesn't open a new
 * connection pool on every reload.
 *
 * Import this everywhere instead of instantiating PrismaClient directly.
 * NOTE: this module is for the Node.js runtime only — never import it into
 * Edge middleware (use `@/lib/auth` token verification there instead).
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import { env } from "@/lib/env";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient(): PrismaClient {
  const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
