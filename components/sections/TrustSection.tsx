import React from "react";
import { Container } from "@/components/primitives/Container";
import { StaggerGroup, StaggerItem } from "@/components/primitives/Reveal";
import { company } from "@/data/company";

export function TrustSection() {
  return (
    <section
      aria-label="Keunggulan utama perusahaan"
      className="border-b border-line-subtle bg-surface-subtle py-8 sm:py-10"
    >
      <Container>
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.trustPillars.map((pillar, index) => (
            <StaggerItem key={pillar.id} index={index} columns={4}>
              <div className="group flex h-full flex-col gap-1.5 border-t-2 border-brand-500 pt-3 transition-colors duration-fast hover:border-brand-700">
                <span className="font-display text-xs font-bold tracking-[0.14em] text-brand-600 transition-transform duration-fast group-hover:translate-x-0.5">
                  0{index + 1}
                </span>
                <h2 className="font-display text-base font-bold text-ink-primary transition-colors duration-fast group-hover:text-brand-700">
                  {pillar.label}
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {pillar.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
