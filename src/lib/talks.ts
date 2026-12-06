import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { portfolioData, type SpeakingEngagement } from "@/data/portfolio";
import { extractHeadings, type Heading } from "./headings";

/**
 * Every entry in `portfolioData.speaking` gets a page at /talks/<id>/.
 * A talk with a matching `src/content/talks/<id>.mdx` file gets a full
 * write-up; the others get a page built from their portfolio data.
 */
const TALKS_DIR = path.join(process.cwd(), "src/content/talks");

/** Shape of the optional `export const metadata = {...}` block in a talk write-up. */
export type TalkMeta = {
  /** e.g. "Rapid Talk Stage, Level 12 North" */
  stage?: string;
  /** Full date, e.g. "Friday, 9 October 2026" */
  dateLong?: string;
  /** e.g. "Speed talk" */
  format?: string;
  /** Hero photo path under /public */
  cover?: string;
  coverAlt?: string;
  coverWidth?: number;
  coverHeight?: number;
};

export type TalkWriteUp = {
  meta: TalkMeta;
  Content: ComponentType;
  headings: Heading[];
};

export function getTalks(): SpeakingEngagement[] {
  return portfolioData.speaking;
}

export function getTalk(slug: string): SpeakingEngagement | undefined {
  return getTalks().find((talk) => talk.id === slug);
}

function writeUpPath(slug: string): string {
  return path.join(TALKS_DIR, `${slug}.mdx`);
}

/** Whether the talk has an MDX write-up (not just portfolio data). */
export function hasWriteUp(slug: string): boolean {
  return fs.existsSync(writeUpPath(slug));
}

/** The talk's MDX write-up, or null when it only has portfolio data. */
export async function loadWriteUp(slug: string): Promise<TalkWriteUp | null> {
  if (!hasWriteUp(slug)) return null;
  const file = writeUpPath(slug);

  const mod = await import(`@/content/talks/${slug}.mdx`);
  return {
    meta: (mod.metadata ?? {}) as TalkMeta,
    Content: mod.default,
    headings: extractHeadings(fs.readFileSync(file, "utf8")),
  };
}

/** The talks listed just before (newer) and after (older) this one. */
export function getAdjacentTalks(slug: string): { newer?: SpeakingEngagement; older?: SpeakingEngagement } {
  const talks = getTalks();
  const index = talks.findIndex((talk) => talk.id === slug);
  if (index === -1) return {};
  return { newer: talks[index - 1], older: talks[index + 1] };
}
