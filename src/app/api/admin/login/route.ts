import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import {
  verifyPassword,
  createToken,
  setAuthCookie,
} from "@/lib/auth"

// ─────────────────────────────────────────────
// POST /api/admin/login
//
// Receives email + password from the login form
// Checks against the database
// If correct → creates JWT token → sets cookie
// If wrong   → returns error
// ─────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    // ── Read the request body ────────────────
    const body = await request.json()
    const { email, password } = body

    // ── Basic validation ─────────────────────
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      )
    }

    // ── Find admin in database ───────────────
    const admin = await prisma.admin.findUnique({
      where: { email: email.toLowerCase().trim() },
    })

    if (!admin) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password" },
        { status: 401 }
      )
    }

    // ── Verify password ──────────────────────
    const isValid = await verifyPassword(password, admin.password)

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: "Invalid email or password" },
        { status: 401 }
      )
    }

    // ── Create JWT token ─────────────────────
    const token = createToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
    })

    // ── Set cookie ───────────────────────────
    await setAuthCookie(token)

    // ── Return success ───────────────────────
    return NextResponse.json({
      success: true,
      data: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
      },
    })

  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json(
      { success: false, error: "Something went wrong" },
      { status: 500 }
    )
  }
}