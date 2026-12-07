import type { Metadata } from "next";
import { Editable } from "@/components/Editable";
import { InstrumentGrid } from "@/components/InstrumentGrid";

export const metadata: Metadata = {
  title: "Instruments",
  description: "Explore UnVoce hubs for violin, viola, cello, bass, guitar, harp, piano, and voice.",
};

export default function InstrumentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <Editable as="h1" id="instruments.title" className="font-display text-5xl text-mist md:text-6xl" text="Instruments" />
        <Editable
          as="p"
          multiline
          id="instruments.body"
          className="mt-4 text-mist-dim"
          text="Choose your desk—or visit another—to find technique, repertoire, and advice tailored to that instrument's craft."
        />
      </div>
      <InstrumentGrid />
    </div>
  );
}
