"use client";

import { useEffect, useState } from "react";
import {
  loadCourseProgress,
  recordCourseScore,
  type CourseProgress,
} from "@/lib/course-progress";

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgress | null>(null);

  useEffect(() => {
    setProgress(loadCourseProgress());
  }, []);

  function record(slug: string, percent: number) {
    const next = recordCourseScore(slug, percent);
    setProgress(next);
    return next;
  }

  return { progress, record };
}
