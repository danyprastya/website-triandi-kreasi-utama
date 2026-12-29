import type { Metadata } from "next";
import { PageHero } from "@/components/patterns/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTABanner } from "@/components/patterns/CTABanner";
import { getBreadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil Triandi Kreasi Utama, perusahaan jasa konstruksi, renovasi, infrastruktur, dan desain interior berbasis di Bandung beserta 6 prinsip kerja kami.",
  alternates: {
    canonical: "/aboutus",
  },
};

export default function AboutUsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Tentang Kami", path: "/aboutus" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHero
        eyebrow="Profil Perusahaan"
        title="Tentang Kami"
        breadcrumbLabel="Tentang Kami"
        description="Kenali lebih dekat siapa kami, nilai-nilai kerja yang kami junjung, dan bagaimana tim kami mewujudkan proyek konstruksi serta desain Anda di Bandung."
      />
      <AboutSection mode="full" />
      <WhyUsSection />
      <ProcessSection />
      <CTABanner />
    </>
  );
}
