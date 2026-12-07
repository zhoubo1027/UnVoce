import type { Metadata } from "next";
import { NewsDesk } from "@/components/NewsDesk";

export const metadata: Metadata = {
  title: "News",
  description: "Ongoing music news for string players and the wider classical community.",
};

export default function NewsPage() {
  return <NewsDesk />;
}
