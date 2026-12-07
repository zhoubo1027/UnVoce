"use client";

import Link from "next/link";
import { Editable } from "@/components/Editable";
import { EditableText } from "@/components/EditableText";
import { HeroVisual } from "@/components/HeroVisual";
import { InstrumentGrid } from "@/components/InstrumentGrid";
import { Logo } from "@/components/Logo";
import { NewsCard } from "@/components/NewsCard";
import { PostFeed } from "@/components/PostFeed";
import { useSiteContent } from "@/components/SiteContentProvider";

export function HomePage() {
  const { site, updateHome } = useSiteContent();
  const { home } = site;
  const latestNews = site.news.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <HeroVisual />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
          <div className="fade-up">
            <Logo variant="hero" preload />
          </div>
          <EditableText
            as="h1"
            className="fade-up fade-up-delay-1 mt-6 max-w-xl font-display text-2xl leading-snug text-mist md:text-3xl"
            value={home.heroTitle}
            onSave={(heroTitle) => updateHome({ heroTitle })}
          />
          <EditableText
            as="p"
            multiline
            className="fade-up fade-up-delay-2 mt-4 max-w-md text-base leading-relaxed text-mist-dim md:text-lg"
            value={home.heroBody}
            onSave={(heroBody) => updateHome({ heroBody })}
          />
          <div className="fade-up fade-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              href="/contribute#share"
              className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
            >
              <Editable id="home.share" text="Share something useful" />
            </Link>
            <Link
              href="/browse"
              className="border border-line-strong px-5 py-3 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
            >
              <Editable id="home.browse" text="Browse the community" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-8 max-w-2xl">
          <EditableText
            as="h2"
            className="font-display text-4xl text-mist md:text-5xl"
            value={home.instrumentsHeading}
            onSave={(instrumentsHeading) => updateHome({ instrumentsHeading })}
          />
          <EditableText
            as="p"
            multiline
            className="mt-3 text-mist-dim"
            value={home.instrumentsBody}
            onSave={(instrumentsBody) => updateHome({ instrumentsBody })}
          />
        </div>
        <InstrumentGrid />
      </section>

      <section className="bg-ink-soft/60">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div>
              <EditableText
                as="h2"
                className="font-display text-4xl text-mist md:text-5xl"
                value={home.journeyHeading}
                onSave={(journeyHeading) => updateHome({ journeyHeading })}
              />
              <EditableText
                as="p"
                multiline
                className="mt-3 max-w-xl text-mist-dim"
                value={home.journeyBody}
                onSave={(journeyBody) => updateHome({ journeyBody })}
              />
            </div>
            <ol className="space-y-3 text-sm text-mist-dim">
              <EditableText as="li" value={home.journeyStep1} onSave={(journeyStep1) => updateHome({ journeyStep1 })} />
              <EditableText as="li" value={home.journeyStep2} onSave={(journeyStep2) => updateHome({ journeyStep2 })} />
              <EditableText as="li" value={home.journeyStep3} onSave={(journeyStep3) => updateHome({ journeyStep3 })} />
              <EditableText as="li" value={home.journeyStep4} onSave={(journeyStep4) => updateHome({ journeyStep4 })} />
            </ol>
          </div>
          <Link
            href="/learn"
            className="mt-8 inline-block bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
          >
            <Editable id="home.journey" text="Start the journey" />
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-ink-soft/60">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div>
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <EditableText
                  as="h2"
                  className="font-display text-4xl text-mist"
                  value={home.feedHeading}
                  onSave={(feedHeading) => updateHome({ feedHeading })}
                />
                <EditableText
                  as="p"
                  multiline
                  className="mt-3 text-mist-dim"
                  value={home.feedBody}
                  onSave={(feedBody) => updateHome({ feedBody })}
                />
              </div>
              <Link href="/browse" className="hidden text-sm text-spruce-bright hover:text-amber-glow sm:inline">
                <Editable id="home.viewall" text="View all" />
              </Link>
            </div>
            <PostFeed limit={4} />
          </div>

          <aside>
            <div className="mb-8">
              <EditableText
                as="h2"
                className="font-display text-4xl text-mist"
                value={home.newsHeading}
                onSave={(newsHeading) => updateHome({ newsHeading })}
              />
              <EditableText
                as="p"
                multiline
                className="mt-3 text-mist-dim"
                value={home.newsBody}
                onSave={(newsBody) => updateHome({ newsBody })}
              />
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
              <Editable id="home.newsdesk" text="Full news desk" />
            </Link>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="border border-line-strong px-6 py-12 md:px-12">
          <div className="max-w-2xl">
            <EditableText
              as="h2"
              className="font-display text-4xl text-mist md:text-5xl"
              value={home.supportHeading}
              onSave={(supportHeading) => updateHome({ supportHeading })}
            />
            <EditableText
              as="p"
              multiline
              className="mt-3 text-mist-dim"
              value={home.supportBody}
              onSave={(supportBody) => updateHome({ supportBody })}
            />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {[10, 25, 50, 100].map((amount) => (
              <Link
                key={amount}
                href={`/contribute?amount=${amount}#support`}
                className="border border-line-strong px-5 py-3 font-display text-2xl text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
              >
                ${amount}
              </Link>
            ))}
          </div>
          <Link
            href="/contribute#support"
            className="mt-8 inline-block bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
          >
            <Editable id="home.donate" text="Donate" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="relative overflow-hidden border border-line-strong px-6 py-12 md:px-12">
          <div className="pointer-events-none absolute inset-0 string-field opacity-40" aria-hidden />
          <div className="relative max-w-2xl">
            <EditableText
              as="h2"
              className="font-display text-4xl text-mist md:text-5xl"
              value={home.closingHeading}
              onSave={(closingHeading) => updateHome({ closingHeading })}
            />
            <EditableText
              as="p"
              multiline
              className="mt-4 text-mist-dim"
              value={home.closingBody}
              onSave={(closingBody) => updateHome({ closingBody })}
            />
            <Link
              href="/contribute#share"
              className="mt-8 inline-block bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow"
            >
              <Editable id="home.contribute" text="Contribute a note" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
