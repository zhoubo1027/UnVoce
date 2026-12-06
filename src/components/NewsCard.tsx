import type { NewsItem } from "@/data/types";

export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  return (
    <article
      className={`border-b border-line py-5 last:border-b-0 ${featured ? "md:py-7" : ""}`}
    >
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-mist-dim">
        <span className="text-amber-string">{item.tag}</span>
        <span aria-hidden>·</span>
        <span>{item.source}</span>
        <span aria-hidden>·</span>
        <time dateTime={item.publishedAt}>
          {new Date(item.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
      <h3
        className={`font-display leading-snug text-mist ${
          featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
        }`}
      >
        {item.headline}
      </h3>
      <p className={`mt-3 max-w-3xl leading-relaxed text-mist-dim ${featured ? "text-base" : "text-sm"}`}>
        {item.summary}
      </p>
    </article>
  );
}
