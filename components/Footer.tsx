"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  const columns = [
    {
      title: "Product",
      links: [
        { name: "Features", href: "/#features" },
        { name: "How it works", href: "/#how-it-works" },
        { name: "Pricing", href: "/#pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
        { name: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", href: "/terms" },
        { name: "Privacy Policy", href: "/privacy" },
      ],
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === "#") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    
    // If it's a homepage anchor and we're on the homepage, scroll smoothly
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const id = href.substring(2); // remove "/#"
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-vn-bg-2 border-t border-white/5 pt-16 pb-12 w-full text-vn-text-muted">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top row: Brand & Socials */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-white/5">
          {/* Logo & Wordmark */}
          <Link
            href="/"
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
                <g id="naira-lines" stroke="#16161A" strokeWidth="3.8" strokeLinecap="round">
                  <line id="naira-line-1" x1="23" y1="47" x2="50" y2="47" />
                  <line id="naira-line-2" x1="22" y1="59" x2="49" y2="59" />
                </g>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-vn-accent transition-colors">
              VoltNaira
            </span>
          </Link>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {/* X / Twitter */}
            <a
              href="#"
              className="text-vn-text-muted hover:text-white transition-colors"
              aria-label="Follow VoltNaira on X/Twitter"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="#"
              className="text-vn-text-muted hover:text-white transition-colors"
              aria-label="Follow VoltNaira on Instagram"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Middle row: Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-12">
          {columns.map((col, i) => (
            <div key={i} className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-sm text-vn-text-muted hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row: Copyright & Badge */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm">
            &copy; 2026 VoltNaira. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium">
            <span>Built in Nigeria</span>
            <span className="text-base select-none pointer-events-none">🇳🇬</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
