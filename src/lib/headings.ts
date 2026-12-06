import GithubSlugger from "github-slugger";

export type Heading = { id: string; text: string; level: 2 | 3 };

/** Strip fenced code blocks so they don't count as prose or headings. */
export function withoutCode(source: string): string {
  return source.replace(/```[\s\S]*?```/g, " ");
}

/**
 * h2/h3 headings of an MDX source, for a table of contents. Ids are generated
 * the same way rehype-slug generates them, so the links match the rendered page.
 */
export function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];

  for (const line of withoutCode(source).split("\n")) {
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = match[2]
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links → text
      .replace(/[*_`~]/g, "");
    const id = slugger.slug(text);
    const level = match[1].length;
    if (level === 2 || level === 3) headings.push({ id, text, level });
  }
  return headings;
}
