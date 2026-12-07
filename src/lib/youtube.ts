const hosts = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "youtu.be",
]);

const idPattern = /^[A-Za-z0-9_-]{11}$/;

export type YouTubeVideo = { id: string; start: number };

function parseStart(value: string | null): number {
  if (!value) return 0;
  if (/^\d+$/.test(value)) return Math.min(Number(value), 86400);
  const match = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(value);
  if (!match || !match[0]) return 0;
  const seconds = Number(match[1] ?? 0) * 3600 + Number(match[2] ?? 0) * 60 + Number(match[3] ?? 0);
  return Math.min(seconds, 86400);
}

/** Reads a pasted YouTube link and returns the video id, or null if it is not a YouTube video link. */
export function parseYouTube(input: string): YouTubeVideo | null {
  const text = input.trim();
  if (!text || text.length > 300) return null;

  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const host = url.hostname.toLowerCase();
  if (!hosts.has(host)) return null;

  let id = "";
  if (host === "youtu.be") {
    id = url.pathname.split("/")[1] ?? "";
  } else if (url.pathname === "/watch") {
    id = url.searchParams.get("v") ?? "";
  } else {
    const [, kind, value] = url.pathname.split("/");
    if (kind === "embed" || kind === "shorts" || kind === "live" || kind === "v") id = value ?? "";
  }
  if (!idPattern.test(id)) return null;

  const start = parseStart(url.searchParams.get("t") ?? url.searchParams.get("start"));
  return { id, start };
}

export function youTubeEmbedUrl(video: YouTubeVideo): string {
  const params = new URLSearchParams({ rel: "0", modestbranding: "1" });
  if (video.start > 0) params.set("start", String(video.start));
  return `https://www.youtube-nocookie.com/embed/${video.id}?${params.toString()}`;
}

export function youTubeWatchUrl(video: YouTubeVideo): string {
  const suffix = video.start > 0 ? `&t=${video.start}s` : "";
  return `https://www.youtube.com/watch?v=${video.id}${suffix}`;
}
