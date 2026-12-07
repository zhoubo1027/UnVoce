import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "About us",
  description: "The people behind UnVoce.",
};

export default function AboutPage() {
  return <AboutSection as="h1" />;
}
