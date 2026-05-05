"use client"

import { useState } from "react"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

interface AdminLoginProps {
  onSuccess: (name: string) => void
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState("")
  const [showPass, setShowPass] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter your email and password")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      const json = await res.json()

      if (json.success) {
        onSuccess(json.data.name)
      } else {
        setError(json.error || "Login failed")
      }
    } catch {
      setError("Connection error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login-page">

      {/* Background */}
      <div className="admin-login-bg">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow--cyan" />
        <div className="hero-glow hero-glow--orange" />
      </div>

      {/* Card */}
      <div className="admin-login-card">

        {/* Logo */}
        <div className="admin-login-logo">
          Swift<span className="navbar-logo-accent">Ship</span>
        </div>

        {/* Header */}
        <div className="admin-login-header">
          <div className="admin-login-icon">🔐</div>
          <h1 className="admin-login-title">Operations Center</h1>
          <p className="admin-login-sub">
            Authorized personnel only. All access is logged.
          </p>
        </div>

        {/* Form */}
        <div className="admin-login-form">

          {/* Email */}
          <div className="input-wrapper">
            <label className="label">Admin Email</label>
            <input
              type="email"
              className="input"
              placeholder="admin@swiftship.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError("")
              }}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div className="input-wrapper">
            <label className="label">Password</label>
            <div className="admin-pass-wrap">
              <input
                type={showPass ? "text" : "password"}
                className="input"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError("")
                }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="admin-pass-toggle"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="track-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Submit */}
          <Button
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
            onClick={handleLogin}
          >
            {loading ? "Authenticating..." : "Access Dashboard"}
          </Button>

        </div>

        {/* Credentials hint */}
        <div className="admin-login-hint">
          <div className="admin-login-hint-row">
            <span>Email:</span>
            <span className="text-mono text-orange">
              admin@swiftship.com
            </span>
          </div>
          <div className="admin-login-hint-row">
            <span>Password:</span>
            <span className="text-mono text-orange">
              Swift@Admin2026
            </span>
          </div>
        </div>

        {/* Back link */}
        <a href="/" className="admin-login-back">
          ← Back to SwiftShip
        </a>

      </div>
    </div>
  )
}