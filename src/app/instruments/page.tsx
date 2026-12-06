import type { Metadata } from "next";
import { InstrumentGrid } from "@/components/InstrumentGrid";

export const metadata: Metadata = {
  title: "Instruments",
  description: "Explore UnVoce hubs for violin, viola, cello, bass, guitar, harp, piano, and voice.",
};

export default function InstrumentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <h1 className="font-display text-5xl text-mist md:text-6xl">Instruments</h1>
        <p className="mt-4 text-mist-dim">
          Choose your desk—or visit another—to find technique, repertoire, and advice tailored to
          that instrument&apos;s craft.
        </p>
      </div>
      <InstrumentGrid />
    </div>
  );
}
