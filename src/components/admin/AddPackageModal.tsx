"use client"

import { useState } from "react"
import { Package, PackageStatus, ServiceType } from "@/types"
import { CITY_COORDINATES } from "@/lib/utils"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

interface AddPackageModalProps {
  onClose: () => void
  onSuccess: (pkg: Package) => void
}

// ─────────────────────────────────────────────
// FORM INITIAL STATE
// ─────────────────────────────────────────────

const INITIAL_FORM = {
  productName:      "",
  productType:      "Electronics",
  weight:           "",
  dimensions:       "",
  declaredValue:    "",
  senderName:       "",
  senderAddress:    "",
  senderCity:       "",
  senderCountry:    "",
  recipientName:    "",
  recipientAddress: "",
  recipientCity:    "",
  recipientCountry: "",
  recipientPhone:   "",
  recipientEmail:   "",
  origin:           "",
  destination:      "",
  serviceType:      "STANDARD" as ServiceType,
  status:           "PENDING" as PackageStatus,
  currentLocation:  "",
  currentLat:       "",
  currentLng:       "",
  estimatedDelivery: "",
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function AddPackageModal({
  onClose,
  onSuccess,
}: AddPackageModalProps) {
  const [form, setForm]     = useState(INITIAL_FORM)
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState("")
  const [step, setStep]     = useState<1 | 2 | 3>(1)

  // ── Update single form field ───────────────
  const setF = (key: keyof typeof INITIAL_FORM, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  // ── Quick city fill ────────────────────────
  const fillCity = (city: string) => {
    const coords = CITY_COORDINATES[city]
    if (!coords) return
    setF("currentLocation", city)
    setF("currentLat", coords.lat.toString())
    setF("currentLng", coords.lng.toString())
  }

  // ── Submit ─────────────────────────────────
  const handleSubmit = async () => {
    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/admin/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      const json = await res.json()

      if (json.success) {
        onSuccess(json.data)
      } else {
        setError(json.error || "Failed to create package")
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
        className="modal-box modal-box--lg"
        onClick={(e) => e.stopPropagation()}
      >

        {/* ── Modal Header ──────────────────── */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Register New Package</h2>
            <p className="modal-sub">
              Fill in all details to create a new shipment
            </p>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* ── Step Indicator ────────────────── */}
        <div className="modal-steps">
          {[
            { n: 1, label: "Product" },
            { n: 2, label: "Parties" },
            { n: 3, label: "Location" },
          ].map((s) => (
            <button
              key={s.n}
              className={`modal-step ${
                step === s.n ? "modal-step--active" : ""
              } ${step > s.n ? "modal-step--done" : ""}`}
              onClick={() => setStep(s.n as 1 | 2 | 3)}
            >
              <span className="modal-step-num">
                {step > s.n ? "✓" : s.n}
              </span>
              <span className="modal-step-label">{s.label}</span>
            </button>
          ))}
        </div>

        {/* ── Modal Body ────────────────────── */}
        <div className="modal-body">

          {/* ── STEP 1 — Product Info ──────── */}
          {step === 1 && (
            <div className="modal-form-grid">
              <div className="modal-form-section-title">
                Product Information
              </div>

              <div className="modal-field-full">
                <label className="label">Product Name *</label>
                <input
                  className="input"
                  placeholder="e.g. Apple MacBook Pro M4"
                  value={form.productName}
                  onChange={(e) => setF("productName", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Product Type *</label>
                <select
                  className="input select"
                  value={form.productType}
                  onChange={(e) => setF("productType", e.target.value)}
                >
                  {[
                    "Electronics", "Clothing & Accessories", "Documents",
                    "Furniture", "Food & Beverages", "Pharmaceuticals",
                    "Automotive Parts", "Machinery", "Jewelry", "Other",
                  ].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Declared Value *</label>
                <input
                  className="input"
                  placeholder="e.g. $2,499"
                  value={form.declaredValue}
                  onChange={(e) => setF("declaredValue", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Weight *</label>
                <input
                  className="input"
                  placeholder="e.g. 2.1 kg"
                  value={form.weight}
                  onChange={(e) => setF("weight", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Dimensions</label>
                <input
                  className="input"
                  placeholder="e.g. 36 × 25 × 2 cm"
                  value={form.dimensions}
                  onChange={(e) => setF("dimensions", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Service Type *</label>
                <select
                  className="input select"
                  value={form.serviceType}
                  onChange={(e) =>
                    setF("serviceType", e.target.value)
                  }
                >
                  {(["EXPRESS","STANDARD","ECONOMY",
                    "OVERNIGHT","FREIGHT"] as ServiceType[]).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Initial Status</label>
                <select
                  className="input select"
                  value={form.status}
                  onChange={(e) => setF("status", e.target.value)}
                >
                  {(["PENDING","IN_TRANSIT","OUT_FOR_DELIVERY",
                    "DELIVERED","ON_HOLD"] as PackageStatus[]).map((s) => (
                    <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Estimated Delivery *</label>
                <input
                  type="date"
                  className="input"
                  value={form.estimatedDelivery}
                  onChange={(e) =>
                    setF("estimatedDelivery", e.target.value)
                  }
                />
              </div>

            </div>
          )}

          {/* ── STEP 2 — Sender & Recipient ─── */}
          {step === 2 && (
            <div className="modal-form-grid">

              {/* Sender */}
              <div className="modal-form-section-title modal-field-full">
                📤 Sender Details
              </div>

              <div className="modal-field-full">
                <label className="label">Sender / Company Name *</label>
                <input
                  className="input"
                  placeholder="e.g. TechWorld Inc."
                  value={form.senderName}
                  onChange={(e) => setF("senderName", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Sender Address</label>
                <input
                  className="input"
                  placeholder="Street address"
                  value={form.senderAddress}
                  onChange={(e) =>
                    setF("senderAddress", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Sender City *</label>
                <input
                  className="input"
                  placeholder="e.g. New York"
                  value={form.senderCity}
                  onChange={(e) => setF("senderCity", e.target.value)}
                />
              </div>

              <div>
                <label className="label">Sender Country *</label>
                <input
                  className="input"
                  placeholder="e.g. USA"
                  value={form.senderCountry}
                  onChange={(e) =>
                    setF("senderCountry", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Origin Hub *</label>
                <input
                  className="input"
                  placeholder="e.g. New York, USA"
                  value={form.origin}
                  onChange={(e) => setF("origin", e.target.value)}
                />
              </div>

              {/* Recipient */}
              <div className="modal-form-section-title modal-field-full">
                📥 Recipient Details
              </div>

              <div className="modal-field-full">
                <label className="label">Recipient Full Name *</label>
                <input
                  className="input"
                  placeholder="e.g. James Okafor"
                  value={form.recipientName}
                  onChange={(e) =>
                    setF("recipientName", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Recipient Address</label>
                <input
                  className="input"
                  placeholder="Street address"
                  value={form.recipientAddress}
                  onChange={(e) =>
                    setF("recipientAddress", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Recipient City *</label>
                <input
                  className="input"
                  placeholder="e.g. London"
                  value={form.recipientCity}
                  onChange={(e) =>
                    setF("recipientCity", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Recipient Country *</label>
                <input
                  className="input"
                  placeholder="e.g. UK"
                  value={form.recipientCountry}
                  onChange={(e) =>
                    setF("recipientCountry", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Destination *</label>
                <input
                  className="input"
                  placeholder="e.g. London, UK"
                  value={form.destination}
                  onChange={(e) =>
                    setF("destination", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Recipient Phone</label>
                <input
                  className="input"
                  placeholder="+44 7911 123456"
                  value={form.recipientPhone}
                  onChange={(e) =>
                    setF("recipientPhone", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Recipient Email</label>
                <input
                  className="input"
                  placeholder="recipient@email.com"
                  value={form.recipientEmail}
                  onChange={(e) =>
                    setF("recipientEmail", e.target.value)
                  }
                />
              </div>

            </div>
          )}

          {/* ── STEP 3 — Location ─────────── */}
          {step === 3 && (
            <div className="modal-form-grid">
              <div className="modal-form-section-title modal-field-full">
                📍 Initial Package Location
              </div>

              {/* Quick city buttons */}
              <div className="modal-field-full">
                <label className="label">Quick Fill — Select City</label>
                <div className="modal-city-grid">
                  {Object.keys(CITY_COORDINATES).map((city) => (
                    <button
                      key={city}
                      className={`modal-city-btn ${
                        form.currentLocation === city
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

              <div className="modal-field-full">
                <label className="label">Location Name *</label>
                <input
                  className="input"
                  placeholder="e.g. New York, USA"
                  value={form.currentLocation}
                  onChange={(e) =>
                    setF("currentLocation", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Latitude *</label>
                <input
                  className="input input-mono"
                  placeholder="40.7128"
                  value={form.currentLat}
                  onChange={(e) =>
                    setF("currentLat", e.target.value)
                  }
                />
              </div>

              <div>
                <label className="label">Longitude *</label>
                <input
                  className="input input-mono"
                  placeholder="-74.0060"
                  value={form.currentLng}
                  onChange={(e) =>
                    setF("currentLng", e.target.value)
                  }
                />
              </div>

            </div>
          )}

        </div>

        {/* ── Error ─────────────────────────── */}
        {error && (
          <div className="track-error" style={{ margin: "0 28px" }}>
            <span>⚠️</span><span>{error}</span>
          </div>
        )}

        {/* ── Modal Footer ──────────────────── */}
        <div className="modal-footer">
          <Button
            variant="ghost"
            onClick={step === 1 ? onClose : () =>
              setStep((s) => (s - 1) as 1 | 2 | 3)
            }
          >
            {step === 1 ? "Cancel" : "← Back"}
          </Button>

          <div style={{ display: "flex", gap: 10 }}>
            {step < 3 ? (
              <Button
                variant="primary"
                onClick={() =>
                  setStep((s) => (s + 1) as 1 | 2 | 3)
                }
              >
                Next →
              </Button>
            ) : (
              <Button
                variant="primary"
                loading={loading}
                onClick={handleSubmit}
              >
                ✓ Register Package
              </Button>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}