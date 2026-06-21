"use client";

import React from "react";
import { motion } from "framer-motion";

export default function CommunitySection() {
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

  const stats = [
    { value: "1,200+", label: "Early access signups" },
    { value: "₦18M+", label: "Projected community savings tracked" },
    { value: "5", label: "DISCO regions supported" },
  ];

  const testimonials = [
    {
      quote: "I've been wanting something like this since I installed my inverter. Can't wait.",
      author: "Tunde A.",
      location: "Lagos",
    },
    {
      quote: "Finally, an app that speaks Naira instead of just kWh.",
      author: "Chioma N.",
      location: "Abuja",
    },
    {
      quote: "Signed up the moment I saw the generator comparison.",
      author: "Ibrahim K.",
      location: "Port Harcourt",
    },
  ];

  return (
    <section className="py-24 border-t border-white/5 bg-vn-bg overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white max-w-2xl mx-auto leading-tight">
            Join thousands of Nigerians taking control of their energy
          </h2>
        </div>

        {/* Stats Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-vn-bg-2 border border-white/5 text-center shadow-lg hover:border-vn-accent/20 transition-colors duration-300"
            >
              <div className="text-3xl sm:text-4xl font-bold text-vn-accent tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-vn-text-muted font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-vn-bg-2 border border-white/5 shadow-xl flex flex-col justify-between hover:border-white/10 transition-colors duration-300 relative group overflow-hidden"
            >
              {/* Subtle top glow highlight on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-vn-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <p className="text-sm sm:text-base text-white/90 leading-relaxed italic font-normal">
                "{t.quote}"
              </p>
              <div className="mt-6 text-xs sm:text-sm font-semibold text-vn-accent tracking-wide">
                — {t.author}, {t.location}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
