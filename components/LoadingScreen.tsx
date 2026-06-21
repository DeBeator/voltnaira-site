"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1200; // 1.2 seconds
    const intervalTime = 30; // 30ms interval for updates
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 200);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-vn-bg text-[#F5F5F5]"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Centered Logo (the SVG, ~80px) */}
        <div className="w-[80px] h-[80px]">
          <svg viewBox="0 0 100 100" className="w-full h-full select-none pointer-events-none">
            <g id="bolt-shape" fill="#E5FF00">
              <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" />
            </g>
            <g id="naira-lines" stroke="#0F0F11" strokeWidth="3.8" strokeLinecap="round">
              <line id="naira-line-1" x1="23" y1="47" x2="50" y2="47" />
              <line id="naira-line-2" x1="22" y1="59" x2="49" y2="59" />
            </g>
          </svg>
        </div>

        {/* Progress Bar (2px height, vn-accent fill on vn-bg-2 track, ~200px wide) */}
        <div className="w-[200px] h-[2px] bg-vn-bg-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-vn-accent transition-all duration-30 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
