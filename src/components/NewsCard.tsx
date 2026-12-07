"use client";

import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { NewsItem } from "@/data/types";

export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  const { updateNews } = useSiteContent();

  return (
    <article className={`border-b border-line py-5 last:border-b-0 ${featured ? "md:py-7" : ""}`}>
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-mist-dim">
        <EditableText
          className="text-amber-string"
          value={item.tag}
          onSave={(tag) => updateNews(item.id, { tag })}
        />
        <span aria-hidden>·</span>
        <EditableText value={item.source} onSave={(source) => updateNews(item.id, { source })} />
        <span aria-hidden>·</span>
        <time dateTime={item.publishedAt}>
          {new Date(item.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
      <EditableText
        as="h3"
        className={`font-display leading-snug text-mist ${featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}
        value={item.headline}
        onSave={(headline) => updateNews(item.id, { headline })}
      />
      <EditableText
        as="p"
        multiline
        className={`mt-3 max-w-3xl leading-relaxed text-mist-dim ${featured ? "text-base" : "text-sm"}`}
        value={item.summary}
        onSave={(summary) => updateNews(item.id, { summary })}
      />
    </article>
  );
}
