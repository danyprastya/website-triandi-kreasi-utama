"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import logo from "@/public/logo.png";
import { Container } from "@/components/primitives/Container";
import { Button } from "@/components/primitives/Button";
import { company } from "@/data/company";

const underlineVariants = {
  enter: (dir: number) => ({
    scaleX: 0,
    transformOrigin: dir >= 0 ? "left center" : "right center",
  }),
  center: (dir: number) => ({
    scaleX: 1,
    transformOrigin: dir >= 0 ? "left center" : "right center",
    transition: {
      duration: 0.34,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
  exit: (dir: number) => ({
    scaleX: 0,
    transformOrigin: dir >= 0 ? "right center" : "left center",
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const activeIndex = company.navigation.findIndex((item) =>
    item.href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(item.href))
  );
  const isContactActive = Boolean(pathname?.startsWith("/contactus"));
  const effectiveIndex = isContactActive ? company.navigation.length : activeIndex;

  const prevIndexRef = useRef<number>(effectiveIndex);
  const directionRef = useRef<number>(1);

  if (prevIndexRef.current !== effectiveIndex) {
    if (prevIndexRef.current !== -1 && effectiveIndex !== -1) {
      directionRef.current = effectiveIndex > prevIndexRef.current ? 1 : -1;
    } else {
      directionRef.current = 1;
    }
    prevIndexRef.current = effectiveIndex;
  }

  const direction = directionRef.current;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <header className="sticky top-0 z-[var(--z-sticky)] border-b border-line-subtle bg-surface-card shadow-xs">
        <Container>
          <div className="flex h-[var(--header-height)] items-center justify-between gap-4">
            <Link
              href="/"
              className="group flex min-h-[44px] items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              <Image
                src={logo}
                alt={`Logo ${company.name}`}
                width={92}
                height={52}
                priority
                className="h-11 w-auto object-contain transition-transform duration-base ease-out-expo group-hover:scale-[1.03]"
              />
              <span className="hidden font-display text-base font-bold tracking-tight text-brand-800 transition-colors duration-fast group-hover:text-brand-600 sm:inline-block lg:text-lg">
                {company.name}
              </span>
            </Link>

            <nav
              aria-label="Navigasi utama"
              className="hidden md:flex md:items-center md:gap-5 lg:gap-7"
            >
              {company.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : Boolean(pathname?.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center px-1 py-2 text-sm transition-colors duration-base lg:text-base ${
                      isActive
                        ? "font-bold text-brand-700"
                        : "font-semibold text-ink-secondary hover:text-brand-700"
                    }`}
                  >
                    <span className="relative py-1">
                      {item.label}

                      {/* Active page marker: direction-aware line drawn smoothly left->right or right->left */}
                      <AnimatePresence initial={false} custom={direction}>
                        {isActive && (
                          <motion.span
                            key="active-underline"
                            aria-hidden="true"
                            custom={direction}
                            variants={underlineVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="pointer-events-none absolute -bottom-0.5 left-0 right-0 h-[2.5px] rounded-full bg-brand-600"
                          />
                        )}
                      </AnimatePresence>
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="hidden md:flex md:items-center">
              <Button
                href="/contactus"
                size="md"
                variant={isContactActive ? "secondary" : "primary"}
                aria-current={isContactActive ? "page" : undefined}
                className={
                  isContactActive ? "ring-2 ring-brand-600 ring-offset-1" : ""
                }
              >
                Hubungi Kami
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-default bg-surface-card text-ink-primary transition-all duration-fast hover:border-brand-400 hover:bg-surface-subtle active:scale-95 md:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[var(--z-drawer-backdrop)] bg-slate-950/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.22 } }}
              exit={{ opacity: 0, transition: { duration: 0.16 } }}
            />

            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi mobile"
              className="fixed inset-y-0 right-0 z-[var(--z-drawer)] flex w-[min(85vw,320px)] flex-col bg-surface-card shadow-lg md:hidden"
              initial={{ x: "100%" }}
              animate={{
                x: 0,
                transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                x: "100%",
                transition: { duration: 0.18, ease: "easeIn" },
              }}
            >
              <div className="flex h-[var(--header-height)] items-center justify-between border-b border-line-subtle px-5">
                <span className="font-display text-base font-bold text-brand-800">
                  {company.name}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav
                aria-label="Navigasi mobile"
                className="flex flex-1 flex-col gap-1.5 p-4"
              >
                {company.navigation.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : Boolean(pathname?.startsWith(item.href));
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.26,
                        delay: 0.05 + idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        className={`relative flex min-h-[48px] items-center rounded-md px-4 text-base transition-colors duration-fast ${
                          isActive
                            ? "font-bold text-brand-700"
                            : "font-semibold text-ink-primary hover:bg-surface-subtle"
                        }`}
                      >
                        <span className="relative py-1">
                          {item.label}
                          {isActive && (
                            <motion.span
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: 0.32,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              style={{ transformOrigin: "left center" }}
                              aria-hidden="true"
                              className="absolute -bottom-0.5 left-0 right-0 h-[2.5px] rounded-full bg-brand-600"
                            />
                          )}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="border-t border-line-subtle p-4">
                <Button
                  href="/contactus"
                  fullWidth
                  size="lg"
                  onClick={() => setMenuOpen(false)}
                >
                  Hubungi Kami
                </Button>
                <p className="mt-3 text-center text-xs text-ink-muted">
                  {company.address.full}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
