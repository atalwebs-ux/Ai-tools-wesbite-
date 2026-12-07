"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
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
    <footer className="w-full bg-[#FAF9F7] border-t border-gray-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-[13px] text-gray-600 leading-relaxed max-w-xs">
              Practical guides and resources to help you discover, understand,
              and build with AI.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="#top"
                aria-label="X"
                className="w-7 h-7 rounded-full bg-gray-900 text-white text-[11px] font-bold flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                X
              </a>
              <a
                href="#top"
                aria-label="LinkedIn"
                className="w-7 h-7 rounded-full bg-[#0A66C2] text-white text-[11px] font-bold flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                in
              </a>
              <a
                href="mailto:info@aitoolnest.com"
                aria-label="Email"
                className="w-7 h-7 rounded-full bg-[#F97316] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-gray-500">
              <span>Powered by</span>
              <span className="px-2 py-0.5 rounded bg-gradient-to-r from-orange-500 to-purple-600 text-white font-bold text-[10px]">
                AI Tool Nest
              </span>
            </div>
          </div>

          {/* Explore AI */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">
              Explore AI
            </h4>
            <ul className="space-y-2.5 text-[13px] text-gray-600">
              {["AI Tools", "AI Models", "AI Agents", "Free AI Tools"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="/#articles"
                      className="hover:text-[#F97316] transition-colors"
                    >
                      <span className="text-orange-400 mr-1.5">›</span>
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">
              Resources
            </h4>
            <ul className="space-y-2.5 text-[13px] text-gray-600">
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
                    className="hover:text-[#F97316] transition-colors"
                  >
                    <span className="text-orange-400 mr-1.5">›</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contribute & Company */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">
              Contribute &amp; Company
            </h4>
            <ul className="space-y-2.5 text-[13px] text-gray-600">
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
                    className="hover:text-[#F97316] transition-colors"
                  >
                    <span className="text-orange-400 mr-1.5">›</span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Newsletter */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">
              The Nest Newsletter
            </h4>
            <form onSubmit={handleNewsletter} className="flex items-center gap-1.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full min-w-0 h-9 px-3 rounded-lg bg-white border border-gray-200 text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#F97316]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="w-9 h-9 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            <p className="mt-2 text-[11px] text-gray-500">
              {submitted
                ? "Preview submitted! No email is saved."
                : "Signup preview only. No email is saved."}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="w-full bg-[#0F172A] text-gray-300 text-[12px] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 AI Tool Nest. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5 text-gray-400">
            <a href="#top" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Disclaimer
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Refund Policy
            </a>
          </div>
        </div>
      </div>

      {/* Floating Support Chat Button */}
      <button
        type="button"
        aria-label="Chat Support"
        className="fixed bottom-4 left-4 z-30 w-10 h-10 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </footer>
  );
}
