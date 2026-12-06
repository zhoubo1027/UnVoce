import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PostDetail } from "@/components/PostDetail";
import { seedPosts } from "@/data/posts";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = seedPosts.find((item) => item.id === id);
  return {
    title: post?.title ?? "Community post",
  };
}

export default function PostPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-6xl px-5 py-14 text-mist-dim md:px-8 md:py-20">Loading…</p>
      }
    >
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: Props) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <Link href="/browse" className="mb-8 inline-block text-sm text-mist-dim hover:text-mist">
        ← Back to browse
      </Link>
      <PostDetail id={id} />
    </div>
  );
}
