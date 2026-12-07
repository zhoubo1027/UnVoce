import { fetchTopicStories, NEWS_TOPICS, type FeedStory } from "@/lib/google-news";

function StoryList({ label, stories }: { label: string; stories: FeedStory[] }) {
  return (
    <section>
      <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-mist-dim">{label}</h2>
      {stories.length === 0 ? (
        <p className="text-sm text-mist-dim">No {label.toLowerCase()} headlines right now. Check back soon.</p>
      ) : (
        stories.map((story) => (
          <article key={story.id} className="border-b border-line py-5 last:border-b-0">
            <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-mist-dim">
              <span className="text-amber-string">{story.source}</span>
              <span aria-hidden>·</span>
              <time dateTime={story.publishedAt}>
                {new Date(story.publishedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </div>
            <h3 className="font-display text-xl leading-snug text-mist md:text-2xl">
              <a
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-string"
              >
                {story.headline}
              </a>
            </h3>
            {story.summary ? (
              <p className="mt-3 text-sm leading-relaxed text-mist-dim">{story.summary}</p>
            ) : null}
          </article>
        ))
      )}
    </section>
  );
}

export async function GoogleNewsFeeds() {
  const columns = await Promise.all(
    NEWS_TOPICS.map(async (topic) => ({
      label: topic.label,
      stories: await fetchTopicStories(topic.query),
    })),
  );

  return (
    <>
      <div className="grid gap-12 md:grid-cols-2">
        {columns.map((column) => (
          <StoryList key={column.label} label={column.label} stories={column.stories} />
        ))}
      </div>
      <p className="mt-12 text-xs text-mist-dim">
        Headlines from{" "}
        <a href="https://news.google.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-mist">
          Google News
        </a>
        . Each story opens at the original publisher.
      </p>
    </>
  );
}
