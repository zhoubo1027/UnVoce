import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseView } from "@/components/CourseView";
import { courses, getCourse } from "@/data/courses";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course" };
  return {
    title: course.title,
    description: course.tagline,
  };
}

export default function CoursePage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-6xl px-5 py-14 text-mist-dim md:px-8 md:py-20">Loading…</p>
      }
    >
      <CourseContent params={params} />
    </Suspense>
  );
}

async function CourseContent({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <Link href="/learn" className="mb-8 inline-block text-sm text-mist-dim hover:text-mist">
        ← All courses
      </Link>
      <CourseView course={course} />
    </div>
  );
}
