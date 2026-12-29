import React from "react";
import Image from "next/image";
import { Button } from "@/components/primitives/Button";
import { Heading } from "@/components/primitives/Heading";
import { buildWhatsAppUrl } from "@/data/company";
import type { ServiceItem } from "@/data/services";

export interface ServiceCardProps {
  service: ServiceItem;
  variant?: "compact" | "detailed";
  featured?: boolean;
}

export function ServiceCard({
  service,
  variant = "compact",
  featured = false,
}: ServiceCardProps) {
  const waHref = buildWhatsAppUrl(
    `Halo Triandi Kreasi Utama, saya ingin berkonsultasi mengenai layanan ${service.title}.`
  );

  return (
    <article
      id={service.id}
      className={`group flex h-full flex-col overflow-hidden rounded-lg border border-line-subtle bg-surface-card transition-all duration-base ease-out-expo hover:-translate-y-1 hover:border-brand-300 hover:shadow-md ${
        featured && variant === "compact" ? "lg:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-surface-muted ${
          featured && variant === "compact"
            ? "aspect-[16/10] w-full lg:aspect-auto lg:w-5/12"
            : "aspect-[16/10] w-full"
        }`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 40vw"
              : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.04]"
        />
      </div>

      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
          featured && variant === "compact" ? "lg:w-7/12 lg:p-7" : ""
        }`}
      >
        <div>
          <Heading
            as="h3"
            size="md"
            className="text-ink-primary transition-colors duration-fast group-hover:text-brand-700"
          >
            {service.title}
          </Heading>
          <p className="mt-2.5 max-w-[60ch] text-base leading-relaxed text-ink-muted">
            {service.summary}
          </p>

          {variant === "detailed" && service.scopes.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-line-subtle pt-4 text-sm text-ink-secondary">
              {service.scopes.map((scope) => (
                <li key={scope} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600 transition-transform duration-fast group-hover:scale-125"
                  />
                  <span>{scope}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {variant === "detailed" && (
          <div className="mt-6 pt-2">
            <Button href={waHref} external variant="secondary" size="sm">
              Konsultasi {service.shortTitle}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}
