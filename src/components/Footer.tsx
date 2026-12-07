"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, Mail } from "lucide-react";
import { BrandLogo } from "./Navbar";

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#0E0F24] text-gray-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Row: Brand + Explore AI + Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-[13.5px] text-gray-400 leading-relaxed max-w-[230px]">
              Practical guides and resources to help you discover, understand,
              and build with AI.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="#top"
                aria-label="X"
                className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-center transition-colors"
              >
                X
              </a>
              <a
                href="#top"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-center transition-colors"
              >
                in
              </a>
              <a
                href="mailto:info@aitoolnest.com"
                aria-label="Email"
                className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Explore AI */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Explore AI</h4>
            <ul className="space-y-3 text-[13.5px] text-gray-400">
              {["AI Tools", "AI Models", "AI Agents", "Free AI Tools"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/#articles"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-3 text-[13.5px] text-gray-400">
              {[
                { label: "Blog", href: "/" },
                { label: "Tutorials", href: "/#articles" },
                { label: "Tool Reviews", href: "/#articles" },
                { label: "Comparisons", href: "/#articles" },
                { label: "AI Guides", href: "/#articles" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Second Row: Contribute & Company + Legal & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12">
          {/* Contribute & Company */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">
              Contribute &amp; Company
            </h4>
            <ul className="space-y-3 text-[13.5px] text-gray-400">
              {[
                "Submit a Tool",
                "Submit an Article",
                "Editorial Guidelines",
                "About Us",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/#contribute"
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Newsletter */}
          <div className="md:col-span-2 max-w-md">
            <h4 className="text-sm font-bold text-white mb-4">
              Legal &amp; Newsletter
            </h4>
            <ul className="space-y-3 text-[13.5px] text-gray-400 mb-6">
              {["Privacy Policy", "Terms", "Disclaimer", "Refund Policy"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#top"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>

            {/* The Nest Newsletter */}
            <div>
              <h5 className="text-[13px] font-bold text-white mb-2.5">
                The Nest Newsletter
              </h5>
              <form
                onSubmit={handleNewsletter}
                className="flex items-center gap-2"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 h-10 px-3.5 rounded-lg bg-white/5 border border-white/15 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#6D28D9]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-10 h-10 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              <p className="mt-2 text-[11.5px] text-gray-400">
                {submitted
                  ? "Preview submitted! No email is saved."
                  : "Signup preview only. No email is saved."}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12.5px] text-gray-400">
            © 2026 AI Tool Nest. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5">
            <a
              href="#top"
              aria-label="X"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-center transition-colors"
            >
              X
            </a>
            <a
              href="#top"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-bold flex items-center justify-center transition-colors"
            >
              in
            </a>
            <a
              href="mailto:info@aitoolnest.com"
              aria-label="Email"
              className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Floating Help Icon Bottom Right */}
      <button
        type="button"
        aria-label="Help"
        className="fixed bottom-4 right-4 z-30 w-9 h-9 rounded-full bg-[#1F2937] hover:bg-[#374151] text-gray-300 border border-white/15 shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <HelpCircle className="w-4.5 h-4.5" />
      </button>
    </footer>
  );
}
