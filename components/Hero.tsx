"use client";

import React from "react";
import { motion } from "framer-motion";
import PhoneFrame from "./PhoneFrame";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const phoneVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-gradient-to-b from-vn-bg to-vn-bg-2">
      {/* Subtle Glow Background Effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-vn-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-vn-accent-dark/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Column: Animated Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col text-left max-w-xl"
        >
          {/* Eyebrow */}
          <motion.span
            variants={itemVariants}
            className="text-xs font-bold tracking-[0.2em] text-vn-accent uppercase mb-4"
          >
            VoltNaira
          </motion.span>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-6"
          >
            Track every watt, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vn-accent to-vn-accent-dark">
              save every naira
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-vn-text-muted leading-relaxed mb-8"
          >
            The intelligent solar companion that monitors, optimizes, and guides your energy transition in real-time. Make solar simple and maximize your ROI.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            <button
              id="hero-join-waitlist-btn"
              onClick={() => scrollToSection("waitlist")}
              className="px-8 py-4 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-full transition-all shadow-lg shadow-vn-accent/15 hover:shadow-vn-accent/25 hover:scale-[1.02] cursor-pointer"
            >
              Join the Waitlist
            </button>
            <button
              id="hero-see-works-btn"
              onClick={() => scrollToSection("features")}
              className="px-8 py-4 bg-transparent hover:bg-white/5 text-white font-semibold rounded-full border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              See how it works
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Phone Mockup Frame */}
        <motion.div
          variants={phoneVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center md:justify-end w-full"
        >
          <div className="relative group">
            {/* Soft decorative shadow/glow behind the phone mockup */}
            <div className="absolute inset-0 bg-vn-accent/10 rounded-[36px] blur-3xl scale-[0.9] opacity-75 group-hover:scale-100 transition-transform duration-500 pointer-events-none" />
            <PhoneFrame
              screenshotSrc="/screenshots/dashboard.jpg"
              className="transform md:rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
