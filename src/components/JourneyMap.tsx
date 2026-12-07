"use client";

import Link from "next/link";
import { Editable } from "@/components/Editable";
import { levels } from "@/data/journey";
import { bestScore, clearedCount, isPassed, isUnlocked } from "@/lib/journey-progress";
import { useJourneyProgress } from "@/components/useJourneyProgress";

export function JourneyMap() {
  const { progress } = useJourneyProgress();

  if (!progress) {
    return <p className="text-mist-dim">Loading your journey…</p>;
  }

  const cleared = clearedCount(progress);

  return (
    <div>
      <p className="mb-8 text-sm uppercase tracking-[0.18em] text-amber-string">
        {cleared} of {levels.length} levels cleared
      </p>
      <ol className="relative space-y-3 border-l border-line pl-8">
        {levels.map((level, index) => {
          const unlocked = isUnlocked(progress, level.slug);
          const passed = isPassed(progress, level.slug);
          const score = bestScore(progress, level.slug);
          const body = (
            <>
              <span
                className={`absolute -left-[2.75rem] flex h-6 w-6 items-center justify-center border text-[0.7rem] ${
                  passed
                    ? "border-amber-string bg-ink text-amber-glow"
                    : unlocked
                      ? "border-spruce-bright bg-ink text-mist"
                      : "border-line bg-ink text-mist-dim"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <Editable as="h2" id={`level.${level.slug}.title`} className="font-display text-3xl text-mist" text={level.title} />
                <span className="text-xs uppercase tracking-[0.16em] text-mist-dim">
                  {passed ? `${score}%` : unlocked ? "Open" : "Locked"}
                </span>
              </div>
              <Editable as="p" multiline id={`level.${level.slug}.skill`} className="mt-2 text-sm leading-relaxed text-mist-dim" text={level.skill} />
            </>
          );

          if (!unlocked) {
            return (
              <li key={level.slug} className="relative border border-line bg-ink/40 px-5 py-5 opacity-70">
                {body}
              </li>
            );
          }

          return (
            <li key={level.slug} className="relative">
              <Link
                href={`/learn/${level.slug}`}
                className={`block border px-5 py-5 transition-colors ${
                  passed
                    ? "border-line-strong bg-ink-soft hover:border-amber-string"
                    : "border-spruce-bright bg-panel hover:border-amber-string"
                }`}
              >
                {body}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
