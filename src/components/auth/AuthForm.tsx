"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/ui/FormField";
import { Alert } from "@/components/ui/Alert";

type Mode = "login" | "register";

const COPY: Record<Mode, { title: string; submit: string; altText: string; altHref: string; altLabel: string }> = {
  login: {
    title: "Sign in",
    submit: "Sign in",
    altText: "Don't have an account?",
    altHref: "/register",
    altLabel: "Create one",
  },
  register: {
    title: "Create account",
    submit: "Create account",
    altText: "Already have an account?",
    altHref: "/login",
    altLabel: "Sign in",
  },
};

/**
 * Only allow redirects to same-origin relative paths to prevent open-redirect
 * via the `?next=` param (security review H1).
 */
function safeNext(next: string | null): string {
  if (next && next.startsWith("/") && !next.startsWith("//")) {
    return next;
  }
  return "/dashboard";
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const copy = COPY[mode];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);
    setPending(true);

    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const dest = safeNext(searchParams.get("next"));
        router.push(dest);
        router.refresh();
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (data?.issues) {
        setFieldErrors({
          email: data.issues.email?.[0],
          password: data.issues.password?.[0],
        });
      }
      setFormError(data?.error ?? "Something went wrong. Please try again.");
    } catch {
      setFormError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-sm space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">{copy.title}</h1>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {formError ? <Alert tone="error">{formError}</Alert> : null}

        <FormField label="Email" htmlFor="email" error={fieldErrors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={pending}
          />
        </FormField>

        <FormField label="Password" htmlFor="password" error={fieldErrors.password}>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={pending}
          />
        </FormField>

        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Please wait…" : copy.submit}
        </Button>
      </form>

      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {copy.altText}{" "}
        <Link
          href={copy.altHref}
          className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
        >
          {copy.altLabel}
        </Link>
      </p>
    </div>
  );
}
