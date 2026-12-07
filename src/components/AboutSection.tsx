"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Compass, Database, Lightbulb, User } from "lucide-react";
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const pillarIcons = [BrainCircuit, Database, Compass, Lightbulb];

export function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning Raw Data Into Meaningful Insights"
          description="A Computer Science Engineering graduate combining Python programming, SQL analytics, and continuous learning to solve practical problems."
          icon={<User className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
              <p>{ABOUT_HIGHLIGHTS.intro}</p>
              <p className="text-slate-400">{ABOUT_HIGHLIGHTS.body}</p>
              <p className="text-slate-300 border-l-2 border-cyan-400/60 pl-4 py-1 bg-cyan-400/5 rounded-r-lg">
                {ABOUT_HIGHLIGHTS.goal}
              </p>
            </div>

            {/* Quick Facts Row */}
            <div className="mt-7 grid grid-cols-2 gap-3 pt-6 border-t border-slate-800/80">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Degree
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  B.Tech CSE ({PERSONAL_INFO.graduationYear})
                </p>
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Status
                </p>
                <p className="mt-1 text-sm font-medium text-cyan-300">
                  {PERSONAL_INFO.status} · Entry-Level
                </p>
              </div>
            </div>

            {/* Soft Skills from Resume */}
            <div className="mt-6 pt-6 border-t border-slate-800/80">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Core Strengths &amp; Soft Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {ABOUT_HIGHLIGHTS.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-purple-400/25 bg-purple-400/10 px-3 py-1.5 text-xs font-medium text-purple-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 4 Focus Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/25 text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
