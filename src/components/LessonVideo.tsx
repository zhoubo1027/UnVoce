"use client";

import { useState, type FormEvent } from "react";
import { useSiteContent } from "@/components/SiteContentProvider";
import { parseYouTube, youTubeEmbedUrl, youTubeWatchUrl } from "@/lib/youtube";

const smallButton =
  "border border-line-strong bg-ink/90 px-3 py-1.5 text-xs text-mist transition-colors hover:border-amber-string hover:text-amber-glow";

/**
 * A YouTube video for one lesson. Visitors only see it once a link has been pasted.
 * While editing, the editor gets a box to paste, replace, or remove the link.
 */
export function LessonVideo({ id, title }: { id: string; title: string }) {
  const { t, canEdit, updateCopy, removeCopy } = useSiteContent();
  const saved = t(id, "");
  const video = saved ? parseYouTube(saved) : null;
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(event: FormEvent) {
    event.preventDefault();
    const link = draft.trim();
    if (!link) {
      setError("Paste a YouTube link first.");
      return;
    }
    if (!parseYouTube(link)) {
      setError("That does not look like a YouTube video link. Copy it from the Share button or the address bar.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await updateCopy(id, link);
      setDraft("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save that link.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    setError("");
    try {
      await removeCopy(id);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not remove that video.");
    } finally {
      setBusy(false);
    }
  }

  if (!video && !canEdit) return null;

  return (
    <div className="mt-5">
      {video ? (
        <div>
          <div className="relative aspect-video w-full overflow-hidden border border-line-strong bg-ink-soft">
            <iframe
              src={youTubeEmbedUrl(video)}
              title={`Video: ${title}`}
              loading="lazy"
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-2 text-xs text-mist-dim">
            Video not playing?{" "}
            <a
              href={youTubeWatchUrl(video)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-spruce-bright hover:text-amber-glow"
            >
              Watch it on YouTube
            </a>
          </p>
        </div>
      ) : null}

      {canEdit ? (
        <form onSubmit={save} className="mt-3 border border-dashed border-amber-string/60 bg-panel px-4 py-3">
          <label className="block text-xs uppercase tracking-[0.16em] text-amber-string" htmlFor={`${id}-input`}>
            {video ? "Replace the video for this lesson" : "Add a YouTube video for this lesson"}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            <input
              id={`${id}-input`}
              type="url"
              inputMode="url"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Paste a YouTube link, for example https://youtu.be/…"
              className="min-w-0 flex-1 border border-line-strong bg-ink px-3 py-2 text-sm text-mist outline-none focus:border-spruce-bright"
            />
            <button type="submit" disabled={busy} className={smallButton}>
              {busy ? "Saving…" : video ? "Replace" : "Add video"}
            </button>
            {video ? (
              <button type="button" disabled={busy} onClick={() => void remove()} className={smallButton}>
                Remove video
              </button>
            ) : null}
          </div>
          {error ? (
            <p role="alert" className="mt-2 text-xs text-amber-glow">
              {error}
            </p>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}
