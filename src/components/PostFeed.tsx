"use client";

import { useEffect, useMemo, useState } from "react";
import { PostCard } from "@/components/PostCard";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { CommunityPost, InstrumentId, PostCategory } from "@/data/types";
import { getAllPosts, loadLocalPosts } from "@/lib/storage";

type Props = {
  instrument?: InstrumentId;
  category?: PostCategory;
  limit?: number;
};

export function PostFeed({ instrument, category, limit }: Props) {
  const { site } = useSiteContent();
  const [local, setLocal] = useState<CommunityPost[]>([]);

  useEffect(() => {
    function refresh() {
      setLocal(loadLocalPosts());
    }
    refresh();
    window.addEventListener("unvoce-local-posts", refresh);
    return () => window.removeEventListener("unvoce-local-posts", refresh);
  }, []);

  const posts = useMemo(() => {
    let list = getAllPosts(local, site.posts);
    if (instrument) list = list.filter((post) => post.instrument === instrument);
    if (category) list = list.filter((post) => post.category === category);
    if (limit) list = list.slice(0, limit);
    return list;
  }, [local, site.posts, instrument, category, limit]);

  if (posts.length === 0) {
    return (
      <p className="border border-dashed border-line-strong px-5 py-10 text-sm text-mist-dim">
        No posts yet for this filter. Be the first to share.
      </p>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
