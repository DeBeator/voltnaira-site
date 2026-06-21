"use client";

import React from "react";
import { motion } from "framer-motion";
import PhoneFrame from "./PhoneFrame";

interface FeatureSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  screenshotSrc: string;
  reverse: boolean;
  accentStat?: { value: string; label: string };
}

export default function FeatureSection({
  eyebrow,
  title,
  description,
  screenshotSrc,
  reverse,
  accentStat,
}: FeatureSectionProps) {
  // Stagger animation for text elements
  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const textItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // easeOutExpo
      },
    },
  };

  // Phone slide-in animation: reverse=false (from right), reverse=true (from left)
  const phoneVariants = {
    hidden: {
      opacity: 0,
      x: reverse ? -50 : 50,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        delay: 0.3,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="py-24 border-t border-white/5 bg-vn-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Text Container: order-2 on mobile, depends on reverse on desktop */}
        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className={`flex flex-col max-w-xl justify-center order-2 ${
            reverse ? "lg:order-2 lg:pl-8" : "lg:order-1 lg:pr-8"
          }`}
        >
          {/* Eyebrow */}
          <motion.span
            variants={textItemVariants}
            className="text-xs font-bold tracking-[0.2em] text-vn-accent uppercase mb-4"
          >
            {eyebrow}
          </motion.span>

          {/* Title */}
          <motion.h2
            variants={textItemVariants}
            className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-6 leading-tight"
          >
            {title}
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={textItemVariants}
            className="text-base sm:text-lg text-vn-text-muted leading-relaxed mb-8"
          >
            {description}
          </motion.p>

          {/* Accent Stat (optional) */}
          {accentStat && (
            <motion.div
              variants={textItemVariants}
              className="inline-flex items-center gap-4 self-start p-4 rounded-2xl bg-vn-bg-2 border border-white/5 shadow-md"
            >
              <span className="text-2xl font-bold text-vn-accent tracking-tight">
                {accentStat.value}
              </span>
              <span className="text-xs text-vn-text-muted max-w-[160px] leading-snug">
                {accentStat.label}
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Phone Container: order-1 on mobile, depends on reverse on desktop */}
        <motion.div
          variants={phoneVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className={`flex justify-center order-1 ${
            reverse ? "lg:order-1 lg:justify-start" : "lg:order-2 lg:justify-end"
          }`}
        >
          <div className="relative group">
            {/* Soft backdrop glow behind phone */}
            <div className="absolute inset-0 bg-vn-accent/5 rounded-[36px] blur-3xl scale-95 opacity-75 group-hover:scale-100 transition-transform duration-500 pointer-events-none" />
            <PhoneFrame
              screenshotSrc={screenshotSrc}
              className="transform hover:scale-[1.01] transition-transform duration-300"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
