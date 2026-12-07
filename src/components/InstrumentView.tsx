"use client";

import Link from "next/link";
import { EditableText } from "@/components/EditableText";
import { InstrumentSolos } from "@/components/InstrumentSolos";
import { useSiteContent } from "@/components/SiteContentProvider";
import { courses } from "@/data/courses";
import { getInstrument } from "@/data/instruments";
import type { InstrumentId } from "@/data/types";

export function InstrumentView({ slug }: { slug: string }) {
  const { site, updateInstrument } = useSiteContent();
  const instrument = site.instruments.find((item) => item.id === slug) ?? getInstrument(slug);
  if (!instrument) return null;
  const course = courses.find((item) => item.topic === instrument.id);

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <div className="mb-12 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-spruce-bright">Instrument hub</p>
        <EditableText
          as="h1"
          className="mt-3 font-display text-5xl text-mist md:text-7xl"
          value={instrument.name}
          onSave={(name) => updateInstrument(instrument.id, { name })}
        />
        <EditableText
          as="p"
          multiline
          className="mt-4 text-lg text-mist-dim"
          value={instrument.blurb}
          onSave={(blurb) => updateInstrument(instrument.id, { blurb })}
        />
        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-mist-dim">
          Typical range{" "}
          <EditableText
            value={instrument.range}
            onSave={(range) => updateInstrument(instrument.id, { range })}
          />
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contribute#share"
            className="inline-block bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            Share for {instrument.name.toLowerCase()}
          </Link>
          {course ? (
            <Link
              href={`/learn/courses/${course.slug}`}
              className="inline-block border border-amber-string px-5 py-3 text-sm text-amber-glow transition-colors hover:bg-panel"
            >
              Take the {instrument.name.toLowerCase()} course
            </Link>
          ) : null}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {site.instruments.map((item) => (
          <Link
            key={item.id}
            href={`/instruments/${item.id}`}
            className={`border px-3 py-2 text-sm transition-colors ${
              item.id === instrument.id
                ? "border-spruce-bright bg-panel text-mist"
                : "border-line-strong text-mist-dim hover:text-mist"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      <InstrumentSolos instrument={instrument.id as InstrumentId} name={instrument.name} />
    </div>
  );
}
