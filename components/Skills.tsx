"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  {
    title: "Computer Vision",
    description:
      "Building systems that see, interpret, and reason about visual data in real time.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      </svg>
    ),
    accent: "#f97316",
    gradient: "linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.03))",
  },
  {
    title: "Machine Learning",
    description:
      "Designing models that learn from data, find patterns, and make intelligent decisions.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    accent: "#fb923c",
    gradient: "linear-gradient(135deg, rgba(251,146,60,0.12), rgba(251,146,60,0.03))",
  },
  {
    title: "Deep Learning",
    description:
      "Engineering neural architectures that solve complex, high-dimensional problems.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="5" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M7 6h3l2-2" />
        <path d="M7 18h3l2 2" />
        <path d="M14 12h3l2-2" />
        <path d="M14 12h3l2 2" />
        <path d="M7 6l3 4" />
        <path d="M7 18l3-4" />
      </svg>
    ),
    accent: "#fbbf24",
    gradient: "linear-gradient(135deg, rgba(251,191,36,0.12), rgba(251,191,36,0.03))",
  },
  {
    title: "Mobile Development",
    description:
      "Building cross-platform mobile applications with polished UX and native feel.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    accent: "#fcd34d",
    gradient: "linear-gradient(135deg, rgba(252,211,77,0.12), rgba(252,211,77,0.03))",
  },
  {
    title: "AI Systems",
    description:
      "Architecting end-to-end intelligent systems from data pipeline to deployment.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </svg>
    ),
    accent: "#f59e0b",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.03))",
  },
  {
    title: "Creative Development",
    description:
      "Bridging technical depth and creative thinking to build things worth using.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    accent: "#fb923c",
    gradient: "linear-gradient(135deg, rgba(251,146,60,0.12), rgba(251,146,60,0.03))",
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="relative py-32 px-6">
      {/* Top accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(249,115,22,0.3), transparent)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="h-px w-8 bg-orange-400/60" />
          <span className="text-xs text-orange-400/80 tracking-[0.25em] uppercase font-medium">
            Focus Areas
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold leading-tight mb-16 text-white/90"
        >
          What I{" "}
          <span className="gradient-text">work with.</span>
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative p-6 rounded-2xl cursor-default overflow-hidden transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Hover background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: skill.gradient }}
              />

              {/* Icon */}
              <div
                className="relative mb-4 w-10 h-10 flex items-center justify-center rounded-xl"
                style={{
                  background: `${skill.accent}15`,
                  color: skill.accent,
                  border: `1px solid ${skill.accent}25`,
                }}
              >
                {skill.icon}
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="font-semibold text-white/80 group-hover:text-white mb-2 text-sm transition-colors">
                  {skill.title}
                </h3>
                <p className="text-xs text-white/35 leading-relaxed">{skill.description}</p>
              </div>

              {/* Bottom accent bar */}
              <div
                className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${skill.accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
