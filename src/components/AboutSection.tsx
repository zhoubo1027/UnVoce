"use client";

import { useRef, useState } from "react";
import { EditableText } from "@/components/EditableText";
import { useSiteContent } from "@/components/SiteContentProvider";
import type { AboutMember } from "@/data/site-defaults";

const smallButton =
  "border border-line-strong bg-ink/90 px-3 py-1.5 text-xs text-mist transition-colors hover:border-amber-string hover:text-amber-glow";

function initials(name: string) {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "");
  return letters.join("") || "?";
}

function MemberCard({ member }: { member: AboutMember }) {
  const { canEdit, updateMember, removeMember, uploadMemberPhoto } = useSiteContent();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onPick(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      await uploadMemberPhoto(member.id, file);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not add that picture.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden border border-line-strong bg-panel">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center" aria-hidden>
            <span className="font-display text-7xl text-amber-string/70">{initials(member.name)}</span>
          </div>
        )}
        {canEdit ? (
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-ink/90 to-transparent p-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="sr-only"
              aria-label={`Choose a picture for ${member.name}`}
              onChange={(event) => void onPick(event.target.files?.[0])}
            />
            <button type="button" disabled={busy} className={smallButton} onClick={() => fileRef.current?.click()}>
              {busy ? "Adding…" : member.photo ? "Change picture" : "Add picture"}
            </button>
            {member.photo ? (
              <button
                type="button"
                disabled={busy}
                className={smallButton}
                onClick={() => void updateMember(member.id, { photo: "" })}
              >
                Remove picture
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm text-amber-glow">
          {error}
        </p>
      ) : null}
      <EditableText
        as="h3"
        className="mt-5 font-display text-2xl text-mist"
        value={member.name}
        onSave={(name) => updateMember(member.id, { name })}
      />
      <EditableText
        as="p"
        className="mt-1 text-xs uppercase tracking-[0.18em] text-spruce-bright"
        value={member.role}
        onSave={(role) => updateMember(member.id, { role })}
      />
      <EditableText
        as="p"
        multiline
        className="mt-3 whitespace-pre-line leading-relaxed text-mist-dim"
        value={member.bio}
        onSave={(bio) => updateMember(member.id, { bio })}
      />
      {canEdit ? (
        <button
          type="button"
          className="mt-4 self-start text-xs text-mist-dim hover:text-amber-glow"
          onClick={() => {
            if (window.confirm(`Remove ${member.name} from About us?`)) void removeMember(member.id);
          }}
        >
          Remove this person
        </button>
      ) : null}
    </article>
  );
}

export function AboutSection({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const { site, canEdit, updateAbout, addMember } = useSiteContent();
  const { about } = site;
  const [error, setError] = useState("");

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-spruce-bright">The people behind UnVoce</p>
        <EditableText
          as={Heading}
          className="mt-3 font-display text-4xl text-mist md:text-5xl"
          value={about.heading}
          onSave={(heading) => updateAbout({ heading })}
        />
        <EditableText
          as="p"
          multiline
          className="mt-4 whitespace-pre-line text-lg leading-relaxed text-mist-dim"
          value={about.intro}
          onSave={(intro) => updateAbout({ intro })}
        />
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {about.members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      {canEdit ? (
        <div className="mt-10">
          <button
            type="button"
            className="border border-amber-string px-5 py-3 text-sm text-amber-glow transition-colors hover:bg-panel"
            onClick={() => {
              setError("");
              addMember().catch((caught: unknown) =>
                setError(caught instanceof Error ? caught.message : "Could not add a person."),
              );
            }}
          >
            Add a person
          </button>
          {error ? (
            <p role="alert" className="mt-3 text-sm text-amber-glow">
              {error}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
