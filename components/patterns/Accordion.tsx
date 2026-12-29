"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { FAQItem } from "@/data/faq";

export interface AccordionProps {
  items: FAQItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-line-subtle overflow-hidden rounded-lg border border-line-subtle bg-surface-card shadow-xs">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div
            key={item.id}
            className={`transition-colors duration-fast ${
              isOpen ? "bg-surface-subtle/60" : "bg-surface-card"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-ink-primary transition-colors duration-fast hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-600 sm:px-6 sm:text-lg"
              >
                <span
                  className={`transition-colors duration-fast ${
                    isOpen ? "text-brand-800" : "group-hover:text-brand-700"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-base ease-out-expo ${
                    isOpen
                      ? "rotate-45 border-brand-600 bg-brand-600 text-ink-inverse"
                      : "border-line-default text-brand-700 group-hover:border-brand-400 group-hover:bg-brand-50"
                  }`}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M7 1v12M1 7h12" />
                  </svg>
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: { duration: 0.18, ease: "easeIn" },
                  }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-1 sm:px-6">
                    <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
