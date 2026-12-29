export interface WhyUsPillar {
  id: string;
  title: string;
  description: string;
  /** Uses existing asset from public/ or clean K3 icon for safety (since public/safety.svg is a safety pin) */
  iconType: "image" | "k3-shield";
  iconSrc?: string;
}

export const whyUsPillars: WhyUsPillar[] = [
  {
    id: "profesional",
    title: "Profesional",
    description:
      "Kami bekerja dengan standar profesional tinggi, memastikan setiap proyek dikelola oleh tim ahli yang berpengalaman dan berdedikasi.",
    iconType: "image",
    iconSrc: "/jempol.png",
  },
  {
    id: "inovatif",
    title: "Inovatif",
    description:
      "Kami selalu mencari cara baru dan kreatif untuk memberikan solusi konstruksi dan desain yang modern serta efisien.",
    iconType: "image",
    iconSrc: "/lampu.png",
  },
  {
    id: "aman",
    title: "Aman",
    description:
      "Keamanan adalah prioritas utama kami. Setiap proyek dilakukan dengan perhatian khusus pada keselamatan kerja dan kualitas bahan.",
    iconType: "k3-shield",
  },
  {
    id: "berkualitas",
    title: "Berkualitas",
    description:
      "Kami berkomitmen memberikan hasil berkualitas tinggi. Setiap detail diperhatikan untuk memastikan kepuasan klien.",
    iconType: "image",
    iconSrc: "/quality.png",
  },
  {
    id: "efisien",
    title: "Efisien",
    description:
      "Kami memahami pentingnya waktu dan selalu berupaya menyelesaikan proyek tepat waktu tanpa mengorbankan kualitas.",
    iconType: "image",
    iconSrc: "/time.svg",
  },
  {
    id: "terpercaya",
    title: "Terpercaya",
    description:
      "Kepercayaan adalah dasar hubungan kami dengan klien. Kami menjaga integritas dan kejujuran dalam setiap tahapan proyek.",
    iconType: "image",
    iconSrc: "/trust.svg",
  },
];
