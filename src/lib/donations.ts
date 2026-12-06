import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const STORE_PATH = path.join(process.cwd(), "data", "donations.json");

export type Donation = {
  id: string;
  name: string;
  email: string;
  amount: number;
  note: string;
  createdAt: string;
};

type Store = {
  donations: Donation[];
};

let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function readStore(): Promise<Store> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Store;
    if (!Array.isArray(parsed.donations)) return { donations: [] };
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { donations: [] };
    throw error;
  }
}

export async function recordDonation(input: {
  name: string;
  email: string;
  amount: number;
  note: string;
}) {
  const donation: Donation = {
    id: randomBytes(12).toString("hex"),
    name: input.name,
    email: input.email,
    amount: input.amount,
    note: input.note,
    createdAt: new Date().toISOString(),
  };

  await enqueue(async () => {
    const store = await readStore();
    store.donations.unshift(donation);
    await mkdir(path.dirname(STORE_PATH), { recursive: true });
    await writeFile(STORE_PATH, JSON.stringify(store), "utf8");
  });

  return donation;
}
