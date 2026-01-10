"use client";

import React from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { FeatureGlyph, CornerDots } from "@/components/home-page/HomeSvgs";

const FeaturesSection = () => {
  const features = [
    {
      glyph: "code",
      title: "Urdu-Inspired Syntax",
      description: "Natural keywords like agar, warna, dohrao make coding intuitive for Urdu speakers."
    },
    {
      glyph: "bolt",
      title: "Lightning Fast",
      description: "Powered by Rust and WebAssembly for instant compilation in your browser."
    },
    {
      glyph: "terminal",
      title: "Interactive IDE",
      description: "Professional code editor with syntax highlighting and real-time execution."
    },
    {
      glyph: "spark",
      title: "Modern Features",
      description: "Enums, functions, switch statements, and more - all with local flavor."
    },
    {
      glyph: "chip",
      title: "Multi-Pass Compiler",
      description: "Industrial-grade compilation with optimization passes and type checking."
    },
    {
      glyph: "shield",
      title: "Strong Type System",
      description: "Strict typing with no implicit coercion ensures code safety."
    }
  ];

  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);

  return (
    <section ref={containerRef} className="section relative z-10 pointer-events-none">
      <div className="container-x pointer-events-auto">
        {/* Scroll animation ONLY on the heading */}
        <motion.div
          style={{ opacity, scale, y }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight pb-2 font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-white via-sky-600 to-sky-800 animate-gradient bg-size-[200%_auto] mb-4">
            Powerful Features
          </h2>

          <p className="text-base sm:text-lg text-slate-400">
            Everything you need to write modern code
          </p>
        </motion.div>

        {/* Static grid as requested */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="card group relative overflow-hidden hover:shadow-xl hover:shadow-sky-500/10"
            >
              <CornerDots />
              <div className="mb-6 group-hover:scale-110 transition-transform origin-left">
                <FeatureGlyph name={feature.glyph} />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-slate-50 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
