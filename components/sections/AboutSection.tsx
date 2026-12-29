import React from "react";
import Image from "next/image";
import teamImg from "@/public/team.png";
import kantorImg from "@/public/kantor.png";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { company } from "@/data/company";

export interface AboutSectionProps {
  mode?: "summary" | "full";
}

export function AboutSection({ mode = "summary" }: AboutSectionProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Tentang Perusahaan"
              title={`${company.name}, Mitra Konstruksi dan Desain di ${company.city}`}
              description={company.aboutIntro}
            />

            <Reveal delay={0.14}>
              <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-muted">
                {company.aboutStory}
              </p>

              <div className="mt-6 rounded-lg border border-line-subtle bg-surface-subtle p-4 transition-colors duration-base hover:border-brand-200 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-600">
                  Motto Perusahaan
                </p>
                <blockquote className="mt-2 font-display text-base font-semibold leading-snug text-ink-primary sm:text-lg">
                  &ldquo;{company.motto}&rdquo;
                </blockquote>
              </div>

              {mode === "summary" && (
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="/aboutus" variant="outline">
                    Kenali Profil &amp; Nilai Kami
                  </Button>
                  <Button href="/contactus" variant="ghost">
                    Hubungi Tim Kami
                  </Button>
                </div>
              )}
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-12 gap-4 lg:col-span-6">
            <StaggerItem index={0} columns={2} className="col-span-7">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-line-subtle bg-surface-muted shadow-sm">
                <Image
                  src={teamImg}
                  alt="Kolaborasi tim kerja Triandi Kreasi Utama"
                  fill
                  sizes="(max-width: 1024px) 58vw, 28vw"
                  className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
            </StaggerItem>

            <div className="col-span-5 flex flex-col gap-4">
              <StaggerItem index={1} columns={2}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line-subtle bg-surface-muted shadow-sm">
                  <Image
                    src={kantorImg}
                    alt="Ilustrasi lingkungan perkantoran dan gedung komersial"
                    fill
                    sizes="(max-width: 1024px) 42vw, 20vw"
                    className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.04]"
                  />
                </div>
              </StaggerItem>

              <StaggerItem index={1} columns={2} className="flex-1">
                <div className="flex h-full flex-col justify-between rounded-xl border border-brand-200 bg-brand-50 p-4 transition-all duration-base hover:-translate-y-0.5 hover:shadow-sm sm:p-5">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-700">
                    Alamat Kantor
                  </span>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-ink-primary">
                    {company.address.full}
                  </p>
                  <a
                    href={company.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-sm font-semibold text-brand-700 underline underline-offset-4 transition-colors hover:text-brand-900"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </StaggerItem>
            </div>
          </StaggerGroup>
        </div>
      </Container>
    </section>
  );
}
