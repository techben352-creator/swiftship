import { InputHTMLAttributes, TextareaHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

// ─────────────────────────────────────────────
// INPUT TYPES
// ─────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string           // label shown above the input
  error?: string           // red error message below input
  hint?: string            // grey helper text below input
  icon?: React.ReactNode   // icon on the left side
  mono?: boolean           // use monospace font (for tracking codes)
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
  rows?: number
}

interface SelectProps {
  label?: string
  error?: string
  hint?: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
  className?: string
}

// ─────────────────────────────────────────────
// INPUT COMPONENT
// A text input with optional label, icon, error
// ─────────────────────────────────────────────

export function Input({
  label,
  error,
  hint,
  icon,
  mono = false,
  className,
  id,
  ...rest
}: InputProps) {
  // Generate an id from the label if none provided
  // This connects the <label> to the <input> for accessibility
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-")

  return (
    <div className="input-wrapper">
      {/* Label */}
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}

      {/* Input + icon container */}
      <div className="input-container">
        {/* Left icon */}
        {icon && (
          <span className="input-icon">
            {icon}
          </span>
        )}

        <input
          id={inputId}
          className={cn(
            "input",
            mono && "input-mono",
            !!icon && "input-with-icon",
            error && "input-error",
            className
          )}
          {...rest}
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="input-error-msg">
          ⚠️ {error}
        </p>
      )}

      {/* Hint text */}
      {hint && !error && (
        <p className="input-hint">
          {hint}
        </p>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// TEXTAREA COMPONENT
// Multi-line text input
// ─────────────────────────────────────────────

export function Textarea({
  label,
  error,
  hint,
  rows = 4,
  className,
  id,
  ...rest
}: TextareaProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-")

  return (
    <div className="input-wrapper">
      {label && (
        <label htmlFor={inputId} className="label">
          {label}
        </label>
      )}

      <textarea
        id={inputId}
        rows={rows}
        className={cn(
          "input",
          "textarea",
          error && "input-error",
          className
        )}
        {...rest}
      />

      {error && <p className="input-error-msg">⚠️ {error}</p>}
      {hint && !error && <p className="input-hint">{hint}</p>}
    </div>
  )
}

// ─────────────────────────────────────────────
// SELECT COMPONENT
// Dropdown selector
// ─────────────────────────────────────────────

export function Select({
  label,
  error,
  hint,
  value,
  onChange,
  options,
  placeholder,
  className,
}: SelectProps) {
  return (
    <div className="input-wrapper">
      {label && (
        <label className="label">
          {label}
        </label>
      )}

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "input",
          "select",
          error && "input-error",
          className
        )}
      >
        {/* Optional placeholder option */}
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {/* Render all options */}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <p className="input-error-msg">⚠️ {error}</p>}
      {hint && !error && <p className="input-hint">{hint}</p>}
    </div>
  )
}