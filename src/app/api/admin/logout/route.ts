import { NextResponse } from "next/server"
import { clearAuthCookie } from "@/lib/auth"

// ─────────────────────────────────────────────
// POST /api/admin/logout
// Clears the auth cookie — logs admin out
// ─────────────────────────────────────────────

export async function POST() {
  try {
    await clearAuthCookie()
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Logout failed" },
      { status: 500 }
    )
  }
}