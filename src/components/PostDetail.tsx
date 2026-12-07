"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";
import { categoryLabels } from "@/data/posts";
import type { CommunityPost } from "@/data/types";
import { loadLocalPosts } from "@/lib/storage";

export function PostDetail({ id }: { id: string }) {
  const { site, updatePost } = useSiteContent();
  const [local, setLocal] = useState<CommunityPost[]>([]);
  const [checkedLocal, setCheckedLocal] = useState(false);

  useEffect(() => {
    setLocal(loadLocalPosts());
    setCheckedLocal(true);
  }, [id]);

  const post = site.posts.find((item) => item.id === id) ?? local.find((item) => item.id === id) ?? null;

  if (!post && !checkedLocal) {
    return <p className="text-mist-dim">Loading…</p>;
  }

  if (!post) {
    return (
      <div className="space-y-4">
        <p className="text-mist-dim">That post could not be found.</p>
        <Link href="/browse" className="text-spruce-bright hover:text-amber-glow">
          Back to browse
        </Link>
      </div>
    );
  }

  const instrument = site.instruments.find((item) => item.id === post.instrument);

  return (
    <article className="fade-up max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-mist-dim">
        <Link href={`/instruments/${post.instrument}`} className="text-spruce-bright hover:text-amber-glow">
          {instrument?.name}
        </Link>
        <span aria-hidden>·</span>
        <span>{categoryLabels[post.category]}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </time>
      </div>
      <EditableText
        as="h1"
        className="font-display text-4xl leading-tight text-mist md:text-5xl"
        value={post.title}
        onSave={(title) => updatePost(post.id, { title })}
      />
      <p className="mt-4 text-sm text-mist-dim">
        Shared by{" "}
        <EditableText
          className="text-mist"
          value={post.author}
          onSave={(author) => updatePost(post.id, { author })}
        />
      </p>
      <EditableText
        as="div"
        multiline
        className="mt-8 max-w-3xl whitespace-pre-wrap text-lg leading-relaxed text-mist/90"
        value={post.body}
        onSave={(body) => updatePost(post.id, { body })}
      />
      <p className="mt-10 text-sm text-mist-dim">{post.likes} appreciations from the community</p>
    </article>
  );
}
