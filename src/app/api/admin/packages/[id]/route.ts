import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getCurrentAdmin } from "@/lib/auth"

async function requireAdmin() {
  const admin = await getCurrentAdmin()
  if (!admin) return null
  return admin
}

// ─────────────────────────────────────────────
// PATCH /api/admin/packages/[id]
// Updates package location + status
// Adds a new timeline event
// ─────────────────────────────────────────────

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin()
    if (!admin) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { id } = await params
    const body = await request.json()

    // ── Update package + add timeline event ──
    const pkg = await prisma.package.update({
      where: { id },
      data: {
        status:          body.status,
        currentLocation: body.currentLocation,
        currentLat:      parseFloat(body.currentLat),
        currentLng:      parseFloat(body.currentLng),
        // Add new tracking event to history
        history: {
          create: {
            status:      body.status.replace(/_/g, " "),
            location:    body.currentLocation,
            description: body.description ||
              `Package status updated to ${body.status.replace(/_/g, " ")}`,
            lat: parseFloat(body.currentLat),
            lng: parseFloat(body.currentLng),
          },
        },
      },
      include: {
        history: {
          orderBy: { createdAt: "asc" },
        },
      },
    })

    return NextResponse.json({ success: true, data: pkg })

  } catch (error) {
    console.error("Update package error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to update package" },
      { status: 500 }
    )
  }
}

// ─────────────────────────────────────────────
// DELETE /api/admin/packages/[id]
// Permanently deletes a package
// ─────────────────────────────────────────────

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin()
    if (!admin) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { id } = await params

    await prisma.package.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error("Delete package error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to delete package" },
      { status: 500 }
    )
  }
}