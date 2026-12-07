import type { CommunityPost } from "@/data/types";
import { seedPosts } from "@/data/posts";

const STORAGE_KEY = "unvoce-community-posts";

export function loadLocalPosts(): CommunityPost[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CommunityPost[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function replaceLocalPost(id: string, patch: Partial<CommunityPost>) {
  const next = loadLocalPosts().map((post) => (post.id === id ? { ...post, ...patch } : post));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("unvoce-local-posts"));
  return next;
}

export function saveLocalPost(post: CommunityPost) {
  const existing = loadLocalPosts();
  const next = [post, ...existing];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function getAllPosts(
  local: CommunityPost[] = [],
  sitePosts: CommunityPost[] = seedPosts,
): CommunityPost[] {
  const siteIds = new Set(sitePosts.map((post) => post.id));
  const extras = local.filter((post) => !siteIds.has(post.id));
  return [...extras, ...sitePosts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
