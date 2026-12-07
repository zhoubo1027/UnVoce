"use client";

import { useState } from "react";
import { Editable } from "@/components/Editable";
import { rankedConcertos } from "@/data/concertos";
import { gradeLevels, type Grade, IMSLP_HOME, imslpCategory, imslpPageUrl, solos, type Solo } from "@/data/solos";
import { soloVideos } from "@/data/solo-videos";
import { studyBooks } from "@/data/study-books";
import type { InstrumentId } from "@/data/types";

const linkButton =
  "inline-block border border-line-strong px-3 py-1.5 text-xs text-mist transition-colors hover:border-amber-string hover:text-amber-glow";

const grades: Grade[] = [1, 2, 3, 4, 5];

const kindLabel: Record<NonNullable<Solo["kind"]>, string> = {
  solo: "Solo",
  study: "Study book",
  method: "Method book",
  suzuki: "Suzuki book",
  concerto: "Concerto",
};

function linkFor(piece: Solo) {
  return piece.url ?? imslpPageUrl(piece.imslp ?? "");
}

function linkTextFor(piece: Solo) {
  if (piece.url) {
    if (piece.kind === "suzuki") return "Find this book";
    if (piece.kind === "concerto") return "Read more";
    return "View book";
  }
  return "Sheet music on IMSLP";
}

function PieceCard({
  piece,
  instrument,
  showGrade = false,
  rank,
  video,
}: {
  piece: Solo;
  instrument: InstrumentId;
  showGrade?: boolean;
  rank?: { position: number; total: number };
  video?: string;
}) {
  const [open, setOpen] = useState(false);
  const kind = piece.kind ?? "solo";
  const tag = [
    kindLabel[kind],
    showGrade ? `Grade ${piece.grade}` : null,
    rank ? `${rank.position} of ${rank.total}, easiest first` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="flex flex-col gap-2 border border-line-strong bg-ink-soft px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.16em] text-mist-dim">{tag}</p>
      <div>
        <Editable
          as="h3"
          id={`solo.${instrument}.${piece.id}.title`}
          className="font-display text-lg leading-snug text-mist md:text-xl"
          text={piece.title}
        />
        <Editable
          as="p"
          id={`solo.${instrument}.${piece.id}.composer`}
          className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-amber-string"
          text={piece.composer}
        />
      </div>
      <Editable
        as="p"
        multiline
        id={`solo.${instrument}.${piece.id}.note`}
        className="text-sm leading-snug text-mist-dim"
        text={piece.note}
      />
      <div className="mt-auto flex flex-wrap gap-2">
        {video ? (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className={linkButton}
          >
            {open ? "Hide video" : "Watch video"}
          </button>
        ) : null}
        <a
          href={linkFor(piece)}
          target="_blank"
          rel="noopener noreferrer"
          className={linkButton}
          aria-label={`${piece.title}: ${linkTextFor(piece)}`}
        >
          {linkTextFor(piece)}
        </a>
      </div>
      {video && open ? (
        <div>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video}`}
            title={`${piece.title} performance`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video w-full border border-line-strong"
          />
          <a
            href={`https://www.youtube.com/watch?v=${video}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-[11px] text-mist-dim underline hover:text-mist"
          >
            Open on YouTube
          </a>
        </div>
      ) : null}
    </li>
  );
}

function SectionHeader({ title, body }: { title: string; body?: string }) {
  return (
    <div className="mb-3 border-b border-line pb-2">
      <h3 className="font-display text-xl text-mist md:text-2xl">{title}</h3>
      {body ? <p className="mt-1 max-w-2xl text-sm text-mist-dim">{body}</p> : null}
    </div>
  );
}

export function InstrumentSolos({ instrument, name }: { instrument: InstrumentId; name: string }) {
  const categoryUrl = imslpPageUrl(imslpCategory[instrument]);
  const books = [...studyBooks[instrument]].sort((a, b) => a.grade - b.grade);
  const concertoList = rankedConcertos(instrument);

  return (
    <section id="solos" className="scroll-mt-24">
      <Editable
        as="h2"
        id={`solos.${instrument}.title`}
        className="font-display text-3xl text-mist md:text-4xl"
        text={`Solos for ${name.toLowerCase()}`}
      />
      <Editable
        as="p"
        multiline
        id={`solos.${instrument}.intro`}
        className="mt-2 max-w-2xl text-sm text-mist-dim"
        text="Pieces to learn, ordered from Grade 1 to Grade 5. Most link to free sheet music on IMSLP. Grades are a rough guide, so check with your teacher for the right level."
      />

      <div className="mt-6 grid gap-6">
        {grades.map((grade) => {
          const list = solos[instrument].filter((piece) => piece.grade === grade);
          if (list.length === 0) return null;
          return (
            <div key={grade}>
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 border-b border-line pb-2">
                <span className="font-display text-xl text-mist">Grade {grade}</span>
                <span className="text-[11px] uppercase tracking-[0.16em] text-spruce-bright">{gradeLevels[grade]}</span>
              </div>
              <ul className="grid gap-2 md:grid-cols-2">
                {list.map((piece) => (
                  <PieceCard
                    key={piece.id}
                    piece={piece}
                    instrument={instrument}
                    video={soloVideos[`${instrument}.${piece.id}`]}
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {concertoList.length > 0 ? (
        <div className="mt-10">
          <SectionHeader
            title="Famous concertos"
            body="Well-known concertos for advanced players, ranked from easiest to hardest. These are harder than Grade 5, so they are listed here separately."
          />
          <ul className="grid gap-2 md:grid-cols-2">
            {concertoList.map((concerto, index) => (
              <PieceCard
                key={concerto.id}
                piece={concerto}
                instrument={instrument}
                rank={{ position: index + 1, total: concertoList.length }}
              />
            ))}
          </ul>
        </div>
      ) : null}

      {books.length > 0 ? (
        <div className="mt-10">
          <SectionHeader
            title="Study and method books"
            body="Études, method books, and Suzuki books to practice alongside the solos. Suzuki books are sold separately, so their links go to the Suzuki Association."
          />
          <ul className="grid gap-2 md:grid-cols-2">
            {books.map((book) => (
              <PieceCard key={book.id} piece={book} instrument={instrument} showGrade />
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8 border border-line-strong bg-panel px-4 py-4">
        <Editable
          as="h3"
          id="solos.imslp.title"
          className="text-sm font-medium text-amber-string"
          text="Looking for more music?"
        />
        <Editable
          as="p"
          multiline
          id="solos.imslp.body"
          className="mt-1 text-sm leading-snug text-mist-dim"
          text="IMSLP, the International Music Score Library Project, is a free library of public-domain sheet music. What you can download can differ from country to country."
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={categoryUrl} target="_blank" rel="noopener noreferrer" className={linkButton}>
            All {name.toLowerCase()} music on IMSLP
          </a>
          <a href={IMSLP_HOME} target="_blank" rel="noopener noreferrer" className={linkButton}>
            IMSLP.org
          </a>
        </div>
      </div>
    </section>
  );
}
