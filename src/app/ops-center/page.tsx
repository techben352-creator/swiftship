"use client"

import { useState, useEffect } from "react"
import { Package } from "@/types"
import AdminLogin from "@/components/admin/AdminLogin"
import AdminDashboard from "@/components/admin/AdminDashboard"

// ─────────────────────────────────────────────
// This is the hidden admin page
// URL: /ops-center
// No link to it anywhere on the public site
// ─────────────────────────────────────────────

export default function OpsCenterPage() {
  const [isAuthed, setIsAuthed]     = useState(false)
  const [adminName, setAdminName]   = useState("")
  const [checking, setChecking]     = useState(true)

  // ── Check if already logged in ────────────
  // When admin revisits the page, we check
  // if their cookie is still valid
  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/admin/packages")
      if (res.ok) {
        setIsAuthed(true)
      }
    } catch {
      // not logged in
    } finally {
      setChecking(false)
    }
  }

  const handleLoginSuccess = (name: string) => {
    setIsAuthed(true)
    setAdminName(name)
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setIsAuthed(false)
    setAdminName("")
  }

  // ── Loading state ──────────────────────────
  if (checking) {
    return (
      <div className="ops-checking">
        <div className="track-loading-spinner" />
      </div>
    )
  }

  // ── Not logged in → show login ─────────────
  if (!isAuthed) {
    return <AdminLogin onSuccess={handleLoginSuccess} />
  }

  // ── Logged in → show dashboard ─────────────
  return (
    <AdminDashboard
      adminName={adminName}
      onLogout={handleLogout}
    />
  )
}