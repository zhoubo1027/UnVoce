import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { newsItems } from "@/data/news";

export const metadata: Metadata = {
  title: "News",
  description: "Ongoing music news for string players and the wider classical community.",
};

export default function NewsPage() {
  const [featured, ...rest] = newsItems;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <h1 className="font-display text-5xl text-mist md:text-6xl">Music news</h1>
        <p className="mt-4 text-mist-dim">
          Orchestras, education, premières, gear, and industry movement—kept in one place for
          players who want the wider picture.
        </p>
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
