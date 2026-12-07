"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { buildDefaultSite, type AboutMember, type AboutSection, type HomeCopy, type PublicSite } from "@/data/site-defaults";
import type { CommunityPost, Instrument, NewsItem } from "@/data/types";
import { shrinkImage } from "@/lib/image-resize";
import { replaceLocalPost } from "@/lib/storage";

type SiteContextValue = {
  site: PublicSite;
  canEdit: boolean;
  reload: () => Promise<void>;
  requestUnlock: () => Promise<boolean>;
  finishEditing: () => Promise<void>;
  updateHome: (patch: Partial<HomeCopy>) => Promise<void>;
  updateInstrument: (id: string, patch: Partial<Omit<Instrument, "id">>) => Promise<void>;
  updateNews: (id: string, patch: Partial<Omit<NewsItem, "id">>) => Promise<void>;
  updatePost: (id: string, patch: Partial<Omit<CommunityPost, "id">>) => Promise<void>;
  updateCopy: (key: string, value: string) => Promise<void>;
  removeCopy: (key: string) => Promise<void>;
  updateAbout: (patch: Partial<Omit<AboutSection, "members">>) => Promise<void>;
  updateMember: (id: string, patch: Partial<Omit<AboutMember, "id">>) => Promise<void>;
  addMember: () => Promise<void>;
  removeMember: (id: string) => Promise<void>;
  uploadMemberPhoto: (id: string, file: File) => Promise<void>;
  t: (key: string, fallback: string) => string;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const fieldClass =
  "w-full border border-line-strong bg-ink px-4 py-3 text-sm text-mist outline-none focus:border-spruce-bright";

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<PublicSite>(buildDefaultSite);
  const [canEdit, setCanEdit] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [unlockError, setUnlockError] = useState("");
  const [pending, setPending] = useState(false);
  const siteRef = useRef(site);
  const loadId = useRef(0);
  const queue = useRef(Promise.resolve());
  const unlockWait = useRef<((allowed: boolean) => void) | null>(null);

  const reload = useCallback(async () => {
    const id = ++loadId.current;
    const response = await fetch("/api/site", { cache: "no-store" });
    if (!response.ok || id !== loadId.current) return;
    const data = (await response.json()) as PublicSite;
    if (!data?.home?.heroTitle || !Array.isArray(data.instruments) || id !== loadId.current) return;
    siteRef.current = data;
    setSite(data);
  }, []);

  useEffect(() => {
    void reload();
    void fetch("/api/editor", { cache: "no-store" })
      .then((response) => response.json())
      .then((data: { configured?: boolean; signedIn?: boolean }) => {
        setConfigured(Boolean(data.configured));
        setCanEdit(Boolean(data.signedIn));
      })
      .catch(() => undefined);
  }, [reload]);

  const saveSite = useCallback((recipe: (current: PublicSite) => PublicSite) => {
    const run = queue.current.then(async () => {
      loadId.current += 1;
      const next = recipe(siteRef.current);
      const response = await fetch("/api/site", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(next),
      });
      const data = (await response.json()) as PublicSite & { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Could not save that text.");
      }
      siteRef.current = data;
      setSite(data);
    });
    queue.current = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }, []);

  const updateHome = useCallback(
    (patch: Partial<HomeCopy>) => saveSite((current) => ({ ...current, home: { ...current.home, ...patch } })),
    [saveSite],
  );

  const updateInstrument = useCallback(
    (id: string, patch: Partial<Omit<Instrument, "id">>) =>
      saveSite((current) => ({
        ...current,
        instruments: current.instruments.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      })),
    [saveSite],
  );

  const updateNews = useCallback(
    (id: string, patch: Partial<Omit<NewsItem, "id">>) =>
      saveSite((current) => ({
        ...current,
        news: current.news.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      })),
    [saveSite],
  );

  const updatePost = useCallback(
    (id: string, patch: Partial<Omit<CommunityPost, "id">>) => {
      if (!siteRef.current.posts.some((post) => post.id === id)) {
        replaceLocalPost(id, patch);
        return Promise.resolve();
      }
      return saveSite((current) => ({
        ...current,
        posts: current.posts.map((post) => (post.id === id ? { ...post, ...patch } : post)),
      }));
    },
    [saveSite],
  );

  const updateCopy = useCallback(
    (key: string, value: string) =>
      saveSite((current) => ({ ...current, copy: { ...current.copy, [key]: value } })),
    [saveSite],
  );

  const removeCopy = useCallback(
    (key: string) =>
      saveSite((current) => {
        const copy = { ...current.copy };
        delete copy[key];
        return { ...current, copy };
      }),
    [saveSite],
  );

  const updateAbout = useCallback(
    (patch: Partial<Omit<AboutSection, "members">>) =>
      saveSite((current) => ({ ...current, about: { ...current.about, ...patch } })),
    [saveSite],
  );

  const updateMember = useCallback(
    (id: string, patch: Partial<Omit<AboutMember, "id">>) =>
      saveSite((current) => ({
        ...current,
        about: {
          ...current.about,
          members: current.about.members.map((member) => (member.id === id ? { ...member, ...patch } : member)),
        },
      })),
    [saveSite],
  );

  const addMember = useCallback(
    () =>
      saveSite((current) => ({
        ...current,
        about: {
          ...current.about,
          members: [
            ...current.about.members,
            {
              id: `member-${Math.random().toString(36).slice(2, 10)}`,
              name: "New person",
              role: "Their role",
              bio: "Write a few sentences about this person here.",
              photo: "",
            },
          ],
        },
      })),
    [saveSite],
  );

  const removeMember = useCallback(
    (id: string) =>
      saveSite((current) => ({
        ...current,
        about: { ...current.about, members: current.about.members.filter((member) => member.id !== id) },
      })),
    [saveSite],
  );

  const uploadMemberPhoto = useCallback(
    async (id: string, file: File) => {
      const blob = await shrinkImage(file);
      const response = await fetch("/api/upload", {
        method: "POST",
        headers: { "content-type": blob.type || "application/octet-stream" },
        body: blob,
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) throw new Error(data.error || "Could not add that picture.");
      await updateMember(id, { photo: data.url });
    },
    [updateMember],
  );

  const t = useCallback((key: string, fallback: string) => site.copy[key] ?? fallback, [site.copy]);

  const requestUnlock = useCallback(() => {
    if (canEdit) return Promise.resolve(true);
    setUnlockError("");
    setUnlockOpen(true);
    return new Promise<boolean>((resolve) => {
      unlockWait.current = resolve;
    });
  }, [canEdit]);

  function closeUnlock(allowed: boolean) {
    setUnlockOpen(false);
    setPassword("");
    setConfirm("");
    setPending(false);
    unlockWait.current?.(allowed);
    unlockWait.current = null;
  }

  async function submitUnlock() {
    setPending(true);
    setUnlockError("");
    const response = await fetch("/api/editor", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        action: configured ? "login" : "setup",
        password,
        confirm,
      }),
    });
    const data = (await response.json()) as { error?: string };
    setPending(false);
    if (!response.ok) {
      if (data.error?.includes("already set")) setConfigured(true);
      setUnlockError(data.error || "Could not unlock editing.");
      return;
    }
    setConfigured(true);
    setCanEdit(true);
    closeUnlock(true);
  }

  const finishEditing = useCallback(async () => {
    await fetch("/api/editor", { method: "DELETE" });
    setCanEdit(false);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        site,
        canEdit,
        reload,
        requestUnlock,
        finishEditing,
        updateHome,
        updateInstrument,
        updateNews,
        updatePost,
        updateCopy,
        removeCopy,
        updateAbout,
        updateMember,
        addMember,
        removeMember,
        uploadMemberPhoto,
        t,
      }}
    >
      {children}
      {canEdit ? (
        <div className="fixed bottom-4 left-1/2 z-[60] flex max-w-[calc(100%-2rem)] -translate-x-1/2 flex-wrap items-center gap-x-4 gap-y-2 border border-line-strong bg-ink/95 px-4 py-3 text-sm text-mist">
          <span>Click any text to change it. Click away to save.</span>
          <Link href="/edit" className="text-mist-dim hover:text-mist">
            Add or remove items
          </Link>
          <button type="button" onClick={() => void finishEditing()} className="text-amber-glow hover:text-mist">
            Done
          </button>
        </div>
      ) : null}
      {unlockOpen ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/70 px-5">
          <form
            className="w-full max-w-md border border-line-strong bg-ink-soft p-6"
            onSubmit={(event) => {
              event.preventDefault();
              void submitUnlock();
            }}
          >
            <h2 className="font-display text-3xl text-mist">Edit this text</h2>
            <p className="mt-3 text-sm text-mist-dim">
              {configured
                ? "Enter your editor password. After that, click any text on the page to change it."
                : "Choose an editor password. After that, click any text on the page to change it."}
            </p>
            <label className="mt-6 block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">Password</span>
              <input
                type="password"
                required
                minLength={8}
                maxLength={128}
                autoFocus
                autoComplete={configured ? "current-password" : "new-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={fieldClass}
              />
            </label>
            {configured ? null : (
              <label className="mt-4 block">
                <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">Confirm password</span>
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
            )}
            {unlockError ? (
              <p className="mt-4 text-sm text-amber-glow" role="alert">
                {unlockError}
              </p>
            ) : null}
            <div className="mt-6 flex items-center gap-4">
              <button
                type="submit"
                disabled={pending}
                className="bg-spruce px-4 py-2 text-sm font-medium text-mist hover:bg-spruce-bright disabled:opacity-60"
              >
                {pending ? "Working…" : configured ? "Continue" : "Create password"}
              </button>
              <button type="button" onClick={() => closeUnlock(false)} className="text-sm text-mist-dim hover:text-mist">
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </SiteContext.Provider>
  );
}

export function useSiteContent() {
  const value = useContext(SiteContext);
  if (!value) {
    throw new Error("Site content is only available inside the page.");
  }
  return value;
}
