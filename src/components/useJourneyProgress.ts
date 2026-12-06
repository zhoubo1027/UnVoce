"use client";

import { useEffect, useState } from "react";
import {
  loadJourneyProgress,
  recordJourneyScore,
  type JourneyProgress,
} from "@/lib/journey-progress";

export function useJourneyProgress() {
  const [progress, setProgress] = useState<JourneyProgress | null>(null);

  useEffect(() => {
    setProgress(loadJourneyProgress());
  }, []);

  function record(slug: string, percent: number) {
    const next = recordJourneyScore(slug, percent);
    setProgress(next);
    return next;
  }

  return { progress, record };
}
