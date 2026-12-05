import React from "react";
import { Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { BrandLogo } from "./Navbar";

export function Footer() {
  return (
    <footer className="w-full bg-[#FAF9F7] border-t border-gray-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-[13px] text-gray-600 leading-relaxed max-w-xs">
              Discover the best AI tools, compare features, and stay ahead with
              practical AI workflows and real-world industry insights.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { label: "X", bg: "bg-gray-900", text: "𝕏" },
                { label: "Facebook", bg: "bg-[#1877F2]", text: "f" },
                { label: "Instagram", bg: "bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600", text: "◎" },
                { label: "YouTube", bg: "bg-[#FF0000]", text: "▶" },
                { label: "LinkedIn", bg: "bg-[#0A66C2]", text: "in" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className={`w-7 h-7 rounded-full ${s.bg} text-white text-[11px] font-bold flex items-center justify-center hover:opacity-90 transition-opacity`}
                >
                  {s.text}
                </a>
              ))}
            </div>
            <div className="pt-2 flex items-center gap-2 text-[11px] text-gray-500">
              <span>Powered by</span>
              <span className="px-2 py-0.5 rounded bg-gradient-to-r from-orange-500 to-purple-600 text-white font-bold text-[10px]">
                SimplifyAI
              </span>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">Explore</h4>
            <ul className="space-y-2.5 text-[13px] text-gray-600">
              {["AI Tools", "AI Agents", "Free Tools", "Submit Tool", "Contact Us"].map(
                (item) => (
                  <li key={item}>
                    <a href="#articles" className="hover:text-[#F97316] transition-colors">
                      <span className="text-orange-400 mr-1.5">›</span>
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">Quick Links</h4>
            <ul className="space-y-2.5 text-[13px] text-gray-600">
              {["Submit a Tool", "Submit an Article", "About Us", "Privacy & Terms"].map(
                (item) => (
                  <li key={item}>
                    <a href="#articles" className="hover:text-[#F97316] transition-colors">
                      <span className="text-orange-400 mr-1.5">›</span>
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Use Cases */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">Use Cases</h4>
            <ul className="space-y-2.5 text-[13px] text-gray-600">
              {[
                "AI Tools for Business",
                "AI Tools for Marketing",
                "AI Tools for Developers",
                "AI Tools for Content Creators",
              ].map((item) => (
                <li key={item}>
                  <a href="#articles" className="hover:text-[#F97316] transition-colors">
                    <span className="text-orange-400 mr-1.5">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-900 mb-3.5">Contact</h4>
            <ul className="space-y-2.5 text-[12.5px] text-gray-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                <span>3401 Hartzdale Dr, Camp Hill, PA 17011, United States</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <a href="mailto:info@simplifyaitools.com" className="hover:text-[#F97316]">
                  info@simplifyaitools.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>Mon–Fri: 9:00am - 6:00pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="w-full bg-[#0F172A] text-gray-300 text-[12px] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>Copyright © 2026 SimplifyAITools. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5 text-gray-400">
            <a href="#top" className="hover:text-white transition-colors">
              Terms & Conditions
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Refund Policy
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Disclaimer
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
