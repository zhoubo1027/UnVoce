import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DonationForm } from "@/components/DonationForm";
import { Editable } from "@/components/Editable";
import { ShareForm } from "@/components/ShareForm";
import { readSessionAccount } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "Share technique, repertoire, and tips with the UnVoce community, or support us with a donation.",
};

type Props = {
  searchParams: Promise<{ amount?: string }>;
};

const chip =
  "border border-line-strong px-3 py-1.5 text-sm text-mist-dim transition-colors hover:border-amber-string hover:text-amber-glow";

export default function ContributePage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <header className="mb-16">
        <Editable as="h1" id="contribute.title" className="font-display text-5xl text-mist md:text-6xl" text="Contribute" />
        <Editable
          as="p"
          multiline
          id="contribute.body"
          className="mt-4 max-w-2xl text-lg text-mist-dim"
          text="There are two ways to help UnVoce grow: share something you know, or support the people who keep the room open."
        />
        <nav aria-label="Ways to contribute" className="mt-8 flex flex-wrap gap-2">
          <a href="#share" className={chip}>
            <Editable id="nav.share" text="Share" />
          </a>
          <a href="#support" className={chip}>
            <Editable id="nav.support" text="Support us" />
          </a>
        </nav>
      </header>

      <section id="share" className="mb-20 scroll-mt-24">
        <div className="mb-10">
          <Editable as="h2" id="share.title" className="font-display text-4xl text-mist md:text-5xl" text="Share" />
          <Editable
            as="p"
            multiline
            id="share.body"
            className="mt-4 text-mist-dim"
            text="Offer something practical: a technical fix, a repertoire path, a practice tip, or advice you wish someone had given you sooner."
          />
        </div>
        <Suspense fallback={<p className="text-mist-dim">Loading…</p>}>
          <ShareGate />
        </Suspense>
      </section>

      <section id="support" className="scroll-mt-24">
        <div className="mb-10 max-w-2xl">
          <Editable as="h2" id="support.title" className="font-display text-4xl text-mist md:text-5xl" text="Support us" />
          <Editable
            as="p"
            multiline
            id="support.body"
            className="mt-4 text-lg text-mist-dim"
            text="A donation keeps this room open for violin, viola, cello, bass, guitar, harp, piano, and voice. Choose an amount and leave your name with the gift."
          />
        </div>
        <Suspense fallback={<p className="text-mist-dim">Loading…</p>}>
          <SupportGate searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}

async function ShareGate() {
  const user = await readSessionAccount();
  if (!user) {
    return (
      <div className="border border-line-strong px-6 py-8">
        <Editable
          as="p"
          id="share.gate"
          className="text-mist"
          text="Create an account so the note is signed with your name."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/join?next=/contribute%23share"
            className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            <Editable id="share.create" text="Create an account" />
          </Link>
          <Link
            href="/signin?next=/contribute%23share"
            className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
          >
            <Editable id="share.signin" text="Sign in" />
          </Link>
        </div>
      </div>
    );
  }

  return <ShareForm author={user.name} instrument={user.instrument} />;
}

async function SupportGate({ searchParams }: Props) {
  const params = await searchParams;
  const user = await readSessionAccount();
  const requested = Number(params.amount);
  const defaultAmount =
    Number.isInteger(requested) && requested >= 1 && requested <= 10000 ? requested : 25;

  return (
    <DonationForm
      defaultAmount={defaultAmount}
      defaultName={user?.name ?? ""}
      defaultEmail={user?.email ?? ""}
    />
  );
}
