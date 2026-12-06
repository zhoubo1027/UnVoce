import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LevelCourse } from "@/components/LevelCourse";
import { getLevel, levels } from "@/data/journey";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return levels.map((level) => ({ slug: level.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const level = getLevel(slug);
  if (!level) return { title: "Level" };
  return {
    title: level.title,
    description: level.skill,
  };
}

export default function LevelPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-6xl px-5 py-14 text-mist-dim md:px-8 md:py-20">Loading…</p>
      }
    >
      <LevelContent params={params} />
    </Suspense>
  );
}

async function LevelContent({ params }: Props) {
  const { slug } = await params;
  const level = getLevel(slug);
  if (!level) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <Link href="/learn" className="mb-8 inline-block text-sm text-mist-dim hover:text-mist">
        ← The journey
      </Link>
      <LevelCourse level={level} />
    </div>
  );
}
