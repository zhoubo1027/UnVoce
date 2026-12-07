import { instruments } from "@/data/instruments";
import { newsItems } from "@/data/news";
import { seedPosts } from "@/data/posts";
import type { CommunityPost, Instrument, NewsItem } from "@/data/types";

export type HomeCopy = {
  heroTitle: string;
  heroBody: string;
  instrumentsHeading: string;
  instrumentsBody: string;
  journeyHeading: string;
  journeyBody: string;
  journeyStep1: string;
  journeyStep2: string;
  journeyStep3: string;
  journeyStep4: string;
  feedHeading: string;
  feedBody: string;
  newsHeading: string;
  newsBody: string;
  supportHeading: string;
  supportBody: string;
  closingHeading: string;
  closingBody: string;
  newsPageHeading: string;
  newsPageBody: string;
  footerBlurb: string;
};

export type AboutMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** "" for no picture, otherwise an /api/media/... address. */
  photo: string;
};

export type AboutSection = {
  heading: string;
  intro: string;
  members: AboutMember[];
};

export type PublicSite = {
  home: HomeCopy;
  about: AboutSection;
  instruments: Instrument[];
  news: NewsItem[];
  posts: CommunityPost[];
  copy: Record<string, string>;
};

export const defaultHome: HomeCopy = {
  heroTitle: "One voice for every string.",
  heroBody:
    "Share technique, repertoire, tips, and advice across the strings, the piano, and the voice—and stay current with music news as it unfolds.",
  instrumentsHeading: "Eight instruments, one room",
  instrumentsBody:
    "Violin, viola, cello, double bass, guitar, harp, piano, and voice—each with its own craft, all welcome here.",
  journeyHeading: "The journey",
  journeyBody:
    "Seven levels, from open strings to phrasing. Learn the skill, take the test, and score 70% to unlock the next one.",
  journeyStep1: "01 · Open strings",
  journeyStep2: "02 · Clefs and the staff",
  journeyStep3: "03 · Pulse and rhythm",
  journeyStep4: "04 · Tone, then the left hand, scales, and expression",
  feedHeading: "From the stands",
  feedBody: "Recent technique, repertoire, tips, and advice.",
  newsHeading: "In the news",
  newsBody: "What's moving in the wider music world.",
  supportHeading: "Support us",
  supportBody:
    "Donate to keep UnVoce open for every string desk. Pick an amount, or choose your own on the donation page.",
  closingHeading: "Leave something for the next stand partner",
  closingBody:
    "A practice breakthrough, a repertoire path, a quiet piece of advice—UnVoce is built for players who teach each other.",
  newsPageHeading: "Music news",
  newsPageBody:
    "Orchestras, education, premières, gear, and industry movement—kept in one place for players who want the wider picture.",
  footerBlurb:
    "One shared voice for string players, pianists, and singers—technique, repertoire, tips, and the news that shapes our stages.",
};

export const defaultAbout: AboutSection = {
  heading: "About us",
  intro:
    "UnVoce is made by players, for players. Say a few words here about who you are and why you built this place.",
  members: [
    {
      id: "member-1",
      name: "Your name",
      role: "Your role",
      bio: "Write a few sentences about yourself here: what you play, how long you have played, and what you hope UnVoce does for other musicians.",
      photo: "",
    },
    {
      id: "member-2",
      name: "Second name",
      role: "Their role",
      bio: "Write a few sentences about this person here.",
      photo: "",
    },
    {
      id: "member-3",
      name: "Third name",
      role: "Their role",
      bio: "Write a few sentences about this person here.",
      photo: "",
    },
    {
      id: "member-4",
      name: "Fourth name",
      role: "Their role",
      bio: "Write a few sentences about this person here.",
      photo: "",
    },
    {
      id: "member-5",
      name: "Fifth name",
      role: "Their role",
      bio: "Write a few sentences about this person here.",
      photo: "",
    },
    {
      id: "member-6",
      name: "Sixth name",
      role: "Their role",
      bio: "Write a few sentences about this person here.",
      photo: "",
    },
  ],
};

export const homeFields: { key: keyof HomeCopy; label: string; multiline: boolean }[] = [
  { key: "heroTitle", label: "Opening line", multiline: false },
  { key: "heroBody", label: "Opening paragraph", multiline: true },
  { key: "instrumentsHeading", label: "Instruments heading", multiline: false },
  { key: "instrumentsBody", label: "Instruments paragraph", multiline: true },
  { key: "journeyHeading", label: "Journey heading", multiline: false },
  { key: "journeyBody", label: "Journey paragraph", multiline: true },
  { key: "journeyStep1", label: "Journey step 1", multiline: false },
  { key: "journeyStep2", label: "Journey step 2", multiline: false },
  { key: "journeyStep3", label: "Journey step 3", multiline: false },
  { key: "journeyStep4", label: "Journey step 4", multiline: false },
  { key: "feedHeading", label: "Notes heading", multiline: false },
  { key: "feedBody", label: "Notes paragraph", multiline: true },
  { key: "newsHeading", label: "News heading on the home page", multiline: false },
  { key: "newsBody", label: "News paragraph on the home page", multiline: true },
  { key: "supportHeading", label: "Support heading", multiline: false },
  { key: "supportBody", label: "Support paragraph", multiline: true },
  { key: "closingHeading", label: "Closing heading", multiline: false },
  { key: "closingBody", label: "Closing paragraph", multiline: true },
  { key: "newsPageHeading", label: "News page heading", multiline: false },
  { key: "newsPageBody", label: "News page paragraph", multiline: true },
  { key: "footerBlurb", label: "Footer line", multiline: true },
];

export function buildDefaultSite(): PublicSite {
  return {
    home: { ...defaultHome },
    about: { ...defaultAbout, members: defaultAbout.members.map((member) => ({ ...member })) },
    instruments: instruments.map((item) => ({ ...item })),
    news: newsItems.map((item) => ({ ...item })),
    posts: seedPosts.map((item) => ({ ...item })),
    copy: {},
  };
}
