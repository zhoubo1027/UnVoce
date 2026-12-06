import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PostFeed } from "@/components/PostFeed";
import { getInstrument, instruments } from "@/data/instruments";
import type { InstrumentId } from "@/data/types";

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
  const instrument = getInstrument(slug);
  if (!instrument) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-spruce-bright">Instrument hub</p>
        <h1 className="mt-3 font-display text-5xl text-mist md:text-7xl">{instrument.name}</h1>
        <p className="mt-4 text-lg text-mist-dim">{instrument.blurb}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-mist-dim">
          Typical range {instrument.range}
        </p>
        <Link
          href={`/share`}
          className="mt-8 inline-block bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
        >
          Share for {instrument.name.toLowerCase()}
        </Link>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {instruments.map((item) => (
          <Link
            key={item.id}
            href={`/instruments/${item.id}`}
            className={`border px-3 py-2 text-sm transition-colors ${
              item.id === instrument.id
                ? "border-spruce-bright bg-panel text-mist"
                : "border-line-strong text-mist-dim hover:text-mist"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <PostFeed instrument={instrument.id as InstrumentId} />
    </div>
  );
}
