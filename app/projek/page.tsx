import type { Metadata } from "next";
import { PageHero } from "@/components/patterns/PageHero";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { VideoShowcaseCard } from "@/components/patterns/VideoShowcaseCard";
import { CTABanner } from "@/components/patterns/CTABanner";
import { Container } from "@/components/primitives/Container";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Portofolio Projek",
  description:
    "Galeri portofolio proyek konstruksi bangunan, rumah tinggal, masjid, infrastruktur jalan, desain interior, dan perawatan oleh Triandi Kreasi Utama di Bandung.",
  alternates: {
    canonical: "/projek",
  },
};

export default function ProjectsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Projek", path: "/projek" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        eyebrow="Portofolio"
        title="Projek Kami"
        breadcrumbLabel="Projek"
        description="Setiap proyek di sini adalah dokumentasi keahlian dan dedikasi tim Triandi Kreasi Utama dalam mewujudkan kebutuhan konstruksi, infrastruktur, dan desain klien."
      />
      <PortfolioSection mode="full" />
      <section className="pb-6">
        <Container>
          <VideoShowcaseCard />
        </Container>
      </section>
      <CTABanner
        title="Punya Rencana Bangunan atau Renovasi Serupa?"
        description="Sampaikan kebutuhan proyek Anda kepada tim kami untuk mendapatkan arahan langkah awal dan estimasi pengerjaan."
      />
    </>
  );
}
