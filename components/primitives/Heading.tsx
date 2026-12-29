import React from "react";

export type HeadingTag = "h1" | "h2" | "h3" | "h4";
export type HeadingSize = "display" | "xl" | "lg" | "md" | "sm";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  size?: HeadingSize;
  inverse?: boolean;
}

const sizeClasses: Record<HeadingSize, string> = {
  display: "text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.12] tracking-tight",
  xl: "text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.18] tracking-tight",
  lg: "text-xl sm:text-2xl font-bold leading-[1.25] tracking-tight",
  md: "text-lg sm:text-xl font-semibold leading-[1.3]",
  sm: "text-base sm:text-lg font-semibold leading-[1.35]",
};

export function Heading({
  as = "h2",
  size = "xl",
  inverse = false,
  className = "",
  children,
  ...props
}: HeadingProps) {
  const Tag = as;
  const colorClass = inverse ? "text-ink-inverse" : "text-ink-primary";

  return (
    <Tag
      className={`font-display ${sizeClasses[size]} ${colorClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
