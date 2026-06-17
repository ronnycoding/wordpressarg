/**
 * Development seed (issue #3). Optional — run with `npm run db:seed`.
 * Creates a demo user and a couple of contact submissions so the dashboard
 * has data during development. Idempotent via upsert.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter, log: ["error"] });

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@wordpressarg.test" },
    update: {},
    create: { email: "demo@wordpressarg.test", passwordHash },
  });

  const existing = await prisma.contact.count({ where: { userId: user.id } });
  if (existing === 0) {
    await prisma.contact.createMany({
      data: [
        {
          name: "Ada Lovelace",
          email: "ada@example.com",
          message: "Hello from the seed data!",
          userId: user.id,
        },
        {
          name: "Anonymous Visitor",
          email: "visitor@example.com",
          message: "An anonymous contact submission.",
        },
      ],
    });
  }

  console.log(`Seeded demo user (${user.email}) and contact submissions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
