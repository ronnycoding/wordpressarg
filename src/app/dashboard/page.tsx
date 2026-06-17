import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { LogoutButton } from "@/components/auth/LogoutButton";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="flex flex-1 flex-col gap-6 p-8">
      <header className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Signed in as {user.email}
          </p>
        </div>
        <LogoutButton />
      </header>

      <section className="flex flex-col gap-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          You are authenticated. Protected content lives here.
        </p>
        <Link
          href="/dashboard/contacts"
          className="text-sm font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
        >
          View contact submissions →
        </Link>
      </section>
    </main>
  );
}
