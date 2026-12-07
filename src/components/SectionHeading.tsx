"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  icon,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col max-w-2xl mb-12 sm:mb-14 ${alignment}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-cyan-300 mb-4">
        {icon}
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
