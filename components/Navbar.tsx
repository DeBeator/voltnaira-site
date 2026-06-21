"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    
    // If we're on the homepage, scroll smoothly
    if (pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollToSection(id);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-vn-bg-2/90 backdrop-blur-md border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Left: Logo & Wordmark */}
          <Link
            href="/"
            id="nav-home"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex items-center gap-3 group"
          >
            <div className="w-8 h-8 transition-transform duration-300 group-hover:scale-105">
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
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-vn-accent transition-colors">
              VoltNaira
            </span>
          </Link>

          {/* Right: Desktop Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#features"
              id="nav-features-link"
              onClick={(e) => handleLinkClick(e, "features")}
              className="text-sm font-medium text-vn-text-muted hover:text-white transition-colors"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              id="nav-how-it-works-link"
              onClick={(e) => handleLinkClick(e, "how-it-works")}
              className="text-sm font-medium text-vn-text-muted hover:text-white transition-colors"
            >
              How it works
            </Link>
            <Link
              href="/#pricing"
              id="nav-pricing-link"
              onClick={(e) => handleLinkClick(e, "pricing")}
              className="text-sm font-medium text-vn-text-muted hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/#waitlist"
              id="nav-waitlist-btn"
              onClick={(e) => handleLinkClick(e, "waitlist")}
              className="px-5 py-2.5 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold text-sm rounded-full transition-all shadow-lg shadow-vn-accent/10 hover:shadow-vn-accent/20 hover:scale-[1.02] cursor-pointer text-center"
            >
              Join Waitlist
            </Link>
          </nav>

          {/* Mobile menu toggle */}
          <button
            id="mobile-nav-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-vn-text-muted hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-30 md:hidden bg-vn-bg-2 border-b border-white/5 py-6 px-6 flex flex-col gap-5 shadow-2xl"
          >
            <Link
              href="/#features"
              id="mobile-nav-features-link"
              onClick={(e) => handleLinkClick(e, "features")}
              className="text-base font-medium text-vn-text-muted hover:text-white transition-colors py-1"
            >
              Features
            </Link>
            <Link
              href="/#how-it-works"
              id="mobile-nav-how-it-works-link"
              onClick={(e) => handleLinkClick(e, "how-it-works")}
              className="text-base font-medium text-vn-text-muted hover:text-white transition-colors py-1"
            >
              How it works
            </Link>
            <Link
              href="/#pricing"
              id="mobile-nav-pricing-link"
              onClick={(e) => handleLinkClick(e, "pricing")}
              className="text-base font-medium text-vn-text-muted hover:text-white transition-colors py-1"
            >
              Pricing
            </Link>
            <Link
              href="/#waitlist"
              id="mobile-nav-waitlist-btn"
              onClick={(e) => handleLinkClick(e, "waitlist")}
              className="w-full py-3 mt-2 bg-vn-accent hover:bg-vn-accent-dark text-vn-bg font-semibold rounded-full text-center transition-colors shadow-lg shadow-vn-accent/10 cursor-pointer block"
            >
              Join Waitlist
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
