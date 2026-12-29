import React from "react";
import { Container } from "@/components/primitives/Container";
import { Heading } from "@/components/primitives/Heading";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { buildWhatsAppUrl } from "@/data/company";

export interface CTABannerProps {
  title?: string;
  description?: string;
}

export function CTABanner({
  title = "Siap Mendiskusikan Rencana Proyek Anda?",
  description = "Ceritakan kebutuhan konstruksi, renovasi, desain interior, atau perawatan bangunan Anda di Bandung. Tim kami siap membantu mulai dari tahap konsultasi.",
}: CTABannerProps) {
  const waHref = buildWhatsAppUrl(
    "Halo Triandi Kreasi Utama, saya ingin berkonsultasi mengenai rencana proyek konstruksi."
  );

  return (
    <section className="py-14 sm:py-16 lg:py-20">
      <Container>
        <Reveal direction="scale" delay={0.1}>
          <div className="rounded-xl bg-brand-700 px-6 py-10 text-ink-inverse shadow-md sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <Heading as="h2" size="xl" inverse>
                {title}
              </Heading>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-ink-inverse-muted sm:text-lg">
                {description}
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <Button href={waHref} external variant="inverse" size="lg">
                Konsultasi via WhatsApp
              </Button>
              <Button href="/contactus" variant="inverse-outline" size="lg">
                Isi Form Kontak
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
