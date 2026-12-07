"use client";

import Link from "next/link";
import { Editable } from "@/components/Editable";
import { useCourseProgress } from "@/components/useCourseProgress";
import { courses } from "@/data/courses";
import { courseBest, courseCompleted } from "@/lib/course-progress";

export function CourseGrid() {
  const { progress } = useCourseProgress();

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {courses.map((course) => {
        const done = progress ? courseCompleted(progress, course.slug) : false;
        const best = progress ? courseBest(progress, course.slug) : 0;
        const featured = course.slug === "composition";
        return (
          <li key={course.slug} className={featured ? "sm:col-span-2" : ""}>
            <Link
              href={`/learn/courses/${course.slug}`}
              className={`block h-full border px-5 py-5 transition-colors hover:border-amber-string ${
                featured ? "border-amber-string bg-panel" : "border-line-strong bg-ink-soft"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <Editable
                  as="h3"
                  id={`course.${course.slug}.title`}
                  className="font-display text-2xl text-mist"
                  text={course.title}
                />
                <span className="text-xs uppercase tracking-[0.16em] text-mist-dim">
                  {done ? `Completed · ${best}%` : `${course.units.length} lessons`}
                </span>
              </div>
              <Editable
                as="p"
                multiline
                id={`course.${course.slug}.tagline`}
                className="mt-2 text-sm leading-relaxed text-mist-dim"
                text={course.tagline}
              />
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-spruce-bright">
                <Editable id={`course.${course.slug}.level`} text={course.level} />
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
