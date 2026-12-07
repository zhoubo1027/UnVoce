import { instruments as instrumentDefaults } from "@/data/instruments";
import type { AboutMember, HomeCopy, PublicSite } from "@/data/site-defaults";
import { parseYouTube } from "@/lib/youtube";
import { buildDefaultSite, defaultAbout, defaultHome } from "@/data/site-defaults";
import type { CommunityPost, InstrumentId, NewsItem, PostCategory } from "@/data/types";

const categories = new Set<PostCategory>(["technique", "repertoire", "tips", "advice"]);
const instrumentIds = new Set<InstrumentId>(instrumentDefaults.map((item) => item.id));

const homeLimits: Record<keyof HomeCopy, number> = {
  heroTitle: 140,
  heroBody: 500,
  instrumentsHeading: 140,
  instrumentsBody: 500,
  journeyHeading: 140,
  journeyBody: 500,
  journeyStep1: 120,
  journeyStep2: 120,
  journeyStep3: 120,
  journeyStep4: 120,
  feedHeading: 140,
  feedBody: 500,
  newsHeading: 140,
  newsBody: 500,
  supportHeading: 140,
  supportBody: 500,
  closingHeading: 160,
  closingBody: 500,
  newsPageHeading: 140,
  newsPageBody: 500,
  footerBlurb: 320,
};

export type ContentResult = { ok: true; site: PublicSite } | { ok: false; error: string };

function cleanLine(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned || cleaned.length > max) return null;
  return cleaned;
}

function cleanBody(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(/\r\n/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (!cleaned || cleaned.length > max) return null;
  return cleaned;
}

function cleanDate(value: unknown): string | null {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day ||
    year < 1990 ||
    year > 2100
  ) {
    return null;
  }
  return value;
}

function cleanId(value: unknown): string | null {
  if (typeof value !== "string" || !/^[a-zA-Z0-9_-]{1,40}$/.test(value)) return null;
  return value;
}

function cleanLikes(value: unknown): number | null {
  const likes = typeof value === "number" ? value : Number.NaN;
  if (!Number.isInteger(likes) || likes < 0 || likes > 999999) return null;
  return likes;
}

function unique(ids: string[]) {
  return new Set(ids).size === ids.length;
}

const photoPattern = /^\/api\/media\/[a-f0-9]{32}\.(jpg|png|webp|gif)$/;

function cleanAbout(
  input: unknown,
): { ok: true; about: PublicSite["about"] } | { ok: false; error: string } {
  if (input === undefined) {
    return {
      ok: true,
      about: { ...defaultAbout, members: defaultAbout.members.map((member) => ({ ...member })) },
    };
  }
  const bad = { ok: false as const, error: "Each person in About us needs a name, a role, and a few words." };
  if (!input || typeof input !== "object") return bad;
  const record = input as Partial<PublicSite["about"]>;
  const heading = cleanLine(record.heading, 100);
  const intro = cleanBody(record.intro, 1200);
  if (!heading || !intro) return { ok: false, error: "About us needs a heading and an introduction." };
  if (!Array.isArray(record.members) || record.members.length > 12) {
    return { ok: false, error: "Keep About us to 12 people or fewer." };
  }
  const members: AboutMember[] = [];
  for (const item of record.members) {
    const id = cleanId(item?.id);
    const name = cleanLine(item?.name, 60);
    const role = cleanLine(item?.role, 80);
    const bio = cleanBody(item?.bio, 1500);
    const photo = item?.photo;
    if (!id || !name || !role || !bio || typeof photo !== "string") return bad;
    if (photo !== "" && !photoPattern.test(photo)) return { ok: false, error: "That picture address is not valid." };
    members.push({ id, name, role, bio, photo });
  }
  if (!unique(members.map((member) => member.id))) {
    return { ok: false, error: "Two people in About us are using the same id." };
  }
  return { ok: true, about: { heading, intro, members } };
}

export function sanitizeSite(input: unknown): ContentResult {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "The site update was empty." };
  }

  const record = input as Partial<PublicSite>;
  const homeInput = record.home;
  if (!homeInput || typeof homeInput !== "object") {
    return { ok: false, error: "The page text is missing." };
  }

  const home = { ...defaultHome };
  for (const key of Object.keys(homeLimits) as (keyof HomeCopy)[]) {
    const cleaned = cleanLine(homeInput[key], homeLimits[key]);
    if (!cleaned) {
      return { ok: false, error: "Each piece of page text needs some words, kept reasonably short." };
    }
    home[key] = cleaned;
  }

  if (!Array.isArray(record.instruments)) {
    return { ok: false, error: "The instrument list is missing." };
  }

  const instruments = instrumentDefaults.map((fallbackInstrument) => {
    const incoming = record.instruments?.find((item) => item?.id === fallbackInstrument.id);
    if (!incoming) return { ...fallbackInstrument };
    const name = cleanLine(incoming.name, 40);
    const short = cleanLine(incoming.short, 8);
    const blurb = cleanLine(incoming.blurb, 280);
    const range = cleanLine(incoming.range, 32);
    if (!name || !short || !blurb || !range) return null;
    return { ...fallbackInstrument, name, short, blurb, range };
  });

  if (instruments.some((item) => item === null)) {
    return { ok: false, error: "Each instrument needs a name, short label, description, and range." };
  }

  if (!Array.isArray(record.news) || record.news.length < 1 || record.news.length > 30) {
    return { ok: false, error: "Keep between 1 and 30 news stories." };
  }

  const news: NewsItem[] = [];
  for (const item of record.news) {
    const id = cleanId(item?.id);
    const headline = cleanLine(item?.headline, 180);
    const summary = cleanLine(item?.summary, 700);
    const source = cleanLine(item?.source, 80);
    const publishedAt = cleanDate(item?.publishedAt);
    const tag = cleanLine(item?.tag, 40);
    if (!id || !headline || !summary || !source || !publishedAt || !tag) {
      return {
        ok: false,
        error: "Each news story needs a headline, summary, source, tag, and a real date.",
      };
    }
    news.push({ id, headline, summary, source, publishedAt, tag });
  }
  if (!unique(news.map((item) => item.id))) {
    return { ok: false, error: "Two news stories are using the same id." };
  }

  if (!Array.isArray(record.posts) || record.posts.length < 1 || record.posts.length > 60) {
    return { ok: false, error: "Keep between 1 and 60 community notes." };
  }

  const posts: CommunityPost[] = [];
  for (const item of record.posts) {
    const id = cleanId(item?.id);
    const title = cleanLine(item?.title, 160);
    const body = cleanBody(item?.body, 4000);
    const author = cleanLine(item?.author, 60);
    const instrument = item?.instrument;
    const category = item?.category;
    const createdAt = cleanDate(item?.createdAt);
    const likes = cleanLikes(item?.likes);
    if (
      !id ||
      !title ||
      !body ||
      !author ||
      typeof instrument !== "string" ||
      !instrumentIds.has(instrument as InstrumentId) ||
      typeof category !== "string" ||
      !categories.has(category as PostCategory) ||
      !createdAt ||
      likes === null
    ) {
      return {
        ok: false,
        error: "Each note needs a title, body, author, instrument, topic, date, and appreciation count.",
      };
    }
    posts.push({
      id,
      title,
      body,
      author,
      instrument: instrument as InstrumentId,
      category: category as PostCategory,
      createdAt,
      likes,
    });
  }
  if (!unique(posts.map((item) => item.id))) {
    return { ok: false, error: "Two notes are using the same id." };
  }

  const about = cleanAbout(record.about);
  if (!about.ok) return { ok: false, error: about.error };

  const copy: Record<string, string> = {};
  const copyInput = record.copy;
  if (copyInput !== undefined) {
    if (!copyInput || typeof copyInput !== "object" || Array.isArray(copyInput)) {
      return { ok: false, error: "The page text is not in the right shape." };
    }
    const entries = Object.entries(copyInput);
    if (entries.length > 600) {
      return { ok: false, error: "That is more page text than the site can keep." };
    }
    for (const [key, value] of entries) {
      const cleaned = cleanLine(value, 900);
      if (!/^[a-zA-Z0-9._-]{1,80}$/.test(key) || !cleaned) {
        return { ok: false, error: "Each piece of page text needs some words, kept reasonably short." };
      }
      if (key.endsWith(".video") && !parseYouTube(cleaned)) {
        return { ok: false, error: "That is not a YouTube video link." };
      }
      copy[key] = cleaned;
    }
  }

  return {
    ok: true,
    site: {
      home,
      about: about.about,
      instruments: instruments as PublicSite["instruments"],
      news,
      posts,
      copy,
    },
  };
}

export function fallbackSite(): PublicSite {
  return buildDefaultSite();
}
