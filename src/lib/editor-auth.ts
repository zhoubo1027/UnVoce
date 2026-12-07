import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";

const COOKIE = "unvoce_editor";
const SESSION_MS = 1000 * 60 * 60 * 24 * 30;
const STORE_PATH = path.join(process.cwd(), "data", "editor.json");

type SessionRecord = {
  tokenHash: string;
  expiresAt: number;
};

type Store = {
  passwordHash: string;
  sessions: SessionRecord[];
};

export type EditorStatus = {
  configured: boolean;
  signedIn: boolean;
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

async function readStore(): Promise<Store | null> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Store;
    if (typeof parsed.passwordHash !== "string" || !Array.isArray(parsed.sessions)) return null;
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function writeStore(store: Store) {
  const now = Date.now();
  store.sessions = store.sessions.filter((session) => session.expiresAt > now);
  await mkdir(path.dirname(STORE_PATH), { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(store), "utf8");
}

function passwordError(password: string) {
  if (password.length < 8 || password.length > 128) {
    return "Use a password of at least 8 characters.";
  }
  return "";
}

export async function readEditorStatus(token: string | undefined): Promise<EditorStatus> {
  return enqueue(async () => {
    const store = await readStore();
    if (!store) return { configured: false, signedIn: false };
    if (!token) return { configured: true, signedIn: false };
    const tokenHash = hashToken(token);
    const signedIn = store.sessions.some(
      (session) => session.tokenHash === tokenHash && session.expiresAt > Date.now(),
    );
    return { configured: true, signedIn };
  });
}

export async function setupEditor(password: string, confirm: string) {
  const invalid = passwordError(password);
  if (invalid) return { ok: false as const, error: invalid };
  if (password !== confirm) return { ok: false as const, error: "Those passwords do not match." };

  const passwordHash = await hashPassword(password);
  const token = randomBytes(32).toString("base64url");

  return enqueue(async () => {
    await mkdir(path.dirname(STORE_PATH), { recursive: true });
    try {
      await writeFile(
        STORE_PATH,
        JSON.stringify({
          passwordHash,
          sessions: [{ tokenHash: hashToken(token), expiresAt: Date.now() + SESSION_MS }],
        }),
        { flag: "wx" },
      );
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "EEXIST") {
        return { ok: false as const, error: "An editor password is already set. Sign in with it." };
      }
      throw error;
    }
    return { ok: true as const, token };
  });
}

export async function loginEditor(password: string) {
  if (!password) return { ok: false as const, error: "Enter the editor password." };
  const token = randomBytes(32).toString("base64url");

  return enqueue(async () => {
    const store = await readStore();
    if (!store) return { ok: false as const, error: "Set an editor password first." };
    const matches = await verifyPassword(password, store.passwordHash);
    if (!matches) return { ok: false as const, error: "That password does not match." };
    store.sessions.push({ tokenHash: hashToken(token), expiresAt: Date.now() + SESSION_MS });
    await writeStore(store);
    return { ok: true as const, token };
  });
}

export async function editorIsSignedIn(token: string | undefined) {
  const status = await readEditorStatus(token);
  return status.signedIn;
}

export async function revokeEditor(token: string | undefined) {
  if (!token) return;
  const tokenHash = hashToken(token);
  await enqueue(async () => {
    const store = await readStore();
    if (!store) return;
    store.sessions = store.sessions.filter((session) => session.tokenHash !== tokenHash);
    await writeStore(store);
  });
}

export async function currentEditorToken() {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE)?.value;
}

export const editorCookie = {
  name: COOKIE,
  maxAge: SESSION_MS / 1000,
};
