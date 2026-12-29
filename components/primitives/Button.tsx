import React from "react";
import Link from "next/link";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "inverse"
  | "inverse-outline";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-ink-inverse border border-transparent hover:bg-brand-700 hover:text-ink-inverse hover:shadow-sm active:bg-brand-800 shadow-xs",
  secondary:
    "bg-brand-50 text-brand-700 border border-brand-200 hover:bg-brand-100 hover:border-brand-300 hover:text-brand-800 active:bg-brand-200",
  outline:
    "bg-surface-card text-ink-primary border border-line-strong hover:bg-brand-50 hover:border-brand-600 hover:text-brand-700 active:bg-brand-100",
  ghost:
    "bg-transparent text-ink-secondary border border-transparent hover:bg-surface-subtle hover:text-brand-700 active:bg-surface-muted",
  inverse:
    "bg-surface-card text-brand-800 border border-transparent hover:bg-brand-50 hover:text-brand-900 hover:shadow-md active:bg-brand-100 shadow-sm",
  "inverse-outline":
    "bg-brand-800 text-ink-inverse border-2 border-brand-200 hover:bg-surface-card hover:text-brand-800 hover:border-surface-card hover:shadow-md active:bg-brand-50 shadow-xs",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm gap-2",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base gap-2",
  lg: "min-h-[48px] px-6 py-3 text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const focusRingClass =
    variant === "inverse" || variant === "inverse-outline"
      ? "focus-visible:ring-surface-card focus-visible:ring-offset-brand-700"
      : "focus-visible:ring-brand-600 focus-visible:ring-offset-surface-page";

  const baseClass = [
    "inline-flex items-center justify-center rounded-md font-semibold tracking-tight",
    "transition-all duration-base ease-out-expo hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    focusRingClass,
    "disabled:opacity-50 disabled:pointer-events-none",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, external, ...anchorProps } = props;
    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    ) {
      return (
        <a
          href={href}
          className={baseClass}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={baseClass} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { disabled, type = "button", ...buttonProps } = props as ButtonAsButton;

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={baseClass}
      {...buttonProps}
    >
      {isLoading && (
        <span
          aria-hidden="true"
          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
