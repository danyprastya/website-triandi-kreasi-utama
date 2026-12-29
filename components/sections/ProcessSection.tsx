import React from "react";
import Image from "next/image";
import orangKerjaImg from "@/public/orang_kerja.png";
import { Container } from "@/components/primitives/Container";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section className="border-y border-line-subtle bg-surface-subtle py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Alur Kerja"
              title="Tahapan Jelas dari Konsultasi hingga Serah Terima"
              description="Setiap pekerjaan disusun secara bertahap agar jadwal, kualitas bahan, dan hasil akhir mudah dipantau."
            />

            <Reveal direction="scale" delay={0.16} className="mt-8">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line-subtle bg-surface-muted shadow-sm">
                <Image
                  src={orangKerjaImg}
                  alt="Tim lapangan meninjau gambar kerja dan spesifikasi teknis proyek konstruksi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <StaggerGroup className="divide-y divide-line-default overflow-hidden rounded-xl border border-line-subtle bg-surface-card shadow-xs">
              {processSteps.map((step, idx) => (
                <StaggerItem key={step.number} index={idx} columns={1}>
                  <div className="group flex flex-col gap-2 p-5 transition-colors duration-fast hover:bg-surface-subtle/70 sm:flex-row sm:items-start sm:gap-6 sm:p-6">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-50 font-display text-sm font-bold text-brand-700 transition-colors duration-fast group-hover:bg-brand-600 group-hover:text-ink-inverse">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink-primary transition-colors duration-fast group-hover:text-brand-700">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-[60ch] text-base leading-relaxed text-ink-muted">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </Container>
    </section>
  );
}
