import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AuthForm } from "@/components/auth/AuthForm";

export default async function LoginPage() {
  // Already authenticated users skip the login form.
  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <Suspense>
        <AuthForm mode="login" />
      </Suspense>
    </main>
  );
}
