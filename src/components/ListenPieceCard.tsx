"use client";

import { Editable } from "@/components/Editable";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { ListenPiece } from "@/data/listening";

export function ListenPieceCard({ idPrefix, piece }: { idPrefix: string; piece: ListenPiece }) {
  const { t } = useSiteContent();
  const composer = t(`${idPrefix}.composer`, piece.composer);
  const title = t(`${idPrefix}.title`, piece.title);
  const query = encodeURIComponent(`${composer} ${title}`);

  return (
    <li className="border border-line-strong bg-ink-soft px-5 py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <Editable
          as="p"
          id={`${idPrefix}.composer`}
          className="text-xs uppercase tracking-[0.16em] text-spruce-bright"
          text={piece.composer}
        />
        <span className="text-xs uppercase tracking-[0.16em] text-mist-dim">{piece.length}</span>
      </div>
      <Editable
        as="h3"
        id={`${idPrefix}.title`}
        className="mt-1 font-display text-2xl text-mist"
        text={piece.title}
      />
      <Editable
        as="p"
        multiline
        id={`${idPrefix}.why`}
        className="mt-3 text-sm leading-relaxed text-mist-dim"
        text={piece.why}
      />
      <p className="mt-3 text-sm leading-relaxed text-mist-dim">
        <span className="text-amber-string">Listen for: </span>
        <Editable id={`${idPrefix}.hear`} multiline text={piece.hear} />
      </p>
      <a
        href={`https://www.youtube.com/results?search_query=${query}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block border border-line-strong px-3 py-1.5 text-xs text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
      >
        Find a recording
      </a>
    </li>
  );
}
