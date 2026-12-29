"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/primitives/Button";
import { Heading } from "@/components/primitives/Heading";
import { Reveal } from "@/components/primitives/Reveal";
import { projectVideo } from "@/data/projects";

/**
 * Click-to-play video card so the 92.7 MB original video file is NEVER
 * auto-downloaded on page load, protecting mobile performance and Core Web Vitals.
 */
export function VideoShowcaseCard() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Reveal direction="scale" delay={0.12}>
      <div className="group overflow-hidden rounded-xl border border-line-subtle bg-surface-card shadow-sm transition-all duration-base hover:border-brand-300 hover:shadow-md">
        <div className="grid lg:grid-cols-12">
          <div className="relative aspect-video overflow-hidden bg-brand-900 lg:col-span-7">
            {isLoaded ? (
              <video
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              >
                <source src={projectVideo.src} type="video/mp4" />
                Browser Anda tidak mendukung pemutaran video HTML5.
              </video>
            ) : (
              <>
                <Image
                  src={projectVideo.poster}
                  alt={projectVideo.posterAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-slate-950/55"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <button
                    type="button"
                    onClick={() => setIsLoaded(true)}
                    aria-label="Putar video dokumentasi konstruksi"
                    className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-surface-card text-brand-700 shadow-lg transition-all duration-base ease-out-expo hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-card focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900"
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="ml-1"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                  <span className="mt-3 rounded-sm bg-brand-900 px-3 py-1 text-xs font-semibold text-ink-inverse shadow-xs">
                    Klik untuk memuat video proyek
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
              Dokumentasi Video
            </p>
            <Heading as="h3" size="lg" className="mt-2">
              {projectVideo.title}
            </Heading>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {projectVideo.description}
            </p>
            {!isLoaded && (
              <div className="mt-5">
                <Button variant="secondary" onClick={() => setIsLoaded(true)}>
                  Putar Video Dokumentasi
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
