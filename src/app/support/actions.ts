"use server";

import { recordDonation } from "@/lib/donations";

export type DonationState = {
  error: string;
  thanks: { name: string; amount: number } | null;
};

function parseAmount(value: string) {
  if (!/^\d+$/.test(value)) return null;
  const amount = Number(value);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 10000) return null;
  return amount;
}

export async function donate(_prev: DonationState, formData: FormData): Promise<DonationState> {
  const name = String(formData.get("name") || "")
    .trim()
    .replace(/\s+/g, " ");
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const note = String(formData.get("note") || "").trim();
  const amount = parseAmount(String(formData.get("amount") || "").trim());

  if (name.length < 2 || name.length > 40) {
    return { error: "Use a name between 2 and 40 characters.", thanks: null };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address.", thanks: null };
  }
  if (amount === null) {
    return { error: "Choose an amount from $1 to $10,000.", thanks: null };
  }
  if (note.length > 280) {
    return { error: "Keep the note under 280 characters.", thanks: null };
  }

  await recordDonation({ name, email, amount, note });
  return { error: "", thanks: { name, amount } };
}
