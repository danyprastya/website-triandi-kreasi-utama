"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/**
 * Global Framer Motion configuration.
 * Uses smooth architectural easing by default while keeping animations crisp.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="never"
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
