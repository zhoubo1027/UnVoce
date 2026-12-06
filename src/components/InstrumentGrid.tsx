import Link from "next/link";
import { instruments } from "@/data/instruments";

export function InstrumentGrid() {
  return (
    <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
      {instruments.map((instrument, index) => (
        <Link
          key={instrument.id}
          href={`/instruments/${instrument.id}`}
          className="group bg-ink-soft p-6 transition-colors hover:bg-panel md:p-8"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl text-mist transition-colors group-hover:text-amber-glow">
              {instrument.name}
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] text-mist-dim">{instrument.short}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-mist-dim">{instrument.blurb}</p>
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-spruce-bright">
            Range {instrument.range}
          </p>
        </Link>
      ))}
    </div>
  );
}
