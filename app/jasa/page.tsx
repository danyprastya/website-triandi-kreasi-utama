import type { Metadata } from "next";
import { PageHero } from "@/components/patterns/PageHero";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTABanner } from "@/components/patterns/CTABanner";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Layanan Konstruksi & Desain",
  description:
    "Daftar lengkap 7 layanan Triandi Kreasi Utama di Bandung: Konstruksi Bangunan, Desain Interior, Renovasi, Infrastruktur, Maintenance, Desain & Perencanaan, dan Perdagangan Umum.",
  alternates: {
    canonical: "/jasa",
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Layanan", path: "/jasa" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        eyebrow="7 Bidang Keahlian"
        title="Layanan Kami"
        breadcrumbLabel="Layanan"
        description="Di Triandi Kreasi Utama, kami menyediakan layanan konstruksi, infrastruktur, desain arsitektur, interior, hingga perawatan bangunan yang dirancang sesuai kebutuhan Anda."
      />
      <ServicesSection mode="full" />
      <ProcessSection />
      <CTABanner
        title="Butuh Konsultasi untuk Salah Satu Layanan di Atas?"
        description="Diskusikan kebutuhan teknis, ruang lingkup pekerjaan, dan jadwal proyek Anda langsung bersama tim kami."
      />
    </>
  );
}
