"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    category: "Computer Vision",
    title: "Real-Time Screen Controller",
    description:
      "A computer vision system that lets you control your screen using hand gestures and eye tracking in real time — no hardware required beyond a webcam.",
    tags: ["Python", "MediaPipe", "OpenCV", "PyAutoGUI"],
    accent: "#f97316",
    gradient: "linear-gradient(135deg, rgba(249,115,22,0.15), rgba(251,146,60,0.08))",
    pattern: "vision",
  },
  {
    id: 2,
    category: "Machine Learning",
    title: "HR Intelligence Platform",
    description:
      "An ML-powered HR platform that ingests employee and organizational data, runs predictive models, and auto-generates insightful reports to support hiring and workforce decisions.",
    tags: ["Python", "scikit-learn", "Pandas", "FastAPI"],
    accent: "#fb923c",
    gradient: "linear-gradient(135deg, rgba(251,146,60,0.15), rgba(249,115,22,0.08))",
    pattern: "ml",
  },
  {
    id: 3,
    category: "Deep Learning",
    title: "Audio-Driven Facial Animation",
    description:
      "Built during an internship at HUMAIN — a custom Transformer model that drives 3D facial mesh animation directly from audio. Implemented PCA normalization, mesh template mapping, and end-to-end training from scratch.",
    tags: ["PyTorch", "Transformers", "PCA", "3D Mesh Templates"],
    accent: "#fbbf24",
    gradient: "linear-gradient(135deg, rgba(251,191,36,0.15), rgba(249,115,22,0.08))",
    pattern: "dl",
  },
  {
    id: 4,
    category: "Mobile Development",
    title: "AI-Powered Mobile Apps",
    description:
      "A suite of cross-platform mobile applications with AI at their core — spanning intelligent assistants, on-device inference, and real-time ML-driven features built for iOS and Android.",
    tags: ["React Native", "Flutter", "TypeScript"],
    accent: "#fcd34d",
    gradient: "linear-gradient(135deg, rgba(252,211,77,0.15), rgba(251,191,36,0.08))",
    pattern: "mobile",
  },
  {
    id: 5,
    category: "AI Systems",
    title: "LLM-Integrated API Infrastructure",
    description:
      "Production-grade LLM API backends powering internal tools at SOHMA AI — built with FastAPI and integrated with open-weight models including Mistral and Qwen for fast, cost-efficient inference.",
    tags: ["FastAPI", "Mistral", "Qwen", "Python", "LLMs"],
    accent: "#f59e0b",
    gradient: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(251,146,60,0.08))",
    pattern: "ai",
  },
];

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: (typeof projects)[0];
  index: number;
  isInView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden cursor-default"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Animated gradient on hover */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ background: project.gradient }}
      />

      {/* Top accent border */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        animate={{ opacity: hovered ? 1 : 0.3 }}
        transition={{ duration: 0.3 }}
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
        }}
      />

      {/* Visual placeholder / abstract pattern area */}
      <div
        className="relative h-48 overflow-hidden"
        style={{ background: `rgba(255,255,255,0.02)` }}
      >
        <AbstractPattern pattern={project.pattern} accent={project.accent} hovered={hovered} />
        {/* Category chip */}
        <div className="absolute top-4 left-4">
          <span
            className="text-xs px-3 py-1 rounded-full font-medium"
            style={{
              background: `${project.accent}18`,
              border: `1px solid ${project.accent}30`,
              color: project.accent,
            }}
          >
            {project.category}
          </span>
        </div>

        {/* Arrow icon on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, x: 8, y: -8 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="absolute top-4 right-4"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: project.accent + "25", border: `1px solid ${project.accent}40` }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={project.accent} strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative p-6">
        <h3 className="font-bold text-white/85 group-hover:text-white text-lg mb-2 transition-colors">
          {project.title}
        </h3>
        <p className="text-white/38 text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md text-white/30 border border-white/06"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function AbstractPattern({
  pattern,
  accent,
  hovered,
}: {
  pattern: string;
  accent: string;
  hovered: boolean;
}) {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{ scale: hovered ? 1.05 : 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {pattern === "vision" && (
        <svg width="140" height="100" viewBox="0 0 140 100" fill="none" opacity="0.3">
          <ellipse cx="70" cy="50" rx="50" ry="28" stroke={accent} strokeWidth="1" />
          <circle cx="70" cy="50" r="12" stroke={accent} strokeWidth="1" />
          <circle cx="70" cy="50" r="4" fill={accent} opacity="0.5" />
          <line x1="20" y1="50" x2="40" y2="50" stroke={accent} strokeWidth="0.5" opacity="0.5" />
          <line x1="100" y1="50" x2="120" y2="50" stroke={accent} strokeWidth="0.5" opacity="0.5" />
        </svg>
      )}
      {pattern === "ml" && (
        <svg width="140" height="100" viewBox="0 0 140 100" fill="none" opacity="0.3">
          {[...Array(9)].map((_, i) => {
            const row = Math.floor(i / 3);
            const col = i % 3;
            return (
              <g key={i}>
                <circle cx={30 + col * 40} cy={25 + row * 25} r="5" stroke={accent} strokeWidth="1" />
                {col < 2 && <line x1={35 + col * 40} y1={25 + row * 25} x2={65 + col * 40} y2={25 + row * 25} stroke={accent} strokeWidth="0.5" opacity="0.4" />}
              </g>
            );
          })}
        </svg>
      )}
      {pattern === "dl" && (
        <svg width="140" height="100" viewBox="0 0 140 100" fill="none" opacity="0.3">
          {[[20, 20], [20, 50], [20, 80], [60, 35], [60, 65], [100, 50], [120, 35], [120, 65]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="5" stroke={accent} strokeWidth="1" />
          ))}
          <line x1="20" y1="20" x2="60" y2="35" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="20" y1="20" x2="60" y2="65" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="20" y1="50" x2="60" y2="35" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="20" y1="50" x2="60" y2="65" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="20" y1="80" x2="60" y2="35" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="20" y1="80" x2="60" y2="65" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="60" y1="35" x2="100" y2="50" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="60" y1="65" x2="100" y2="50" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="100" y1="50" x2="120" y2="35" stroke={accent} strokeWidth="0.5" opacity="0.4" />
          <line x1="100" y1="50" x2="120" y2="65" stroke={accent} strokeWidth="0.5" opacity="0.4" />
        </svg>
      )}
      {pattern === "mobile" && (
        <svg width="60" height="100" viewBox="0 0 60 100" fill="none" opacity="0.35">
          <rect x="5" y="5" width="50" height="90" rx="8" stroke={accent} strokeWidth="1.5" />
          <circle cx="30" cy="88" r="3" stroke={accent} strokeWidth="1" />
          <line x1="20" y1="10" x2="40" y2="10" stroke={accent} strokeWidth="1" strokeLinecap="round" />
          <rect x="12" y="22" width="36" height="28" rx="3" stroke={accent} strokeWidth="0.8" opacity="0.5" />
          <rect x="12" y="58" width="16" height="12" rx="2" stroke={accent} strokeWidth="0.8" opacity="0.5" />
          <rect x="32" y="58" width="16" height="12" rx="2" stroke={accent} strokeWidth="0.8" opacity="0.5" />
        </svg>
      )}
      {pattern === "ai" && (
        <svg width="140" height="100" viewBox="0 0 140 100" fill="none" opacity="0.3">
          <circle cx="70" cy="50" r="30" stroke={accent} strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="70" cy="50" r="18" stroke={accent} strokeWidth="1" opacity="0.6" />
          <circle cx="70" cy="50" r="8" fill={accent} opacity="0.25" />
          <line x1="70" y1="20" x2="70" y2="10" stroke={accent} strokeWidth="1" opacity="0.5" />
          <line x1="70" y1="80" x2="70" y2="90" stroke={accent} strokeWidth="1" opacity="0.5" />
          <line x1="40" y1="50" x2="30" y2="50" stroke={accent} strokeWidth="1" opacity="0.5" />
          <line x1="100" y1="50" x2="110" y2="50" stroke={accent} strokeWidth="1" opacity="0.5" />
          <circle cx="70" cy="10" r="3" fill={accent} opacity="0.5" />
          <circle cx="70" cy="90" r="3" fill={accent} opacity="0.5" />
          <circle cx="30" cy="50" r="3" fill={accent} opacity="0.5" />
          <circle cx="110" cy="50" r="3" fill={accent} opacity="0.5" />
        </svg>
      )}
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6">
      {/* Orb */}
      <div
        className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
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
            Selected Work
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold leading-tight mb-16 text-white/90"
        >
          Things I&apos;ve{" "}
          <span className="gradient-text">built.</span>
        </motion.h2>

        {/* Projects grid — 2 col with last one spanning */}
        <div className="grid md:grid-cols-2 gap-5">
          {projects.slice(0, 4).map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

        {/* 5th full-width card */}
        <div className="mt-5">
          <ProjectCard
            project={projects[4]}
            index={4}
            isInView={isInView}
          />
        </div>
      </div>
    </section>
  );
}
