"use client"

import { useState } from "react"
import { Package, PackageStatus } from "@/types"
import { CITY_COORDINATES, statusConfig } from "@/lib/utils"
import { StatusBadge } from "@/components/ui/Badge"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

interface UpdateLocationModalProps {
  pkg: Package
  onClose: () => void
  onSuccess: (updated: Package) => void
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function UpdateLocationModal({
  pkg,
  onClose,
  onSuccess,
}: UpdateLocationModalProps) {
  const [status, setStatus]     = useState<PackageStatus>(pkg.status)
  const [location, setLocation] = useState(pkg.currentLocation)
  const [lat, setLat]           = useState(pkg.currentLat.toString())
  const [lng, setLng]           = useState(pkg.currentLng.toString())
  const [description, setDescription] = useState("")
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState("")

  // ── Quick city fill ────────────────────────
  const fillCity = (city: string) => {
    const coords = CITY_COORDINATES[city]
    if (!coords) return
    setLocation(city + ", " + coords.country)
    setLat(coords.lat.toString())
    setLng(coords.lng.toString())
  }

  // ── Submit ─────────────────────────────────
  const handleSubmit = async () => {
    if (!location || !lat || !lng) {
      setError("Location, latitude and longitude are required")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch(`/api/admin/packages/${pkg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          currentLocation: location,
          currentLat: lat,
          currentLng: lng,
          description,
        }),
      })

      const json = await res.json()

      if (json.success) {
        onSuccess(json.data)
      } else {
        setError(json.error || "Update failed")
      }
    } catch {
      setError("Connection error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >

        {/* ── Header ────────────────────────── */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Update Live Location</h2>
            <p className="modal-sub">
              Changes are reflected immediately on the tracking page
            </p>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* ── Package Info Strip ────────────── */}
        <div className="modal-pkg-strip">
          <div className="modal-pkg-code">{pkg.trackingCode}</div>
          <div className="modal-pkg-name">{pkg.productName}</div>
          <div className="modal-pkg-route">
            {pkg.origin} → {pkg.destination}
          </div>
          <StatusBadge status={pkg.status} size="sm" />
        </div>

        {/* ── Body ──────────────────────────── */}
        <div className="modal-body">

          {/* Current location info */}
          <div className="modal-current-loc">
            <span className="modal-current-label">
              Current location:
            </span>
            <span className="modal-current-value">
              📍 {pkg.currentLocation}
            </span>
            <span className="modal-current-coords">
              ({pkg.currentLat.toFixed(4)}°, {pkg.currentLng.toFixed(4)}°)
            </span>
          </div>

          {/* Quick city buttons */}
          <div>
            <label className="label">Quick Select City</label>
            <div className="modal-city-grid">
              {Object.keys(CITY_COORDINATES).map((city) => (
                <button
                  key={city}
                  className={`modal-city-btn ${
                    location.startsWith(city)
                      ? "modal-city-btn--active"
                      : ""
                  }`}
                  onClick={() => fillCity(city)}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Location name */}
          <div>
            <label className="label">New Location Name *</label>
            <input
              className="input"
              placeholder="e.g. Frankfurt, Germany"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Lat / Lng */}
          <div className="modal-coords-row">
            <div>
              <label className="label">Latitude *</label>
              <input
                className="input input-mono"
                placeholder="50.1109"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Longitude *</label>
              <input
                className="input input-mono"
                placeholder="8.6821"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="label">Update Status</label>
            <div className="modal-status-grid">
              {(Object.keys(statusConfig) as PackageStatus[]).map(
                (s) => (
                  <button
                    key={s}
                    className={`modal-status-btn ${
                      status === s ? "modal-status-btn--active" : ""
                    }`}
                    style={
                      status === s
                        ? {
                            borderColor: statusConfig[s].color,
                            color: statusConfig[s].color,
                            background: statusConfig[s].bg,
                          }
                        : {}
                    }
                    onClick={() => setStatus(s)}
                  >
                    {statusConfig[s].icon} {statusConfig[s].label}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="label">
              Update Note{" "}
              <span style={{ color: "var(--dimmed)", fontWeight: 400 }}>
                (optional)
              </span>
            </label>
            <input
              className="input"
              placeholder="e.g. Cleared customs at Frankfurt airport"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

        </div>

        {/* Error */}
        {error && (
          <div className="track-error" style={{ margin: "0 28px" }}>
            <span>⚠️</span><span>{error}</span>
          </div>
        )}

        {/* ── Footer ────────────────────────── */}
        <div className="modal-footer">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            loading={loading}
            onClick={handleSubmit}
          >
            📍 Update Live Location
          </Button>
        </div>

      </div>
    </div>
  )
}