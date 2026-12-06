export type InstrumentId =
  | "violin"
  | "viola"
  | "cello"
  | "bass"
  | "guitar"
  | "harp"
  | "piano"
  | "voice";

export type PostCategory = "technique" | "repertoire" | "tips" | "advice";

export type Instrument = {
  id: InstrumentId;
  name: string;
  short: string;
  blurb: string;
  range: string;
};

export type CommunityPost = {
  id: string;
  title: string;
  body: string;
  author: string;
  instrument: InstrumentId;
  category: PostCategory;
  createdAt: string;
  likes: number;
};

export type PublicAccount = {
  id: string;
  name: string;
  email: string;
  instrument: InstrumentId | "";
  createdAt: string;
};

export type NewsItem = {
  id: string;
  headline: string;
  summary: string;
  source: string;
  publishedAt: string;
  tag: string;
  href?: string;
};
