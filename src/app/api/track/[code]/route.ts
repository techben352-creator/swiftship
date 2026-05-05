import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// ─────────────────────────────────────────────
// GET /api/track/[code]
//
// This is an API route. When the frontend calls
// /api/track/SWF-84291-KA, this function runs
// on the server, queries the database, and
// returns the package data as JSON.
// ─────────────────────────────────────────────

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    // Get the tracking code from the URL
    const { code } = await params
    const trackingCode = code.toUpperCase().trim()

    if (!trackingCode) {
      return NextResponse.json(
        { success: false, error: "Tracking code is required" },
        { status: 400 }
      )
    }

    // ── Query database ───────────────────────
    const pkg = await prisma.package.findUnique({
      where: { trackingCode },
      include: {
        // Also fetch all timeline events
        // sorted oldest first
        history: {
          orderBy: { createdAt: "asc" },
        },
      },
    })

    // ── Not found ────────────────────────────
    if (!pkg) {
      return NextResponse.json(
        {
          success: false,
          error: "No shipment found with this tracking code. Please check and try again.",
        },
        { status: 404 }
      )
    }

    // ── Success ──────────────────────────────
    return NextResponse.json({
      success: true,
      data: pkg,
    })

  } catch (error) {
    console.error("Track API error:", error)
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }
}