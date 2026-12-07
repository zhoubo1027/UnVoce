import { cacheLife } from "next/cache";
import { GoogleDecoder } from "google-news-url-decoder";

export type FeedStory = {
  id: string;
  headline: string;
  summary: string;
  source: string;
  publishedAt: string;
  href: string;
};

export type NewsTopic = {
  label: string;
  query: string;
};

export const NEWS_TOPICS: NewsTopic[] = [
  { label: "Classical", query: "classical music" },
  { label: "Jazz", query: "jazz music" },
];

const STORIES_PER_TOPIC = 6;
const SUMMARY_LENGTH = 220;
const PAGE_TIMEOUT_MS = 6000;
const PAGE_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml",
};

function decodeEntities(text: string) {
  return text
    .replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num: string) => String.fromCodePoint(parseInt(num, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function readTag(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return match ? decodeEntities(match[1]) : "";
}

// Google News appends " - Publisher" to headlines; the <source> tag already names the publisher.
function cleanHeadline(title: string, source: string) {
  if (source && title.endsWith(` - ${source}`)) {
    return title.slice(0, -` - ${source}`.length).trim();
  }
  return title;
}

type RssStory = {
  id: string;
  link: string;
  headline: string;
  source: string;
  publishedAt: string;
};

export function parseGoogleNewsRss(xml: string): RssStory[] {
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const stories: RssStory[] = [];

  for (const block of blocks) {
    const title = readTag(block, "title");
    const link = readTag(block, "link");
    const source = readTag(block, "source");
    const pubDate = readTag(block, "pubDate");
    const date = new Date(pubDate);

    if (!title || !link || Number.isNaN(date.getTime())) continue;

    stories.push({
      id: link,
      link,
      headline: cleanHeadline(title, source),
      source: source || "Google News",
      publishedAt: date.toISOString(),
    });
  }

  return stories.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function shorten(text: string) {
  if (text.length <= SUMMARY_LENGTH) return text;
  const cut = text.slice(0, SUMMARY_LENGTH);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 120 ? lastSpace : SUMMARY_LENGTH).trimEnd()}…`;
}

// Reads the publisher page's own description (meta tag), if it exposes one.
function readDescription(html: string) {
  const tags = html.match(/<meta\s[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const key = tag.match(/(?:name|property)\s*=\s*["']([^"']+)["']/i)?.[1]?.toLowerCase();
    if (key !== "description" && key !== "og:description") continue;
    const content = tag.match(/content\s*=\s*"([^"]*)"|content\s*=\s*'([^']*)'/i);
    const value = content ? decodeEntities(content[1] ?? content[2] ?? "") : "";
    if (value) return shorten(value);
  }
  return "";
}

async function describeStory(link: string) {
  const decoder = new GoogleDecoder();
  const decoded = await decoder.decode(link);
  if (!decoded.status || !decoded.decoded_url) return { href: link, summary: "" };

  try {
    const response = await fetch(decoded.decoded_url, {
      headers: PAGE_HEADERS,
      signal: AbortSignal.timeout(PAGE_TIMEOUT_MS),
    });
    if (!response.ok) return { href: decoded.decoded_url, summary: "" };
    const html = await response.text();
    return { href: decoded.decoded_url, summary: readDescription(html) };
  } catch {
    return { href: decoded.decoded_url, summary: "" };
  }
}

export async function fetchTopicStories(query: string): Promise<FeedStory[]> {
  "use cache";
  cacheLife("default");

  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return [];
    const xml = await response.text();
    const items = parseGoogleNewsRss(xml).slice(0, STORIES_PER_TOPIC);

    return await Promise.all(
      items.map(async (item) => {
        const { href, summary } = await describeStory(item.link).catch(() => ({
          href: item.link,
          summary: "",
        }));
        return {
          id: item.id,
          headline: item.headline,
          source: item.source,
          publishedAt: item.publishedAt,
          href,
          summary,
        };
      }),
    );
  } catch {
    return [];
  }
}
