import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        WordPress ARG
      </h1>
      <p className="max-w-md text-base text-zinc-600 dark:text-zinc-400">
        App web con login (JWT) y formulario de contacto.
      </p>
      <nav className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium">
        <Link
          href="/login"
          className="rounded-md bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Sign in
        </Link>
        <Link
          href="/register"
          className="rounded-md border border-zinc-300 px-4 py-2 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Create account
        </Link>
        <Link
          href="/contact"
          className="underline underline-offset-4"
        >
          Contact us
        </Link>
      </nav>
    </main>
  );
}
