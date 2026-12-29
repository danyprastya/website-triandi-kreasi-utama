import type { Metadata, Viewport } from "next";
import { Archivo, Public_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/primitives/MotionProvider";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { company } from "@/data/company";
import { getOrganizationJsonLd } from "@/lib/structured-data";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#315BA8",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: `${company.name} | Jasa Konstruksi, Renovasi & Desain Interior Bandung`,
    template: `%s | ${company.name}`,
  },
  description:
    "Triandi Kreasi Utama melayani jasa konstruksi bangunan, desain interior, renovasi rumah, infrastruktur aspal dan beton, maintenance, serta perencanaan di Bandung.",
  keywords: [
    "Triandi Kreasi Utama",
    "jasa konstruksi Bandung",
    "kontraktor bangunan Bandung",
    "jasa renovasi rumah Bandung",
    "desain interior Bandung",
    "kontraktor infrastruktur Bandung",
    "maintenance bangunan Bandung",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: company.siteUrl,
    siteName: company.name,
    title: `${company.name} | Jasa Konstruksi, Renovasi & Desain Interior Bandung`,
    description:
      "Solusi konstruksi bangunan, desain interior, renovasi, infrastruktur, dan perawatan bangunan berbasis di Bandung.",
    images: [
      {
        url: "/konstruksi.png",
        width: 2156,
        height: 1090,
        alt: `${company.name} - Jasa Konstruksi, Renovasi & Desain Interior Bandung`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} | Jasa Konstruksi & Desain Bandung`,
    description:
      "Spesialis konstruksi bangunan, desain interior, renovasi, infrastruktur, dan maintenance di Bandung.",
    images: ["/konstruksi.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="id"
      className={`${archivo.variable} ${publicSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-surface-page font-sans text-ink-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
