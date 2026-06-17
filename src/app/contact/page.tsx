import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact — WordPress ARG",
};

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <div className="w-full max-w-md space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Contact us</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Send us a message and we&apos;ll get back to you.
        </p>
      </div>
      <ContactForm />
    </main>
  );
}
