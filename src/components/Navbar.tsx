"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Layers, Menu, Search, X } from "lucide-react";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group">
      <div className="w-8 h-8 rounded-lg bg-[#6D28D9] flex items-center justify-center shadow-xs">
        <Layers className="w-4.5 h-4.5 text-white" />
      </div>
      <span
        className={`text-[18px] font-extrabold tracking-tight ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        AI Tool Nest
      </span>
    </Link>
  );
}

const EXPLORE_ITEMS = [
  { label: "AI Tools", href: "/#articles" },
  { label: "AI Models", href: "/#articles" },
  { label: "AI Agents", href: "/#articles" },
  { label: "Free AI Tools", href: "/#articles" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 text-[14px] font-medium text-gray-700">
          {/* Explore AI Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setExploreOpen(true)}
            onMouseLeave={() => setExploreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setExploreOpen((prev) => !prev)}
              className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              Explore AI
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-500 transition-transform ${
                  exploreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {exploreOpen && (
              <div className="absolute left-0 top-full pt-1.5 w-48 z-50">
                <div className="rounded-xl bg-white border border-gray-100 shadow-lg py-2">
                  {EXPLORE_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setExploreOpen(false)}
                      className="block px-4 py-2.5 text-[13.5px] font-medium text-gray-700 hover:bg-violet-50 hover:text-[#6D28D9] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/"
            className="px-3.5 py-1.5 rounded-lg text-gray-900 font-semibold hover:bg-gray-50 transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/#articles"
            className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors"
          >
            Tutorials
          </Link>
          <Link
            href="/#articles"
            className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors"
          >
            For Builders
          </Link>
          <Link
            href="/#contribute"
            className="px-3 py-2 rounded-lg hover:text-gray-900 hover:bg-gray-50 transition-colors"
          >
            About Us
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/#articles"
            aria-label="Search articles"
            className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            <Search className="w-4.5 h-4.5" />
          </a>
          <Link
            href="/#contribute"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-[13.5px] font-semibold shadow-xs transition-colors"
          >
            Submit an Article
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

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
          <div className="space-y-1 pb-2 border-b border-gray-100">
            <p className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-gray-400">
              Explore AI
            </p>
            {EXPLORE_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg hover:bg-gray-50"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg bg-violet-50 text-[#6D28D9] font-semibold"
          >
            Blog
          </Link>
          <Link
            href="/#articles"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            Tutorials
          </Link>
          <Link
            href="/#articles"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            For Builders
          </Link>
          <Link
            href="/#contribute"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            About Us
          </Link>
          <Link
            href="/#contribute"
            onClick={() => setMobileOpen(false)}
            className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#6D28D9] text-white font-semibold"
          >
            Submit an Article
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </header>
  );
}
