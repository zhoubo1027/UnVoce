import Link from "next/link";
import { categoryLabels } from "@/data/posts";
import { getInstrument } from "@/data/instruments";
import type { CommunityPost } from "@/data/types";

export function PostCard({ post }: { post: CommunityPost }) {
  const instrument = getInstrument(post.instrument);

  return (
    <article className="group border-b border-line py-6 first:pt-0 last:border-b-0">
      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-mist-dim">
        <Link href={`/instruments/${post.instrument}`} className="text-spruce-bright hover:text-amber-glow">
          {instrument?.name ?? post.instrument}
        </Link>
        <span aria-hidden>·</span>
        <span>{categoryLabels[post.category]}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
      <h3 className="font-display text-2xl leading-snug text-mist transition-colors group-hover:text-amber-glow md:text-[1.7rem]">
        <Link href={`/posts/${post.id}`}>{post.title}</Link>
      </h3>
      <p className="mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-mist-dim line-clamp-3">
        {post.body}
      </p>
      <div className="mt-4 flex items-center justify-between gap-4 text-sm text-mist-dim">
        <span>by {post.author}</span>
        <span>{post.likes} appreciations</span>
      </div>
    </article>
  );
}
