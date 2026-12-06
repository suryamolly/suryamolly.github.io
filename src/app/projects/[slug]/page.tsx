import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Mail, Sparkles } from "lucide-react";
import { BlogShell } from "@/components/BlogShell";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { portfolioData, type Project } from "@/data/portfolio";
import { SITE_URL } from "@/lib/blog";
import { getAdjacentProjects, getProject, getProjects, loadCaseStudy, type CaseStudyMeta } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Static export: one page per project, generated at build time; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.id }));
}

/** Title without its parenthetical: "Grumplings (Logic Puzzle Game)" → "Grumplings". */
function shortTitle(project: Project): string {
  return project.title.replace(/\s*\(.*\)\s*$/, "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const study = await loadCaseStudy(slug);
  const url = `${SITE_URL}/projects/${slug}/`;
  const title = `${shortTitle(project)}: ${study ? "Case Study" : "Project"} | Surya Mouly`;
  const images = study?.meta.cover
    ? [{ url: `${SITE_URL}${study.meta.cover}`, alt: study.meta.coverAlt ?? project.title }]
    : undefined;

  return {
    title,
    description: project.description,
    keywords: project.tags,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: project.tagline, images },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description: project.tagline,
      images: images?.map((image) => image.url),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const study = await loadCaseStudy(slug);
  const { previous, next } = getAdjacentProjects(slug);
  const url = `${SITE_URL}/projects/${slug}/`;
  const meta: CaseStudyMeta = study?.meta ?? {};
  const headings = study?.headings ?? [];

  const facts = [
    { label: "Role", value: meta.role },
    { label: "Timeline", value: meta.timeline },
    { label: "Platform", value: meta.platform },
    { label: "Status", value: meta.status },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.tagline,
    description: project.description,
    url,
    image: meta.cover ? `${SITE_URL}${meta.cover}` : undefined,
    keywords: project.tags.join(", "),
    author: { "@type": "Person", name: portfolioData.personal.name, url: SITE_URL },
  };

  return (
    <BlogShell wide active="projects">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 mb-8">
        <Link href="/" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
          Portfolio
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/projects/" className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
          Projects
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="truncate">{shortTitle(project)}</span>
      </nav>

      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
            <Sparkles className="w-3 h-3" />
            {project.category}
          </span>
          {study && (
            <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">Case study</span>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-zinc-950 dark:text-white text-balance">
          {project.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg font-medium text-sky-600 dark:text-sky-400 text-balance">{project.tagline}</p>
        <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">{project.description}</p>

        {(project.metrics || Object.keys(project.links).length > 0) && (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ProjectLinks links={project.links} />
            {project.metrics && (
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{project.metrics}</span>
            )}
          </div>
        )}

        {facts.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-white dark:bg-zinc-950 p-4">
                <dt className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {meta.cover && (
        <figure className="mt-10 max-w-4xl">
          <Image
            src={meta.cover}
            alt={meta.coverAlt ?? project.title}
            width={meta.coverWidth ?? 1600}
            height={meta.coverHeight ?? 900}
            priority
            sizes="(min-width: 1024px) 896px, 100vw"
            className="w-full h-auto rounded-2xl ring-1 ring-zinc-200 dark:ring-zinc-800"
          />
        </figure>
      )}

      <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-14 xl:gap-20">
        <article className="min-w-0 max-w-3xl">
          <div className="blog-prose prose prose-zinc dark:prose-invert prose-lg max-w-none">
            {study ? <study.Content /> : <ProjectOverview project={project} />}
          </div>

          <section className="mt-14">
            <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-4">Tech stack</h2>
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </section>

          <footer className="mt-14 space-y-10">
            <ContactCard />

            {(previous || next) && (
              <nav aria-label="More projects" className="grid gap-4 sm:grid-cols-2">
                {previous ? <AdjacentLink project={previous} direction="previous" /> : <div />}
                {next && <AdjacentLink project={next} direction="next" />}
              </nav>
            )}

            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-sky-400 hover:gap-3 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              All projects
            </Link>
          </footer>
        </article>

        {headings.length > 0 && (
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
            </div>
          </aside>
        )}
      </div>
    </BlogShell>
  );
}

/** Body for a project without a case study yet: its portfolio data, laid out as a page. */
function ProjectOverview({ project }: { project: Project }) {
  return (
    <>
      <h2>What I delivered</h2>
      <ul className="not-prose space-y-4">
        {project.highlights.map((highlight) => {
          // "Label: detail" highlights get a bold label.
          const split = /^([^:]{3,60}):\s+(.+)$/.exec(highlight);
          return (
            <li key={highlight} className="flex items-start gap-3 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
              <span>
                {split ? (
                  <>
                    <strong className="font-semibold text-zinc-950 dark:text-white">{split[1]}.</strong> {split[2]}
                  </>
                ) : (
                  highlight
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function ContactCard() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
      <div className="relative">
        <h2 className="text-base font-semibold text-zinc-950 dark:text-white">Building something similar?</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Happy to talk architecture, mobile platforms or shipping with AI agents.
        </p>
      </div>
      <Link
        href="/#contact"
        className="relative inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity shrink-0"
      >
        <Mail className="w-4 h-4" />
        Get in touch
      </Link>
    </section>
  );
}

function AdjacentLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/projects/${project.id}/`}
      className={`group block p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-sky-500/40 hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors ${
        isNext ? "sm:text-right" : ""
      }`}
    >
      <span className={`flex items-center gap-1.5 text-xs font-mono text-zinc-500 ${isNext ? "sm:justify-end" : ""}`}>
        {!isNext && <ArrowLeft className="w-3.5 h-3.5" />}
        {isNext ? "Next project" : "Previous project"}
        {isNext && <ArrowRight className="w-3.5 h-3.5" />}
      </span>
      <span className="mt-2 block font-semibold leading-snug text-zinc-950 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-300 transition-colors">
        {project.title}
      </span>
    </Link>
  );
}
