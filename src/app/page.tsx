import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { Logo } from "@/components/Logo";
import { InstrumentGrid } from "@/components/InstrumentGrid";
import { NewsCard } from "@/components/NewsCard";
import { PostFeed } from "@/components/PostFeed";
import { newsItems } from "@/data/news";

export default function HomePage() {
  const latestNews = newsItems.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <HeroVisual />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
          <div className="fade-up">
            <Logo variant="hero" preload />
          </div>
          <h1 className="fade-up fade-up-delay-1 mt-6 max-w-xl font-display text-2xl leading-snug text-mist md:text-3xl">
            One voice for every string.
          </h1>
          <p className="fade-up fade-up-delay-2 mt-4 max-w-md text-base leading-relaxed text-mist-dim md:text-lg">
            Share technique, repertoire, tips, and advice across the strings, the piano, and the voice—and
            stay current with music news as it unfolds.
          </p>
          <div className="fade-up fade-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              href="/share"
              className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
            >
              Share something useful
            </Link>
            <Link
              href="/browse"
              className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
            >
              Browse the community
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-4xl text-mist md:text-5xl">Eight instruments, one room</h2>
          <p className="mt-3 text-mist-dim">
            Violin, viola, cello, double bass, guitar, harp, piano, and voice—each with its own craft,
            all welcome here.
          </p>
        </div>
        <InstrumentGrid />
      </section>

      <section className="bg-ink-soft/60">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <h2 className="font-display text-4xl text-mist md:text-5xl">The journey</h2>
              <p className="mt-3 max-w-xl text-mist-dim">
                Seven levels, from open strings to phrasing. Learn the skill, take the test, and
                score 70% to unlock the next one.
              </p>
            </div>
            <ol className="space-y-3 text-sm text-mist-dim">
              <li>01 · Open strings</li>
              <li>02 · Clefs and the staff</li>
              <li>03 · Pulse and rhythm</li>
              <li>04 · Tone, then the left hand, scales, and expression</li>
            </ol>
          </div>
          <Link
            href="/learn"
            className="mt-8 inline-block bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            Start the journey
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-ink-soft/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-4xl text-mist">From the stands</h2>
                <p className="mt-3 text-mist-dim">Recent technique, repertoire, tips, and advice.</p>
              </div>
              <Link href="/browse" className="hidden text-sm text-spruce-bright hover:text-amber-glow sm:inline">
                View all
              </Link>
            </div>
            <PostFeed limit={4} />
          </div>

          <aside>
            <div className="mb-8">
              <h2 className="font-display text-4xl text-mist">In the news</h2>
              <p className="mt-3 text-mist-dim">What&apos;s moving in the wider music world.</p>
            </div>
            <div>
              {latestNews.map((item, index) => (
                <NewsCard key={item.id} item={item} featured={index === 0} />
              ))}
            </div>
            <Link
              href="/news"
              className="mt-6 inline-block text-sm text-spruce-bright hover:text-amber-glow"
            >
              Full news desk
            </Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="border border-line-strong px-6 py-12 md:px-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl text-mist md:text-5xl">Support us</h2>
            <p className="mt-3 text-mist-dim">
              Donate to keep UnVoce open for every string desk. Pick an amount, or choose your own
              on the donation page.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {[10, 25, 50, 100].map((amount) => (
              <Link
                key={amount}
                href={`/support?amount=${amount}`}
                className="border border-line-strong px-5 py-3 font-display text-2xl text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
              >
                ${amount}
              </Link>
            ))}
          </div>
          <Link
            href="/support"
            className="mt-8 inline-block bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
          >
            Donate
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="relative overflow-hidden border border-line-strong px-6 py-12 md:px-12">
          <div className="pointer-events-none absolute inset-0 string-field opacity-40" aria-hidden />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl text-mist md:text-5xl">Leave something for the next stand partner</h2>
            <p className="mt-4 text-mist-dim">
              A practice breakthrough, a repertoire path, a quiet piece of advice—UnVoce is built
              for players who teach each other.
            </p>
            <Link
              href="/share"
              className="mt-8 inline-block bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
            >
              Contribute a note
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
