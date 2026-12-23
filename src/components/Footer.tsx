import React from "react";
import Link from "next/link";
import { BrandLogo } from "./Navbar";

export function Footer() {
  return (
    <footer className="w-full bg-[#0F172A] text-gray-200 border-t border-white/10">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <BrandLogo dark />
            <p className="text-xs sm:text-sm text-ivory/75">
              Thoughtful AI Tool Guides for Smarter Workflows.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ivory/85"
          >
            <Link href="/" className="hover:text-white hover:underline underline-offset-4">
              Home
            </Link>
            <Link
              href="/category/all"
              className="hover:text-white hover:underline underline-offset-4"
            >
              Categories
            </Link>
            <Link
              href="/gallery"
              className="hover:text-white hover:underline underline-offset-4"
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className="hover:text-white hover:underline underline-offset-4"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="hover:text-white hover:underline underline-offset-4"
            >
              Contact
            </Link>
            <Link
              href="/privacy-policy"
              className="hover:text-white hover:underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white hover:underline underline-offset-4"
            >
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/70">
          <p>© 2026 AIToolNest.com</p>
          <p>Independent AI Tool Reviews, Guides &amp; Workflows</p>
        </div>
      </div>
    </footer>
  );
}
