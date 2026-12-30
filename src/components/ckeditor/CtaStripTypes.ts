export const CTA_ELEMENT_NAME = "aitoolsnestCtaStrip";

export interface CtaStripData {
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonUrl: string;
  ctaNewTab: boolean;
}

export const DEFAULT_CTA_DATA: CtaStripData = {
  ctaTitle: "Explore the Best AI Tools for Your Workflow",
  ctaDescription:
    "Compare top-rated AI tools, tested prompts, and practical step-by-step guides.",
  ctaButtonText: "Explore AI Tools",
  ctaButtonUrl: "/category/all",
  ctaNewTab: false,
};

export function clampText(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function sanitizeCtaUrl(raw: string): string {
  const val = (raw || "").trim().slice(0, 300);
  if (!val) return "/category/all";
  if (val.startsWith("/") || val.startsWith("#")) return val;
  try {
    const parsed = new URL(val);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    // ignore invalid URL
  }
  return "/category/all";
}
