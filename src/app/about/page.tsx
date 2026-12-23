import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | AI Tool Nest",
  description:
    "Learn about AI Tool Nest — our editorial mission, hands-on testing methodology, and commitment to clear AI guidance.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-rule bg-sand py-12 sm:py-16">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              About AI Tool Nest
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-forest leading-tight">
              Making AI Tools Clear, Practical, and Attainable
            </h1>
            <p className="mt-4 text-base text-muted leading-relaxed">
              AI Tool Nest is an independent editorial publication dedicated to
              helping builders, teams, and everyday creators choose the right AI
              tools without the hype.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5 text-[15.5px] text-charcoal/90 leading-7">
            <h2 className="font-display text-2xl font-bold text-forest">
              Our Editorial Approach
            </h2>
            <p>
              Every week, dozens of new AI apps, models, and agent frameworks
              launch. Instead of repeating marketing claims, our team tests tools
              on real workflows—documenting what actually works, what breaks,
              and how much it costs.
            </p>
            <p>
              From Gemini photo restoration prompts to production RAG pipelines
              and DevOps copilots, our goal is to give you clear, actionable
              guides you can apply immediately.
            </p>
          </div>

          <div className="lg:col-span-5 bg-sand-deep border border-rule p-6 space-y-4">
            <h3 className="font-display text-xl font-bold text-forest">
              What We Stand For
            </h3>
            <ul className="space-y-3">
              {[
                "Independent, hands-on testing before recommending any tool",
                "Plain-language explanations without unnecessary jargon",
                "Transparent pricing breakdowns and real trade-offs",
                "Regularly updated guides as AI models evolve",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-charcoal"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-block rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Get in Touch →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
