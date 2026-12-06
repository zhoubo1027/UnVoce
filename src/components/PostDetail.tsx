"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getInstrument } from "@/data/instruments";
import { categoryLabels, seedPosts } from "@/data/posts";
import type { CommunityPost } from "@/data/types";
import { loadLocalPosts } from "@/lib/storage";

export function PostDetail({ id }: { id: string }) {
  const [post, setPost] = useState<CommunityPost | null>(
    () => seedPosts.find((item) => item.id === id) ?? null,
  );
  const [ready, setReady] = useState(() => Boolean(seedPosts.find((item) => item.id === id)));

  useEffect(() => {
    const fromSeed = seedPosts.find((item) => item.id === id);
    if (fromSeed) {
      setPost(fromSeed);
      setReady(true);
      return;
    }
    const fromLocal = loadLocalPosts().find((item) => item.id === id) ?? null;
    setPost(fromLocal);
    setReady(true);
  }, [id]);

  if (!ready) {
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

  const instrument = getInstrument(post.instrument);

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
      <h1 className="font-display text-4xl leading-tight text-mist md:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm text-mist-dim">
        Shared by <span className="text-mist">{post.author}</span>
      </p>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-mist/90">
        {post.body.split("\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-10 text-sm text-mist-dim">{post.likes} appreciations from the community</p>
    </article>
  );
}
