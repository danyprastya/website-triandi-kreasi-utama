import React from "react";
import Image from "next/image";
import { Container } from "@/components/primitives/Container";
import { Card } from "@/components/primitives/Card";
import { StaggerGroup, StaggerItem } from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { whyUsPillars } from "@/data/whyus";

export function WhyUsSection() {
  return (
    <section className="border-t border-line-subtle bg-surface-subtle py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeader
          eyebrow="Nilai Kerja"
          title="Mengapa Memilih Triandi Kreasi Utama"
          description="Enam prinsip kerja yang menjadi landasan tim kami dalam merencanakan dan mengeksekusi setiap proyek."
        />

        <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyUsPillars.map((pillar, idx) => (
            <StaggerItem key={pillar.id} index={idx} columns={3} className="h-full">
              <Card
                variant="elevated"
                padding="lg"
                className="group flex h-full flex-col transition-all duration-base ease-out-expo hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-50 p-2.5 text-brand-700 transition-all duration-base ease-out-expo group-hover:scale-110 group-hover:bg-brand-100">
                  {pillar.iconType === "k3-shield" ? (
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  ) : (
                    <Image
                      src={pillar.iconSrc!}
                      alt=""
                      width={32}
                      height={32}
                      aria-hidden="true"
                      className="h-7 w-7 object-contain"
                    />
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-ink-primary transition-colors duration-fast group-hover:text-brand-700">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-ink-muted">
                  {pillar.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
