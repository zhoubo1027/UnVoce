import { PASS_PERCENT } from "@/data/journey";

const STORAGE_KEY = "unvoce-courses";

export type CourseProgress = {
  scores: Record<string, number>;
};

export function emptyCourseProgress(): CourseProgress {
  return { scores: {} };
}

export function loadCourseProgress(): CourseProgress {
  if (typeof window === "undefined") return emptyCourseProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyCourseProgress();
    const parsed = JSON.parse(raw) as CourseProgress;
    if (!parsed || typeof parsed.scores !== "object" || parsed.scores === null) return emptyCourseProgress();
    return { scores: parsed.scores };
  } catch {
    return emptyCourseProgress();
  }
}

export function recordCourseScore(slug: string, percent: number) {
  const progress = loadCourseProgress();
  const previous = progress.scores[slug] ?? 0;
  if (percent > previous) progress.scores[slug] = percent;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  return progress;
}

export function courseBest(progress: CourseProgress, slug: string) {
  return progress.scores[slug] ?? 0;
}

export function courseCompleted(progress: CourseProgress, slug: string) {
  return courseBest(progress, slug) >= PASS_PERCENT;
}
