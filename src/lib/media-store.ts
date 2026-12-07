import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");

export const MAX_IMAGE_BYTES = 4_000_000;

const types: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

export const mediaNamePattern = /^[a-f0-9]{32}\.(jpg|png|webp|gif)$/;

/** Work out the real image type from the first bytes, not from what the browser claims. */
export function detectImageExtension(bytes: Uint8Array): "jpg" | "png" | "webp" | "gif" | null {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "png";
  }
  const head = String.fromCharCode(...bytes.slice(0, 4));
  if (head === "GIF8") return "gif";
  const riff = String.fromCharCode(...bytes.slice(0, 4));
  const webp = String.fromCharCode(...bytes.slice(8, 12));
  if (riff === "RIFF" && webp === "WEBP") return "webp";
  return null;
}

export async function saveImage(bytes: Uint8Array, extension: string) {
  const name = `${randomBytes(16).toString("hex")}.${extension}`;
  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, name), bytes, { flag: "wx" });
  return name;
}

export async function readImage(name: string) {
  if (!mediaNamePattern.test(name)) return null;
  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    const extension = name.split(".")[1];
    return { data, type: types[extension] };
  } catch {
    return null;
  }
}
