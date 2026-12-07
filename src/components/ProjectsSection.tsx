"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type FilterOption = "all" | "active" | "placeholder";

const statusBadgeStyles: Record<ProjectItem["status"], string> = {
  completed: "border-cyan-400/35 bg-cyan-400/10 text-cyan-200",
  academic: "border-purple-400/35 bg-purple-400/10 text-purple-200",
  placeholder: "border-amber-400/30 bg-amber-400/10 text-amber-200",
};

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterOption>("all");

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === "all") return true;
    if (filter === "active") return project.status !== "placeholder";
    return project.status === "placeholder";
  });

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work & Analytics Portfolio"
          description="Practical projects spanning full-stack healthcare platforms, machine learning prediction pipelines, and upcoming Python, SQL, and Power BI case studies."
          icon={<FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        {/* Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {(
            [
              { id: "all", label: "All Projects (4)" },
              { id: "active", label: "Completed & Academic (2)" },
              { id: "placeholder", label: "Upcoming Slots (2)" },
            ] as const
          ).map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? "bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-white border border-cyan-400/40 shadow-sm shadow-cyan-500/10"
                    : "border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative overflow-hidden glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              {/* Subtle top gradient border on hover */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400/0 via-cyan-400/60 to-purple-500/0 opacity-60 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    {project.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono ${
                      statusBadgeStyles[project.status]
                    }`}
                  >
                    {project.status === "completed" ? (
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3 w-3" aria-hidden="true" />
                    )}
                    {project.statusLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-400"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-5">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 text-xs font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-200 hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-200"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View on GitHub</span>
                    </a>
                  ) : (
                    <span
                      aria-label={
                        project.status === "placeholder"
                          ? "GitHub repository pending for upcoming project"
                          : "Academic project source available upon request"
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-400 cursor-default"
                    >
                      <Github className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>
                        {project.status === "placeholder"
                          ? "Repository Pending"
                          : "Code Available on Request"}
                      </span>
                    </span>
                  )}

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
