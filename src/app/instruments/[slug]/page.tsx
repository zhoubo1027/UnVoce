import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InstrumentView } from "@/components/InstrumentView";
import { getInstrument, instruments } from "@/data/instruments";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return instruments.map((instrument) => ({ slug: instrument.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const instrument = getInstrument(slug);
  if (!instrument) return { title: "Instrument" };
  return {
    title: instrument.name,
    description: instrument.blurb,
  };
}

export default function InstrumentPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-6xl px-5 py-14 text-mist-dim md:px-8 md:py-20">Loading…</p>
      }
    >
      <InstrumentContent params={params} />
    </Suspense>
  );
}

async function InstrumentContent({ params }: Props) {
  const { slug } = await params;
  if (!getInstrument(slug)) notFound();
  return <InstrumentView slug={slug} />;
}
