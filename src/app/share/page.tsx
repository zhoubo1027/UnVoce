import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ShareForm } from "@/components/ShareForm";
import { readSessionAccount } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Share",
  description: "Contribute technique, repertoire, tips, or advice to the UnVoce community.",
};

export default function SharePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-10">
        <h1 className="font-display text-5xl text-mist md:text-6xl">Share</h1>
        <p className="mt-4 text-mist-dim">
          Offer something practical: a technical fix, a repertoire path, a practice tip, or advice
          you wish someone had given you sooner.
        </p>
      </div>
      <Suspense fallback={<p className="text-mist-dim">Loading…</p>}>
        <ShareGate />
      </Suspense>
    </div>
  );
}

async function ShareGate() {
  const user = await readSessionAccount();
  if (!user) {
    return (
      <div className="border border-line-strong px-6 py-8">
        <p className="text-mist">Create an account so the note is signed with your name.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/join?next=/share"
            className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            Create an account
          </Link>
          <Link
            href="/signin?next=/share"
            className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return <ShareForm author={user.name} instrument={user.instrument} />;
}
