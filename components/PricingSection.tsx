"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly");

  const scrollToWaitlist = () => {
    const element = document.getElementById("waitlist");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
        staggerChildren: 0.1,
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

  return (
    <section className="py-24 border-t border-white/5 bg-vn-bg overflow-hidden flex flex-col items-center justify-center">
      <div className="max-w-6xl mx-auto px-6 w-full text-center">
        
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white mb-4">
            Simple pricing
          </h2>
          <p className="text-base sm:text-lg text-vn-text-muted">
            Start free. Upgrade when you're ready.
          </p>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center justify-center gap-3 mb-16">
          <div className="bg-vn-bg-2 p-1.5 rounded-full border border-white/5 flex items-center relative select-none">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all relative z-10 cursor-pointer ${
                billingPeriod === "monthly" ? "text-vn-bg font-bold" : "text-vn-text-muted hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all relative z-10 cursor-pointer flex items-center ${
                billingPeriod === "yearly" ? "text-vn-bg font-bold" : "text-vn-text-muted hover:text-white"
              }`}
            >
              Yearly
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ml-1.5 uppercase tracking-wide ${
                billingPeriod === "yearly" ? "bg-vn-bg text-vn-accent" : "bg-vn-accent text-vn-bg"
              }`}>
                Save 50%
              </span>
            </button>
            {/* Sliding backdrop */}
            <motion.div
              layout
              className="absolute top-1.5 bottom-1.5 left-1.5 bg-vn-accent rounded-full z-0 shadow-md"
              style={{
                width: billingPeriod === "monthly" ? "92px" : "154px",
                transform: billingPeriod === "monthly" ? "translateX(0)" : "translateX(92px)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          </div>
        </div>

        {/* Cards Wrapper */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch mb-10"
        >
          {/* Free Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className="rounded-3xl p-8 bg-vn-bg-2/50 border border-white/5 flex flex-col justify-between text-left shadow-xl transition-all duration-300 relative group overflow-hidden"
          >
            <div>
              <span className="text-sm font-semibold text-vn-text-muted tracking-wider uppercase">
                Free
              </span>
              <div className="flex items-baseline mt-5 gap-1 border-b border-white/5 pb-6">
                <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight">₦0</span>
                <span className="text-sm text-vn-text-muted font-medium ml-1">forever</span>
              </div>

              {/* Feature List */}
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "Basic monitoring (manual readings)",
                  "Daily savings tracking",
                  "Load-shedding coach",
                  "Diagnostics & alerts",
                  "Installer marketplace access"
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-vn-text-muted">
                    <svg className="w-5 h-5 text-vn-accent/60 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={scrollToWaitlist}
              className="mt-10 w-full py-4 text-center border border-white/10 hover:border-white/20 text-white font-semibold rounded-full bg-transparent hover:bg-white/5 transition-all cursor-pointer text-sm"
            >
              Get Started Free
            </button>
          </motion.div>

          {/* Premium Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -6 }}
            className="rounded-3xl p-8 bg-vn-bg-2 border-2 border-vn-accent flex flex-col justify-between text-left shadow-2xl transition-all duration-300 relative overflow-hidden"
          >
            {/* Ambient Accent glow at the top on hover */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-vn-accent/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Most Popular Badge */}
            <div className="absolute top-4 right-4 bg-vn-accent text-vn-bg text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Most Popular
            </div>

            <div>
              <span className="text-sm font-semibold text-vn-accent tracking-wider uppercase">
                Premium
              </span>
              <div className="mt-5 border-b border-white/5 pb-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                    {billingPeriod === "monthly" ? "₦2,500" : "₦1,250"}
                  </span>
                  <span className="text-sm text-vn-text-muted">
                    {billingPeriod === "monthly" ? "/ month" : "/ month, billed yearly"}
                  </span>
                  {billingPeriod === "yearly" && (
                    <span className="text-base text-vn-text-muted/60 line-through font-medium ml-1">
                      ₦2,500
                    </span>
                  )}
                </div>
                {billingPeriod === "yearly" && (
                  <p className="text-xs text-vn-accent/80 font-medium mt-2">
                    ₦15,000 billed annually
                  </p>
                )}
              </div>

              {/* Feature List */}
              <ul className="mt-8 flex flex-col gap-4">
                {[
                  "Real-time Solarman/Bluetooth sync",
                  "Export PDF savings reports",
                  "Priority installer booking",
                  "Advanced analytics & yearly trends",
                  "Priority support"
                ].map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-white">
                    <svg className="w-5 h-5 text-vn-accent flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={scrollToWaitlist}
              className="mt-10 w-full py-4 text-center bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-full transition-all shadow-lg shadow-vn-accent/15 hover:shadow-vn-accent/25 hover:scale-[1.01] cursor-pointer text-sm"
            >
              Join Waitlist
            </button>
          </motion.div>
        </motion.div>

        {/* Footnote */}
        <p className="text-xs text-vn-text-muted/60">
          Prices shown in Nigerian Naira. Cancel anytime.
        </p>

      </div>
    </section>
  );
}
