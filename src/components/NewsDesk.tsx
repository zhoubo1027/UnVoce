"use client";

import { EditableText } from "@/components/EditableText";
import { NewsCard } from "@/components/NewsCard";
import { useSiteContent } from "@/components/SiteContentProvider";

export function NewsDesk() {
  const { site, updateHome } = useSiteContent();
  const [featured, ...rest] = site.news;
  if (!featured) {
    return <p className="text-mist-dim">No news stories yet.</p>;
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <EditableText
          as="h1"
          className="font-display text-5xl text-mist md:text-6xl"
          value={site.home.newsPageHeading}
          onSave={(newsPageHeading) => updateHome({ newsPageHeading })}
        />
        <EditableText
          as="p"
          multiline
          className="mt-4 text-mist-dim"
          value={site.home.newsPageBody}
          onSave={(newsPageBody) => updateHome({ newsPageBody })}
        />
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <NewsCard item={featured} featured />
          {rest.slice(0, 3).map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
        <aside className="border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-mist-dim">Also circulating</h2>
          {rest.slice(3).map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </aside>
      </div>
    </div>
  );
}
