// ─────────────────────────────────────────────
// ENUMS
// These match exactly what we defined in schema.prisma
// An enum is just a fixed list of allowed values
// ─────────────────────────────────────────────

export type PackageStatus =
  | "PENDING"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "ON_HOLD"
  | "CANCELLED"

export type ServiceType =
  | "EXPRESS"
  | "STANDARD"
  | "ECONOMY"
  | "OVERNIGHT"
  | "FREIGHT"

// ─────────────────────────────────────────────
// TRACKING EVENT
// One entry in the shipment timeline
// ─────────────────────────────────────────────

export type TrackingEvent = {
  id: string
  packageId: string
  status: string
  location: string
  description: string
  lat: number
  lng: number
  createdAt: Date | string
}

// ─────────────────────────────────────────────
// PACKAGE
// The full shape of a shipment
// ─────────────────────────────────────────────

export type Package = {
  id: string
  trackingCode: string
  status: PackageStatus

  // Product
  productName: string
  productType: string
  weight: string
  dimensions: string
  declaredValue: string

  // Sender
  senderName: string
  senderAddress: string
  senderCity: string
  senderCountry: string

  // Recipient
  recipientName: string
  recipientAddress: string
  recipientCity: string
  recipientCountry: string
  recipientPhone: string | null
  recipientEmail: string | null

  // Route
  origin: string
  destination: string
  serviceType: ServiceType

  // Live location
  currentLocation: string
  currentLat: number
  currentLng: number

  // Dates
  estimatedDelivery: string
  createdAt: Date | string
  updatedAt: Date | string

  // Related timeline events
  history: TrackingEvent[]
}

// ─────────────────────────────────────────────
// ADMIN
// ─────────────────────────────────────────────

export type Admin = {
  id: string
  email: string
  name: string
}

// ─────────────────────────────────────────────
// API RESPONSES
// What our API routes send back to the frontend
// ─────────────────────────────────────────────

export type ApiResponse<T> = {
  success: boolean
  data?: T
  error?: string
}

// ─────────────────────────────────────────────
// FORM TYPES
// Used when admin creates a new package
// ─────────────────────────────────────────────

export type CreatePackageForm = {
  productName: string
  productType: string
  weight: string
  dimensions: string
  declaredValue: string
  senderName: string
  senderAddress: string
  senderCity: string
  senderCountry: string
  recipientName: string
  recipientAddress: string
  recipientCity: string
  recipientCountry: string
  recipientPhone: string
  recipientEmail: string
  origin: string
  destination: string
  serviceType: ServiceType
  currentLocation: string
  currentLat: number
  currentLng: number
  estimatedDelivery: string
  status: PackageStatus
}

export type UpdateLocationForm = {
  status: PackageStatus
  currentLocation: string
  currentLat: number
  currentLng: number
  description: string
}
