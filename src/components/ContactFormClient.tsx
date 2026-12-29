"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactFormClient() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="py-10 text-center space-y-3">
        <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
        <h3 className="font-display text-2xl font-bold text-forest">
          Message Received (Preview)
        </h3>
        <p className="text-sm text-muted">
          Thank you for reaching out to AI Tool Nest. This form is a frontend
          preview—no data is stored.
        </p>
      </div>
    );
  }

  return (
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
  );
}
