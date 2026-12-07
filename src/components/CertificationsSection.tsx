"use client";

import { motion } from "framer-motion";
import { BadgeCheck, BookOpenCheck, Compass } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function CertificationsSection() {
  const completed = CERTIFICATIONS.filter((item) => item.status === "completed");
  const ongoing = CERTIFICATIONS.filter((item) => item.status === "ongoing");

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications & Learning"
          title="Verified Credentials & Continuous Upskilling"
          description="Completed technical certificates paired with structured ongoing learning in Data Science, SQL, and Power BI."
          icon={<BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Completed Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Completed Certificates
                  </h3>
                  <p className="text-xs text-slate-400">
                    Earned during academic &amp; internship training
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                Completed
              </span>
            </div>

            <div className="space-y-4">
              {completed.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 transition-colors duration-200 hover:border-emerald-400/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-sm sm:text-base font-semibold text-white">
                      {cert.title}
                    </h4>
                    <span className="shrink-0 text-[11px] font-mono text-emerald-300">
                      {cert.issuer}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Ongoing Learning */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Ongoing Learning Tracks
                  </h3>
                  <p className="text-xs text-slate-400">
                    Active skill development &amp; coursework
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-mono text-amber-200">
                In Progress
              </span>
            </div>

            <div className="space-y-4">
              {ongoing.map((track) => (
                <div
                  key={track.id}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-4 transition-colors duration-200 hover:border-cyan-400/35"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <BookOpenCheck
                        className="h-4 w-4 text-cyan-400 shrink-0"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-sm sm:text-base font-semibold text-white">
                        {track.title}
                      </h4>
                    </div>
                    <span className="shrink-0 text-[11px] font-mono text-amber-200">
                      Ongoing
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                    {track.focus}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
