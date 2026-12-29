"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/primitives/Container";
import { Heading } from "@/components/primitives/Heading";

export interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
  eyebrow?: string;
}

export function PageHero({
  title,
  description,
  breadcrumbLabel,
  eyebrow,
}: PageHeroProps) {
  return (
    <section className="border-b border-line-subtle bg-surface-subtle py-12 sm:py-16 lg:py-20">
      <Container>
        <motion.nav
          aria-label="Breadcrumb"
          className="mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            <li>
              <Link
                href="/"
                className="font-medium text-ink-secondary transition-colors duration-fast hover:text-brand-600"
              >
                Beranda
              </Link>
            </li>
            <li aria-hidden="true" className="text-line-strong">
              /
            </li>
            <li aria-current="page" className="font-semibold text-brand-700">
              {breadcrumbLabel}
            </li>
          </ol>
        </motion.nav>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {eyebrow && (
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
                {eyebrow}
              </p>
            )}
            <Heading as="h1" size="display">
              {title}
            </Heading>
          </motion.div>

          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="max-w-[60ch] text-base leading-relaxed text-ink-muted sm:text-lg">
              {description}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
