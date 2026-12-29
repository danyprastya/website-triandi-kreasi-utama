import React from "react";

const fieldBaseClass =
  "w-full min-h-[44px] rounded-md border bg-surface-card px-3.5 py-2.5 text-base text-ink-primary placeholder:text-ink-muted/70 transition-colors duration-fast ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60";

interface FieldWrapperProps {
  id: string;
  label: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: React.ReactNode;
}

function FieldWrapper({
  id,
  label,
  required,
  helperText,
  error,
  children,
}: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-ink-primary"
      >
        {label}
        {required && (
          <span className="ml-1 text-feedback-error-text" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-sm font-medium text-feedback-error-text"
        >
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-helper`} className="text-sm text-ink-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
}

export function Input({
  id,
  label,
  required,
  helperText,
  error,
  className = "",
  ...props
}: InputProps) {
  const describedBy = error
    ? `${id}-error`
    : helperText
    ? `${id}-helper`
    : undefined;

  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${fieldBaseClass} ${
          error ? "border-feedback-error-text" : "border-line-strong"
        } ${className}`.trim()}
        {...props}
      />
    </FieldWrapper>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  options: SelectOption[];
  helperText?: string;
  error?: string;
}

export function Select({
  id,
  label,
  options,
  required,
  helperText,
  error,
  className = "",
  ...props
}: SelectProps) {
  const describedBy = error
    ? `${id}-error`
    : helperText
    ? `${id}-helper`
    : undefined;

  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${fieldBaseClass} ${
          error ? "border-feedback-error-text" : "border-line-strong"
        } ${className}`.trim()}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  helperText?: string;
  error?: string;
}

export function Textarea({
  id,
  label,
  required,
  helperText,
  error,
  rows = 4,
  className = "",
  ...props
}: TextareaProps) {
  const describedBy = error
    ? `${id}-error`
    : helperText
    ? `${id}-helper`
    : undefined;

  return (
    <FieldWrapper
      id={id}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
    >
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`${fieldBaseClass} min-h-[112px] resize-y ${
          error ? "border-feedback-error-text" : "border-line-strong"
        } ${className}`.trim()}
        {...props}
      />
    </FieldWrapper>
  );
}
