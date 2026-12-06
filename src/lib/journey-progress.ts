import { PASS_PERCENT, levelIndex, levels } from "@/data/journey";

const STORAGE_KEY = "unvoce-journey";

export type JourneyProgress = {
  scores: Record<string, number>;
};

export function emptyProgress(): JourneyProgress {
  return { scores: {} };
}

export function loadJourneyProgress(): JourneyProgress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as JourneyProgress;
    if (!parsed || typeof parsed.scores !== "object" || parsed.scores === null) return emptyProgress();
    return { scores: parsed.scores };
  } catch {
    return emptyProgress();
  }
}

export function recordJourneyScore(slug: string, percent: number) {
  const progress = loadJourneyProgress();
  const previous = progress.scores[slug] ?? 0;
  if (percent > previous) progress.scores[slug] = percent;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  return progress;
}

export function bestScore(progress: JourneyProgress, slug: string) {
  return progress.scores[slug] ?? 0;
}

export function isPassed(progress: JourneyProgress, slug: string) {
  return bestScore(progress, slug) >= PASS_PERCENT;
}

export function isUnlocked(progress: JourneyProgress, slug: string) {
  const index = levelIndex(slug);
  if (index <= 0) return index === 0;
  return isPassed(progress, levels[index - 1].slug);
}

export function clearedCount(progress: JourneyProgress) {
  return levels.filter((level) => isPassed(progress, level.slug)).length;
}
