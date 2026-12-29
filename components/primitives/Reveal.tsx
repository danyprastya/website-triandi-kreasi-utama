"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export type RevealDirection = "up" | "down" | "left" | "right" | "scale";

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: RevealDirection;
}

function getInitialOffset(direction: RevealDirection) {
  switch (direction) {
    case "up":
      return { opacity: 0, y: 26, x: 0, scale: 1 };
    case "down":
      return { opacity: 0, y: -22, x: 0, scale: 1 };
    case "left":
      return { opacity: 0, x: 26, y: 0, scale: 1 };
    case "right":
      return { opacity: 0, x: -26, y: 0, scale: 1 };
    case "scale":
      return { opacity: 0, y: 20, x: 0, scale: 0.965 };
  }
}

/**
 * Center-anchored Framer Motion scroll reveal.
 *
 * Places an invisible 1px sentinel at the vertical middle of the component
 * (`top: min(50%, 190px)`) and observes it with a `-16%` bottom viewport inset.
 * - Peeking only the top edge of a component will NOT trigger the animation early.
 * - Once the middle of the component enters the comfortable reading zone (~16% above
 *   the bottom of the viewport), it animates smoothly regardless of scroll speed.
 * - A generous top margin (`1200px`) ensures fast wheel flicks never miss the trigger.
 */
export function Reveal({
  children,
  className = "",
  delay = 0.06,
  duration = 0.6,
  direction = "up",
}: RevealProps) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(anchorRef, {
    once: true,
    margin: "1200px 0px -16% 0px",
  });

  const initial = getInitialOffset(direction);

  return (
    <motion.div
      className={`relative ${className}`.trim()}
      initial={initial}
      animate={
        isInView ? { opacity: 1, x: 0, y: 0, scale: 1 } : initial
      }
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <span
        ref={anchorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: "min(50%, 190px)" }}
      />
      {children}
    </motion.div>
  );
}

export interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

/**
 * Layout wrapper for `<StaggerItem>` elements.
 * Each `<StaggerItem>` observes its OWN vertical center so Row 2 / Row 3
 * never fire prematurely when only Row 1 enters the screen.
 */
export function StaggerGroup({
  children,
  className = "",
}: StaggerGroupProps) {
  return <div className={className}>{children}</div>;
}

export interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  /** Position index within the row/grid to stagger items horizontally in the same row */
  index?: number;
  /** Number of columns at desktop so stagger resets cleanly per row (default 3) */
  columns?: number;
}

export function StaggerItem({
  children,
  className = "",
  index = 0,
  columns = 3,
}: StaggerItemProps) {
  const anchorRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(anchorRef, {
    once: true,
    margin: "1200px 0px -16% 0px",
  });

  const colDelay = columns > 1 ? (index % columns) * 0.095 : 0;

  return (
    <motion.div
      className={`relative ${className}`.trim()}
      initial={{ opacity: 0, y: 26, scale: 0.985 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 26, scale: 0.985 }
      }
      transition={{
        duration: 0.6,
        delay: 0.05 + colDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <span
        ref={anchorRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: "min(50%, 180px)" }}
      />
      {children}
    </motion.div>
  );
}
