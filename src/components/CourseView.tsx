"use client";

import Link from "next/link";
import { useState } from "react";
import { Editable } from "@/components/Editable";
import { FigureArt } from "@/components/figures/FigureArt";
import { useCourseProgress } from "@/components/useCourseProgress";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { Course } from "@/data/courses";
import { PASS_PERCENT } from "@/data/journey";
import { courseBest, courseCompleted } from "@/lib/course-progress";

export function CourseView({ course }: { course: Course }) {
  const { progress, record } = useCourseProgress();
  const { site } = useSiteContent();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showTest, setShowTest] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ correct: number; percent: number; passed: boolean } | null>(null);

  const id = (suffix: string) => `course.${course.slug}.${suffix}`;
  const needed = Math.ceil((course.questions.length * PASS_PERCENT) / 100);
  const instrument = site.instruments.find((item) => item.id === course.topic);
  const best = progress ? courseBest(progress, course.slug) : 0;
  const done = progress ? courseCompleted(progress, course.slug) : false;

  function submit() {
    if (course.questions.some((_, index) => answers[index] === undefined)) {
      setError("Answer every question before you submit.");
      setResult(null);
      return;
    }
    const correct = course.questions.filter((question, index) => answers[index] === question.answer).length;
    const percent = Math.round((correct / course.questions.length) * 100);
    record(course.slug, percent);
    setError("");
    setResult({ correct, percent, passed: percent >= PASS_PERCENT });
  }

  function retry() {
    setAnswers({});
    setResult(null);
    setError("");
  }

  return (
    <div className="max-w-3xl">
      <p className="text-xs uppercase tracking-[0.18em] text-spruce-bright">
        <Editable id={id("level")} text={course.level} /> · {course.units.length} lessons with illustrations
        {done ? ` · completed · best ${best}%` : ""}
      </p>
      <Editable as="h1" id={id("title")} className="mt-3 font-display text-5xl text-mist md:text-6xl" text={course.title} />
      <Editable as="p" multiline id={id("tagline")} className="mt-4 text-lg text-mist-dim" text={course.tagline} />

      <nav aria-label="Lessons in this course" className="mt-8 border border-line px-5 py-4">
        <p className="text-xs uppercase tracking-[0.16em] text-mist-dim">In this course</p>
        <ol className="mt-3 space-y-1.5 text-sm">
          {course.units.map((unit, index) => (
            <li key={unit.heading}>
              <a href={`#lesson-${index + 1}`} className="text-spruce-bright hover:text-amber-glow">
                {index + 1}. <Editable id={id(`u${index}.h`)} text={unit.heading} />
              </a>
            </li>
          ))}
          <li>
            <a href="#course-test" className="text-spruce-bright hover:text-amber-glow">
              {course.units.length + 1}. The test
            </a>
          </li>
        </ol>
      </nav>

      <div className="mt-12 space-y-14">
        {course.units.map((unit, index) => (
          <article key={unit.heading} id={`lesson-${index + 1}`} className="scroll-mt-24">
            <p className="text-xs uppercase tracking-[0.18em] text-amber-string">Lesson {index + 1}</p>
            <Editable as="h2" id={id(`u${index}.h`)} className="mt-2 font-display text-3xl text-mist" text={unit.heading} />
            <Editable as="p" multiline id={id(`u${index}.b`)} className="mt-3 leading-relaxed text-mist-dim" text={unit.body} />

            {unit.figures?.map((figure, figureIndex) => (
              <figure key={figureIndex} className="mt-6">
                <div
                  className={`overflow-hidden border border-line-strong ${
                    figure.kind === "circle" ? "mx-auto max-w-xl" : ""
                  }`}
                >
                  <FigureArt figure={figure} />
                </div>
                <figcaption className="mt-2 text-sm text-mist-dim">
                  <Editable
                    id={id(`u${index}.f${figureIndex}`)}
                    text={figure.caption}
                  />
                </figcaption>
              </figure>
            ))}

            {unit.tryIt ? (
              <div className="mt-6 border-l-2 border-amber-string bg-ink-soft px-5 py-4">
                <p className="text-xs uppercase tracking-[0.16em] text-amber-string">Try it</p>
                <Editable as="p" multiline id={id(`u${index}.try`)} className="mt-1 text-mist" text={unit.tryIt} />
              </div>
            ) : null}
          </article>
        ))}
      </div>

      <section id="course-test" className="mt-16 scroll-mt-24 border-t border-line pt-10">
        <Editable as="h2" id="course.test" className="font-display text-4xl text-mist" text="Check what you learned" />
        {!showTest && !result ? (
          <>
            <p className="mt-3 text-mist-dim">
              {course.questions.length} questions. Score {PASS_PERCENT}% or higher to complete the course. You can retake it as often as you like.
            </p>
            <button
              type="button"
              onClick={() => setShowTest(true)}
              className="mt-6 bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
            >
              Take the test
            </button>
          </>
        ) : (
          <>
            <p className="mt-3 text-mist-dim">
              Answer all {course.questions.length} questions. You need {PASS_PERCENT}%, which is {needed} of{" "}
              {course.questions.length}.
            </p>
            <div className="mt-8 space-y-8">
              {course.questions.map((question, questionIndex) => {
                const chosen = answers[questionIndex];
                return (
                  <fieldset key={question.prompt}>
                    <legend className="mb-3 text-mist">
                      {questionIndex + 1}. <Editable id={id(`q${questionIndex}.p`)} text={question.prompt} />
                    </legend>
                    <div className="space-y-2">
                      {question.choices.map((choice, choiceIndex) => {
                        const selected = chosen === choiceIndex;
                        const revealed = result !== null;
                        const isAnswer = choiceIndex === question.answer;
                        let tone = "border-line-strong text-mist";
                        if (revealed && isAnswer) tone = "border-spruce-bright text-mist";
                        else if (revealed && selected && !isAnswer) tone = "border-amber-string text-amber-glow";
                        else if (selected) tone = "border-spruce-bright bg-panel text-mist";
                        return (
                          <label
                            key={choice}
                            className={`flex items-start gap-3 border px-4 py-3 text-sm ${tone} ${
                              revealed ? "cursor-default" : "cursor-pointer"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`course-q-${questionIndex}`}
                              checked={selected}
                              disabled={revealed}
                              onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: choiceIndex }))}
                              className="mt-1 accent-spruce-bright"
                            />
                            <span>
                              <Editable id={id(`q${questionIndex}.c${choiceIndex}`)} text={choice} />
                              {revealed && isAnswer ? " · correct" : ""}
                              {revealed && selected && !isAnswer ? " · your answer" : ""}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              })}
            </div>

            {error ? (
              <p role="alert" className="mt-6 text-sm text-amber-glow">
                {error}
              </p>
            ) : null}

            {result ? (
              <div className="mt-8 border border-line-strong px-5 py-6">
                <p className="font-display text-3xl text-mist">
                  {result.correct} of {course.questions.length} · {result.percent}%
                </p>
                <p className="mt-3 text-mist-dim">
                  {result.passed
                    ? "That clears 70%. You completed this course."
                    : "70% is the line. Read back through the lessons and try again."}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {!result.passed ? (
                    <button
                      type="button"
                      onClick={retry}
                      className="bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
                    >
                      Try the test again
                    </button>
                  ) : null}
                  {course.closing ? (
                    <Link
                      href={course.closing.href}
                      className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
                    >
                      {course.closing.label}
                    </Link>
                  ) : null}
                  {instrument ? (
                    <Link
                      href={`/instruments/${instrument.id}`}
                      className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string"
                    >
                      See {instrument.name.toLowerCase()} posts
                    </Link>
                  ) : null}
                  <Link
                    href="/learn"
                    className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string"
                  >
                    More courses
                  </Link>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={submit}
                className="mt-8 bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
              >
                Submit the test
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
}
