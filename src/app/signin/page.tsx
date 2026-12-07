import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { Editable } from "@/components/Editable";
import { readSessionAccount } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your UnVoce account.",
};

type Props = {
  searchParams: Promise<{ next?: string }>;
};

export default function SignInPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-xl px-5 py-14 text-mist-dim">Loading…</p>}>
      <SignInContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SignInContent({ searchParams }: Props) {
  const user = await readSessionAccount();
  const params = await searchParams;
  if (user) redirect("/account");

  return (
    <div className="mx-auto max-w-xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-10">
        <Editable as="h1" id="signin.title" className="font-display text-5xl text-mist md:text-6xl" text="Sign in" />
        <Editable as="p" multiline id="signin.body" className="mt-4 text-mist-dim" text="Welcome back. Use the email and password from your account." />
      </div>
      <AuthForm mode="signin" nextPath={params.next} />
    </div>
  );
}
