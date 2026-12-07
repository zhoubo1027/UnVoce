"use client";

import Link from "next/link";
import { useMemo } from "react";
import { categoryLabels } from "@/data/posts";
import type { InstrumentId, PostCategory } from "@/data/types";
import { PostFeed } from "@/components/PostFeed";
import { useSiteContent } from "@/components/SiteContentProvider";

type Props = {
  instrument?: string;
  category?: string;
};

export function BrowseFilters({ instrument, category }: Props) {
  const { site } = useSiteContent();
  const activeInstrument = useMemo(
    () => site.instruments.find((item) => item.id === instrument)?.id,
    [instrument, site.instruments],
  );
  const activeCategory = useMemo(() => {
    if (!category) return undefined;
    return category in categoryLabels ? (category as PostCategory) : undefined;
  }, [category]);

  function hrefFor(nextInstrument?: InstrumentId, nextCategory?: PostCategory) {
    const params = new URLSearchParams();
    if (nextInstrument) params.set("instrument", nextInstrument);
    if (nextCategory) params.set("category", nextCategory);
    const query = params.toString();
    return query ? `/browse?${query}` : "/browse";
  }

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.18em] text-mist-dim">Instrument</p>
        <div className="flex flex-wrap gap-2">
          <Link
            href={hrefFor(undefined, activeCategory)}
            className={`border px-3 py-2 text-sm transition-colors ${
              !activeInstrument
                ? "border-spruce-bright bg-panel text-mist"
                : "border-line-strong text-mist-dim hover:text-mist"
            }`}
          >
            All
          </Link>
          {site.instruments.map((item) => (
            <Link
              key={item.id}
              href={hrefFor(item.id, activeCategory)}
              className={`border px-3 py-2 text-sm transition-colors ${
                activeInstrument === item.id
                  ? "border-spruce-bright bg-panel text-mist"
                  : "border-line-strong text-mist-dim hover:text-mist"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.18em] text-mist-dim">Topic</p>
        <div className="flex flex-wrap gap-2">
          <Link
            href={hrefFor(activeInstrument, undefined)}
            className={`border px-3 py-2 text-sm transition-colors ${
              !activeCategory
                ? "border-spruce-bright bg-panel text-mist"
                : "border-line-strong text-mist-dim hover:text-mist"
            }`}
          >
            All
          </Link>
          {(Object.keys(categoryLabels) as PostCategory[]).map((key) => (
            <Link
              key={key}
              href={hrefFor(activeInstrument, key)}
              className={`border px-3 py-2 text-sm transition-colors ${
                activeCategory === key
                  ? "border-spruce-bright bg-panel text-mist"
                  : "border-line-strong text-mist-dim hover:text-mist"
              }`}
            >
              {categoryLabels[key]}
            </Link>
          ))}
        </div>
      </div>

      <PostFeed instrument={activeInstrument} category={activeCategory} />
    </div>
  );
}
