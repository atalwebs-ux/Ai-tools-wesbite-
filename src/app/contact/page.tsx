"use client";

import React, { useState } from "react";
import { Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-rule bg-sand py-12">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Contact Us
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-forest">
              We&apos;d Love to Hear From You
            </h1>
            <p className="mt-2 text-sm text-muted max-w-2xl">
              Have a question, want to submit an AI tool for review, or pitch a
              practical guest guide? Reach out below.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-rule bg-white p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-forest">
                Editorial &amp; Support
              </h2>
              <div className="space-y-3 text-sm text-charcoal">
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-bronze shrink-0" />
                  <span>info@aitoolsnest.com</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-bronze shrink-0" />
                  <span>Mon–Fri: 9:00am – 6:00pm EST</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                  <span>Editorial Remote Team · United States</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-rule bg-white p-6 sm:p-8">
            {sent ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
                <h3 className="font-display text-2xl font-bold text-forest">
                  Message Received (Preview)
                </h3>
                <p className="text-sm text-muted">
                  Thank you for reaching out to AI Tool Nest. This form is a
                  frontend preview—no data is stored.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      className="w-full h-11 px-3.5 border border-rule bg-ivory text-sm focus:outline-none focus:border-forest"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 border border-rule bg-ivory text-sm focus:outline-none focus:border-forest"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Tool submission or editorial inquiry"
                    className="w-full h-11 px-3.5 border border-rule bg-ivory text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell us about your AI tool or topic idea..."
                    className="w-full p-3.5 border border-rule bg-ivory text-sm focus:outline-none focus:border-forest"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-6 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
