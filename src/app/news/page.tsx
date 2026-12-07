import type { Metadata } from "next";
import { Suspense } from "react";
import { GoogleNewsFeeds } from "@/components/GoogleNewsFeeds";
import { NewsDesk } from "@/components/NewsDesk";

export const metadata: Metadata = {
  title: "News",
  description: "Classical and jazz music news from Google News.",
};

export default function NewsPage() {
  return (
    <NewsDesk>
      <Suspense fallback={<p className="text-mist-dim">Loading the latest headlines…</p>}>
        <GoogleNewsFeeds />
      </Suspense>
    </NewsDesk>
  );
}
