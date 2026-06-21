"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BlogClient() {
  return (
    <div className="relative min-h-screen bg-vn-bg text-[#F5F5F5] flex flex-col justify-between overflow-x-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-vn-accent/5 blur-[120px] pointer-events-none" />

      <Navbar />

      <main className="flex-grow flex items-center justify-center pt-24 pb-16 px-6 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="max-w-md mx-auto text-center p-8 rounded-3xl bg-vn-bg-2 border border-white/5 shadow-2xl flex flex-col items-center"
        >
          {/* Logo Bolt Icon */}
          <div className="w-16 h-16 bg-vn-accent/10 border border-vn-accent/20 rounded-2xl flex items-center justify-center mb-6">
            <svg viewBox="0 0 100 100" className="w-8 h-8 select-none pointer-events-none">
              <g id="bolt-shape" fill="#E5FF00">
                <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" />
              </g>
              <g id="naira-lines" stroke="#16161A" strokeWidth="3.8" strokeLinecap="round">
                <line id="naira-line-1" x1="23" y1="47" x2="50" y2="47" />
                <line id="naira-line-2" x1="22" y1="59" x2="49" y2="59" />
              </g>
            </svg>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-medium tracking-tight text-white mb-4">
            Blog coming soon
          </h1>

          {/* Subtext */}
          <p className="text-sm sm:text-base text-vn-text-muted mb-8 leading-relaxed">
            We're working on guides, tips, and stories about solar energy in Nigeria. Check back soon — or join the waitlist to get notified.
          </p>

          {/* Button */}
          <Link
            href="/#waitlist"
            className="w-full py-4 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-full transition-all shadow-lg shadow-vn-accent/15 hover:shadow-vn-accent/25 hover:scale-[1.01] cursor-pointer text-sm font-bold uppercase tracking-wider block"
          >
            Join Waitlist
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
