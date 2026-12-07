import { compositionCourse } from "@/data/courses/composition";
import { guitarCourse, harpCourse } from "@/data/courses/guitar-harp";
import { pianoCourse, voiceCourse } from "@/data/courses/piano-voice";
import type { Course } from "@/data/courses/types";
import { bassCourse, celloCourse, violaCourse, violinCourse } from "@/data/courses/violin-family";

export type { Course, CourseUnit } from "@/data/courses/types";

export const courses: Course[] = [
  violinCourse,
  violaCourse,
  celloCourse,
  bassCourse,
  guitarCourse,
  harpCourse,
  pianoCourse,
  voiceCourse,
  compositionCourse,
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}
