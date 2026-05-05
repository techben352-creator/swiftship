"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Package } from "@/types"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// We import these components now but build them
// in the next files. Create empty placeholder
// files for them so no errors show.
// ─────────────────────────────────────────────

import TrackResult from "@/components/tracking/TrackResult"

// ─────────────────────────────────────────────
// SAMPLE CODES for quick testing
// ─────────────────────────────────────────────

const SAMPLE_CODES = [
  { code: "SWF-84291-KA", label: "In Transit ✈️" },
  { code: "SWF-37164-PM", label: "Out for Delivery 🚚" },
  { code: "SWF-10573-RC", label: "Delivered ✅" },
]

// ─────────────────────────────────────────────
// INNER COMPONENT
// Separated because useSearchParams() requires
// it to be wrapped in <Suspense> (explained below)
// ─────────────────────────────────────────────

function TrackPageInner() {
  const searchParams = useSearchParams()
  const [code, setCode]       = useState("")
  const [loading, setLoading] = useState(false)
  const [pkg, setPkg]         = useState<Package | null>(null)
  const [error, setError]     = useState("")

  // ── Auto-search if code is in URL ──────────
  // When user clicks Track from the hero,
  // we pass ?code=SWF-84291-KA in the URL
  // This effect reads it and searches automatically
  useEffect(() => {
    const urlCode = searchParams.get("code")
    if (urlCode) {
      setCode(urlCode.toUpperCase())
      handleSearch(urlCode.toUpperCase())
    }
  }, [])

  // ── Search function ────────────────────────
  const handleSearch = async (searchCode?: string) => {
    const trackCode = (searchCode || code).trim().toUpperCase()

    if (!trackCode) {
      setError("Please enter a tracking code")
      return
    }

    setLoading(true)
    setError("")
    setPkg(null)

    try {
      // Call our API route we built in File #21
      const res = await fetch(`/api/track/${trackCode}`)
      const json = await res.json()

      if (json.success) {
        setPkg(json.data)
      } else {
        setError(json.error || "Package not found")
      }
    } catch (err) {
      setError("Connection error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="track-page">

      {/* ── Page Header ───────────────────── */}
      <div className="track-header">
        <div className="container">
          <div className="section-tag" style={{
            color: "var(--cyan)",
            background: "var(--cyan-glow)",
            borderColor: "rgba(0,201,255,0.2)",
            marginBottom: 16,
            display: "inline-flex",
          }}>
            Live Tracking
          </div>
          <h1 className="track-title">
            Track Your{" "}
            <span className="text-orange">Package</span>
          </h1>
          <p className="track-sub">
            Enter your SwiftShip tracking code to see
            real-time location and delivery status.
          </p>
        </div>
      </div>

      <div className="container">

        {/* ── Search Bar ────────────────────── */}
        <div className="track-search-box">

          <div className="track-search-row">
            {/* Input */}
            <div className="track-search-input-wrap">
              <span className="track-search-icon">🔍</span>
              <input
                type="text"
                className="input input-mono track-search-input"
                placeholder="Enter tracking code e.g. SWF-84291-KA"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase())
                  setError("")
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch()
                }}
                maxLength={14}
              />
            </div>

            {/* Button */}
            <Button
              variant="primary"
              size="lg"
              onClick={() => handleSearch()}
              loading={loading}
              className="track-search-btn"
            >
              {loading ? "Searching..." : "Track Package"}
            </Button>
          </div>

          {/* Error */}
          {error && (
            <div className="track-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Sample codes */}
          <div className="track-samples">
            <span className="track-samples-label">
              Try a sample code:
            </span>
            <div className="track-samples-list">
              {SAMPLE_CODES.map((s) => (
                <button
                  key={s.code}
                  className="track-sample-btn"
                  onClick={() => {
                    setCode(s.code)
                    setError("")
                    handleSearch(s.code)
                  }}
                >
                  <span className="track-sample-code">{s.code}</span>
                  <span className="track-sample-label">{s.label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* ── Loading State ─────────────────── */}
        {loading && (
          <div className="track-loading">
            <div className="track-loading-spinner" />
            <div className="track-loading-text">
              <div className="track-loading-title">
                Locating your package...
              </div>
              <div className="track-loading-sub">
                Connecting to global tracking network
              </div>
            </div>
          </div>
        )}

        {/* ── Result ────────────────────────── */}
        {pkg && !loading && (
          <TrackResult pkg={pkg} />
        )}

        {/* ── Empty State ───────────────────── */}
        {!pkg && !loading && !error && (
          <div className="track-empty">
            <div className="track-empty-icon">📦</div>
            <h3 className="track-empty-title">
              Enter your tracking code above
            </h3>
            <p className="track-empty-sub">
              Your unique SwiftShip tracking code was sent to you
              via email or SMS when your shipment was booked.
              It starts with <span className="text-mono text-orange">SWF-</span>
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// MAIN EXPORT
// Wrapped in Suspense because useSearchParams()
// needs it in Next.js App Router
// ─────────────────────────────────────────────

export default function TrackPage() {
  return (
    <Suspense fallback={
      <div className="track-loading">
        <div className="track-loading-spinner" />
      </div>
    }>
      <TrackPageInner />
    </Suspense>
  )
}