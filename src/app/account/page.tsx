import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/app/account/actions";
import { Editable } from "@/components/Editable";
import { getInstrument } from "@/data/instruments";
import { readSessionAccount } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Account",
  description: "Your UnVoce account.",
};

export default function AccountPage() {
  return (
    <Suspense fallback={<p className="mx-auto max-w-xl px-5 py-14 text-mist-dim">Loading…</p>}>
      <AccountContent />
    </Suspense>
  );
}

async function AccountContent() {
  const user = await readSessionAccount();

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-5 py-14 md:px-8 md:py-20">
        <Editable as="h1" id="account.title" className="font-display text-5xl text-mist md:text-6xl" text="Your account" />
        <Editable as="p" multiline id="account.guest" className="mt-4 text-mist-dim" text="Create an account to share technique, repertoire, tips, and advice under your name." />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/join"
            className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            <Editable id="account.create" text="Create an account" />
          </Link>
          <Link
            href="/signin"
            className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
          >
            <Editable id="account.signin" text="Sign in" />
          </Link>
        </div>
      </div>
    );
  }

  const instrument = user.instrument ? getInstrument(user.instrument) : undefined;
  const joined = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-xl px-5 py-14 md:px-8 md:py-20">
      <Editable as="h1" id="account.title" className="font-display text-5xl text-mist md:text-6xl" text="Your account" />
      <p className="mt-4 text-mist-dim">Signed in as {user.name}.</p>

      <dl className="mt-10 space-y-5 border-t border-line pt-8">
        <div>
          <Editable as="span" id="account.name" className="block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Name" />
          <dd className="mt-1 text-lg text-mist">{user.name}</dd>
        </div>
        <div>
          <Editable as="span" id="account.email" className="block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Email" />
          <dd className="mt-1 text-lg text-mist">{user.email}</dd>
        </div>
        <div>
          <Editable as="span" id="account.instrument" className="block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Instrument" />
          <dd className="mt-1 text-lg text-mist">{instrument?.name ?? "Not chosen yet"}</dd>
        </div>
        <div>
          <Editable as="span" id="account.joined" className="block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Joined" />
          <dd className="mt-1 text-lg text-mist">{joined}</dd>
        </div>
      </dl>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/contribute#share"
          className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
        >
          <Editable id="account.share" text="Share a note" />
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
