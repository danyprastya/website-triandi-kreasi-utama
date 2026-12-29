import type { Metadata } from "next";
import { PageHero } from "@/components/patterns/PageHero";
import { ContactSection } from "@/components/sections/ContactSection";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi Triandi Kreasi Utama di Bandung melalui formulir konsultasi, WhatsApp (+62 818-632-877 / +62 813-1274-2229), atau email triandi.irone@yahoo.co.id.",
  alternates: {
    canonical: "/contactus",
  },
};

export default function ContactUsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Hubungi Kami", path: "/contactus" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        eyebrow="Kontak & Konsultasi"
        title="Hubungi Kami"
        breadcrumbLabel="Hubungi Kami"
        description="Sampaikan rencana konstruksi, renovasi, desain interior, atau perawatan bangunan Anda. Pilih kirim via WhatsApp atau email resmi kami."
      />
      <ContactSection />
    </>
  );
}
