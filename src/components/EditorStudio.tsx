"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useSiteContent } from "@/components/SiteContentProvider";
import { homeFields, type PublicSite } from "@/data/site-defaults";
import { categoryLabels } from "@/data/posts";
import type { CommunityPost, Instrument, NewsItem, PostCategory } from "@/data/types";

const fieldClass =
  "w-full border border-line-strong bg-ink px-4 py-3 text-mist outline-none transition-colors placeholder:text-mist-dim/50 focus:border-spruce-bright";

type EditorStatus = {
  configured: boolean;
  signedIn: boolean;
};

type Section = "words" | "instruments" | "news" | "posts";

const sections: { id: Section; label: string }[] = [
  { id: "words", label: "Words" },
  { id: "instruments", label: "Instruments" },
  { id: "news", label: "News" },
  { id: "posts", label: "Notes" },
];

function today() {
  return new Date().toISOString().slice(0, 10);
}

function moveItem<T>(list: T[], index: number, direction: -1 | 1) {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const next = list.slice();
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

export function EditorStudio() {
  const { reload } = useSiteContent();
  const [status, setStatus] = useState<EditorStatus | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [section, setSection] = useState<Section>("words");
  const [draft, setDraft] = useState<PublicSite | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/editor", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: EditorStatus) => {
        if (!cancelled) setStatus(data);
      })
      .catch(() => {
        if (!cancelled) setError("The editor could not reach the server.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!status?.signedIn) return;
    let cancelled = false;
    fetch("/api/site", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: PublicSite) => {
        if (!cancelled) setDraft(data);
      })
      .catch(() => {
        if (!cancelled) setError("The current site text could not be loaded.");
      });
    return () => {
      cancelled = true;
    };
  }, [status?.signedIn]);

  async function unlock(action: "setup" | "login") {
    setPending(true);
    setError("");
    const response = await fetch("/api/editor", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, password, confirm }),
    });
    const data = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error || "Could not unlock the editor.");
      return;
    }
    setPassword("");
    setConfirm("");
    setStatus({ configured: true, signedIn: true });
  }

  async function signOut() {
    await fetch("/api/editor", { method: "DELETE" });
    setDraft(null);
    setMessage("");
    setStatus({ configured: true, signedIn: false });
  }

  async function save() {
    if (!draft) return;
    setPending(true);
    setError("");
    setMessage("");
    const response = await fetch("/api/site", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    });
    const data = (await response.json()) as PublicSite & { error?: string };
    setPending(false);
    if (!response.ok) {
      setError(data.error || "Could not save.");
      return;
    }
    setDraft(data);
    setMessage("Saved. Refresh any open page to see it.");
    await reload();
  }

  if (!status) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <p className="text-mist-dim">{error || "Loading the editor…"}</p>
      </div>
    );
  }

  if (!status.signedIn) {
    const setup = !status.configured;
    return (
      <div className="mx-auto max-w-xl px-5 py-16 md:px-8">
        <h1 className="font-display text-5xl text-mist">Edit the site</h1>
        <p className="mt-4 text-mist-dim">
          {setup
            ? "Choose a password for changing the words, news, instruments, and notes. Member accounts stay separate."
            : "Enter the editor password to change the site."}
        </p>
        <form
          className="mt-8 space-y-6"
          onSubmit={(event) => {
            event.preventDefault();
            void unlock(setup ? "setup" : "login");
          }}
        >
          <label className="block">
            <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
              Editor password
            </span>
            <input
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete={setup ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={fieldClass}
            />
          </label>
          {setup ? (
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
                Confirm password
              </span>
              <input
                type="password"
                required
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                className={fieldClass}
              />
            </label>
          ) : null}
          {error ? (
            <p className="text-sm text-amber-glow" role="alert">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright disabled:opacity-60"
          >
            {pending ? "Working…" : setup ? "Create editor password" : "Unlock editor"}
          </button>
        </form>
      </div>
    );
  }

  if (!draft) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <p className="text-mist-dim">{error || "Loading the current site…"}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-5xl text-mist">Edit the site</h1>
          <p className="mt-4 max-w-xl text-mist-dim">
            Change the words, instrument descriptions, news, and community notes, then save. Lesson
            quizzes stay as they are.
          </p>
        </div>
        <button type="button" onClick={() => void signOut()} className="text-sm text-mist-dim hover:text-mist">
          Lock editor
        </button>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {sections.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSection(item.id);
              setOpenId(null);
            }}
            className={`border px-4 py-2 text-sm transition-colors ${
              section === item.id
                ? "border-spruce-bright bg-panel text-mist"
                : "border-line-strong text-mist-dim hover:text-mist"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-6">
        {section === "words"
          ? homeFields.map((field) => (
              <Field
                key={field.key}
                label={field.label}
                value={draft.home[field.key]}
                multiline={field.multiline}
                onChange={(value) =>
                  setDraft({ ...draft, home: { ...draft.home, [field.key]: value } })
                }
              />
            ))
          : null}

        {section === "instruments"
          ? draft.instruments.map((instrument, index) => (
              <InstrumentFields
                key={instrument.id}
                instrument={instrument}
                onChange={(next) => {
                  const instruments = draft.instruments.slice();
                  instruments[index] = next;
                  setDraft({ ...draft, instruments });
                }}
              />
            ))
          : null}

        {section === "news" ? (
          <CollectionEditor
            addLabel="Add a story"
            onAdd={() => {
              const id = `n-${Date.now().toString(36)}`;
              const item: NewsItem = {
                id,
                headline: "New story",
                summary: "Write the summary.",
                source: "UnVoce",
                publishedAt: today(),
                tag: "News",
              };
              setDraft({ ...draft, news: [item, ...draft.news] });
              setOpenId(id);
            }}
          >
            {draft.news.map((item, index) => (
              <Entry
                key={item.id}
                title={item.headline}
                open={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                onUp={() => setDraft({ ...draft, news: moveItem(draft.news, index, -1) })}
                onDown={() => setDraft({ ...draft, news: moveItem(draft.news, index, 1) })}
                onRemove={
                  draft.news.length > 1
                    ? () => setDraft({ ...draft, news: draft.news.filter((story) => story.id !== item.id) })
                    : undefined
                }
              >
                <Field
                  label="Headline"
                  value={item.headline}
                  onChange={(headline) => updateNews(draft, setDraft, item.id, { headline })}
                />
                <Field
                  label="Summary"
                  value={item.summary}
                  multiline
                  onChange={(summary) => updateNews(draft, setDraft, item.id, { summary })}
                />
                <div className="grid gap-6 sm:grid-cols-3">
                  <Field
                    label="Source"
                    value={item.source}
                    onChange={(source) => updateNews(draft, setDraft, item.id, { source })}
                  />
                  <Field
                    label="Tag"
                    value={item.tag}
                    onChange={(tag) => updateNews(draft, setDraft, item.id, { tag })}
                  />
                  <Field
                    label="Date"
                    type="date"
                    value={item.publishedAt}
                    onChange={(publishedAt) => updateNews(draft, setDraft, item.id, { publishedAt })}
                  />
                </div>
              </Entry>
            ))}
          </CollectionEditor>
        ) : null}

        {section === "posts" ? (
          <CollectionEditor
            addLabel="Add a note"
            onAdd={() => {
              const id = `p-${Date.now().toString(36)}`;
              const item: CommunityPost = {
                id,
                title: "New note",
                body: "Write the note here.",
                author: "UnVoce",
                instrument: "violin",
                category: "tips",
                createdAt: today(),
                likes: 0,
              };
              setDraft({ ...draft, posts: [item, ...draft.posts] });
              setOpenId(id);
            }}
          >
            {draft.posts.map((item, index) => (
              <Entry
                key={item.id}
                title={item.title}
                open={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                onUp={() => setDraft({ ...draft, posts: moveItem(draft.posts, index, -1) })}
                onDown={() => setDraft({ ...draft, posts: moveItem(draft.posts, index, 1) })}
                onRemove={
                  draft.posts.length > 1
                    ? () => setDraft({ ...draft, posts: draft.posts.filter((post) => post.id !== item.id) })
                    : undefined
                }
              >
                <Field
                  label="Title"
                  value={item.title}
                  onChange={(title) => updatePost(draft, setDraft, item.id, { title })}
                />
                <Field
                  label="Note"
                  value={item.body}
                  multiline
                  onChange={(body) => updatePost(draft, setDraft, item.id, { body })}
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field
                    label="Author"
                    value={item.author}
                    onChange={(author) => updatePost(draft, setDraft, item.id, { author })}
                  />
                  <Field
                    label="Appreciations"
                    type="number"
                    value={String(item.likes)}
                    onChange={(value) => {
                      const likes = Number.parseInt(value, 10);
                      updatePost(draft, setDraft, item.id, {
                        likes: Number.isNaN(likes) ? 0 : likes,
                      });
                    }}
                  />
                  <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
                      Instrument
                    </span>
                    <select
                      value={item.instrument}
                      onChange={(event) =>
                        updatePost(draft, setDraft, item.id, {
                          instrument: event.target.value as CommunityPost["instrument"],
                        })
                      }
                      className={fieldClass}
                    >
                      {draft.instruments.map((instrument) => (
                        <option key={instrument.id} value={instrument.id}>
                          {instrument.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
                      Topic
                    </span>
                    <select
                      value={item.category}
                      onChange={(event) =>
                        updatePost(draft, setDraft, item.id, {
                          category: event.target.value as PostCategory,
                        })
                      }
                      className={fieldClass}
                    >
                      {(Object.keys(categoryLabels) as PostCategory[]).map((category) => (
                        <option key={category} value={category}>
                          {categoryLabels[category]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <Field
                    label="Date"
                    type="date"
                    value={item.createdAt}
                    onChange={(createdAt) => updatePost(draft, setDraft, item.id, { createdAt })}
                  />
                </div>
              </Entry>
            ))}
          </CollectionEditor>
        ) : null}
      </div>

      {error ? (
        <p className="mt-6 text-sm text-amber-glow" role="alert">
          {error}
        </p>
      ) : null}
      {message ? <p className="mt-6 text-sm text-spruce-bright">{message}</p> : null}

      <div className="sticky bottom-4 mt-8 flex flex-wrap items-center gap-4 border border-line-strong bg-ink/95 px-4 py-4">
        <button
          type="button"
          onClick={() => void save()}
          disabled={pending}
          className="bg-amber-string px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        <Link href="/" className="text-sm text-mist-dim hover:text-mist">
          View the site
        </Link>
      </div>
    </div>
  );
}

function updateNews(
  draft: PublicSite,
  setDraft: (site: PublicSite) => void,
  id: string,
  patch: Partial<NewsItem>,
) {
  setDraft({
    ...draft,
    news: draft.news.map((item) => (item.id === id ? { ...item, ...patch } : item)),
  });
}

function updatePost(
  draft: PublicSite,
  setDraft: (site: PublicSite) => void,
  id: string,
  patch: Partial<CommunityPost>,
) {
  setDraft({
    ...draft,
    posts: draft.posts.map((item) => (item.id === id ? { ...item, ...patch } : item)),
  });
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          rows={4}
          onChange={(event) => onChange(event.target.value)}
          className={fieldClass}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={fieldClass}
        />
      )}
    </label>
  );
}

function InstrumentFields({
  instrument,
  onChange,
}: {
  instrument: Instrument;
  onChange: (instrument: Instrument) => void;
}) {
  return (
    <fieldset className="space-y-4 border border-line-strong p-5">
      <legend className="px-2 font-display text-2xl text-mist">{instrument.name}</legend>
      <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
        <Field label="Name" value={instrument.name} onChange={(name) => onChange({ ...instrument, name })} />
        <Field label="Short" value={instrument.short} onChange={(short) => onChange({ ...instrument, short })} />
      </div>
      <Field label="Description" value={instrument.blurb} multiline onChange={(blurb) => onChange({ ...instrument, blurb })} />
      <Field label="Range" value={instrument.range} onChange={(range) => onChange({ ...instrument, range })} />
    </fieldset>
  );
}

function CollectionEditor({
  addLabel,
  onAdd,
  children,
}: {
  addLabel: string;
  onAdd: () => void;
  children: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onAdd}
        className="border border-line-strong px-4 py-2 text-sm text-mist transition-colors hover:border-amber-string hover:text-amber-glow"
      >
        {addLabel}
      </button>
      {children}
    </div>
  );
}

function Entry({
  title,
  open,
  onToggle,
  onUp,
  onDown,
  onRemove,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  onUp: () => void;
  onDown: () => void;
  onRemove?: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border border-line-strong">
      <div className="flex items-center gap-3 px-4 py-3">
        <button type="button" onClick={onToggle} className="min-w-0 flex-1 truncate text-left text-mist">
          {title || "Untitled"}
        </button>
        <button type="button" onClick={onUp} className="text-sm text-mist-dim hover:text-mist" aria-label="Move up">
          Up
        </button>
        <button type="button" onClick={onDown} className="text-sm text-mist-dim hover:text-mist" aria-label="Move down">
          Down
        </button>
        {onRemove ? (
          <button type="button" onClick={onRemove} className="text-sm text-mist-dim hover:text-amber-glow">
            Remove
          </button>
        ) : null}
      </div>
      {open ? <div className="space-y-5 border-t border-line px-4 py-5">{children}</div> : null}
    </div>
  );
}
