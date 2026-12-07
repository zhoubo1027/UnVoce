import type { Metadata } from "next";
import { Editable } from "@/components/Editable";
import { UpcomingConcerts } from "@/components/UpcomingConcerts";
import { dsoInfo, youthOrchestras } from "@/data/opportunities";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Upcoming Dallas Symphony Orchestra concerts and youth orchestra opportunities such as GDYO, DAAYO, and GNTYO.",
};

const chip =
  "border border-line-strong px-3 py-1.5 text-sm text-mist-dim transition-colors hover:border-amber-string hover:text-amber-glow";

const linkButton =
  "inline-block border border-line-strong px-4 py-2 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow";

export default function OpportunitiesPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
      <header className="mb-14">
        <Editable as="h1" id="opp.title" className="font-display text-5xl text-mist md:text-6xl" text="Opportunities" />
        <Editable
          as="p"
          multiline
          id="opp.intro"
          className="mt-4 max-w-2xl text-lg text-mist-dim"
          text="Places to hear great music and places to play it. See what the Dallas Symphony Orchestra has coming up, and find youth orchestras you can audition for."
        />
        <nav aria-label="Opportunities" className="mt-8 flex flex-wrap gap-2">
          <a href="#dso" className={chip}>
            <Editable id="opp.dso.title" text="Upcoming DSO concerts" />
          </a>
          <a href="#youth" className={chip}>
            <Editable id="opp.youth.title" text="Youth orchestras" />
          </a>
        </nav>
      </header>

      <section id="dso" className="mb-20 scroll-mt-24">
        <Editable as="h2" id="opp.dso.title" className="font-display text-4xl text-mist md:text-5xl" text="Upcoming DSO concerts" />
        <Editable
          as="p"
          multiline
          id="opp.dso.body"
          className="mt-3 max-w-2xl text-mist-dim"
          text="The Dallas Symphony Orchestra plays its 2026/27 season at the Meyerson. These are the classical, holiday, and special concerts from today on. Past dates drop off the list on their own."
        />
        <p className="mt-3 text-sm text-mist-dim">
          {dsoInfo.venue}. Tickets: 214.TIX.4DSO or {dsoInfo.phone}.
        </p>
        <div className="mt-5 mb-8 flex flex-wrap gap-3">
          <a href={dsoInfo.calendarUrl} target="_blank" rel="noopener noreferrer" className={linkButton}>
            <Editable id="opp.dso.calendar" text="Full calendar and tickets" />
          </a>
          <a href={dsoInfo.seasonUrl} target="_blank" rel="noopener noreferrer" className={linkButton}>
            <Editable id="opp.dso.season" text="2026/27 season guide" />
          </a>
        </div>

        <div className="mb-6 border border-line-strong bg-panel px-5 py-4">
          <Editable as="h3" id="opp.dso.free.title" className="text-sm font-medium text-amber-string" text="Free music in the park" />
          <Editable
            as="p"
            multiline
            id="opp.dso.free.body"
            className="mt-1 text-sm leading-relaxed text-mist-dim"
            text="The DSO plays free chamber music concerts at Shirley & Bill McIntyre Park on the third Thursday of each month, rain or shine. December’s concert is at 5:30 pm."
          />
        </div>

        <UpcomingConcerts />

        <Editable
          as="p"
          multiline
          id="opp.dso.note"
          className="mt-6 text-sm text-mist-dim"
          text={`The DSO also plays pops shows through the season. Dates and programs can change, so check the DSO calendar before you go. Last checked ${dsoInfo.checked}.`}
        />
      </section>

      <section id="youth" className="scroll-mt-24">
        <Editable as="h2" id="opp.youth.title" className="font-display text-4xl text-mist md:text-5xl" text="Youth orchestras" />
        <Editable
          as="p"
          multiline
          id="opp.youth.body"
          className="mt-3 mb-8 max-w-2xl text-mist-dim"
          text="Playing in a youth orchestra is one of the best ways to get better. Here are three programs in the Dallas area and north Texas. All of them audition by video, and the details below were checked in December 2026."
        />
        <div className="grid gap-4">
          {youthOrchestras.map((orchestra) => (
            <article key={orchestra.id} className="border border-line-strong bg-ink-soft px-6 py-6">
              <Editable
                as="h3"
                id={`opp.y.${orchestra.id}.name`}
                className="font-display text-3xl text-mist"
                text={orchestra.name}
              />
              <Editable
                as="p"
                multiline
                id={`opp.y.${orchestra.id}.blurb`}
                className="mt-3 text-sm leading-relaxed text-mist-dim"
                text={orchestra.blurb}
              />
              <dl className="mt-5 grid gap-4 text-sm md:grid-cols-2">
                <Fact label="Who can join" id={`opp.y.${orchestra.id}.who`} text={orchestra.who} />
                <Fact label="Ensembles" id={`opp.y.${orchestra.id}.groups`} text={orchestra.groups} />
                <Fact label="How to audition" id={`opp.y.${orchestra.id}.audition`} text={orchestra.audition} />
                <Fact label="Next step" id={`opp.y.${orchestra.id}.status`} text={orchestra.status} highlight />
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={orchestra.site} target="_blank" rel="noopener noreferrer" className={linkButton}>
                  {orchestra.short} website
                </a>
                <a href={orchestra.auditionUrl} target="_blank" rel="noopener noreferrer" className={linkButton}>
                  Audition information
                </a>
              </div>
            </article>
          ))}
        </div>
        <Editable
          as="p"
          multiline
          id="opp.youth.note"
          className="mt-6 text-sm text-mist-dim"
          text="Ask your school orchestra director or private teacher which ensemble is the right level for you, and start preparing your audition video early."
        />
      </section>
    </div>
  );
}

function Fact({
  label,
  id,
  text,
  highlight,
}: {
  label: string;
  id: string;
  text: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.16em] text-spruce-bright">{label}</dt>
      <dd className={`mt-1 leading-relaxed ${highlight ? "text-mist" : "text-mist-dim"}`}>
        <Editable multiline id={id} text={text} />
      </dd>
    </div>
  );
}
