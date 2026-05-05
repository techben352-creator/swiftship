import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getCurrentAdmin } from "@/lib/auth"
import { generateTrackingCode } from "@/lib/utils"

// ─────────────────────────────────────────────
// HELPER — check if admin is logged in
// Used at the top of every protected route
// ─────────────────────────────────────────────

async function requireAdmin() {
  const admin = await getCurrentAdmin()
  if (!admin) return null
  return admin
}

// ─────────────────────────────────────────────
// GET /api/admin/packages
// Returns all packages with history
// ─────────────────────────────────────────────

export async function GET() {
  try {
    const admin = await requireAdmin()
    if (!admin) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      )
    }

    const packages = await prisma.package.findMany({
      include: {
        history: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ success: true, data: packages })

  } catch (error) {
    console.error("Get packages error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch packages" },
      { status: 500 }
    )
  }
}

// ─────────────────────────────────────────────
// POST /api/admin/packages
// Creates a new package
// ─────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdmin()
    if (!admin) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      )
    }

    const body = await request.json()

    // Generate unique tracking code
    const trackingCode = generateTrackingCode()

    const pkg = await prisma.package.create({
      data: {
        trackingCode,
        status:         body.status || "PENDING",
        productName:    body.productName,
        productType:    body.productType,
        weight:         body.weight,
        dimensions:     body.dimensions,
        declaredValue:  body.declaredValue,
        senderName:     body.senderName,
        senderAddress:  body.senderAddress,
        senderCity:     body.senderCity,
        senderCountry:  body.senderCountry,
        recipientName:  body.recipientName,
        recipientAddress: body.recipientAddress,
        recipientCity:  body.recipientCity,
        recipientCountry: body.recipientCountry,
        recipientPhone: body.recipientPhone || null,
        recipientEmail: body.recipientEmail || null,
        origin:         body.origin,
        destination:    body.destination,
        serviceType:    body.serviceType || "STANDARD",
        currentLocation: body.currentLocation,
        currentLat:     parseFloat(body.currentLat),
        currentLng:     parseFloat(body.currentLng),
        estimatedDelivery: body.estimatedDelivery,
        // Create the first timeline event automatically
        history: {
          create: {
            status:      "Package Registered",
            location:    body.currentLocation,
            description: "Package has been registered in the SwiftShip system.",
            lat:         parseFloat(body.currentLat),
            lng:         parseFloat(body.currentLng),
          },
        },
      },
      include: { history: true },
    })

    return NextResponse.json(
      { success: true, data: pkg },
      { status: 201 }
    )

  } catch (error) {
    console.error("Create package error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to create package" },
      { status: 500 }
    )
  }
}