"use client"

import { useState } from "react"
import { ServiceType } from "@/types"
import { serviceConfig } from "@/lib/utils"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// RATE CONFIG
// Price per kg per service type
// ─────────────────────────────────────────────

const RATES: Record<ServiceType, number> = {
  EXPRESS:   18.5,
  OVERNIGHT: 24.0,
  STANDARD:  8.2,
  ECONOMY:   4.1,
  FREIGHT:   2.8,
}

// Base handling fee
const BASE_FEE = 12

// ─────────────────────────────────────────────
// POPULAR ROUTES
// Quick-fill buttons for common routes
// ─────────────────────────────────────────────

const POPULAR_ROUTES = [
  { from: "New York, USA",   to: "London, UK" },
  { from: "Lagos, Nigeria",  to: "Dubai, UAE" },
  { from: "Shanghai, China", to: "Los Angeles, USA" },
  { from: "Mumbai, India",   to: "Frankfurt, Germany" },
]

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function QuoteCalculator() {
  const [from, setFrom]       = useState("")
  const [to, setTo]           = useState("")
  const [weight, setWeight]   = useState("")
  const [service, setService] = useState<ServiceType>("STANDARD")
  const [calculated, setCalculated] = useState(false)

  // ── Calculate price ────────────────────────
  const w = parseFloat(weight)
  const isValid = from.trim() && to.trim() && w > 0

  const price     = isValid ? (w * RATES[service] + BASE_FEE).toFixed(2) : null
  const duration  = isValid ? serviceConfig[service].duration : null

  const handleCalculate = () => {
    if (isValid) setCalculated(true)
  }

  const handleRouteClick = (route: { from: string; to: string }) => {
    setFrom(route.from)
    setTo(route.to)
    setCalculated(false)
  }

  return (
    <section className="section quote-section" id="quote">
      <div className="container">

        {/* ── Section Header ────────────────── */}
        <div className="section-header">
          <div className="section-tag" style={{
            color: "var(--cyan)",
            background: "var(--cyan-glow)",
            borderColor: "rgba(0,201,255,0.2)"
          }}>
            Instant Quote
          </div>
          <h2 className="section-title">
            Calculate Your{" "}
            <span className="text-orange">Shipping Cost</span>
          </h2>
          <p className="section-sub">
            Get an instant estimate for your shipment.
            No hidden fees. No surprises.
          </p>
        </div>

        {/* ── Calculator Card ───────────────── */}
        <div className="quote-card">

          {/* Popular Routes */}
          <div className="quote-routes">
            <span className="quote-routes-label">Popular routes:</span>
            <div className="quote-routes-list">
              {POPULAR_ROUTES.map((route, i) => (
                <button
                  key={i}
                  className="quote-route-btn"
                  onClick={() => handleRouteClick(route)}
                >
                  {route.from} → {route.to}
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="quote-form">

            {/* From */}
            <div className="input-wrapper">
              <label className="label">From (City, Country)</label>
              <input
                className="input"
                placeholder="e.g. New York, USA"
                value={from}
                onChange={(e) => {
                  setFrom(e.target.value)
                  setCalculated(false)
                }}
              />
            </div>

            {/* Swap arrow */}
            <div className="quote-swap">
              <div className="quote-swap-arrow">⇄</div>
            </div>

            {/* To */}
            <div className="input-wrapper">
              <label className="label">To (City, Country)</label>
              <input
                className="input"
                placeholder="e.g. London, UK"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value)
                  setCalculated(false)
                }}
              />
            </div>

            {/* Weight */}
            <div className="input-wrapper">
              <label className="label">Weight (kg)</label>
              <input
                className="input"
                type="number"
                placeholder="e.g. 2.5"
                min="0.1"
                step="0.1"
                value={weight}
                onChange={(e) => {
                  setWeight(e.target.value)
                  setCalculated(false)
                }}
              />
            </div>

            {/* Calculate Button */}
            <div className="quote-calc-btn">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleCalculate}
                disabled={!isValid}
              >
                Calculate →
              </Button>
            </div>

          </div>

          {/* Service Type Selector */}
          <div className="quote-services">
            <div className="label" style={{ marginBottom: 12 }}>
              Select Service Type
            </div>
            <div className="quote-services-grid">
              {(Object.keys(RATES) as ServiceType[]).map((type) => {
                const config = serviceConfig[type]
                const estimatedPrice = w > 0
                  ? (w * RATES[type] + BASE_FEE).toFixed(2)
                  : null

                return (
                  <button
                    key={type}
                    className={`quote-service-option ${
                      service === type ? "quote-service-option--active" : ""
                    }`}
                    onClick={() => {
                      setService(type)
                      setCalculated(false)
                    }}
                  >
                    <span className="quote-service-icon">{config.icon}</span>
                    <span className="quote-service-name">{config.label}</span>
                    <span className="quote-service-duration">
                      {config.duration}
                    </span>
                    {estimatedPrice && (
                      <span className="quote-service-price">
                        ${estimatedPrice}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* ── Result ────────────────────────── */}
          {calculated && price && (
            <div className="quote-result">
              <div className="quote-result-left">
                <div className="quote-result-label">
                  Estimated Cost · {serviceConfig[service].label}
                </div>
                <div className="quote-result-price">${price}</div>
                <div className="quote-result-meta">
                  <span>🕐 {duration}</span>
                  <span>·</span>
                  <span>📍 {from} → {to}</span>
                  <span>·</span>
                  <span>⚖️ {weight}kg</span>
                </div>
                <div className="quote-result-note">
                  * Final price may vary based on dimensions and destination surcharges.
                  Tracking included in all services.
                </div>
              </div>
              <div className="quote-result-right">
                <Button variant="primary" size="lg">
                  Book This Shipment
                </Button>
                <Button variant="ghost" size="md">
                  Save Quote
                </Button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  )
}