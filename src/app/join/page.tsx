import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { Editable } from "@/components/Editable";
import { readSessionAccount } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create an UnVoce account to share technique, repertoire, tips, and advice.",
};

type Props = {
  searchParams: Promise<{ next?: string }>;
};

export default function JoinPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<AccountShell title="Create an account" />}>
      <JoinContent searchParams={searchParams} />
    </Suspense>
  );
}

async function JoinContent({ searchParams }: Props) {
  const user = await readSessionAccount();
  const params = await searchParams;
  if (user) redirect("/account");

  return (
    <AccountShell
      title="Create an account"
      lede="Your name is how other players will know a note came from you. Pick a password you can remember."
    >
      <AuthForm mode="signup" nextPath={params.next} />
    </AccountShell>
  );
}

function AccountShell({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-10">
        <Editable as="h1" id="join.title" className="font-display text-5xl text-mist md:text-6xl" text={title} />
        {lede ? <Editable as="p" multiline id="join.lede" className="mt-4 text-mist-dim" text={lede} /> : null}
      </div>
      {children}
    </div>
  );
}
