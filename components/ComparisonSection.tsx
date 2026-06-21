"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // easeOutCubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeProgress * value);
      
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value, duration]);

  return <span ref={ref}>₦{count.toLocaleString("en-US")}</span>;
}

export default function ComparisonSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 border-t border-white/5 bg-gradient-to-b from-vn-bg to-vn-bg-2 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        {/* Heading & Subtext */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4"
          >
            Solar vs Generator — the real cost
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-vn-text-muted max-w-xl mx-auto leading-relaxed"
          >
            Most Lagos households don't realize how much a generator actually costs them every year.
          </motion.p>
        </div>

        {/* Side-by-side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Generator Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-3xl p-8 bg-rose-500/[0.02] border border-rose-500/20 shadow-2xl flex flex-col justify-between group overflow-hidden"
          >
            {/* Ambient Red glow background on hover */}
            <div className="absolute inset-0 bg-rose-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />

            <div>
              <span className="text-sm font-semibold tracking-wider text-rose-400 uppercase">
                Generator (per year)
              </span>
              <div className="text-4xl sm:text-5xl font-bold tracking-tight text-rose-500 mt-6 mb-2">
                <CountUp value={4000000} />
              </div>
            </div>
            <p className="text-sm text-vn-text-muted mt-4">
              Fuel, maintenance, and depreciation
            </p>
          </motion.div>

          {/* VoltNaira + Solar Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-3xl p-8 bg-vn-accent/[0.02] border border-vn-accent/20 shadow-2xl flex flex-col justify-between group overflow-hidden"
          >
            {/* Ambient Green glow background on hover */}
            <div className="absolute inset-0 bg-vn-accent/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-vn-accent/5 rounded-full blur-2xl pointer-events-none" />

            <div>
              <span className="text-sm font-semibold tracking-wider text-vn-accent uppercase">
                VoltNaira + Solar (per year)
              </span>
              <div className="text-4xl sm:text-5xl font-bold tracking-tight text-vn-accent mt-6 mb-2">
                <CountUp value={240000} />
              </div>
            </div>
            <p className="text-sm text-vn-text-muted mt-4">
              Estimated grid + minimal backup costs
            </p>
          </motion.div>

        </div>

        {/* Highlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center p-6 rounded-2xl bg-vn-bg-2/80 border border-white/5 backdrop-blur-sm shadow-xl"
        >
          <p className="text-base sm:text-lg font-medium text-white">
            That's up to{" "}
            <span className="text-xl sm:text-2xl font-bold text-vn-accent mx-1 tracking-tight">
              <CountUp value={3760000} />
            </span>{" "}
            saved every year
          </p>
        </motion.div>
      </div>
    </section>
  );
}
