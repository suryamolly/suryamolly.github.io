import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { extractHeadings, withoutCode, type Heading } from "./headings";

export type { Heading };

export const SITE_URL = "https://suryamouly.in";

const POSTS_DIR = path.join(process.cwd(), "src/content/blog");

/** Shape of the `export const metadata = {...}` block at the top of each post. */
export type PostMeta = {
  title: string;
  description: string;
  /** ISO date, e.g. "2026-11-10" */
  date: string;
  tags?: string[];
  /** Cover image path under /public, e.g. "/blog/my-post/cover.jpg" */
  cover?: string;
  coverAlt?: string;
  /** Photo credit shown under the cover, e.g. { text: "Jane Doe on Unsplash", url: "..." } */
  coverCredit?: { text: string; url?: string };
  /** Drafts show up in `pnpm dev` but are left out of production builds. */
  draft?: boolean;
};

export type Post = PostMeta & {
  slug: string;
  readingMinutes: number;
};

const showDrafts = process.env.NODE_ENV !== "production";

function readSource(slug: string): string {
  return fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf8");
}

function readingMinutes(source: string): number {
  const words = withoutCode(source).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Headings for the table of contents. */
export function getHeadings(slug: string): Heading[] {
  return extractHeadings(readSource(slug));
}

function allSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function loadPost(slug: string): Promise<{ post: Post; Content: ComponentType }> {
  const mod = await import(`@/content/blog/${slug}.mdx`);
  const meta = mod.metadata as PostMeta | undefined;
  if (!meta?.title || !meta?.date || !meta?.description) {
    throw new Error(`Post "${slug}.mdx" needs metadata with title, description and date.`);
  }
  return {
    post: { ...meta, slug, readingMinutes: readingMinutes(readSource(slug)) },
    Content: mod.default,
  };
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await Promise.all(allSlugs().map(async (slug) => (await loadPost(slug)).post));
  return posts
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The posts published just before and after this one. */
export async function getAdjacentPosts(slug: string): Promise<{ newer?: Post; older?: Post }> {
  const posts = await getPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return { newer: posts[index - 1], older: posts[index + 1] };
}

export { formatDate } from "./format";
