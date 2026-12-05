"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";

export function BrandLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#F97316] via-[#EC4899] to-[#6366F1] p-[2px] shadow-sm">
        <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
            <circle cx="12" cy="12" r="5" fill="url(#logoGrad)" />
            <path
              d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"
              stroke="#F97316"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="logoGrad" x1="7" y1="7" x2="17" y2="17">
                <stop stopColor="#F97316" />
                <stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <span className="text-[19px] font-extrabold tracking-tight text-gray-900">
        Simplify<span className="text-[#F97316]">AI</span>Tools
      </span>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-40">
      {/* Top Announcement Bar */}
      <div className="w-full bg-gradient-to-r from-[#2D1A2E] via-[#4A2136] to-[#1E1932] text-white py-2 px-4 text-xs sm:text-[13px]">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5 flex-wrap text-center">
          <span className="font-semibold text-amber-200/95">
            Agentic Commerce:
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-gray-900 font-semibold text-[11px] shadow-xs">
            Agentic Research for Online Shopping
          </span>
          <span className="text-white/85 hidden sm:inline">
            — from choosing to buying. Built for real-world decisions.
          </span>
          <a
            href="#articles"
            aria-label="Explore Agentic Commerce"
            className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-gray-900 hover:bg-orange-100 transition-colors"
          >
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 text-[13.5px] font-medium text-gray-700">
            <a
              href="#articles"
              className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors"
            >
              AI Tools
            </a>
            <a
              href="#articles"
              className="relative px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors inline-flex items-center gap-1"
            >
              AI Models
              <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-full bg-orange-500 text-white leading-tight">
                NEW
              </span>
            </a>
            <a
              href="#contribute"
              className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors"
            >
              Newsletter
            </a>
            <a
              href="#articles"
              className="relative px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors inline-flex items-center gap-1"
            >
              AI Agents
              <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-full bg-orange-500 text-white leading-tight">
                NEW
              </span>
            </a>
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-lg bg-orange-50 text-[#EA580C] font-semibold"
            >
              Blog
            </Link>
            <a
              href="#articles"
              className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors"
            >
              Tutorials
            </a>
            <button
              type="button"
              className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              For Builders
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <button
              type="button"
              className="ml-2 px-4 py-2 rounded-full bg-[#4F1D96] hover:bg-[#431782] text-white text-[13px] font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Free Login
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-2 text-sm font-medium text-gray-700">
            <a href="#articles" className="block px-3 py-2 rounded-lg hover:bg-gray-50">
              AI Tools
            </a>
            <a href="#articles" className="block px-3 py-2 rounded-lg hover:bg-gray-50">
              AI Models
            </a>
            <a href="#contribute" className="block px-3 py-2 rounded-lg hover:bg-gray-50">
              Newsletter
            </a>
            <a href="#articles" className="block px-3 py-2 rounded-lg hover:bg-gray-50">
              AI Agents
            </a>
            <Link
              href="/"
              className="block px-3 py-2 rounded-lg bg-orange-50 text-[#EA580C] font-semibold"
            >
              Blog
            </Link>
            <a href="#articles" className="block px-3 py-2 rounded-lg hover:bg-gray-50">
              Tutorials
            </a>
            <button
              type="button"
              className="w-full mt-2 px-4 py-2.5 rounded-full bg-[#4F1D96] text-white font-semibold"
            >
              Free Login
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
