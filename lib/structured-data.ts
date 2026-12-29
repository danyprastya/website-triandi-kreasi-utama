import { company } from "@/data/company";
import { services } from "@/data/services";
import { faqItems } from "@/data/faq";

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: company.name,
    url: company.siteUrl,
    logo: `${company.siteUrl}/logo.png`,
    image: `${company.siteUrl}/konstruksi.png`,
    description: company.shortDescription,
    email: company.email,
    telephone: company.contacts[0].phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.province,
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "City",
      name: company.city,
    },
    contactPoint: company.contacts.map((c) => ({
      "@type": "ContactPoint",
      telephone: c.phoneDisplay,
      contactType: "customer service",
      name: c.name,
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Konstruksi dan Desain",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
        },
      })),
    },
  };
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${company.siteUrl}${item.path}`,
    })),
  };
}

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
