"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authenticateAccount, registerAccount, revokeToken, sessionCookie } from "@/lib/auth";

export type AuthFormState = {
  error: string;
};

function safeNext(value: FormDataEntryValue | null, fallback: string) {
  const next = String(value || "");
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\") || next.includes("://")) {
    return fallback;
  }
  return next;
}

async function setSession(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(sessionCookie.name, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionCookie.maxAge,
  });
}

export async function signUp(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  if (password !== confirm) {
    return { error: "Those passwords do not match." };
  }

  const result = await registerAccount({
    name: String(formData.get("name") || ""),
    email: String(formData.get("email") || ""),
    password,
    instrument: String(formData.get("instrument") || ""),
  });

  if (!result.ok) return { error: result.error };

  await setSession(result.token);
  redirect(safeNext(formData.get("next"), "/account"));
}

export async function signIn(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const result = await authenticateAccount(
    String(formData.get("email") || ""),
    String(formData.get("password") || ""),
  );

  if (!result.ok) return { error: result.error };

  await setSession(result.token);
  redirect(safeNext(formData.get("next"), "/account"));
}

export async function signOut() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookie.name)?.value;
  await revokeToken(token);
  cookieStore.delete(sessionCookie.name);
  redirect("/");
}
