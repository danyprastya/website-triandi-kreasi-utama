"use client";

import React from "react";
import { Heading } from "@/components/primitives/Heading";
import { Reveal } from "@/components/primitives/Reveal";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverse?: boolean;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverse = false,
  action,
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <Reveal
      delay={0.04}
      duration={0.58}
      className={`flex flex-col gap-4 ${
        action && !isCentered
          ? "md:flex-row md:items-end md:justify-between"
          : ""
      } ${
        isCentered ? "items-center text-center" : "items-start text-left"
      } ${className}`.trim()}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <p
            className={`mb-2 text-xs font-bold uppercase tracking-[0.14em] ${
              inverse ? "text-brand-200" : "text-brand-600"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <Heading as="h2" size="xl" inverse={inverse}>
          {title}
        </Heading>
        {description && (
          <p
            className={`mt-3 max-w-[65ch] text-base leading-relaxed sm:text-lg ${
              inverse ? "text-ink-inverse-muted" : "text-ink-muted"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
