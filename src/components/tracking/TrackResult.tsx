"use client"

import { Package } from "@/types"
import { statusConfig, serviceConfig, getStatusProgress, formatDate } from "@/lib/utils"
import { StatusBadge, ServiceBadge } from "@/components/ui/Badge"
import LiveMap from "@/components/tracking/LiveMap"
import ShipmentTimeline from "@/components/tracking/ShipmentTimeline"

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

interface TrackResultProps {
  pkg: Package
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function TrackResult({ pkg }: TrackResultProps) {
  const progress = getStatusProgress(pkg.status)
  const config = statusConfig[pkg.status]

  return (
    <div className="track-result animate-fade-in">

      {/* ── Top Summary Bar ───────────────── */}
      <div className="track-summary">
        <div className="track-summary-left">
          <div className="track-summary-code">
            {pkg.trackingCode}
          </div>
          <div className="track-summary-name">
            {pkg.productName}
          </div>
          <div className="track-summary-route">
            📦 {pkg.origin} → {pkg.destination}
          </div>
        </div>
        <div className="track-summary-right">
          <StatusBadge status={pkg.status} />
          <ServiceBadge service={pkg.serviceType} />
        </div>
      </div>

      {/* ── Progress Bar ──────────────────── */}
      <div className="track-progress-wrap">
        <div className="track-progress-steps">
          {["Picked Up", "In Transit", "Out for Delivery", "Delivered"].map(
            (step, i) => {
              const stepProgress = [10, 40, 75, 100][i]
              const isActive = progress >= stepProgress
              const isCurrent = (
                (step === "Picked Up" && progress < 40) ||
                (step === "In Transit" && progress >= 40 && progress < 75) ||
                (step === "Out for Delivery" && progress >= 75 && progress < 100) ||
                (step === "Delivered" && progress === 100)
              )
              return (
                <div key={i} className="track-progress-step">
                  <div
                    className={`track-progress-dot ${
                      isActive ? "track-progress-dot--active" : ""
                    } ${isCurrent ? "track-progress-dot--current" : ""}`}
                  />
                  <span
                    className={`track-progress-label ${
                      isActive ? "track-progress-label--active" : ""
                    }`}
                  >
                    {step}
                  </span>
                </div>
              )
            }
          )}
        </div>
        <div className="track-progress-bar">
          <div
            className="track-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* ── Main Grid ─────────────────────── */}
      <div className="track-grid">

        {/* ── LEFT COLUMN ───────────────────── */}
        <div className="track-col-left">

          {/* Package Details Card */}
          <div className="track-card">
            <div className="track-card-header">
              <h3 className="track-card-title">📦 Package Details</h3>
            </div>
            <div className="track-card-body">
              <div className="track-detail-grid">
                {[
                  { label: "Product Name",   value: pkg.productName },
                  { label: "Product Type",   value: pkg.productType },
                  { label: "Weight",         value: pkg.weight },
                  { label: "Dimensions",     value: pkg.dimensions },
                  { label: "Declared Value", value: pkg.declaredValue },
                  { label: "Service Type",   value: serviceConfig[pkg.serviceType].label },
                  { label: "Est. Delivery",  value: formatDate(pkg.estimatedDelivery) },
                  { label: "Date Booked",    value: formatDate(pkg.createdAt) },
                ].map(({ label, value }) => (
                  <div key={label} className="track-detail-item">
                    <span className="track-detail-label">{label}</span>
                    <span className="track-detail-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sender & Recipient Card */}
          <div className="track-card">
            <div className="track-card-header">
              <h3 className="track-card-title">👤 Sender & Recipient</h3>
            </div>
            <div className="track-card-body">
              <div className="track-parties">

                {/* Sender */}
                <div className="track-party">
                  <div className="track-party-tag track-party-tag--sender">
                    Sender
                  </div>
                  <div className="track-party-name">{pkg.senderName}</div>
                  <div className="track-party-detail">{pkg.senderAddress}</div>
                  <div className="track-party-city">
                    {pkg.senderCity}, {pkg.senderCountry}
                  </div>
                </div>

                {/* Arrow */}
                <div className="track-party-arrow">→</div>

                {/* Recipient */}
                <div className="track-party">
                  <div className="track-party-tag track-party-tag--recipient">
                    Recipient
                  </div>
                  <div className="track-party-name">{pkg.recipientName}</div>
                  <div className="track-party-detail">{pkg.recipientAddress}</div>
                  <div className="track-party-city">
                    {pkg.recipientCity}, {pkg.recipientCountry}
                  </div>
                  {pkg.recipientPhone && (
                    <div className="track-party-detail">
                      📞 {pkg.recipientPhone}
                    </div>
                  )}
                  {pkg.recipientEmail && (
                    <div className="track-party-detail">
                      ✉️ {pkg.recipientEmail}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* ── RIGHT COLUMN ──────────────────── */}
        <div className="track-col-right">

          {/* Live Map Card */}
          <div className="track-card">
            <div className="track-card-header">
              <h3 className="track-card-title">🗺️ Live Location</h3>
              <span className="track-live-indicator">
                <span className="track-live-dot" />
                LIVE
              </span>
            </div>
            <div className="track-card-body track-card-body--no-pad">
              <LiveMap
                lat={pkg.currentLat}
                lng={pkg.currentLng}
                location={pkg.currentLocation}
                status={pkg.status}
              />
            </div>
          </div>

          {/* Timeline Card */}
          <div className="track-card">
            <div className="track-card-header">
              <h3 className="track-card-title">🕐 Shipment Timeline</h3>
              <span className="track-events-count">
                {pkg.history.length} events
              </span>
            </div>
            <div className="track-card-body">
              <ShipmentTimeline events={pkg.history} />
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Actions ────────────────── */}
      <div className="track-actions">
        <button
          className="btn-ghost"
          onClick={() => window.print()}
        >
          🖨️ Print Receipt
        </button>
        <button
          className="btn-ghost"
          onClick={() => {
            navigator.clipboard.writeText(pkg.trackingCode)
            alert("Tracking code copied!")
          }}
        >
          📋 Copy Tracking Code
        </button>
        
          <a href={`mailto:support@swiftship.com?subject=Query about ${pkg.trackingCode}`}
          className="btn-outline"
        >
          ✉️ Contact Support
        </a>
      </div>

    </div>
  )
}