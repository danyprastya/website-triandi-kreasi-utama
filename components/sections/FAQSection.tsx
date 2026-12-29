import React from "react";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { Accordion } from "@/components/patterns/Accordion";
import { faqItems } from "@/data/faq";
import { buildWhatsAppUrl } from "@/data/company";

export function FAQSection() {
  const waHref = buildWhatsAppUrl(
    "Halo Triandi Kreasi Utama, saya memiliki pertanyaan terkait layanan konstruksi."
  );

  return (
    <section className="border-t border-line-subtle bg-surface-page py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Pertanyaan Umum"
              title="Informasi Penting Sebelum Memulai Proyek"
              description="Jawaban ringkas seputar cakupan area, jenis layanan, dan cara berkonsultasi dengan tim kami."
            />
            <Reveal delay={0.16} className="mt-6">
              <Button href={waHref} external variant="secondary">
                Tanyakan Langsung via WhatsApp
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:col-span-7">
            <Accordion items={faqItems} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
