"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { portfolioData, Project } from "@/data/portfolio";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { ProjectLinks } from "@/components/projects/ProjectLinks";

/** Every category that has a project, in order of first appearance. */
const categories = ["All", ...new Set(portfolioData.projects.map((p) => p.category))];

export function Projects({ caseStudyIds = [] }: { caseStudyIds?: string[] }) {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="scroll-mt-20">
      {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 mb-3">
              02 // FEATURED WORK
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Selected Architecture &amp; Engineering Projects
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              From airline companion platforms impacting millions across Europe to open-source Flutter packages and Samsung ONE UI system framework services.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-zinc-200/60 dark:bg-zinc-900 border border-zinc-300/50 dark:border-zinc-800 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project: Project, index: number) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-6 sm:p-8 hover:border-sky-500/40 dark:hover:border-sky-500/30 transition-all hover:shadow-[0_4px_30px_rgba(56,189,248,0.08)] group"
            >
              <div>
                {/* Header Badge Row */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    <Sparkles className="w-3 h-3" />
                    {project.category}
                  </span>

                  {project.metrics && (
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 text-right">
                      {project.metrics}
                    </span>
                  )}
                </div>

                {/* Project Title & Tagline */}
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight mb-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  <Link href={`/projects/${project.id}/`}>{project.title}</Link>
                </h3>
                <p className="text-sm font-medium text-sky-600 dark:text-sky-400 mb-4">
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Architectural Highlights */}
                <div className="mb-6 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Key Architectural Accomplishments
                  </h4>
                  {/* The full list lives on the project page. */}
                  {project.highlights.slice(0, 2).map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-start gap-2.5 text-xs text-zinc-600 dark:text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/projects/${project.id}/`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 hover:opacity-90 transition-opacity group/cs"
                  >
                    <span>{caseStudyIds.includes(project.id) ? "Read case study" : "Project details"}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/cs:translate-x-0.5 transition-transform" />
                  </Link>
                  <ProjectLinks links={project.links} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
    </section>
  );
}
