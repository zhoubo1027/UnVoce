import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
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
        <h1 className="font-display text-5xl text-mist md:text-6xl">Sign in</h1>
        <p className="mt-4 text-mist-dim">Welcome back. Use the email and password from your account.</p>
      </div>
      <AuthForm mode="signin" nextPath={params.next} />
    </div>
  );
}
