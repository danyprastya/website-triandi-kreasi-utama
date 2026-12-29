export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "area-layanan",
    question: "Di area mana saja Triandi Kreasi Utama melayani proyek?",
    answer:
      "Kantor kami berlokasi di Jl. Leuwi Anyar VII No. G-5, Bandung. Kami melayani proyek di Bandung dan sekitarnya. Untuk proyek di luar area Bandung, silakan hubungi tim kami untuk diskusi kesiapan teknis dan jadwal.",
  },
  {
    id: "desain-dan-bangun",
    question: "Apakah bisa menangani desain perencanaan sekaligus pelaksanaan konstruksi?",
    answer:
      "Ya. Layanan kami mencakup Desain & Perencanaan, Konstruksi Bangunan, Desain Interior, Renovasi, Infrastruktur, Maintenance, hingga Perdagangan Umum sehingga proses dari konsep hingga bangunan jadi dapat berjalan terpadu.",
  },
  {
    id: "cara-konsultasi",
    question: "Bagaimana cara memulai konsultasi atau meminta estimasi pekerjaan?",
    answer:
      "Anda dapat mengisi formulir konsultasi singkat di halaman ini atau menghubungi langsung tim kami melalui WhatsApp (+62 818-632-877 / +62 813-1274-2229) maupun email ke triandi.irone@yahoo.co.id dengan menyebutkan jenis layanan dan lokasi proyek.",
  },
  {
    id: "renovasi-maintenance",
    question: "Apakah Triandi Kreasi Utama menerima pekerjaan renovasi atau perawatan bangunan lama?",
    answer:
      "Ya. Selain pembangunan baru, kami melayani renovasi rumah tinggal maupun fasilitas umum serta layanan maintenance untuk perbaikan fungsi dan estetika bangunan.",
  },
];
