import type { Metadata } from "next";
import { CourseGrid } from "@/components/CourseGrid";
import { Editable } from "@/components/Editable";
import { JourneyMap } from "@/components/JourneyMap";
import { courses } from "@/data/courses";
import { PASS_PERCENT, levels } from "@/data/journey";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Courses for every instrument, a musical composition course, and a string-player journey. Illustrated lessons, then a test.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <section id="courses" className="mb-20 scroll-mt-24">
        <Editable as="h1" id="learn.courses.title" className="font-display text-5xl text-mist md:text-6xl" text="Courses" />
        <Editable
          as="p"
          multiline
          id="learn.courses.body"
          className="mt-4 mb-8 text-lg text-mist-dim"
          text={`${courses.length} illustrated courses: one for every instrument on UnVoce, plus a course in musical composition. Each lesson pairs words with a diagram, and each course ends with a short test.`}
        />
        <CourseGrid />
      </section>

      <section id="journey" className="scroll-mt-24">
        <div className="mb-12">
          <Editable as="h2" id="learn.title" className="font-display text-4xl text-mist md:text-5xl" text="The string journey" />
          <Editable
            as="p"
            multiline
            id="learn.body"
            className="mt-4 text-lg text-mist-dim"
            text={`${levels.length} levels for string players. Each one teaches a skill, then gives you a test. Score ${PASS_PERCENT}% or higher to open the next level.`}
          />
        </div>
        <JourneyMap />
      </section>
    </div>
  );
}
