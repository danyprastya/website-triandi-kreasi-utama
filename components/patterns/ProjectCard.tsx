"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/primitives/Badge";
import type { ProjectItem } from "@/data/projects";

export interface ProjectCardProps {
  project: ProjectItem;
  onSelect?: (project: ProjectItem) => void;
  variant?: "light" | "dark";
  featured?: boolean;
}

export function ProjectCard({
  project,
  onSelect,
  variant = "light",
  featured = false,
}: ProjectCardProps) {
  const isDark = variant === "dark";

  const cardContent = (
    <>
      <div
        className={`relative w-full overflow-hidden bg-brand-900 ${
          featured ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.05]"
        />
        {/* High-contrast subtle scrim so badge stays readable over any photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20"
          style={{
            background:
              "linear-gradient(to bottom, rgba(22, 42, 82, 0.55), transparent)",
          }}
        />
        <div className="absolute left-3.5 top-3.5">
          <Badge variant="inverse">{project.category}</Badge>
        </div>

        {onSelect && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 inline-flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-surface-card text-brand-700 opacity-0 shadow-md transition-all duration-base ease-out-expo group-hover:translate-y-0 group-hover:opacity-100"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 3h6v6" />
              <path d="M9 21H3v-6" />
              <path d="M21 3l-7 7" />
              <path d="M3 21l7-7" />
            </svg>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3
          className={`font-display text-lg font-semibold leading-snug transition-colors duration-fast ${
            isDark
              ? "text-ink-inverse group-hover:text-brand-100"
              : "text-ink-primary group-hover:text-brand-700"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed sm:text-base ${
            isDark ? "text-ink-inverse-muted" : "text-ink-muted"
          }`}
        >
          {project.summary}
        </p>
        {onSelect && (
          <span
            className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-fast ${
              isDark
                ? "text-brand-200 group-hover:text-ink-inverse"
                : "text-brand-600 group-hover:text-brand-700"
            }`}
          >
            <span>Lihat detail foto</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-base ease-out-expo group-hover:translate-x-1"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        )}
      </div>
    </>
  );

  const surfaceClass = isDark
    ? "border-brand-600 bg-brand-800 hover:border-brand-300 hover:shadow-lg"
    : "border-line-subtle bg-surface-card hover:shadow-md hover:border-brand-300";

  if (onSelect) {
    return (
      <motion.button
        type="button"
        onClick={() => onSelect(project)}
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={`group flex h-full w-full flex-col overflow-hidden rounded-lg border text-left transition-colors duration-base ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 ${surfaceClass}`}
      >
        {cardContent}
      </motion.button>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex h-full flex-col overflow-hidden rounded-lg border transition-colors duration-base ease-out-expo ${surfaceClass}`}
    >
      {cardContent}
    </motion.article>
  );
}
