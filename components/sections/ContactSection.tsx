import React from "react";
import Image from "next/image";
import logoEmail from "@/public/logo_email.svg";
import logoWa from "@/public/logo_wa.svg";
import { Container } from "@/components/primitives/Container";
import { Card } from "@/components/primitives/Card";
import { Button } from "@/components/primitives/Button";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { ConsultationForm } from "@/components/patterns/ConsultationForm";
import { buildMailtoUrl, buildWhatsAppUrl, company } from "@/data/company";

export interface ContactSectionProps {
  compact?: boolean;
}

export function ContactSection({ compact = false }: ContactSectionProps) {
  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Contact Channels */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              eyebrow="Hubungi Kami"
              title="Konsultasikan Kebutuhan Proyek Anda"
              description="Hubungi langsung penanggung jawab kami melalui WhatsApp, telepon, atau email untuk mendiskusikan rencana pembangunan maupun renovasi."
            />

            <StaggerGroup className="space-y-5">
              <StaggerItem index={0} columns={1}>
                <Card
                  variant="bordered"
                  padding="md"
                  className="space-y-4 transition-all duration-base hover:border-brand-300 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-50 p-2">
                      <Image
                        src={logoWa}
                        alt=""
                        width={28}
                        height={28}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        WhatsApp &amp; Telepon
                      </h3>
                      <p className="text-sm text-ink-muted">
                        Respons langsung dengan tim penanggung jawab
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-line-subtle border-t border-line-subtle">
                    {company.contacts.map((contact) => (
                      <div
                        key={contact.whatsappNumber}
                        className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-semibold text-ink-primary">
                            {contact.name}
                          </p>
                          <p className="text-xs text-ink-muted">
                            {contact.roleLabel}
                          </p>
                          <a
                            href={contact.phoneHref}
                            className="mt-0.5 inline-block text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:text-brand-800"
                          >
                            {contact.phoneDisplay}
                          </a>
                        </div>
                        <Button
                          href={buildWhatsAppUrl(
                            `Halo ${contact.name} (Triandi Kreasi Utama), saya ingin berkonsultasi mengenai proyek.`,
                            contact.whatsappNumber
                          )}
                          external
                          variant="secondary"
                          size="sm"
                        >
                          Chat WhatsApp
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>
              </StaggerItem>

              <StaggerItem>
                <Card
                  variant="bordered"
                  padding="md"
                  className="space-y-3 transition-all duration-base hover:border-brand-300 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-50 p-2">
                      <Image
                        src={logoEmail}
                        alt=""
                        width={28}
                        height={28}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        Email Resmi
                      </h3>
                      <a
                        href={buildMailtoUrl(
                          "Permintaan Konsultasi Proyek - Triandi Kreasi Utama",
                          "Halo Triandi Kreasi Utama,\n\nSaya ingin berkonsultasi mengenai:"
                        )}
                        className="break-all text-sm font-semibold text-brand-700 underline underline-offset-4 transition-colors hover:text-brand-800"
                      >
                        {company.email}
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-line-subtle pt-3">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-muted">
                      Alamat Kantor
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink-primary">
                      {company.address.full}
                    </p>
                    <a
                      href={company.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex text-sm font-semibold text-brand-700 underline underline-offset-4 transition-colors hover:text-brand-800"
                    >
                      Lihat Lokasi di Google Maps
                    </a>
                  </div>
                </Card>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* Right: Structured Consultation Form */}
          <Reveal delay={0.16} className="lg:col-span-7">
            <ConsultationForm compact={compact} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
