"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden"
    >
      {/* Background gradient and grid effects */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/5 h-96 w-96 rounded-full bg-purple-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-cyan-200 mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>B.Tech CSE &apos;26 · Open to Data Analyst &amp; Python Roles</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 font-display text-lg sm:text-2xl font-semibold text-slate-200"
            >
              {PERSONAL_INFO.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-slate-400"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-cyan-400/35 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>View Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download="Jahnavi_Velala_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links & Quick Facts */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jahnavi Velala LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title={
                    PERSONAL_INFO.githubConfigured
                      ? "GitHub Profile"
                      : "GitHub (Configure NEXT_PUBLIC_GITHUB_URL)"
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/50 hover:text-purple-300"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>

              <span className="hidden sm:inline-block h-5 w-px bg-slate-800" />

              <span className="text-xs font-mono text-slate-400">
                Satya Institute of Technology and Management · CGPA {PERSONAL_INFO.cgpa}
              </span>
            </motion.div>
          </div>

          {/* Right Profile Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              {/* Glow ring */}
              <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-400/35 via-blue-500/25 to-purple-500/35 blur-xl opacity-75" />

              <div className="relative glass-card rounded-[26px] p-5 sm:p-6">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950">
                  <Image
                    src={PERSONAL_INFO.profileImage}
                    alt={`${PERSONAL_INFO.name} profile portrait placeholder`}
                    fill
                    priority
                    unoptimized={PERSONAL_INFO.profileImage.endsWith(".svg")}
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover"
                  />
                </div>

                {/* Factual Profile Summary Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-2.5">
                    <Terminal
                      className="mx-auto h-4 w-4 text-cyan-400 mb-1"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] font-mono text-slate-400">Core</p>
                    <p className="text-xs font-semibold text-white">Python</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-2.5">
                    <Database
                      className="mx-auto h-4 w-4 text-purple-400 mb-1"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] font-mono text-slate-400">Data</p>
                    <p className="text-xs font-semibold text-white">MySQL · ML</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-900/70 p-2.5">
                    <GraduationCap
                      className="mx-auto h-4 w-4 text-blue-400 mb-1"
                      aria-hidden="true"
                    />
                    <p className="text-[11px] font-mono text-slate-400">B.Tech</p>
                    <p className="text-xs font-semibold text-white">2026</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
