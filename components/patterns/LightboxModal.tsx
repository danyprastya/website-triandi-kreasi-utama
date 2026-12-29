"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Badge } from "@/components/primitives/Badge";
import { Button } from "@/components/primitives/Button";
import { buildWhatsAppUrl } from "@/data/company";
import type { ProjectItem } from "@/data/projects";

export interface LightboxModalProps {
  project: ProjectItem | null;
  direction?: number;
  currentIndex?: number;
  totalCount?: number;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 56 : dir < 0 ? -56 : 0,
    opacity: 0,
    scale: 0.975,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -56 : dir < 0 ? 56 : 0,
    opacity: 0,
    scale: 0.975,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

export function LightboxModal({
  project,
  direction = 0,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!project) {
      wasOpenRef.current = false;
      return;
    }
    if (!wasOpenRef.current) {
      closeButtonRef.current?.focus();
      wasOpenRef.current = true;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-slate-950/80 p-3 sm:p-5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={{
            opacity: 0,
            transition: { duration: 0.18, ease: "easeIn" },
          }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-line-subtle bg-surface-card shadow-lg"
            initial={{ opacity: 0, scale: 0.92, y: 22 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: {
                type: "spring",
                stiffness: 360,
                damping: 30,
              },
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              y: 12,
              transition: { duration: 0.17, ease: "easeIn" },
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-line-subtle px-5 py-3.5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-w-0 flex-wrap items-center gap-2.5"
                >
                  <Badge variant="brand">{project.category}</Badge>
                  <h2
                    id="lightbox-title"
                    className="truncate font-display text-base font-bold text-ink-primary sm:text-lg"
                  >
                    {project.title}
                  </h2>
                </motion.div>
              </AnimatePresence>

              <div className="flex shrink-0 items-center gap-2">
                {typeof currentIndex === "number" &&
                  typeof totalCount === "number" &&
                  totalCount > 1 && (
                    <span className="rounded-md bg-surface-subtle px-2.5 py-1 text-xs font-semibold text-ink-muted">
                      {currentIndex + 1} / {totalCount}
                    </span>
                  )}
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup pratinjau proyek"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-secondary transition-all duration-fast hover:bg-surface-subtle hover:text-ink-primary active:scale-95"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Directional Animated Photo Stage */}
            <div className="relative aspect-[16/10] max-h-[60vh] w-full overflow-hidden bg-brand-900">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={project.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative h-full w-full"
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-contain"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating Quick Prev / Next Arrows on Photo */}
              {onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Foto proyek sebelumnya"
                  className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brand-700 bg-brand-900/90 text-ink-inverse shadow-md transition-all duration-fast hover:scale-105 hover:bg-surface-card hover:text-brand-800 sm:inline-flex"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
              )}

              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Foto proyek berikutnya"
                  className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brand-700 bg-brand-900/90 text-ink-inverse shadow-md transition-all duration-fast hover:scale-105 hover:bg-surface-card hover:text-brand-800 sm:inline-flex"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              )}
            </div>

            {/* Footer Details & Controls */}
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={project.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-[60ch] text-sm leading-relaxed text-ink-muted sm:text-base"
                >
                  {project.summary}
                </motion.p>
              </AnimatePresence>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {onPrev && (
                  <Button variant="outline" size="sm" onClick={onPrev}>
                    Sebelumnya
                  </Button>
                )}
                {onNext && (
                  <Button variant="outline" size="sm" onClick={onNext}>
                    Berikutnya
                  </Button>
                )}
                <Button
                  href={buildWhatsAppUrl(
                    `Halo Triandi Kreasi Utama, saya tertarik berkonsultasi mengenai proyek serupa "${project.title}".`
                  )}
                  external
                  size="sm"
                >
                  Tanya Proyek Ini
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
