import type { Metadata } from "next";
import { JourneyMap } from "@/components/JourneyMap";
import { PASS_PERCENT, levels } from "@/data/journey";

export const metadata: Metadata = {
  title: "Learn",
  description: "A string-player journey: learn a skill, then pass the level test at 70%.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12">
        <h1 className="font-display text-5xl text-mist md:text-6xl">The journey</h1>
        <p className="mt-4 text-lg text-mist-dim">
          {levels.length} levels for string players. Each one teaches a skill, then gives you a test.
          Score {PASS_PERCENT}% or higher to open the next level.
        </p>
      </div>
      <JourneyMap />
    </div>
  );
}
