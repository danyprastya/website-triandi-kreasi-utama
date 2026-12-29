import React from "react";

export type CardVariant = "elevated" | "bordered" | "subtle" | "dark";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
}

const variantClasses: Record<CardVariant, string> = {
  elevated: "bg-surface-card border border-line-subtle shadow-sm",
  bordered: "bg-surface-card border border-line-default",
  subtle: "bg-surface-subtle border border-line-subtle",
  dark: "bg-brand-800 text-ink-inverse border border-brand-700",
};

const paddingClasses: Record<NonNullable<CardProps["padding"]>, string> = {
  none: "",
  sm: "p-4 sm:p-5",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({
  variant = "bordered",
  padding = "md",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-lg ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
