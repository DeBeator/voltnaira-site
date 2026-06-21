"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";

interface LogoIntroProps {
  onComplete: () => void;
}

export default function LogoIntro({ onComplete }: LogoIntroProps) {
  useEffect(() => {
    // Total sequence is 2.4s (0.6s intro + 0.4s hold + 0.5s lines + 0.3s hold + 0.6s outro)
    const timer = setTimeout(() => {
      onComplete();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: [1, 1, 0],
        scale: [1, 1, 1.05],
      }}
      transition={{
        times: [0, 0.75, 1], // Outro starts at 1.8s (75% of 2.4s)
        duration: 2.4,
        ease: "easeInOut",
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-vn-bg text-[#F5F5F5] overflow-hidden"
    >
      {/* Logo container: scales 0.8->1, opacity 0->1 over 0.6s */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-[140px] h-[140px] relative"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full select-none pointer-events-none">
          {/* Bolt Shape */}
          <g id="bolt-shape" fill="#E5FF00">
            <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" />
          </g>
          {/* Naira Lines */}
          <g id="naira-lines" stroke="#0F0F11" strokeWidth="3.8" strokeLinecap="round">
            {/* Naira Line 1: delay 1.0s, duration 0.4s, scaleX 0->1 from left */}
            <motion.line
              id="naira-line-1"
              x1="23"
              y1="47"
              x2="50"
              y2="47"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ transformOrigin: "left" }}
              transition={{ delay: 1.0, duration: 0.4, ease: "easeOut" }}
            />
            {/* Naira Line 2: delay 1.1s (staggered 0.1s), duration 0.4s, scaleX 0->1 from left */}
            <motion.line
              id="naira-line-2"
              x1="22"
              y1="59"
              x2="49"
              y2="59"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              style={{ transformOrigin: "left" }}
              transition={{ delay: 1.1, duration: 0.4, ease: "easeOut" }}
            />
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}
