import React from "react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { ServiceCard } from "@/components/patterns/ServiceCard";
import { services } from "@/data/services";

export interface ServicesSectionProps {
  mode?: "preview" | "full";
}

export function ServicesSection({ mode = "preview" }: ServicesSectionProps) {
  const featuredServices = services.slice(0, 2);
  const secondaryServices =
    mode === "preview" ? services.slice(2, 5) : services.slice(2);

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        {mode === "preview" && (
          <SectionHeader
            eyebrow="Layanan Kami"
            title="Solusi Konstruksi & Desain dari Perencanaan hingga Perawatan"
            description="Setiap proyek ditangani dengan spesifikasi teknis yang jelas, material terukur, dan pengawasan lapangan yang konsisten."
            action={
              <Button href="/jasa" variant="outline">
                Lihat Semua 7 Layanan
              </Button>
            }
          />
        )}

        {/* Asymmetric top row: 2 featured horizontal cards */}
        <StaggerGroup
          className={`${mode === "preview" ? "mt-10" : ""} grid gap-6 lg:grid-cols-2`.trim()}
        >
          {featuredServices.map((service, idx) => (
            <StaggerItem key={service.id} index={idx} columns={2} className="h-full">
              <ServiceCard
                service={service}
                variant={mode === "full" ? "detailed" : "compact"}
                featured={mode === "preview"}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Secondary row: responsive 3-col grid */}
        <StaggerGroup className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {secondaryServices.map((service, idx) => (
            <StaggerItem key={service.id} index={idx} columns={3} className="h-full">
              <ServiceCard
                service={service}
                variant={mode === "full" ? "detailed" : "compact"}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>

        {mode === "preview" && (
          <Reveal delay={0.16} className="mt-8">
            <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-line-subtle bg-surface-subtle p-5 transition-colors duration-base hover:border-brand-200 sm:flex-row sm:items-center sm:p-6">
              <p className="max-w-[60ch] text-base text-ink-secondary">
                Kami juga melayani{" "}
                <strong className="font-semibold text-ink-primary">
                  Desain &amp; Perencanaan Arsitektur
                </strong>{" "}
                serta{" "}
                <strong className="font-semibold text-ink-primary">
                  Perdagangan Umum
                </strong>{" "}
                untuk pelengkap bangunan dan kebutuhan kantor.
              </p>
              <Button
                href="/jasa"
                variant="secondary"
                size="sm"
                className="shrink-0"
              >
                Detail Semua Layanan
              </Button>
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
