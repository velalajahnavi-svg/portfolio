"use client";

import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          description="Building strong computer science fundamentals alongside data analytics and machine learning coursework."
          icon={<GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden glass-card glass-card-hover rounded-2xl p-6 sm:p-10 max-w-4xl mx-auto"
        >
          <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 text-cyan-300">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-0.5 text-xs font-mono text-cyan-300 mb-2">
                  Undergraduate Degree
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {PERSONAL_INFO.degree}
                </h3>
                <p className="mt-1.5 flex items-center gap-2 text-sm sm:text-base font-medium text-slate-300">
                  <MapPin className="h-4 w-4 text-purple-400 shrink-0" aria-hidden="true" />
                  <span>{PERSONAL_INFO.college}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap md:flex-col items-start md:items-end gap-3 shrink-0">
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm font-mono text-slate-200">
                <Calendar className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>{PERSONAL_INFO.duration}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-purple-400/30 bg-purple-400/10 px-4 py-2 text-sm font-mono font-semibold text-purple-200">
                <Award className="h-4 w-4 text-purple-300" aria-hidden="true" />
                <span>CGPA: {PERSONAL_INFO.cgpa}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
