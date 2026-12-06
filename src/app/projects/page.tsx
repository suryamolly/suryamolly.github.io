import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogShell } from "@/components/BlogShell";
import { SITE_URL } from "@/lib/blog";
import { getProjects, hasCaseStudy } from "@/lib/projects";

const description =
  "Case studies and architecture notes from Surya Mouly's work: mobile platforms, open-source Flutter packages, agentic AI products and indie apps.";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Surya Mouly",
  description,
  alternates: { canonical: `${SITE_URL}/projects/` },
  openGraph: { type: "website", url: `${SITE_URL}/projects/`, title: "Projects & Case Studies | Surya Mouly", description },
};

export default function ProjectsIndex() {
  const projects = getProjects();

  return (
    <BlogShell active="projects">
      <header className="max-w-2xl mb-12">
        <p className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400">Projects</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Architecture &amp; engineering case studies
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">{description}</p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <Link
              href={`/projects/${project.id}/`}
              className="group flex h-full flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 hover:border-sky-500/40 hover:shadow-[0_4px_30px_rgba(56,189,248,0.08)] transition-all"
            >
              <span className="flex items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-widest text-zinc-500">
                {project.category}
                {hasCaseStudy(project.id) && (
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-400">
                    Case study
                  </span>
                )}
              </span>
              <span className="mt-2 text-lg font-semibold leading-snug text-zinc-950 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                {project.title}
              </span>
              <span className="mt-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{project.tagline}</span>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 group-hover:gap-2.5 transition-all">
                {hasCaseStudy(project.id) ? "Read case study" : "View project"}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </BlogShell>
  );
}
