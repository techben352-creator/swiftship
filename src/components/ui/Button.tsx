import { ButtonHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

// ─────────────────────────────────────────────
// TYPES
// We define what "props" this button accepts
// Props = the settings you pass into a component
// ─────────────────────────────────────────────

type ButtonVariant = "primary" | "outline" | "ghost" | "danger"
type ButtonSize = "sm" | "md" | "lg"

// We extend ButtonHTMLAttributes so our button
// automatically accepts all normal HTML button
// attributes like onClick, disabled, type, etc.

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant   // which style? default = primary
  size?: ButtonSize         // how big? default = md
  loading?: boolean         // show spinner?
  fullWidth?: boolean       // stretch to full width?
  children: React.ReactNode // the text/content inside the button
}

// ─────────────────────────────────────────────
// STYLE MAPS
// Each variant and size maps to CSS classes
// ─────────────────────────────────────────────

const variantStyles: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
  ghost:   "btn-ghost",
  danger:  "btn-danger",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  children,
  className,
  disabled,
  ...rest  // everything else (onClick, type, etc.)
}: ButtonProps) {
  return (
    <button
      className={cn(
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && "btn-full",
        (disabled || loading) && "btn-disabled",
        className
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {/* Show spinner when loading */}
      {loading && (
        <span className="btn-spinner" aria-hidden="true" />
      )}

      {children}
    </button>
  )
}