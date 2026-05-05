import { PackageStatus, ServiceType } from "@/types"

function agentDebugLog(
  hypothesisId: string,
  location: string,
  message: string,
  data: Record<string, unknown>
): void {
  // #region agent log
  fetch("http://127.0.0.1:7275/ingest/e2bca949-cf6a-4594-99d3-a06eacfcdcfd", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "1d0526",
    },
    body: JSON.stringify({
      sessionId: "1d0526",
      runId: "initial",
      hypothesisId,
      location,
      message,
      data,
      timestamp: Date.now(),
    }),
  }).catch(() => {})
  // #endregion
}

// ─────────────────────────────────────────────
// TRACKING CODE GENERATOR
// Generates codes like "SWF-84291-KA"
// ─────────────────────────────────────────────

export function generateTrackingCode(): string {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const numbers = Math.floor(10000 + Math.random() * 89999) // 5 digit number
  const letter1 = letters[Math.floor(Math.random() * 26)]
  const letter2 = letters[Math.floor(Math.random() * 26)]
  const trackingCode = `SWF-${numbers}-${letter1}${letter2}`
  // #region agent log
  agentDebugLog("H5", "src/lib/utils.ts:39", "Generated tracking code", {
    numbers,
    letter1,
    letter2,
    trackingCode,
  })
  // #endregion
  return trackingCode
}

// ─────────────────────────────────────────────
// STATUS DISPLAY CONFIG
// Maps database status (IN_TRANSIT) to
// human readable labels, colors, and icons
// ─────────────────────────────────────────────

export const statusConfig: Record<
  PackageStatus,
  { label: string; color: string; bg: string; border: string; icon: string }
> = {
  PENDING: {
    label: "Pending",
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.1)",
    border: "rgba(245, 158, 11, 0.3)",
    icon: "🕐",
  },
  IN_TRANSIT: {
    label: "In Transit",
    color: "#38BDF8",
    bg: "rgba(56, 189, 248, 0.1)",
    border: "rgba(56, 189, 248, 0.3)",
    icon: "✈️",
  },
  OUT_FOR_DELIVERY: {
    label: "Out for Delivery",
    color: "#A78BFA",
    bg: "rgba(167, 139, 250, 0.1)",
    border: "rgba(167, 139, 250, 0.3)",
    icon: "🚚",
  },
  DELIVERED: {
    label: "Delivered",
    color: "#34D399",
    bg: "rgba(52, 211, 153, 0.1)",
    border: "rgba(52, 211, 153, 0.3)",
    icon: "✅",
  },
  ON_HOLD: {
    label: "On Hold",
    color: "#F87171",
    bg: "rgba(248, 113, 113, 0.1)",
    border: "rgba(248, 113, 113, 0.3)",
    icon: "⏸️",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "#6B7280",
    bg: "rgba(107, 114, 128, 0.1)",
    border: "rgba(107, 114, 128, 0.3)",
    icon: "❌",
  },
}

// ─────────────────────────────────────────────
// SERVICE TYPE DISPLAY CONFIG
// Maps database service type to display info
// ─────────────────────────────────────────────

export const serviceConfig: Record<
  ServiceType,
  { label: string; duration: string; icon: string }
> = {
  EXPRESS: {
    label: "Express",
    duration: "1–2 business days",
    icon: "⚡",
  },
  STANDARD: {
    label: "Standard",
    duration: "3–7 business days",
    icon: "📦",
  },
  ECONOMY: {
    label: "Economy",
    duration: "7–14 business days",
    icon: "🐢",
  },
  OVERNIGHT: {
    label: "Overnight",
    duration: "Next business day",
    icon: "🌙",
  },
  FREIGHT: {
    label: "Freight",
    duration: "14–30 business days",
    icon: "🚢",
  },
}

// ─────────────────────────────────────────────
// PROGRESS PERCENTAGE
// Converts status to a progress bar percentage
// ─────────────────────────────────────────────

export function getStatusProgress(status: PackageStatus): number {
  const progressMap: Record<PackageStatus, number> = {
    PENDING: 10,
    IN_TRANSIT: 40,
    OUT_FOR_DELIVERY: 75,
    DELIVERED: 100,
    ON_HOLD: 25,
    CANCELLED: 0,
  }
  const progress = progressMap[status]
  // #region agent log
  agentDebugLog("H1", "src/lib/utils.ts:147", "Computed status progress", {
    status,
    progress,
    hasStatus: Object.prototype.hasOwnProperty.call(progressMap, status),
  })
  // #endregion
  return progress
}

// ─────────────────────────────────────────────
// FORMAT DATE
// Turns "2026-05-03" into "May 3, 2026"
// ─────────────────────────────────────────────

export function formatDate(date: Date | string): string {
  const parsedDate = new Date(date)
  // #region agent log
  agentDebugLog("H2", "src/lib/utils.ts:162", "Formatting date input", {
    inputType: typeof date,
    inputValue: String(date),
    isValid: !Number.isNaN(parsedDate.getTime()),
    isoValue: Number.isNaN(parsedDate.getTime()) ? null : parsedDate.toISOString(),
  })
  // #endregion
  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// ─────────────────────────────────────────────
// FORMAT DATE TIME
// Turns a date into "May 3, 2026 at 2:30 PM"
// ─────────────────────────────────────────────

export function formatDateTime(date: Date | string): string {
  const parsedDate = new Date(date)
  // #region agent log
  agentDebugLog("H3", "src/lib/utils.ts:181", "Formatting date-time input", {
    inputType: typeof date,
    inputValue: String(date),
    isValid: !Number.isNaN(parsedDate.getTime()),
    isoValue: Number.isNaN(parsedDate.getTime()) ? null : parsedDate.toISOString(),
  })
  // #endregion
  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

// ─────────────────────────────────────────────
// CLASS NAME HELPER
// Joins CSS class names together cleanly
// Filters out any false/undefined values
// ─────────────────────────────────────────────

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  const result = classes.filter(Boolean).join(" ")
  // #region agent log
  agentDebugLog("H4", "src/lib/utils.ts:205", "Merged class names", {
    receivedCount: classes.length,
    resultLength: result.length,
    containsBoolean: classes.some((value) => typeof value === "boolean"),
  })
  // #endregion
  return result
}

// ─────────────────────────────────────────────
// QUICK COORDINATES REFERENCE
// Used in admin panel location picker
// ─────────────────────────────────────────────

export const CITY_COORDINATES: Record<
  string,
  { lat: number; lng: number; country: string }
> = {
  "New York": { lat: 40.7128, lng: -74.006, country: "USA" },
  London: { lat: 51.5074, lng: -0.1278, country: "UK" },
  Dubai: { lat: 25.2048, lng: 55.2708, country: "UAE" },
  Tokyo: { lat: 35.6762, lng: 139.6503, country: "Japan" },
  Paris: { lat: 48.8566, lng: 2.3522, country: "France" },
  Singapore: { lat: 1.3521, lng: 103.8198, country: "Singapore" },
  Sydney: { lat: -33.8688, lng: 151.2093, country: "Australia" },
  Lagos: { lat: 6.5244, lng: 3.3792, country: "Nigeria" },
  Frankfurt: { lat: 50.1109, lng: 8.6821, country: "Germany" },
  Amsterdam: { lat: 52.3676, lng: 4.9041, country: "Netherlands" },
  "Hong Kong": { lat: 22.3193, lng: 114.1694, country: "China" },
  Miami: { lat: 25.7617, lng: -80.1918, country: "USA" },
  Toronto: { lat: 43.6532, lng: -79.3832, country: "Canada" },
  "Mexico City": { lat: 19.4326, lng: -99.1332, country: "Mexico" },
  "São Paulo": { lat: -23.5505, lng: -46.6333, country: "Brazil" },
  Johannesburg: { lat: -26.2041, lng: 28.0473, country: "South Africa" },
  Cairo: { lat: 30.0444, lng: 31.2357, country: "Egypt" },
  Mumbai: { lat: 19.076, lng: 72.8777, country: "India" },
  Seoul: { lat: 37.5665, lng: 126.978, country: "South Korea" },
  Milan: { lat: 45.4654, lng: 9.1859, country: "Italy" },
}
