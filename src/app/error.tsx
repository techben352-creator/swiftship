"use client"

// ─────────────────────────────────────────────
// "use client" is REQUIRED on error.tsx
// Next.js needs it to catch errors on the
// client side and show this fallback UI
// ─────────────────────────────────────────────

import { useEffect } from "react"
import Button from "@/components/ui/Button"

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void  // function to retry the failed page
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log error to console in development
    console.error("Page error:", error)
  }, [error])

  return (
    <div className="notfound-page">

      {/* Background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow--orange" />
      </div>

      {/* Content */}
      <div className="notfound-content">

        {/* Icon */}
        <div className="notfound-icon">⚠️</div>

        {/* Text */}
        <h1 className="notfound-title">
          Something Went Wrong
        </h1>
        <p className="notfound-sub">
          An unexpected error occurred. Our team has been
          notified. Please try again or return home.
        </p>

        {/* Error detail in dev mode */}
        {process.env.NODE_ENV === "development" && (
          <div className="error-detail">
            <code>{error.message}</code>
          </div>
        )}

        {/* Actions */}
        <div className="notfound-actions">
          <Button variant="primary" size="lg" onClick={reset}>
            🔄 Try Again
          </Button>
          <a href="/">
            <Button variant="outline" size="lg">
              ← Back to Home
            </Button>
          </a>
        </div>

      </div>
    </div>
  )
}