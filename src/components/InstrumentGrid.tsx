"use client";

import Link from "next/link";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";

export function InstrumentGrid() {
  const { site, canEdit, updateInstrument } = useSiteContent();

  return (
    <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
      {site.instruments.map((instrument, index) => (
        <article
          key={instrument.id}
          className="group relative bg-ink-soft p-6 transition-colors hover:bg-panel md:p-8"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <Link
            href={`/instruments/${instrument.id}`}
            className="absolute inset-0"
            aria-label={instrument.name}
          />
          <div className={`relative z-10 ${canEdit ? "" : "pointer-events-none"}`}>
            <div className="flex items-baseline justify-between gap-3">
              <EditableText
                as="h3"
                className="font-display text-3xl text-mist transition-colors group-hover:text-amber-glow"
                value={instrument.name}
                onSave={(name) => updateInstrument(instrument.id, { name })}
              />
              <EditableText
                as="span"
                className="text-xs uppercase tracking-[0.2em] text-mist-dim"
                value={instrument.short}
                onSave={(short) => updateInstrument(instrument.id, { short })}
              />
            </div>
            <EditableText
              as="p"
              multiline
              className="mt-3 text-sm leading-relaxed text-mist-dim"
              value={instrument.blurb}
              onSave={(blurb) => updateInstrument(instrument.id, { blurb })}
            />
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-spruce-bright">
              Range{" "}
              <EditableText
                value={instrument.range}
                onSave={(range) => updateInstrument(instrument.id, { range })}
              />
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
