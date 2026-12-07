import type { Metadata } from "next";
import { EditorStudio } from "@/components/EditorStudio";

export const metadata: Metadata = {
  title: "Edit site",
  robots: { index: false, follow: false },
};

export default function EditPage() {
  return <EditorStudio />;
}
