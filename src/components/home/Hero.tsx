"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// SAMPLE TRACKING CODES
// So visitors can test tracking immediately
// ─────────────────────────────────────────────

const SAMPLE_CODES = ["SWF-84291-KA", "SWF-37164-PM", "SWF-10573-RC"]

// ─────────────────────────────────────────────
// FLOATING IMAGE CARDS
// Real photos that float around the hero
// These give the site life and credibility
// ─────────────────────────────────────────────

const FLOATING_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80",
    alt: "Cargo plane in flight",
    className: "hero-float-img hero-float-img--plane",
    label: "Air Freight",
    icon: "✈️",
  },
  {
    src: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=400&q=80",
    alt: "Cargo ship at sea",
    className: "hero-float-img hero-float-img--ship",
    label: "Ocean Freight",
    icon: "🚢",
  },
  {
    src: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&q=80",
    alt: "Warehouse workers",
    className: "hero-float-img hero-float-img--workers",
    label: "Expert Team",
    icon: "👷",
  },
  {
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
    alt: "Package delivery",
    className: "hero-float-img hero-float-img--delivery",
    label: "Fast Delivery",
    icon: "📦",
  },
]

// ─────────────────────────────────────────────
// LIVE STATS TICKER
// ─────────────────────────────────────────────

const STATS = [
  { value: "2.4M+", label: "Packages Shipped" },
  { value: "180+",  label: "Countries" },
  { value: "99.7%", label: "On-Time Rate" },
  { value: "24/7",  label: "Live Support" },
]

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function Hero() {
  const router = useRouter()
  const [trackingCode, setTrackingCode] = useState("")
  const [error, setError] = useState("")

  const handleTrack = () => {
    const code = trackingCode.trim().toUpperCase()
    if (!code) {
      setError("Please enter a tracking code")
      return
    }
    // Navigate to track page with the code as a URL param
    router.push(`/track?code=${code}`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleTrack()
  }

  return (
    <section className="hero">

      {/* ── Background layers ─────────────── */}
      <div className="hero-bg">
        {/* Grid pattern */}
        <div className="hero-grid" />

        {/* Glow orbs */}
        <div className="hero-glow hero-glow--cyan" />
        <div className="hero-glow hero-glow--orange" />

        {/* World map subtle overlay */}
        <div className="hero-map-overlay" />
      </div>

      {/* ── Main Content ──────────────────── */}
      <div className="hero-content container">

        {/* Left — Text + CTA ──────────────── */}
        <div className="hero-left animate-children">

          {/* Tag line */}
          <div className="hero-tag">
            <span className="hero-tag-dot" />
            Global Logistics Network · 180+ Countries · Real-Time Tracking
          </div>

          {/* Headline */}
          <h1 className="hero-headline">
            Ship Anything,{" "}
            <span className="hero-headline-orange">Anywhere</span>
            <br />
            <span className="hero-headline-cyan">On Time.</span>
          </h1>

          {/* Subheadline */}
          <p className="hero-sub">
            SwiftShip delivers with precision across air, sea and ground.
            Track every shipment in real-time — from pickup to doorstep,
            anywhere on earth.
          </p>

          {/* ── Tracking Input ────────────── */}
          <div className="hero-track-box">
            <div className="hero-track-label">
              🔍 Track your shipment
            </div>

            <div className="hero-track-row">
              <input
                type="text"
                className="input input-mono hero-track-input"
                placeholder="Enter tracking code e.g. SWF-84291-KA"
                value={trackingCode}
                onChange={(e) => {
                  setTrackingCode(e.target.value.toUpperCase())
                  setError("")
                }}
                onKeyDown={handleKeyDown}
                maxLength={14}
              />
              <Button
                variant="primary"
                size="lg"
                onClick={handleTrack}
                className="hero-track-btn"
              >
                Track
              </Button>
            </div>

            {error && (
              <p className="hero-track-error">⚠️ {error}</p>
            )}

            {/* Sample codes */}
            <div className="hero-samples">
              <span className="hero-samples-label">Try a sample:</span>
              {SAMPLE_CODES.map((code) => (
                <button
                  key={code}
                  className="hero-sample-btn"
                  onClick={() => {
                    setTrackingCode(code)
                    setError("")
                  }}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hero-ctas">
            <Link href="/track">
              <Button variant="primary" size="lg">
                📦 Ship a Package
              </Button>
            </Link>
            <Link href="/#services">
              <Button variant="ghost" size="lg">
                View Services →
              </Button>
            </Link>
          </div>

        </div>

        {/* Right — Floating Images ──────────── */}
        <div className="hero-right">

          {/* Central globe/map visual */}
          <div className="hero-globe">
            <div className="hero-globe-ring hero-globe-ring--1" />
            <div className="hero-globe-ring hero-globe-ring--2" />
            <div className="hero-globe-ring hero-globe-ring--3" />
            <div className="hero-globe-center">
              <span className="hero-globe-icon">🌍</span>
              <span className="hero-globe-label">Live Network</span>
            </div>

            {/* Route dots */}
            <div className="hero-route-dot hero-route-dot--1" />
            <div className="hero-route-dot hero-route-dot--2" />
            <div className="hero-route-dot hero-route-dot--3" />
            <div className="hero-route-dot hero-route-dot--4" />
          </div>

          {/* Floating image cards */}
          {FLOATING_IMAGES.map((img) => (
            <div key={img.alt} className={img.className}>
              <img
                src={img.src}
                alt={img.alt}
                className="hero-float-photo"
              />
              <div className="hero-float-label">
                <span>{img.icon}</span>
                {img.label}
              </div>
            </div>
          ))}

          {/* Live shipment counter card */}
          <div className="hero-live-card">
            <div className="hero-live-dot" />
            <div className="hero-live-text">
              <span className="hero-live-number">1,284</span>
              <span className="hero-live-sub">packages in transit right now</span>
            </div>
          </div>

        </div>
      </div>

      {/* ── Stats Bar ─────────────────────── */}
      <div className="hero-stats">
        <div className="container">
          <div className="hero-stats-grid">
            {STATS.map((stat, i) => (
              <div key={i} className="hero-stat">
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}