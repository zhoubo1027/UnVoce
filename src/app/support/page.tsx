import type { Metadata } from "next";
import { Suspense } from "react";
import { DonationForm } from "@/components/DonationForm";
import { readSessionAccount } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Support us",
  description: "Donate to keep UnVoce open for string players, pianists, and singers.",
};

type Props = {
  searchParams: Promise<{ amount?: string }>;
};

export default function SupportPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-3xl px-5 py-14 text-mist-dim">Loading…</p>}>
      <SupportContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SupportContent({ searchParams }: Props) {
  const params = await searchParams;
  const user = await readSessionAccount();
  const requested = Number(params.amount);
  const defaultAmount =
    Number.isInteger(requested) && requested >= 1 && requested <= 10000 ? requested : 25;

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-10 max-w-2xl">
        <h1 className="font-display text-5xl text-mist md:text-6xl">Support us</h1>
        <p className="mt-4 text-lg text-mist-dim">
          A donation keeps this room open for violin, viola, cello, bass, guitar, harp, piano, and voice.
          Choose an amount and leave your name with the gift.
        </p>
      </div>
      <DonationForm
        defaultAmount={defaultAmount}
        defaultName={user?.name ?? ""}
        defaultEmail={user?.email ?? ""}
      />
    </div>
  );
}
