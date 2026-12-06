import type { Metadata } from "next";
import { Suspense } from "react";
import { BrowseFilters } from "@/components/BrowseFilters";

export const metadata: Metadata = {
  title: "Browse",
  description: "Filter community posts by instrument and topic.",
};

type Props = {
  searchParams: Promise<{ instrument?: string; category?: string }>;
};

export default function BrowsePage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <h1 className="font-display text-5xl text-mist md:text-6xl">Browse</h1>
        <p className="mt-4 text-mist-dim">
          Technique, repertoire, tips, and advice from players across the strings, the piano, and the voice.
        </p>
      </div>
      <Suspense fallback={<p className="text-mist-dim">Loading posts…</p>}>
        <BrowseResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function BrowseResults({ searchParams }: Props) {
  const params = await searchParams;
  return <BrowseFilters instrument={params.instrument} category={params.category} />;
}
