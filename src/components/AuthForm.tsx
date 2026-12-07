"use client";

import { Editable } from "@/components/Editable";
import { useActionState } from "react";
import Link from "next/link";
import { signIn, signUp, type AuthFormState } from "@/app/account/actions";
import { instruments } from "@/data/instruments";

const fieldClass =
  "w-full border border-line-strong bg-ink px-4 py-3 text-mist outline-none transition-colors placeholder:text-mist-dim/50 focus:border-spruce-bright";

const initialState: AuthFormState = { error: "" };

export function AuthForm({
  mode,
  nextPath = "",
}: {
  mode: "signup" | "signin";
  nextPath?: string;
}) {
  const action = mode === "signup" ? signUp : signIn;
  const [state, formAction, pending] = useActionState(action, initialState);
  const nextQuery = nextPath ? `?next=${encodeURIComponent(nextPath)}` : "";

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="next" value={nextPath} />

      {mode === "signup" ? (
        <label className="block">
          <Editable id="auth.name" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Name" />
          <input
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={40}
            autoComplete="name"
            placeholder="The name other players will see"
            className={fieldClass}
          />
        </label>
      ) : null}

      <label className="block">
        <Editable id="auth.email" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Email" />
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className={fieldClass}
        />
      </label>

      <label className="block">
        <Editable id="auth.password" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Password" />
        <input
          name="password"
          type="password"
          required
          minLength={8}
          maxLength={128}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
          className={fieldClass}
        />
      </label>

      {mode === "signup" ? (
        <>
          <label className="block">
            <Editable id="auth.confirm-password" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Confirm password" />
            <input
              name="confirm"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete="new-password"
              placeholder="Type it once more"
              className={fieldClass}
            />
          </label>
          <label className="block">
            <Editable id="auth.main-instrument" className="mb-2 block text-xs uppercase tracking-[0.18em] text-mist-dim" text="Main instrument" />
            <select name="instrument" defaultValue="" className={fieldClass}>
              <option value="">Choose later</option>
              {instruments.map((instrument) => (
                <option key={instrument.id} value={instrument.id}>
                  {instrument.name}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : null}

      {state.error ? (
        <p role="alert" className="text-sm text-amber-glow">
          {state.error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="bg-spruce px-6 py-3 text-sm font-medium text-mist transition-colors hover:bg-spruce-bright disabled:opacity-60"
        >
          {pending ? "Working…" : mode === "signup" ? "Create account" : "Sign in"}
        </button>
        {mode === "signup" ? (
          <Link href={`/signin${nextQuery}`} className="text-sm text-spruce-bright hover:text-amber-glow">
            <Editable id="auth.have-account" text="Already have an account? Sign in" />
          </Link>
        ) : (
          <Link href={`/join${nextQuery}`} className="text-sm text-spruce-bright hover:text-amber-glow">
            <Editable id="auth.new-here" text="New here? Create an account" />
          </Link>
        )}
      </div>
    </form>
  );
}
