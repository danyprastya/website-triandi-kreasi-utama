import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo.png";
import { Container } from "@/components/primitives/Container";
import { company } from "@/data/company";
import { services } from "@/data/services";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-ink-inverse">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Address */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-md bg-surface-card px-3 py-2 transition-transform duration-base ease-out-expo hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-200"
            >
              <Image
                src={logo}
                alt={`Logo ${company.name}`}
                width={84}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <h2 className="mt-5 font-display text-xl font-bold text-ink-inverse">
              {company.name}
            </h2>
            <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-inverse-muted sm:text-base">
              {company.shortDescription}
            </p>
          </div>

          {/* Column 2: Services & Navigation */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-brand-200">
                Navigasi
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
                {company.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-0.5 text-ink-inverse-muted transition-all duration-fast hover:translate-x-0.5 hover:text-ink-inverse"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contactus"
                    className="inline-block py-0.5 text-ink-inverse-muted transition-all duration-fast hover:translate-x-0.5 hover:text-ink-inverse"
                  >
                    Hubungi Kami
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-brand-200">
                Layanan
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/jasa#${service.id}`}
                      className="inline-block py-0.5 text-ink-inverse-muted transition-all duration-fast hover:translate-x-0.5 hover:text-ink-inverse"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-brand-200">
              Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-inverse-muted sm:text-base">
              {company.contacts.map((contact) => (
                <li key={contact.whatsappNumber}>
                  <a
                    href={contact.phoneHref}
                    className="inline-block font-medium text-ink-inverse transition-colors hover:text-brand-200 hover:underline underline-offset-4"
                  >
                    {contact.phoneDisplay}
                  </a>
                  <span className="block text-xs text-ink-inverse-muted">
                    {contact.name}
                  </span>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="inline-block break-all text-ink-inverse transition-colors hover:text-brand-200 hover:underline underline-offset-4"
                >
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={company.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-ink-inverse-muted transition-colors hover:text-ink-inverse hover:underline underline-offset-4"
                >
                  {company.address.full}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-brand-800">
        <Container className="flex flex-col gap-2 py-5 text-sm text-ink-inverse-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {company.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            {company.address.city}, {company.address.province}
          </p>
        </Container>
      </div>
    </footer>
  );
}
