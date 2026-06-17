import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 16).replace("T", " ") + " UTC";
}

export default async function ContactsPage() {
  await requireUser();

  const contacts = await prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      message: true,
      createdAt: true,
      userId: true,
    },
  });

  return (
    <main className="flex flex-1 flex-col gap-6 p-8">
      <header className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <h1 className="text-2xl font-semibold tracking-tight">
          Contact submissions
        </h1>
        <Link
          href="/dashboard"
          className="text-sm font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
        >
          ← Dashboard
        </Link>
      </header>

      {contacts.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          No submissions yet.
        </p>
      ) : (
        <ul className="space-y-4">
          {/* React escapes all interpolated values by default — no XSS. */}
          {contacts.map((c) => (
            <li
              key={c.id}
              className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-medium">{c.name}</span>
                <span className="text-xs text-zinc-500">
                  {formatDate(c.createdAt)}
                </span>
              </div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                {c.email}
                {c.userId ? (
                  <span className="ml-2 rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    registered user
                  </span>
                ) : null}
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm">{c.message}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
