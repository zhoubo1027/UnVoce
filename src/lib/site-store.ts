import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fallbackSite, sanitizeSite } from "@/lib/site-content";
import type { PublicSite } from "@/data/site-defaults";

const STORE_PATH = path.join(process.cwd(), "data", "site-content.json");

let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function readPublicSite(): Promise<PublicSite> {
  return enqueue(async () => {
    try {
      const raw = await readFile(STORE_PATH, "utf8");
      const parsed = sanitizeSite(JSON.parse(raw));
      return parsed.ok ? parsed.site : fallbackSite();
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallbackSite();
      return fallbackSite();
    }
  });
}

export async function writePublicSite(site: PublicSite) {
  return enqueue(async () => {
    await mkdir(path.dirname(STORE_PATH), { recursive: true });
    await writeFile(STORE_PATH, JSON.stringify(site, null, 2), "utf8");
  });
}
