export interface ContactPerson {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  roleLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface TrustPillar {
  id: string;
  label: string;
  detail: string;
}

export const company = {
  // TODO: Konfirmasi apakah legalitas menggunakan "PT" atau "CV" di depan nama.
  name: "Triandi Kreasi Utama",
  shortName: "Triandi Utama",
  // TODO: Ganti dengan domain produksi resmi (Vercel atau custom domain) sebelum deploy.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://triandi-kreasi-utama.vercel.app",
  city: "Bandung",
  region: "Jawa Barat",
  country: "Indonesia",
  // TODO: Konfirmasi apakah area layanan juga mencakup Bandung Raya / Jawa Barat / Nasional.
  serviceArea: "Bandung dan sekitarnya",
  motto:
    "Membangun bisnis sukses yang lebih baik melalui konstruksi yang unggul dan penuh dengan kreasi serta inovasi.",
  shortDescription:
    "Spesialis konstruksi bangunan, desain interior, renovasi, infrastruktur, perawatan bangunan, dan perdagangan umum berbasis di Bandung.",
  aboutIntro:
    "Selamat datang di Triandi Kreasi Utama. Kami adalah perusahaan konstruksi dan desain berbasis di Bandung yang berkomitmen menghadirkan solusi pembangunan berkualitas tinggi.",
  aboutStory:
    "Kami menangani konstruksi bangunan, desain interior, renovasi, infrastruktur, perawatan bangunan, hingga desain dan perencanaan. Dengan tim yang berpengalaman dan komitmen pada standar kualitas serta ketepatan waktu, kami siap mewujudkan kebutuhan pembangunan Anda secara terukur dan profesional.",
  address: {
    street: "Jl. Leuwi Anyar VII No. G-5",
    city: "Bandung",
    province: "Jawa Barat",
    country: "Indonesia",
    full: "Jl. Leuwi Anyar VII No. G-5, Bandung",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Leuwi+Anyar+VII+No.+G-5,+Bandung",
  },
  email: "triandi.irone@yahoo.co.id",
  contacts: [
    {
      name: "Irwan Triandi",
      phoneDisplay: "+62 818-632-877",
      phoneHref: "tel:+62818632877",
      whatsappNumber: "62818632877",
      roleLabel: "Konsultasi & Penawaran Utama",
    },
    {
      name: "Agus Suparman",
      phoneDisplay: "+62 813-1274-2229",
      phoneHref: "tel:+6281312742229",
      whatsappNumber: "6281312742229",
      roleLabel: "Kontak Operasional & Lapangan",
    },
  ] satisfies ContactPerson[],
  // TODO: Lengkapi jam operasional resmi, tahun berdiri, SBU/NIB, dan statistik proyek terverifikasi jika tersedia.
  operatingHoursTodo: null as string | null,
  navigation: [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/aboutus" },
    { label: "Layanan", href: "/jasa" },
    { label: "Projek", href: "/projek" },
  ] satisfies NavItem[],
  trustPillars: [
    {
      id: "bandung",
      label: "Berbasis di Bandung",
      detail: "Kantor dan tim lapangan berlokasi di Jl. Leuwi Anyar VII, Bandung.",
    },
    {
      id: "terpadu",
      label: "7 Lini Layanan Terpadu",
      detail: "Dari perencanaan desain, konstruksi, infrastruktur, hingga perawatan.",
    },
    {
      id: "keselamatan",
      label: "Prioritas Keselamatan & Kualitas",
      detail: "Pelaksanaan memperhatikan keselamatan kerja dan mutu material.",
    },
    {
      id: "komunikasi",
      label: "Konsultasi Langsung dengan Tim",
      detail: "Terhubung langsung dengan penanggung jawab proyek via WhatsApp atau email.",
    },
  ] satisfies TrustPillar[],
} as const;

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const target = phoneNumber ?? company.contacts[0].whatsappNumber;
  return `https://api.whatsapp.com/send?phone=${target}&text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
