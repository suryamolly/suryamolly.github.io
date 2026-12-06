import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { portfolioData, type Project } from "@/data/portfolio";
import { extractHeadings, type Heading } from "./headings";

/**
 * Every project in `portfolioData.projects` gets a page at /projects/<id>/.
 * A project with a matching `src/content/projects/<id>.mdx` file gets a full
 * case study; the others get a page built from their portfolio data.
 */
const CASE_STUDIES_DIR = path.join(process.cwd(), "src/content/projects");

/** Shape of the optional `export const metadata = {...}` block in a case study. */
export type CaseStudyMeta = {
  /** What you owned, e.g. "Founder & sole engineer" */
  role?: string;
  /** e.g. "2026" or "2023 – 2025" */
  timeline?: string;
  /** e.g. "Android · iOS" */
  platform?: string;
  /** e.g. "Live on Google Play" */
  status?: string;
  /** Cover image path under /public, e.g. "/projects/my-app/cover.webp" */
  cover?: string;
  coverAlt?: string;
  /** Intrinsic size of the cover, so the page reserves its space. */
  coverWidth?: number;
  coverHeight?: number;
};

export type CaseStudy = {
  meta: CaseStudyMeta;
  Content: ComponentType;
  headings: Heading[];
};

export function getProjects(): Project[] {
  return portfolioData.projects;
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.id === slug);
}

function caseStudyPath(slug: string): string {
  return path.join(CASE_STUDIES_DIR, `${slug}.mdx`);
}

/** Whether the project has an MDX case study (not just portfolio data). */
export function hasCaseStudy(slug: string): boolean {
  return fs.existsSync(caseStudyPath(slug));
}

/** The project's MDX case study, or null when it only has portfolio data. */
export async function loadCaseStudy(slug: string): Promise<CaseStudy | null> {
  if (!hasCaseStudy(slug)) return null;
  const file = caseStudyPath(slug);

  const mod = await import(`@/content/projects/${slug}.mdx`);
  return {
    meta: (mod.metadata ?? {}) as CaseStudyMeta,
    Content: mod.default,
    headings: extractHeadings(fs.readFileSync(file, "utf8")),
  };
}

/** The projects listed just before and after this one. */
export function getAdjacentProjects(slug: string): { previous?: Project; next?: Project } {
  const projects = getProjects();
  const index = projects.findIndex((project) => project.id === slug);
  if (index === -1) return {};
  return { previous: projects[index - 1], next: projects[index + 1] };
}
