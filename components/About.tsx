"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const highlights = [
  { label: "Computer Vision", desc: "Perception systems and visual intelligence" },
  { label: "Machine Learning", desc: "Models that learn, adapt, and perform" },
  { label: "Deep Learning", desc: "Neural architectures for complex problems" },
  { label: "Mobile Development", desc: "Cross-platform apps built to ship" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" ref={ref} className="relative py-32 px-6 overflow-hidden">
      {/* Subtle orb */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)",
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
            About
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <div>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-white/90"
            >
              Where engineering meets{" "}
              <span className="gradient-text">creativity.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/45 text-base leading-relaxed mb-4"
            >
              I&apos;m Armin — a creative developer and AI engineer currently working at a London based start-up called {" "}
              <a
                href="https://www.sohma.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 font-medium hover:text-orange-400 transition-colors duration-200 underline underline-offset-2 decoration-orange-400/40 hover:decoration-orange-400"
              >SOHMA AI</a>, where I build
              intelligent systems that sit at the intersection of machine perception and
              human experience.
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/45 text-base leading-relaxed"
            >
              My work spans computer vision, machine learning, deep learning, and mobile
              development — combining rigorous engineering with a strong sense of design
              and product thinking.
            </motion.p>

            {/* Photo on mobile */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 md:hidden"
            >
              <AboutPhoto />
            </motion.div>
          </div>

          {/* Right — highlights */}
          <div className="space-y-3">
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                whileHover={{ x: 4, borderColor: "rgba(249,115,22,0.25)" }}
                className="p-4 rounded-xl glass-card border border-white/05 cursor-default transition-all duration-300 group"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-1 h-full min-h-[36px] rounded-full mt-1 flex-shrink-0"
                    style={{
                      background: "linear-gradient(180deg, #f97316, #fb923c)",
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                      {item.label}
                    </p>
                    <p className="text-xs text-white/35 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPhoto() {
  return (
    <div className="relative w-40 h-40">
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, #f97316, #fb923c, #fbbf24)",
          padding: "1.5px",
          borderRadius: "16px",
        }}
      >
        <div className="w-full h-full rounded-2xl overflow-hidden bg-[#080808]">
          <Image
            src="/photo.jpeg"
            alt="Armin Ali"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
