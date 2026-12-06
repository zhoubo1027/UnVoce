import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { instruments } from "@/data/instruments";
import type { InstrumentId, PublicAccount } from "@/data/types";

const COOKIE = "unvoce_session";
const SESSION_MS = 1000 * 60 * 60 * 24 * 30;
const STORE_PATH = path.join(process.cwd(), "data", "auth-store.json");

type AccountRecord = PublicAccount & {
  passwordHash: string;
};

type SessionRecord = {
  tokenHash: string;
  userId: string;
  expiresAt: number;
};

type Store = {
  users: AccountRecord[];
  sessions: SessionRecord[];
};

export type AuthResult =
  | { ok: true; token: string }
  | { ok: false; error: string };

let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function emptyStore(): Store {
  return { users: [], sessions: [] };
}

async function readStore(): Promise<Store> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Store;
    if (!Array.isArray(parsed.users) || !Array.isArray(parsed.sessions)) return emptyStore();
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return emptyStore();
    throw error;
  }
}

async function writeStore(store: Store) {
  const now = Date.now();
  store.sessions = store.sessions.filter((session) => session.expiresAt > now);
  await mkdir(path.dirname(STORE_PATH), { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(store), "utf8");
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function scryptHash(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 32, { N: 16384, r: 8, p: 1 }, (error, derived) => {
      if (error) reject(error);
      else resolve(derived);
    });
  });
}

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = await scryptHash(password, salt);
  return `${salt}:${hash.toString("hex")}`;
}

async function verifyPassword(password: string, stored: string) {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;
  const actual = await scryptHash(password, salt);
  const expected = Buffer.from(hashHex, "hex");
  if (actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}

function toPublic(account: AccountRecord): PublicAccount {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    instrument: account.instrument,
    createdAt: account.createdAt,
  };
}

export function isInstrumentId(value: string): value is InstrumentId {
  return instruments.some((item) => item.id === value);
}

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export async function getAccountByToken(token: string | undefined) {
  if (!token) return null;
  return enqueue(async () => {
    const store = await readStore();
    const session = store.sessions.find(
      (item) => item.tokenHash === hashToken(token) && item.expiresAt > Date.now(),
    );
    if (!session) return null;
    const account = store.users.find((item) => item.id === session.userId);
    return account ? toPublic(account) : null;
  });
}

export async function registerAccount(input: {
  name: string;
  email: string;
  password: string;
  instrument: string;
}): Promise<AuthResult> {
  const name = input.name.trim().replace(/\s+/g, " ");
  const email = normalizeEmail(input.email);
  const password = input.password;
  const instrument = input.instrument.trim();

  if (name.length < 2 || name.length > 40) {
    return { ok: false, error: "Use a name between 2 and 40 characters." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (password.length < 8 || password.length > 128) {
    return { ok: false, error: "Use a password of at least 8 characters." };
  }
  if (instrument && !isInstrumentId(instrument)) {
    return { ok: false, error: "Choose one of the instruments on the list." };
  }

  const passwordHash = await hashPassword(password);
  const token = randomBytes(32).toString("base64url");

  return enqueue(async () => {
    const store = await readStore();
    if (store.users.some((account) => account.email === email)) {
      return { ok: false, error: "An account with that email already exists. Sign in instead." };
    }

    const account: AccountRecord = {
      id: randomBytes(12).toString("hex"),
      name,
      email,
      instrument: instrument && isInstrumentId(instrument) ? instrument : "",
      createdAt: new Date().toISOString(),
      passwordHash,
    };

    store.users.push(account);
    store.sessions.push({
      tokenHash: hashToken(token),
      userId: account.id,
      expiresAt: Date.now() + SESSION_MS,
    });
    await writeStore(store);
    return { ok: true, token };
  });
}

export async function authenticateAccount(emailInput: string, password: string): Promise<AuthResult> {
  const email = normalizeEmail(emailInput);
  if (!email || !password) {
    return { ok: false, error: "Enter your email and password." };
  }

  const token = randomBytes(32).toString("base64url");

  return enqueue(async () => {
    const store = await readStore();
    const account = store.users.find((item) => item.email === email);
    const matches = await verifyPassword(
      password,
      account?.passwordHash ?? `${"0".repeat(32)}:${"0".repeat(64)}`,
    );
    if (!account || !matches) {
      return { ok: false, error: "That email and password do not match." };
    }

    store.sessions.push({
      tokenHash: hashToken(token),
      userId: account.id,
      expiresAt: Date.now() + SESSION_MS,
    });
    await writeStore(store);
    return { ok: true, token };
  });
}

export async function readSessionAccount() {
  const cookieStore = await cookies();
  return getAccountByToken(cookieStore.get(COOKIE)?.value);
}

export async function revokeToken(token: string | undefined) {
  if (!token) return;
  const tokenHash = hashToken(token);
  await enqueue(async () => {
    const store = await readStore();
    store.sessions = store.sessions.filter((session) => session.tokenHash !== tokenHash);
    await writeStore(store);
  });
}

export const sessionCookie = {
  name: COOKIE,
  maxAge: SESSION_MS / 1000,
};
