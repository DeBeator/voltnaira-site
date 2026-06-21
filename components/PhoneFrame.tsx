"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PhoneFrameProps {
  screenshotSrc: string;
  className?: string;
}

export default function PhoneFrame({ screenshotSrc, className = "" }: PhoneFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative rounded-[36px] bg-[#1A1A1A] p-2 border border-white/10 shadow-2xl shadow-black/80 flex-shrink-0 ${className}`}
      style={{
        width: "280px",
        height: "580px",
        aspectRatio: "9/19.5",
      }}
    >
      {/* Outer subtle metal/glass bezel highlight */}
      <div className="absolute inset-0.5 rounded-[34px] border border-white/5 pointer-events-none" />

      {/* Inner Screen Container */}
      <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-[#121214] flex flex-col items-center justify-center">
        {hasError || !screenshotSrc ? (
          /* Placeholder Fallback Screen */
          <div className="flex flex-col items-center justify-center w-full h-full bg-gradient-to-b from-vn-bg-2 to-vn-bg text-vn-text-muted p-4 text-center select-none">
            <div className="w-12 h-12 rounded-full bg-vn-bg flex items-center justify-center mb-4 border border-white/5">
              <svg
                className="w-6 h-6 text-vn-accent animate-pulse"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
            </div>
            <span className="text-sm font-semibold text-white tracking-wide">VoltNaira App</span>
            <span className="text-xs text-vn-text-muted/70 mt-1">Live Dashboard</span>
            
            <div className="absolute bottom-8 left-4 right-4 h-12 bg-vn-bg-2/80 rounded-xl border border-white/5 flex items-center justify-between px-3 text-[10px] text-vn-text-muted">
              <span>Current Savings</span>
              <span className="text-vn-accent font-bold">₦12,500</span>
            </div>
          </div>
        ) : (
          /* Real Image */
          <Image
            src={screenshotSrc}
            alt="App screenshot"
            fill
            sizes="(max-width: 768px) 280px, 280px"
            className="object-cover rounded-[28px]"
            onError={() => setHasError(true)}
            priority
          />
        )}
      </div>
    </div>
  );
}
