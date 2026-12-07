import type { Figure } from "@/data/figures";
import type { JourneyQuestion } from "@/data/journey";

export type CourseUnit = {
  heading: string;
  body: string;
  /** One or two illustrations that go with this lesson. */
  figures?: Figure[];
  /** A short thing to do away from the screen. */
  tryIt?: string;
};

export type Course = {
  slug: string;
  /** Instrument id, or "composition". */
  topic: string;
  title: string;
  tagline: string;
  level: string;
  units: CourseUnit[];
  questions: JourneyQuestion[];
  closing?: { label: string; href: string };
};
