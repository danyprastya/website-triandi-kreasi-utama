export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Konsultasi Kebutuhan",
    description:
      "Sampaikan jenis pekerjaan, lokasi di Bandung dan sekitarnya, serta target hasil yang diinginkan melalui WhatsApp atau email.",
  },
  {
    number: "02",
    title: "Survei & Perencanaan",
    description:
      "Tim kami meninjau kondisi lokasi dan menyusun konsep desain serta rencana pelaksanaan yang jelas dan terukur.",
  },
  {
    number: "03",
    title: "Pelaksanaan Terawasi",
    description:
      "Pengerjaan dilakukan oleh tim lapangan berpengalaman dengan perhatian khusus pada mutu material, ketepatan waktu, dan keselamatan kerja.",
  },
  {
    number: "04",
    title: "Serah Terima & Perawatan",
    description:
      "Pemeriksaan detail hasil akhir sebelum serah terima, didukung layanan maintenance apabila bangunan memerlukan perawatan lanjutan.",
  },
];
