"use client";

import { Editable } from "@/components/Editable";
import { useActionState, useState } from "react";
import Link from "next/link";
import { donate, type DonationState } from "@/app/support/actions";

const presets = [10, 25, 50, 100];

const fieldClass =
  "w-full border border-line-strong bg-ink px-4 py-3 text-mist outline-none transition-colors placeholder:text-mist-dim/50 focus:border-spruce-bright";

export function DonationForm({
  defaultAmount = 25,
  defaultName = "",
  defaultEmail = "",
}: {
  defaultAmount?: number;
  defaultName?: string;
  defaultEmail?: string;
}) {
  const [state, formAction, pending] = useActionState(donate, {
    error: "",
    thanks: null,
  } satisfies DonationState);
  const startsCustom = !presets.includes(defaultAmount);
  const [choice, setChoice] = useState(startsCustom ? "other" : String(defaultAmount));
  const [custom, setCustom] = useState(startsCustom ? String(defaultAmount) : "");

  const amount = choice === "other" ? custom : choice;

  if (state.thanks) {
    return (
      <div className="border border-line-strong bg-ink-soft px-6 py-10 md:px-10">
        <p className="text-xs uppercase tracking-[0.18em] text-amber-string">Donation received</p>
        <h2 className="mt-3 font-display text-4xl text-mist">Thank you, {state.thanks.name}.</h2>
        <p className="mt-4 max-w-lg text-mist-dim">
          Your ${state.thanks.amount} donation is recorded with UnVoce.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block bg-spruce px-5 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright"
        >
          Back to the room
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <fieldset>
        <Editable as="legend" id="donate.amount" className="mb-3 text-xs uppercase tracking-[0.18em] text-mist-dim" text="Amount" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {presets.map((preset) => (
            <label
              key={preset}
              className="flex cursor-pointer items-center justify-center border border-line-strong px-3 py-4 font-display text-2xl text-mist has-[:checked]:border-spruce-bright has-[:checked]:bg-panel"
            >
              <input
                type="radio"
                name="preset"
                value={preset}
                checked={choice === String(preset)}
                onChange={() => setChoice(String(preset))}
                className="sr-only"
              />
              ${preset}
            </label>
          ))}
          <label className="flex cursor-pointer items-center justify-center border border-line-strong px-3 py-4 text-sm text-mist has-[:checked]:border-spruce-bright has-[:checked]:bg-panel">
            <input
              type="radio"
              name="preset"
              value="other"
              checked={choice === "other"}
              onChange={() => setChoice("other")}
              className="sr-only"
            />
            Other
          </label>
        </div>
      </fieldset>

      {choice === "other" ? (
        <label className="block">
          <Editable id="donate.other-amount" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Other amount" />
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={10000}
            step={1}
            required
            value={custom}
            onChange={(event) => setCustom(event.target.value)}
            placeholder="25"
            className={fieldClass}
          />
        </label>
      ) : null}

      <input type="hidden" name="amount" value={amount} />

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <Editable id="donate.name" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Name" />
          <input
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={40}
            defaultValue={defaultName}
            autoComplete="name"
            placeholder="The name on this gift"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <Editable id="donate.email" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Email" />
          <input
            name="email"
            type="email"
            required
            defaultValue={defaultEmail}
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block">
        <Editable id="donate.a-note-if-you-want-one" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="A note, if you want one" />
        <textarea
          name="note"
          rows={4}
          maxLength={280}
          placeholder="For the cello desk, in memory of a teacher, or left blank."
          className={`${fieldClass} resize-y`}
        />
      </label>

      {state.error ? (
        <p role="alert" className="text-sm text-amber-glow">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="bg-amber-string px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-amber-glow disabled:opacity-60"
      >
        {pending ? "Recording…" : `Donate $${amount || "—"}`}
      </button>
    </form>
  );
}
