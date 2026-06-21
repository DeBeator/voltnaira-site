"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError("Email address is required");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // TODO: wire to waitlist backend
    console.log("Waitlist submission:", email);
    setIsSubmitted(true);
  };

  const containerVariants = {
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
    <section className="py-24 border-t border-white/5 bg-gradient-to-b from-vn-bg-2 to-vn-bg overflow-hidden flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                {/* Heading */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white mb-4 leading-tight">
                  Be first to try VoltNaira
                </h2>
                
                {/* Subtext */}
                <p className="text-sm sm:text-base text-vn-text-muted mb-10 max-w-md mx-auto leading-relaxed">
                  Join the waitlist and get early access when we launch.
                </p>

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  className="w-full max-w-md mx-auto"
                  noValidate
                >
                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                    <div className="flex-grow flex flex-col items-start">
                      <label htmlFor="waitlist-email-input" className="sr-only">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="waitlist-email-input"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError("");
                        }}
                        className={`w-full px-6 py-4 rounded-full bg-vn-bg-2 border text-white placeholder-vn-text-muted/50 focus:outline-none focus:ring-1 transition-all text-sm sm:text-base ${
                          error
                            ? "border-rose-500 focus:ring-rose-500 focus:border-rose-500"
                            : "border-white/10 focus:ring-vn-accent focus:border-vn-accent"
                        }`}
                      />
                    </div>
                    <button
                      type="submit"
                      id="waitlist-submit-btn"
                      className="px-8 py-4 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-full transition-all shadow-lg shadow-vn-accent/15 hover:shadow-vn-accent/25 hover:scale-[1.02] cursor-pointer text-sm sm:text-base whitespace-nowrap"
                    >
                      Join Waitlist
                    </button>
                  </div>
                  {error && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-rose-400 text-xs text-left mt-2 pl-6"
                    >
                      {error}
                    </motion.p>
                  )}
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="p-8 rounded-3xl bg-vn-bg-2 border border-vn-accent/20 text-center max-w-md mx-auto shadow-2xl"
              >
                <div className="w-16 h-16 bg-vn-accent/10 border border-vn-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-8 h-8 text-vn-accent"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">✓ You're on the list!</h3>
                <p className="text-sm text-vn-text-muted leading-relaxed">
                  We've reserved your spot. We'll email you at <span className="text-vn-accent font-semibold">{email}</span> as soon as early access opens.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
