"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import konstruksiHero from "@/public/konstruksi.png";
import mesjidHero from "@/public/mesjid.jpg";
import { Container } from "@/components/primitives/Container";
import { Heading } from "@/components/primitives/Heading";
import { Button } from "@/components/primitives/Button";
import { buildWhatsAppUrl, company } from "@/data/company";

/**
 * HeroSection keeps the primary LCP photo (`priority`) painted immediately at opacity: 1,
 * while giving copy, CTAs, and supporting visual frames smooth entrance & hover motion.
 */
export function HeroSection() {
  const waHref = buildWhatsAppUrl(
    "Halo Triandi Kreasi Utama, saya ingin berkonsultasi mengenai rencana proyek konstruksi / renovasi."
  );

  return (
    <section className="relative overflow-hidden border-b border-line-subtle bg-surface-page py-10 sm:py-14 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy & Actions */}
          <div className="min-w-0 lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-bold uppercase tracking-[0.12em] text-brand-600"
            >
              Konstruksi, Desain &amp; Infrastruktur • {company.city}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Heading as="h1" size="display" className="mt-3 break-words">
                Konstruksi Unggul dengan Presisi, Kreasi, dan Inovasi
              </Heading>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                &ldquo;{company.motto}&rdquo;
              </p>

              <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-ink-muted">
                {company.shortDescription}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button href={waHref} external size="lg">
                Konsultasi via WhatsApp
              </Button>
              <Button href="/projek" variant="outline" size="lg">
                Lihat Portofolio Projek
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-subtle pt-5 text-sm text-ink-muted"
            >
              <span>
                <strong className="font-semibold text-ink-primary">
                  Lokasi:
                </strong>{" "}
                {company.address.full}
              </span>
              <span>
                <strong className="font-semibold text-ink-primary">PIC:</strong>{" "}
                <a
                  href={company.contacts[0].phoneHref}
                  className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-800"
                >
                  {company.contacts[0].phoneDisplay}
                </a>
              </span>
            </motion.div>
          </div>

          {/* Architectural Dual Visual */}
          <div className="min-w-0 lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Primary LCP image stays opacity: 1 immediately */}
              <div className="group relative col-span-12 aspect-[16/10] overflow-hidden rounded-xl border border-line-subtle bg-surface-muted shadow-md">
                <Image
                  src={konstruksiHero}
                  alt="Pekerjaan struktur gedung bertingkat dengan tower crane oleh Triandi Kreasi Utama"
                  fill
                  priority
                  quality={80}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.03]"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative col-span-12 aspect-[16/10] overflow-hidden rounded-lg border border-line-subtle bg-surface-muted shadow-sm sm:col-span-7"
              >
                <Image
                  src={mesjidHero}
                  alt="Bangunan modern bertingkat hasil konstruksi Triandi Kreasi Utama"
                  fill
                  quality={80}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 28vw"
                  className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.04]"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.5,
                  delay: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="col-span-12 flex flex-col justify-between rounded-lg bg-brand-700 p-4 text-ink-inverse shadow-sm transition-shadow hover:shadow-md sm:col-span-5 sm:p-5"
              >
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-200">
                  Layanan Terpadu
                </span>
                <div>
                  <p className="font-display text-lg font-bold leading-snug sm:text-xl">
                    7 Bidang Pekerjaan
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-inverse-muted sm:text-sm">
                    Konstruksi, Interior, Renovasi, Infrastruktur, Maintenance,
                    Desain, &amp; Perdagangan Umum.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
