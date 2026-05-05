import { statusConfig, serviceConfig } from "@/lib/utils"
import { PackageStatus, ServiceType } from "@/types"
import { cn } from "@/lib/utils"

// ─────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────

interface StatusBadgeProps {
  status: PackageStatus
  showIcon?: boolean  // show the emoji icon? default = true
  size?: "sm" | "md"
}

interface ServiceBadgeProps {
  service: ServiceType
  size?: "sm" | "md"
}

// ─────────────────────────────────────────────
// STATUS BADGE
// Used everywhere to show package status
// e.g. "In Transit", "Delivered", "On Hold"
// ─────────────────────────────────────────────

export function StatusBadge({
  status,
  showIcon = true,
  size = "md",
}: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={cn("status-badge", size === "sm" && "status-badge-sm")}
      style={{
        color: config.color,
        background: config.bg,
        border: `1px solid ${config.border}`,
      }}
    >
      {/* Pulsing dot */}
      <span
        className="status-dot"
        style={{ background: config.color }}
      />

      {/* Icon */}
      {showIcon && (
        <span className="status-icon">{config.icon}</span>
      )}

      {/* Label */}
      {config.label}
    </span>
  )
}

// ─────────────────────────────────────────────
// SERVICE BADGE
// Shows the shipping service type
// e.g. "Express", "Standard", "Economy"
// ─────────────────────────────────────────────

export function ServiceBadge({
  service,
  size = "md",
}: ServiceBadgeProps) {
  const config = serviceConfig[service]

  return (
    <span
      className={cn("service-badge", size === "sm" && "service-badge-sm")}
    >
      <span>{config.icon}</span>
      {config.label}
    </span>
  )
}

// ─────────────────────────────────────────────
// GENERIC BADGE
// For any custom label that doesn't fit the
// above two — used in admin panel etc.
// ─────────────────────────────────────────────

interface BadgeProps {
  children: React.ReactNode
  color?: "orange" | "cyan" | "green" | "red" | "muted"
  size?: "sm" | "md"
}

export function Badge({
  children,
  color = "orange",
  size = "md",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "generic-badge",
        `generic-badge-${color}`,
        size === "sm" && "generic-badge-sm"
      )}
    >
      {children}
    </span>
  )
}