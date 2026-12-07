"use client";

import { useSyncExternalStore } from "react";
import { Editable } from "@/components/Editable";
import { dsoConcerts } from "@/data/opportunities";

function subscribe() {
  return () => {};
}

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Empty on the server, so every concert renders first; past ones drop out once the page loads. */
function serverToday() {
  return "";
}

export function UpcomingConcerts() {
  const today = useSyncExternalStore(subscribe, localToday, serverToday);
  const upcoming = dsoConcerts.filter((concert) => !today || concert.last >= today);

  if (upcoming.length === 0) {
    return (
      <p className="border border-line-strong px-5 py-6 text-mist-dim">
        <Editable
          id="opp.dso.none"
          text="No concerts are listed right now. See the DSO calendar for the newest dates."
        />
      </p>
    );
  }

  return (
    <ul className="grid gap-3">
      {upcoming.map((concert) => (
        <li
          key={concert.id}
          className="grid gap-x-6 gap-y-2 border border-line-strong bg-ink-soft px-5 py-5 md:grid-cols-[13rem_1fr]"
        >
          <div>
            <Editable
              as="p"
              id={`opp.c.${concert.id}.dates`}
              className="font-display text-xl text-amber-string"
              text={concert.dates}
            />
            <Editable
              as="p"
              multiline
              id={`opp.c.${concert.id}.times`}
              className="mt-1 text-xs leading-relaxed text-mist-dim"
              text={concert.times}
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-spruce-bright">{concert.tag}</p>
            <Editable
              as="h3"
              id={`opp.c.${concert.id}.title`}
              className="mt-1 font-display text-2xl text-mist"
              text={concert.title}
            />
            <Editable
              as="p"
              multiline
              id={`opp.c.${concert.id}.detail`}
              className="mt-2 text-sm leading-relaxed text-mist-dim"
              text={concert.detail}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
