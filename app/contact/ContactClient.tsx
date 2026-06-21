"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const newErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!message.trim()) {
      newErrors.message = "Message is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // TODO: wire to email/backend service
    console.log("Contact form submission:", { name, email, message });
    setIsSubmitted(true);
  };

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

  return (
    <div className="relative min-h-screen bg-vn-bg text-[#F5F5F5] flex flex-col justify-between overflow-x-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-vn-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-vn-accent-dark/5 blur-[120px] pointer-events-none" />

      <Navbar />

      <main className="flex-grow pt-32 pb-24 px-6 max-w-6xl mx-auto w-full z-10">
        {/* Header */}
        <div className="text-left mb-16 max-w-2xl">
          <span className="text-xs font-bold tracking-[0.2em] text-vn-accent uppercase mb-4 block">
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-white mb-4">
            Get in touch
          </h1>
          <p className="text-base sm:text-lg text-vn-text-muted leading-relaxed">
            Questions, feedback, or partnership inquiries — we'd love to hear from you.
          </p>
        </div>

        {/* Form & Info columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Coordinates */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-6">
            {/* Email Contact Box */}
            <div className="p-6 rounded-3xl bg-vn-bg-2 border border-white/5 shadow-xl hover:border-white/10 transition-all duration-300">
              <h3 className="text-base font-semibold text-white mb-2">Email Us</h3>
              <p className="text-sm text-vn-text-muted mb-4 leading-relaxed">
                For general support, installer partnerships, or business inquiries, reach out directly.
              </p>
              <a
                href="mailto:voltnaira.app@gmail.com"
                className="text-sm font-bold text-vn-accent hover:underline flex items-center gap-1.5"
              >
                voltnaira.app@gmail.com
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
              </a>
            </div>

            {/* Socials */}
            <div className="p-6 rounded-3xl bg-vn-bg-2/30 border border-white/5 flex items-center justify-between">
              <span className="text-sm text-vn-text-muted font-medium">Follow us on social</span>
              <div className="flex gap-4">
                <a href="#" className="p-2.5 rounded-full bg-vn-bg-2 border border-white/5 text-vn-text-muted hover:text-white transition-colors" aria-label="X Twitter">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" className="p-2.5 rounded-full bg-vn-bg-2 border border-white/5 text-vn-text-muted hover:text-white transition-colors" aria-label="Instagram">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div variants={itemVariants} className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 rounded-3xl bg-vn-bg-2 border border-white/5 shadow-2xl"
                >
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-name-input" className="text-sm font-semibold text-white">Your Name</label>
                      <input
                        type="text"
                        id="contact-name-input"
                        placeholder="Tunde Alao"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        className={`w-full px-5 py-3.5 rounded-2xl bg-vn-bg border text-white placeholder-vn-text-muted/40 focus:outline-none focus:ring-1 transition-all text-sm ${
                          errors.name
                            ? "border-rose-500 focus:ring-rose-500 focus:border-rose-500"
                            : "border-white/10 focus:ring-vn-accent focus:border-vn-accent"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-rose-400 text-xs mt-1 pl-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-email-input" className="text-sm font-semibold text-white">Email Address</label>
                      <input
                        type="email"
                        id="contact-email-input"
                        placeholder="tunde@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        className={`w-full px-5 py-3.5 rounded-2xl bg-vn-bg border text-white placeholder-vn-text-muted/40 focus:outline-none focus:ring-1 transition-all text-sm ${
                          errors.email
                            ? "border-rose-500 focus:ring-rose-500 focus:border-rose-500"
                            : "border-white/10 focus:ring-vn-accent focus:border-vn-accent"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-rose-400 text-xs mt-1 pl-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-message-input" className="text-sm font-semibold text-white">Your Message</label>
                      <textarea
                        id="contact-message-input"
                        placeholder="Write your message here..."
                        rows={5}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        className={`w-full px-5 py-3.5 rounded-2xl bg-vn-bg border text-white placeholder-vn-text-muted/40 focus:outline-none focus:ring-1 transition-all text-sm ${
                          errors.message
                            ? "border-rose-500 focus:ring-rose-500 focus:border-rose-500"
                            : "border-white/10 focus:ring-vn-accent focus:border-vn-accent"
                        }`}
                      />
                      {errors.message && (
                        <p className="text-rose-400 text-xs mt-1 pl-1">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      id="contact-submit-btn"
                      className="mt-2 w-full py-4 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-2xl transition-all shadow-lg shadow-vn-accent/15 hover:shadow-vn-accent/25 hover:scale-[1.01] cursor-pointer text-sm font-bold uppercase tracking-wider"
                    >
                      Send Message
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  className="p-8 rounded-3xl bg-vn-bg-2 border border-vn-accent/20 text-center shadow-2xl flex flex-col items-center justify-center min-h-[350px]"
                >
                  <div className="w-16 h-16 bg-vn-accent/10 border border-vn-accent/20 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-vn-accent" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">✓ Message sent!</h3>
                  <p className="text-sm text-vn-text-muted max-w-sm leading-relaxed">
                    Thank you for reaching out, <span className="text-white font-medium">{name}</span>. We've received your submission and will get back to you at <span className="text-vn-accent font-semibold">{email}</span> soon.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
