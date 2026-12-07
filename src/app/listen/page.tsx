import type { Metadata } from "next";
import { Editable } from "@/components/Editable";
import { ListenPieceCard } from "@/components/ListenPieceCard";
import { listenPaths, listenTips } from "@/data/listening";

export const metadata: Metadata = {
  title: "Start listening",
  description:
    "New to classical music? Pick what sounds like you and start with these pieces, with a note on what to listen for in each.",
};

export default function ListenPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
      <header className="mb-14">
        <Editable
          as="p"
          id="listen.kicker"
          className="mb-3 text-xs uppercase tracking-[0.2em] text-spruce-bright"
          text="New to classical music?"
        />
        <Editable as="h1" id="listen.title" className="font-display text-5xl text-mist md:text-6xl" text="Start listening" />
        <Editable
          as="p"
          multiline
          id="listen.intro"
          className="mt-4 max-w-2xl text-lg text-mist-dim"
          text="You do not need to know anything to begin. Pick the line below that sounds most like you, play the pieces in order, and notice what you like. Every piece comes with one thing to listen for."
        />
        <nav aria-label="Listening paths" className="mt-8 flex flex-wrap gap-2">
          {listenPaths.map((path) => (
            <a
              key={path.id}
              href={`#${path.id}`}
              className="border border-line-strong px-3 py-1.5 text-sm text-mist-dim transition-colors hover:border-amber-string hover:text-amber-glow"
            >
              <Editable id={`listen.${path.id}.title`} text={path.title} />
            </a>
          ))}
        </nav>
      </header>

      <section className="mb-16 border border-line-strong bg-panel px-6 py-7">
        <Editable as="h2" id="listen.tips.title" className="font-display text-3xl text-mist" text="How to listen" />
        <ol className="mt-5 grid gap-5 md:grid-cols-2">
          {listenTips.map((tip, index) => (
            <li key={tip.heading}>
              <Editable
                as="h3"
                id={`listen.tip${index}.h`}
                className="text-sm font-medium text-amber-string"
                text={tip.heading}
              />
              <Editable
                as="p"
                multiline
                id={`listen.tip${index}.b`}
                className="mt-1 text-sm leading-relaxed text-mist-dim"
                text={tip.body}
              />
            </li>
          ))}
        </ol>
      </section>

      {listenPaths.map((path) => (
        <section key={path.id} id={path.id} className="mb-16 scroll-mt-24">
          <Editable
            as="h2"
            id={`listen.${path.id}.title`}
            className="font-display text-3xl text-mist md:text-4xl"
            text={path.title}
          />
          <Editable
            as="p"
            multiline
            id={`listen.${path.id}.blurb`}
            className="mt-2 mb-6 text-mist-dim"
            text={path.blurb}
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {path.pieces.map((piece, index) => (
              <ListenPieceCard key={piece.title} idPrefix={`listen.${path.id}.p${index}`} piece={piece} />
            ))}
          </ul>
        </section>
      ))}

      <Editable
        as="p"
        multiline
        id="listen.outro"
        className="border-t border-line pt-8 text-mist-dim"
        text="Found something you love? Tell us what you are listening to, or share your own playing, on the Share page."
      />
    </div>
  );
}
