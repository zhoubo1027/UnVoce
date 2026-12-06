"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { instruments } from "@/data/instruments";
import type { CommunityPost, InstrumentId, PostCategory } from "@/data/types";
import { saveLocalPost } from "@/lib/storage";

const categories: { id: PostCategory; label: string }[] = [
  { id: "technique", label: "Technique" },
  { id: "repertoire", label: "Repertoire" },
  { id: "tips", label: "Tips" },
  { id: "advice", label: "Advice" },
];

export function ShareForm({
  author,
  instrument: preferredInstrument,
}: {
  author: string;
  instrument: InstrumentId | "";
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "saved">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const post: CommunityPost = {
      id: `local-${Date.now()}`,
      title: String(data.get("title") || "").trim(),
      body: String(data.get("body") || "").trim(),
      author,
      instrument: String(data.get("instrument")) as InstrumentId,
      category: String(data.get("category")) as PostCategory,
      createdAt: new Date().toISOString().slice(0, 10),
      likes: 0,
    };

    if (!post.title || !post.body) return;

    saveLocalPost(post);
    setStatus("saved");
    event.currentTarget.reset();
    window.setTimeout(() => {
      router.push(`/posts/${post.id}`);
    }, 600);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
            Posting as
          </span>
          <p className="border border-line-strong bg-ink px-4 py-3 text-mist">{author}</p>
        </div>
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
            Instrument
          </span>
          <select
            name="instrument"
            required
            defaultValue={preferredInstrument || "violin"}
            className="w-full border border-line-strong bg-ink px-4 py-3 text-mist outline-none transition-colors focus:border-spruce-bright"
          >
            {instruments.map((instrument) => (
              <option key={instrument.id} value={instrument.id}>
                {instrument.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset>
        <legend className="mb-3 text-xs uppercase tracking-[0.18em] text-mist-dim">Category</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map((category, index) => (
            <label
              key={category.id}
              className="flex cursor-pointer items-center gap-2 border border-line-strong px-3 py-3 text-sm text-mist has-[:checked]:border-spruce-bright has-[:checked]:bg-panel"
            >
              <input
                type="radio"
                name="category"
                value={category.id}
                defaultChecked={index === 0}
                className="accent-spruce-bright"
              />
              {category.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">Title</span>
        <input
          name="title"
          type="text"
          required
          placeholder="What did you learn or want to share?"
          className="w-full border border-line-strong bg-ink px-4 py-3 text-mist outline-none transition-colors placeholder:text-mist-dim/50 focus:border-spruce-bright"
        />
      </label>

      <label className="block">
        <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim">
          Your note
        </span>
        <textarea
          name="body"
          required
          rows={8}
          placeholder="Technique detail, repertoire suggestion, practice tip, or advice for fellow players..."
          className="w-full resize-y border border-line-strong bg-ink px-4 py-3 text-mist outline-none transition-colors placeholder:text-mist-dim/50 focus:border-spruce-bright"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="bg-spruce px-6 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
        >
          Publish to UnVoce
        </button>
        {status === "saved" ? (
          <p className="text-sm text-spruce-bright">Saved locally — opening your post…</p>
        ) : (
          <p className="text-sm text-mist-dim">
            Contributions stay in this browser for now so everyone can try the flow.
          </p>
        )}
      </div>
    </form>
  );
}
