"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="experience" ref={ref} className="relative py-32 px-6">
      {/* Background orb */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(251,146,60,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="h-px w-8 bg-orange-400/60" />
          <span className="text-xs text-orange-400/80 tracking-[0.25em] uppercase font-medium">
            Experience
          </span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold leading-tight mb-16 text-white/90"
        >
          Where I&apos;m{" "}
          <span className="gradient-text">currently building.</span>
        </motion.h2>

        {/* SOHMA AI Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative group"
        >
          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: "linear-gradient(135deg, rgba(249,115,22,0.08), rgba(251,146,60,0.06))",
            }}
          />
          <div
            className="relative p-8 md:p-10 rounded-2xl glass-card border border-white/08 overflow-hidden"
          >
            {/* Decorative corner accent */}
            <div
              className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
                filter: "blur(30px)",
                transform: "translate(30%, -30%)",
              }}
            />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="flex-1">
                {/* Company name */}
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide"
                    style={{
                      background: "rgba(249,115,22,0.12)",
                      border: "1px solid rgba(249,115,22,0.2)",
                      color: "#f97316",
                    }}
                  >
                    Current
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                  SOHMA AI
                </h3>
                <p className="text-white/45 text-sm mb-6 font-medium tracking-wide">
                  AI / ML Engineer
                </p>

                <p className="text-white/40 text-sm leading-relaxed max-w-xl">
                  Working at the frontier of applied AI — building intelligent systems,
                  training and deploying machine learning models, and developing
                  production-grade AI-driven products. Focused on translating cutting-edge
                  research into robust, real-world solutions.
                </p>
              </div>

              {/* Right side — domains */}
              <div className="flex flex-col gap-2 md:items-end">
                {["Artificial Intelligence", "Machine Learning", "Computer Vision", "Deep Learning"].map(
                  (domain) => (
                    <span
                      key={domain}
                      className="text-xs text-white/30 px-3 py-1 rounded-full border border-white/06 text-right"
                    >
                      {domain}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
