import React from "react";

export type BadgeVariant = "brand" | "neutral" | "inverse";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  brand: "bg-brand-50 text-brand-700 border border-brand-200",
  neutral: "bg-surface-subtle text-ink-secondary border border-line-subtle",
  inverse: "bg-brand-900 text-ink-inverse border border-brand-700 shadow-xs",
};

export function Badge({
  variant = "brand",
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm px-2.5 py-1 text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
