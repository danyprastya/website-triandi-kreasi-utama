import type { StaticImageData } from "next/image";
import konstruksiImg from "@/public/konstruksimesjid.jpg";
import interiorImg from "@/public/interior.png";
import renovasiImg from "@/public/renovasirumah.png";
import perawatanImg from "@/public/perawatan.png";
import perdaganganImg from "@/public/perdaganganumum.jpg";
import infrastrukturImg from "@/public/infrastruktur.png";
import perencanaanImg from "@/public/perencanaan.png";

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  scopes: string[];
  image: StaticImageData;
  imageAlt: string;
  featured?: boolean;
  /** Low-resolution source assets are displayed with constrained max scale */
  lowResSource?: boolean;
}

export const services: ServiceItem[] = [
  {
    id: "konstruksi",
    title: "Konstruksi Bangunan",
    shortTitle: "Konstruksi",
    summary:
      "Memberikan layanan pembangunan dengan pondasi yang kokoh dan struktur terukur, memberikan rasa aman untuk bangunan hunian, ibadah, maupun komersial.",
    scopes: [
      "Pembangunan rumah tinggal dan gedung",
      "Pembangunan masjid dan fasilitas umum",
      "Pekerjaan struktur beton dan finishing",
    ],
    image: konstruksiImg,
    imageAlt: "Pekerjaan konstruksi bangunan masjid bertingkat oleh Triandi Kreasi Utama",
    featured: true,
  },
  {
    id: "desain-interior",
    title: "Desain Interior",
    shortTitle: "Desain Interior",
    summary:
      "Membuat ruangan terasa nyaman sekaligus meningkatkan nilai estetika dan fungsi ruang sesuai karakter serta kebutuhan penghuni maupun perusahaan.",
    scopes: [
      "Penataan ruang keluarga, kamar, dan kantor",
      "Pencahayaan, partisi, dan elemen dekoratif",
      "Penyesuaian material dan tata letak fungsional",
    ],
    image: interiorImg,
    imageAlt: "Hasil penataan desain interior ruang modern dengan tangga dan pencahayaan hangat",
    featured: true,
  },
  {
    id: "renovasi",
    title: "Renovasi Bangunan",
    shortTitle: "Renovasi",
    summary:
      "Melakukan perubahan pada bagian fungsional maupun estetika bangunan hunian dan fasilitas umum secara rapi tanpa mengabaikan kekuatan struktur.",
    scopes: [
      "Renovasi rumah tinggal sebagian atau menyeluruh",
      "Pembaruan fasad, atap, dan tata ruang",
      "Perbaikan fasilitas umum dan ruang usaha",
    ],
    image: renovasiImg,
    imageAlt: "Proses renovasi struktur dan fasad rumah tinggal di Bandung",
    lowResSource: true,
  },
  {
    id: "infrastruktur",
    title: "Infrastruktur",
    shortTitle: "Infrastruktur",
    summary:
      "Pekerjaan bidang infrastruktur meliputi perkerasan aspal atau beton, galian utilitas, serta perbaikan maupun pembuatan jalan baru sesuai kebutuhan lokasi.",
    scopes: [
      "Pengaspalan dan perkerasan beton jalan",
      "Pekerjaan galian saluran dan utilitas",
      "Perbaikan akses jalan lingkungan dan komersial",
    ],
    image: infrastrukturImg,
    imageAlt: "Pekerjaan galian dan instalasi jalur infrastruktur di tepi jalan",
  },
  {
    id: "maintenance",
    title: "Maintenance & Perawatan",
    shortTitle: "Maintenance",
    summary:
      "Melakukan perbaikan dan perawatan berkala pada bangunan dari segi fungsi mekanikal, elektrikal, maupun estetika agar tetap beroperasi dengan baik.",
    scopes: [
      "Perawatan instalasi kelistrikan dan utilitas",
      "Perbaikan kebocoran, atap, dan finishing bangunan",
      "Pemeliharaan rutin gedung dan rumah tinggal",
    ],
    image: perawatanImg,
    imageAlt: "Pemeriksaan dan perawatan panel listrik serta utilitas bangunan",
  },
  {
    id: "desain-perencanaan",
    title: "Desain & Perencanaan",
    shortTitle: "Desain & Perencanaan",
    summary:
      "Merancang konsep arsitektur yang estetis, detail, dan praktis agar setiap tahapan konstruksi berjalan sesuai gambar kerja dan anggaran.",
    scopes: [
      "Pembuatan denah dan gambar kerja arsitektur",
      "Visualisasi konsep bangunan dan ruang",
      "Perencanaan teknis sebelum tahap konstruksi",
    ],
    image: perencanaanImg,
    imageAlt: "Gambar denah teknis arsitektur untuk tahap desain dan perencanaan bangunan",
  },
  {
    id: "perdagangan-umum",
    title: "Perdagangan Umum",
    shortTitle: "Perdagangan Umum",
    summary:
      "Melayani pengadaan pelengkap bangunan dan interior, seperti pembuatan akrilik poster dinding, media informasi, banner, serta penyediaan kebutuhan kantor.",
    scopes: [
      "Pembuatan signage, akrilik poster dinding, dan banner",
      "Penyediaan perlengkapan interior dan ruang kerja",
      "Pengadaan kebutuhan operasional kantor",
    ],
    image: perdaganganImg,
    imageAlt: "Produk akrilik poster dinding dan perlengkapan interior ruang kantor",
  },
];
