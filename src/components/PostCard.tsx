"use client";

import Link from "next/link";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";
import { categoryLabels } from "@/data/posts";
import type { CommunityPost } from "@/data/types";

export function PostCard({ post }: { post: CommunityPost }) {
  const { site, canEdit, updatePost } = useSiteContent();
  const instrument = site.instruments.find((item) => item.id === post.instrument);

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
        {canEdit ? (
          <EditableText
            value={post.title}
            onSave={(title) => updatePost(post.id, { title })}
          />
        ) : (
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        )}
      </h3>
      <EditableText
        as="p"
        multiline
        className="mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-mist-dim line-clamp-3"
        value={post.body}
        onSave={(body) => updatePost(post.id, { body })}
      />
      <div className="mt-4 flex items-center justify-between gap-4 text-sm text-mist-dim">
        <span>
          by{" "}
          <EditableText value={post.author} onSave={(author) => updatePost(post.id, { author })} />
        </span>
        <span>{post.likes} appreciations</span>
      </div>
    </article>
  );
}
