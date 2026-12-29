import type { StaticImageData } from "next/image";
import konstruksiHero from "@/public/konstruksi.png";
import mesjidMain from "@/public/mesjid.jpg";
import mesjidDetail from "@/public/mesjid1.jpg";
import konstruksiBeton from "@/public/konstruksi1.png";
import konstruksiRumah from "@/public/konstruksirumah.png";
import konstruksiRumah1 from "@/public/konstruksirumah1.png";
import rumahJadi from "@/public/rumah.png";
import infrastrukturImg from "@/public/infrastruktur.png";
import galianImg from "@/public/galian.png";
import aspalImg from "@/public/aspal.png";
import interior1Img from "@/public/interior1.png";
import maintenanceImg from "@/public/maintenance.png";
import desainImg from "@/public/desain.png";
import desain1Img from "@/public/desain1.png";

export type ProjectCategory =
  | "Semua"
  | "Konstruksi"
  | "Infrastruktur"
  | "Interior & Desain"
  | "Perawatan";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Semua">;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  featuredOnHome?: boolean;
  lowResSource?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "Semua",
  "Konstruksi",
  "Infrastruktur",
  "Interior & Desain",
  "Perawatan",
];

export const projects: ProjectItem[] = [
  {
    id: "bangunan-masjid-utama",
    title: "Pembangunan Gedung & Fasilitas Ibadah",
    category: "Konstruksi",
    summary:
      "Pekerjaan struktur dan fasad bangunan bertingkat dengan kombinasi bukaan kaca, aksen kayu, dan kanopi baja.",
    image: mesjidMain,
    imageAlt: "Bangunan bertingkat dengan fasad modern dan kanopi baja hasil pekerjaan konstruksi",
    featuredOnHome: true,
  },
  {
    id: "struktur-konstruksi-bertingkat",
    title: "Pekerjaan Struktur Gedung Bertingkat",
    category: "Konstruksi",
    summary:
      "Pelaksanaan struktur bangunan bertingkat menggunakan peralatan kerja terstandar untuk presisi dan keamanan lapangan.",
    image: konstruksiHero,
    imageAlt: "Aktivitas tower crane dan pengerjaan struktur gedung bertingkat",
    featuredOnHome: true,
  },
  {
    id: "infrastruktur-jalur-utilitas",
    title: "Galian & Jalur Utilitas Infrastruktur",
    category: "Infrastruktur",
    summary:
      "Pekerjaan penggalian, pemasangan jalur utilitas, dan perapihan area tepi jalan sesuai spesifikasi teknis.",
    image: infrastrukturImg,
    imageAlt: "Pekerja melakukan pemasangan jalur utilitas pada proyek infrastruktur jalan",
    featuredOnHome: true,
  },
  {
    id: "konstruksi-rumah-tinggal",
    title: "Konstruksi Rumah Tinggal 2 Lantai",
    category: "Konstruksi",
    summary:
      "Pembangunan hunian dua lantai mulai dari tahap struktur utama, dinding, hingga persiapan finishing fasad.",
    image: konstruksiRumah,
    imageAlt: "Tahap pembangunan struktur rumah tinggal dua lantai dengan perancah kerja",
    featuredOnHome: true,
  },
  {
    id: "pengaspalan-jalan",
    title: "Perkerasan & Pengaspalan Jalan",
    category: "Infrastruktur",
    summary:
      "Pekerjaan lapis permukaan aspal untuk akses jalan yang rata, kuat, dan siap digunakan kendaraan operasional.",
    image: aspalImg,
    imageAlt: "Hasil pekerjaan perkerasan dan pengaspalan jalan",
    featuredOnHome: true,
  },
  {
    id: "hunian-selesai",
    title: "Pembangunan Hunian Minimalis",
    category: "Konstruksi",
    summary:
      "Penyelesaian bangunan rumah tinggal dengan tata letak fungsional dan tampilan eksterior yang rapi.",
    image: rumahJadi,
    imageAlt: "Tampak depan rumah tinggal yang telah selesai dibangun",
  },
  {
    id: "pengecoran-beton",
    title: "Pekerjaan Pengecoran & Finishing Beton",
    category: "Konstruksi",
    summary:
      "Proses perataan dan finishing permukaan beton bertulang untuk memastikan kekuatan serta kerataan lantai kerja.",
    image: konstruksiBeton,
    imageAlt: "Pekerja meratakan permukaan beton segar saat tahap pengecoran struktur",
  },
  {
    id: "galian-saluran",
    title: "Pekerjaan Galian & Drainase",
    category: "Infrastruktur",
    summary:
      "Penggalian jalur saluran dan penyiapan pondasi infrastruktur lingkungan secara rapi dan aman.",
    image: galianImg,
    imageAlt: "Area penggalian saluran drainase dan utilitas pada proyek infrastruktur",
  },
  {
    id: "interior-ruangan",
    title: "Penataan Interior Ruangan",
    category: "Interior & Desain",
    summary:
      "Pengerjaan elemen interior ruangan yang mengutamakan kenyamanan visual, pencahayaan, dan pemanfaatan ruang.",
    image: interior1Img,
    imageAlt: "Tampilan desain dan pengerjaan interior ruangan",
  },
  {
    id: "perawatan-bangunan",
    title: "Maintenance & Perbaikan Area Atap/Utilitas",
    category: "Perawatan",
    summary:
      "Perbaikan waterproofing dan perawatan area tandon serta dak bangunan untuk mencegah kebocoran.",
    image: maintenanceImg,
    imageAlt: "Tim teknisi melakukan perbaikan dan perawatan permukaan dak bangunan",
  },
  {
    id: "pembangunan-masjid-tahap",
    title: "Konstruksi Fasad & Kubah Masjid",
    category: "Konstruksi",
    summary:
      "Pengerjaan konstruksi bangunan masjid dengan detail bukaan lengkung dan struktur dinding bertingkat.",
    image: mesjidDetail,
    imageAlt: "Proses pengerjaan konstruksi dinding dan jendela masjid",
  },
  {
    id: "konstruksi-rumah-tahap",
    title: "Pekerjaan Struktur & Atap Hunian",
    category: "Konstruksi",
    summary:
      "Pemasangan rangka dan pengerjaan dinding hunian dengan pengawasan kualitas material.",
    image: konstruksiRumah1,
    imageAlt: "Proses pengerjaan struktur dinding dan rangka bangunan rumah tinggal",
    lowResSource: true,
  },
  {
    id: "konsep-desain-eksterior",
    title: "Perencanaan Konsep Desain Bangunan",
    category: "Interior & Desain",
    summary:
      "Visualisasi rancangan bangunan sebagai acuan bentuk, proporsi, dan material sebelum pelaksanaan lapangan.",
    image: desain1Img,
    imageAlt: "Visualisasi rancangan desain bangunan sebelum tahap pelaksanaan konstruksi",
  },
  {
    id: "desain-perencanaan-rumah",
    title: "Visualisasi Desain & Perencanaan",
    category: "Interior & Desain",
    summary:
      "Konsep desain arsitektur untuk membantu klien memvalidasi tampilan dan tata ruang sejak tahap awal.",
    image: desainImg,
    imageAlt: "Gambar konsep desain arsitektur rumah tinggal",
    lowResSource: true,
  },
];

export const projectVideo = {
  title: "Dokumentasi Aktivitas Konstruksi Lapangan",
  description:
    "Cuplikan dokumentasi pengerjaan lapangan oleh tim Triandi Kreasi Utama. Klik tombol putar untuk memuat video (file beresolusi tinggi, tidak diputar otomatis untuk menghemat kuota).",
  src: "/videos/videokonstruksi.mp4",
  poster: konstruksiHero,
  posterAlt: "Cuplikan video dokumentasi pekerjaan konstruksi Triandi Kreasi Utama",
} as const;
