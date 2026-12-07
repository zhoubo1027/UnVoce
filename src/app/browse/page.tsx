import type { Metadata } from "next";
import { Suspense } from "react";
import { BrowseFilters } from "@/components/BrowseFilters";
import { Editable } from "@/components/Editable";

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
        <Editable as="h1" id="browse.title" className="font-display text-5xl text-mist md:text-6xl" text="Browse" />
        <Editable
          as="p"
          multiline
          id="browse.body"
          className="mt-4 text-mist-dim"
          text="Technique, repertoire, tips, and advice from players across the strings, the piano, and the voice."
        />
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
