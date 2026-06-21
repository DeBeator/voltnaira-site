"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutClient() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <div className="relative min-h-screen bg-vn-bg text-[#F5F5F5] flex flex-col justify-between overflow-x-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-vn-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-vn-accent-dark/5 blur-[120px] pointer-events-none" />

      <Navbar />

      <main className="flex-grow pt-32 pb-24 px-6 w-full max-w-4xl mx-auto z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col gap-16"
        >
          {/* Hero Section */}
          <motion.section variants={itemVariants} className="text-left">
            <span className="text-xs font-bold tracking-[0.2em] text-vn-accent uppercase mb-4 block">
              About VoltNaira
            </span>
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-white mb-6 leading-tight">
              Why VoltNaira exists
            </h1>
            <p className="text-lg sm:text-xl text-vn-text-muted leading-relaxed max-w-2xl font-light">
              Lagos and Abuja households spend an average of <span className="text-white font-medium">₦4,000,000</span> every year fueling and maintaining noisy generators. When they finally switch to solar, they expect immediate relief—yet find themselves staring at abstract apps displaying complex kWh charts, completely left in the dark about their actual monetary savings.
            </p>
          </motion.section>

          {/* Mission Section */}
          <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="p-8 rounded-3xl bg-vn-bg-2 border border-white/5 shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-medium text-white mb-4 tracking-tight">Our Mission</h2>
                <p className="text-sm sm:text-base text-vn-text-muted leading-relaxed mb-4">
                  We believe solar energy shouldn't require an engineering degree to understand. Our mission is to translate complex power parameters directly into real-time Naira savings, providing households with absolute clarity on their solar investment ROI.
                </p>
                <p className="text-sm sm:text-base text-vn-text-muted leading-relaxed">
                  By tracking real-time DISCO tariffs, diesel costs, and battery state-of-charge metrics, VoltNaira tells you exactly when your panels have paid for themselves and how to optimize your system to save even more.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-vn-bg-2 border border-white/5 shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-medium text-white mb-4 tracking-tight">Built for Nigeria</h2>
                <p className="text-sm sm:text-base text-vn-text-muted leading-relaxed mb-4">
                  Unlike global monitoring packages designed for stable Western grids, VoltNaira is built specifically for the Nigerian energy landscape.
                </p>
                <p className="text-sm sm:text-base text-vn-text-muted leading-relaxed">
                  Our algorithm calculates load-shedding battery times down to the minute, factors in Harmattan dust seasons that temporarily drop panel output, and connects you directly to verified, local installers when servicing is needed.
                </p>
              </div>
            </div>
          </motion.section>

          {/* The Problem Section */}
          <motion.section variants={itemVariants} className="text-left p-8 rounded-3xl bg-vn-bg-2/50 border border-white/5 shadow-lg">
            <h2 className="text-2xl font-medium text-white mb-4 tracking-tight">The Problem We Are Solving</h2>
            <div className="flex flex-col gap-4 text-sm sm:text-base text-vn-text-muted leading-relaxed">
              <p>
                Standard monitoring applications bundled with inverters (like Solarman or Victron) are highly technical, displaying metrics like voltage curves and grid frequencies. They do not translate energy production into local financial terms.
              </p>
              <p>
                Meanwhile, local custom monitoring packages are closed systems, requiring you to purchase their specific hardware sub-meters which are expensive and redundant. VoltNaira solves this by being hardware-agnostic—syncing directly with your existing inverter API or Bluetooth connection.
              </p>
            </div>
          </motion.section>

          {/* Closing/Culture Section */}
          <motion.section variants={itemVariants} className="text-left border-l-2 border-vn-accent pl-6">
            <h3 className="text-lg font-bold text-white mb-2 tracking-wide uppercase text-xs">
              Built in Nigeria, for Nigeria
            </h3>
            <p className="text-sm sm:text-base text-vn-text-muted leading-relaxed">
              VoltNaira is designed and maintained by a dedicated team of Nigerian software engineers and solar advocates. We live in the same grid conditions, suffer the same load-shedding cycles, and are passionate about driving a clean, transparent, and financially sound energy transition across our nation.
            </p>
          </motion.section>

          {/* Call to Action */}
          <motion.section variants={itemVariants} className="text-center py-10 border-t border-white/5">
            <h2 className="text-2xl sm:text-3xl font-medium text-white mb-4 tracking-tight">
              Join us early
            </h2>
            <p className="text-sm text-vn-text-muted mb-8 max-w-md mx-auto">
              Be among the first to bring financial transparency to your clean energy setup.
            </p>
            <Link
              href="/#waitlist"
              className="px-8 py-4 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-full transition-all shadow-lg shadow-vn-accent/15 hover:shadow-vn-accent/25 hover:scale-[1.02] cursor-pointer inline-block text-sm"
            >
              Join the Waitlist
            </Link>
          </motion.section>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
