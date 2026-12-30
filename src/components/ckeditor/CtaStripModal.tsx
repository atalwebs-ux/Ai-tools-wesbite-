"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Megaphone, X } from "lucide-react";
import {
  DEFAULT_CTA_DATA,
  type CtaStripData,
} from "./CtaStripTypes";

const QUICK_LINKS = [
  { label: "Home", url: "/" },
  { label: "All AI Tools", url: "/category/all" },
  { label: "AI Image Generators", url: "/category/ai-image-generators" },
  { label: "AI Writing Tools", url: "/category/ai-writing-tools" },
  { label: "About", url: "/about" },
  { label: "Contact", url: "/contact" },
];

interface CtaStripModalProps {
  open: boolean;
  isEditing: boolean;
  initialData: CtaStripData;
  onClose: () => void;
  onSave: (data: CtaStripData) => void;
}

export function CtaStripModal({
  open,
  isEditing,
  initialData,
  onClose,
  onSave,
}: CtaStripModalProps) {
  const [form, setForm] = useState<CtaStripData>(initialData);

  useEffect(() => {
    if (open) {
      setForm(initialData || DEFAULT_CTA_DATA);
    }
  }, [open, initialData]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg border border-rule bg-white p-6 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-rule pb-3">
          <div className="flex items-center gap-2 text-forest">
            <Megaphone className="w-4 h-4 text-[#F97316]" />
            <h3 className="font-display text-lg font-bold">
              {isEditing ? "Edit Inline CTA Strip" : "Insert Inline CTA Strip"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-muted hover:text-forest cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-forest">
              CTA Title ({form.ctaTitle.length}/100)
            </label>
            <input
              type="text"
              maxLength={100}
              value={form.ctaTitle}
              onChange={(e) => setForm({ ...form, ctaTitle: e.target.value })}
              placeholder="Explore the Best AI Tools for Your Workflow"
              className="min-h-10 w-full border border-rule bg-[#faf9f6] px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase text-forest">
              CTA Description ({form.ctaDescription.length}/260)
            </label>
            <textarea
              rows={2}
              maxLength={260}
              value={form.ctaDescription}
              onChange={(e) =>
                setForm({ ...form, ctaDescription: e.target.value })
              }
              placeholder="Compare top-rated AI tools, tested prompts, and practical step-by-step guides."
              className="w-full border border-rule bg-[#faf9f6] p-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-forest">
                Button Text ({form.ctaButtonText.length}/45)
              </label>
              <input
                type="text"
                maxLength={45}
                value={form.ctaButtonText}
                onChange={(e) =>
                  setForm({ ...form, ctaButtonText: e.target.value })
                }
                placeholder="Explore AI Tools"
                className="min-h-10 w-full border border-rule bg-[#faf9f6] px-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-forest">
                Button URL
              </label>
              <input
                type="text"
                maxLength={300}
                value={form.ctaButtonUrl}
                onChange={(e) =>
                  setForm({ ...form, ctaButtonUrl: e.target.value })
                }
                placeholder="/category/all or https://..."
                className="min-h-10 w-full border border-rule bg-[#faf9f6] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[11px] font-semibold uppercase text-muted">
              Quick Links
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_LINKS.map((q) => (
                <button
                  key={q.url}
                  type="button"
                  onClick={() => setForm({ ...form, ctaButtonUrl: q.url })}
                  className={`border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                    form.ctaButtonUrl === q.url
                      ? "border-[#F97316] bg-[#F97316] text-white"
                      : "border-rule bg-[#faf9f6] text-forest hover:border-[#F97316]"
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-semibold text-forest pt-1">
            <input
              type="checkbox"
              checked={form.ctaNewTab}
              onChange={(e) =>
                setForm({ ...form, ctaNewTab: e.target.checked })
              }
            />
            Open link in new tab
          </label>
        </div>

        <div className="flex justify-end gap-2 border-t border-rule pt-3">
          <button
            type="button"
            onClick={onClose}
            className="border border-rule px-4 py-2 text-xs font-semibold text-muted hover:text-forest cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(form);
              onClose();
            }}
            className="bg-[#F97316] hover:bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            {isEditing ? "Update CTA" : "Insert CTA"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
