"use client";

import Link from "next/link";
import { useState } from "react";
import { Editable } from "@/components/Editable";
import { LessonVideo } from "@/components/LessonVideo";
import { useSiteContent } from "@/components/SiteContentProvider";
import { PASS_PERCENT, levelIndex, levels, type JourneyLevel } from "@/data/journey";
import { bestScore, isPassed, isUnlocked } from "@/lib/journey-progress";
import { useJourneyProgress } from "@/components/useJourneyProgress";

export function LevelCourse({ level }: { level: JourneyLevel }) {
  const { progress, record } = useJourneyProgress();
  const { t } = useSiteContent();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showTest, setShowTest] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ correct: number; percent: number; passed: boolean } | null>(
    null,
  );

  if (!progress) {
    return <p className="text-mist-dim">Loading your journey…</p>;
  }

  const index = levelIndex(level.slug);
  const unlocked = isUnlocked(progress, level.slug);
  const alreadyPassed = isPassed(progress, level.slug);
  const previous = index > 0 ? levels[index - 1] : null;
  const next = index < levels.length - 1 ? levels[index + 1] : null;
  const needed = Math.ceil((level.questions.length * PASS_PERCENT) / 100);

  if (!unlocked) {
    return (
      <div className="max-w-2xl border border-line-strong px-6 py-8">
        <p className="text-mist">This level is still locked.</p>
        <p className="mt-3 text-mist-dim">
          Score {PASS_PERCENT}% on {previous ? t(`level.${previous.slug}.title`, previous.title) : ""} to open it.
        </p>
        <Link href="/learn" className="mt-6 inline-block text-sm text-spruce-bright hover:text-amber-glow">
          Back to the journey
        </Link>
      </div>
    );
  }

  function submit() {
    const unanswered = level.questions.some((_, questionIndex) => answers[questionIndex] === undefined);
    if (unanswered) {
      setError("Answer every question before you submit.");
      setResult(null);
      return;
    }

    const correct = level.questions.filter(
      (question, questionIndex) => answers[questionIndex] === question.answer,
    ).length;
    const percent = Math.round((correct / level.questions.length) * 100);
    const passed = percent >= PASS_PERCENT;
    record(level.slug, percent);
    setError("");
    setResult({ correct, percent, passed });
  }

  function retry() {
    setAnswers({});
    setResult(null);
    setError("");
  }

  return (
    <div className="max-w-3xl">
      <p className="text-xs uppercase tracking-[0.18em] text-spruce-bright">
        Level {index + 1} of {levels.length}
        {alreadyPassed ? ` · best ${bestScore(progress, level.slug)}%` : ""}
      </p>
      <Editable as="h1" id={`level.${level.slug}.title`} className="mt-3 font-display text-5xl text-mist md:text-6xl" text={level.title} />
      <Editable as="p" multiline id={`level.${level.slug}.skill`} className="mt-4 text-lg text-mist-dim" text={level.skill} />

      <div className="mt-10 space-y-8">
        {level.lessons.map((lesson, lessonIndex) => (
          <article key={lesson.heading}>
            <Editable as="h2" id={`level.${level.slug}.l${lessonIndex}.heading`} className="font-display text-3xl text-mist" text={lesson.heading} />
            <Editable as="p" multiline id={`level.${level.slug}.l${lessonIndex}.body`} className="mt-3 leading-relaxed text-mist-dim" text={lesson.body} />
            <LessonVideo id={`level.${level.slug}.l${lessonIndex}.video`} title={t(`level.${level.slug}.l${lessonIndex}.heading`, lesson.heading)} />
          </article>
        ))}
      </div>

      {!showTest && !result ? (
        <button
          type="button"
          onClick={() => setShowTest(true)}
          className="mt-10 bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
        >
          Take the test
        </button>
      ) : (
        <section className="mt-12 border-t border-line pt-10">
          <Editable as="h2" id="level.test" className="font-display text-4xl text-mist" text="The test" />
          <p className="mt-3 text-mist-dim">
            Answer all {level.questions.length} questions. You need {PASS_PERCENT}% — {needed} of{" "}
            {level.questions.length} — to continue.
          </p>

          <div className="mt-8 space-y-8">
            {level.questions.map((question, questionIndex) => {
              const chosen = answers[questionIndex];
              return (
                <fieldset key={question.prompt}>
                  <legend className="mb-3 text-mist">
                    {questionIndex + 1}.{" "}
                    <Editable id={`level.${level.slug}.q${questionIndex}.prompt`} text={question.prompt} />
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
                          className={`flex cursor-pointer items-start gap-3 border px-4 py-3 text-sm ${tone} ${
                            revealed ? "cursor-default" : ""
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${questionIndex}`}
                            checked={selected}
                            disabled={revealed}
                            onChange={() =>
                              setAnswers((current) => ({ ...current, [questionIndex]: choiceIndex }))
                            }
                            className="mt-1 accent-spruce-bright"
                          />
                          <span>
                            <Editable id={`level.${level.slug}.q${questionIndex}.c${choiceIndex}`} text={choice} />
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
                {result.correct} of {level.questions.length} · {result.percent}%
              </p>
              <p className="mt-3 text-mist-dim">
                {result.passed
                  ? next
                    ? "That clears 70%. The next level is open."
                    : "That clears 70%. You finished the journey."
                  : `70% is the line. This attempt is under it, so the next level stays locked.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {result.passed && next ? (
                  <Link
                    href={`/learn/${next.slug}`}
                    className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
                  >
                    Continue to {t(`level.${next.slug}.title`, next.title)}
                  </Link>
                ) : null}
                {result.passed && !next ? (
                  <Link
                    href="/learn"
                    className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
                  >
                    Back to the journey
                  </Link>
                ) : null}
                {!result.passed ? (
                  <button
                    type="button"
                    onClick={retry}
                    className="bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
                  >
                    Try the test again
                  </button>
                ) : null}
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
        </section>
      )}
    </div>
  );
}
