"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { INTERNSHIPS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internships"
          title="Hands-On Industry & Technical Training"
          description="Applied Artificial Intelligence and Web Technologies internships building classification models and responsive front-end layouts."
          icon={<Briefcase className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {INTERNSHIPS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-mono text-blue-300">
                    {item.type}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {item.organization}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-300">
                  {item.organization}
                </p>

                <ul className="mt-5 space-y-3">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 text-xs font-mono text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
