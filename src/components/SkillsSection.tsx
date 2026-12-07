"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Cpu, Globe, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const iconMap: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  barChart: BarChart3,
  globe: Globe,
  wrench: Wrench,
};

const accentStyles: Record<
  SkillCategory["accent"],
  {
    iconBox: string;
    badgeHover: string;
    borderTop: string;
  }
> = {
  cyan: {
    iconBox:
      "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    badgeHover:
      "hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-cyan-100",
    borderTop: "from-cyan-400/60 via-cyan-400/10 to-transparent",
  },
  purple: {
    iconBox:
      "border-purple-400/30 bg-purple-400/10 text-purple-300",
    badgeHover:
      "hover:border-purple-400/50 hover:bg-purple-400/15 hover:text-purple-100",
    borderTop: "from-purple-400/60 via-purple-400/10 to-transparent",
  },
  blue: {
    iconBox:
      "border-blue-400/30 bg-blue-400/10 text-blue-300",
    badgeHover:
      "hover:border-blue-400/50 hover:bg-blue-400/15 hover:text-blue-100",
    borderTop: "from-blue-400/60 via-blue-400/10 to-transparent",
  },
  emerald: {
    iconBox:
      "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    badgeHover:
      "hover:border-emerald-400/50 hover:bg-emerald-400/15 hover:text-emerald-100",
    borderTop: "from-emerald-400/60 via-emerald-400/10 to-transparent",
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-80 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools, Languages & Analytics Stack"
          description="Practical technologies I use for data cleaning, SQL querying, machine learning pipelines, and web interfaces."
          icon={<Cpu className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = iconMap[category.icon];
            const styles = accentStyles[category.accent];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative overflow-hidden glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
              >
                {/* Top subtle highlight line */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${styles.borderTop}`}
                />

                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${styles.iconBox}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 400, damping: 24 }}
                      className={`cursor-default rounded-xl border border-slate-700/70 bg-slate-900/75 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-colors duration-200 ${styles.badgeHover}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
