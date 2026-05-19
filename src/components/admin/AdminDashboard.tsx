"use client"

import { useState, useEffect } from "react"
import { Package, PackageStatus } from "@/types"
import { statusConfig, formatDate } from "@/lib/utils"
import { StatusBadge } from "@/components/ui/Badge"
import Button from "@/components/ui/Button"
import AddPackageModal from "@/components/admin/AddPackageModal"
import UpdateLocationModal from "@/components/admin/UpdateLocationModal"

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

interface AdminDashboardProps {
  adminName: string
  onLogout: () => void
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function AdminDashboard({
  adminName,
  onLogout,
}: AdminDashboardProps) {
  const [packages, setPackages]       = useState<Package[]>([])
  const [loading, setLoading]         = useState(true)
  const [searchQ, setSearchQ]         = useState("")
  const [filterStatus, setFilterStatus] = useState<PackageStatus | "ALL">("ALL")
  const [showAddModal, setShowAddModal] = useState(false)
  const [editPkg, setEditPkg]         = useState<Package | null>(null)
  const [deletingId, setDeletingId]   = useState<string | null>(null)
  const [activeTab, setActiveTab]     = useState<"packages" | "stats">("packages")

  // ── Fetch all packages ─────────────────────
  useEffect(() => {
    fetchPackages()
  }, [])

  const fetchPackages = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/packages")
      const json = await res.json()
      if (json.success) setPackages(json.data)
    } catch (err) {
      console.error("Failed to fetch packages:", err)
    } finally {
      setLoading(false)
    }
  }

  // ── Delete package ─────────────────────────
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this package?")) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/admin/packages/${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        setPackages((prev) => prev.filter((p) => p.id !== id))
      }
    } catch (err) {
      console.error("Delete failed:", err)
    } finally {
      setDeletingId(null)
    }
  }

  // ── After add or update → refresh list ────
  const handlePackageAdded = (pkg: Package) => {
    setPackages((prev) => [pkg, ...prev])
    setShowAddModal(false)
  }

  const handlePackageUpdated = (updated: Package) => {
    setPackages((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    )
    setEditPkg(null)
  }

  // ── Filter packages ────────────────────────
  const filtered = packages.filter((p) => {
    const matchesSearch =
      p.trackingCode.toLowerCase().includes(searchQ.toLowerCase()) ||
      p.productName.toLowerCase().includes(searchQ.toLowerCase()) ||
      p.recipientName.toLowerCase().includes(searchQ.toLowerCase()) ||
      p.recipientCity.toLowerCase().includes(searchQ.toLowerCase())

    const matchesStatus =
      filterStatus === "ALL" || p.status === filterStatus

    return matchesSearch && matchesStatus
  })

  // ── Stats ──────────────────────────────────
  const stats = {
    total:           packages.length,
    pending:         packages.filter((p) => p.status === "PENDING").length,
    inTransit:       packages.filter((p) => p.status === "IN_TRANSIT").length,
    outForDelivery:  packages.filter((p) => p.status === "OUT_FOR_DELIVERY").length,
    delivered:       packages.filter((p) => p.status === "DELIVERED").length,
    onHold:          packages.filter((p) => p.status === "ON_HOLD").length,
  }

  return (
    <div className="admin-dash">

      {/* ── Header ────────────────────────── */}
      <div className="admin-header">
        <div className="container admin-header-inner">
          <div className="admin-header-left">
            <div className="admin-header-logo">
              Swift<span className="navbar-logo-accent">Ship</span>
              <span className="admin-header-tag">OPS CENTER</span>
            </div>
            <div className="admin-header-greeting">
              Welcome back, {adminName || "Admin"} 👋
            </div>
          </div>
          <div className="admin-header-actions">
            <button
              className="btn-primary admin-add-btn"
              onClick={() => setShowAddModal(true)}
            >
              ➕ Add Package
            </button>
            <button
              className="btn-ghost"
              onClick={fetchPackages}
              title="Refresh"
            >
              🔄 Refresh
            </button>
            <button className="btn-ghost" onClick={onLogout}>
              🚪 Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container admin-body">

        {/* ── Stats Row ───────────────────── */}
        <div className="admin-stats-row">
          {[
            { label: "Total",            value: stats.total,          color: "var(--white)" },
            { label: "Pending",          value: stats.pending,        color: statusConfig.PENDING.color },
            { label: "In Transit",       value: stats.inTransit,      color: statusConfig.IN_TRANSIT.color },
            { label: "Out for Delivery", value: stats.outForDelivery, color: statusConfig.OUT_FOR_DELIVERY.color },
            { label: "Delivered",        value: stats.delivered,      color: statusConfig.DELIVERED.color },
            { label: "On Hold",          value: stats.onHold,         color: statusConfig.ON_HOLD.color },
          ].map((stat, i) => (
            <div key={i} className="admin-stat-card">
              <div
                className="admin-stat-value"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="admin-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ── Filters Row ─────────────────── */}
        <div className="admin-filters">
          <div className="admin-search-wrap">
            <span className="admin-search-icon">🔍</span>
            <input
              type="text"
              className="input admin-search-input"
              placeholder="Search by code, product, recipient, city..."
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
            />
          </div>

          <div className="admin-filter-tabs">
            {(["ALL", "PENDING", "IN_TRANSIT", "OUT_FOR_DELIVERY",
              "DELIVERED", "ON_HOLD"] as const).map((status) => (
              <button
                key={status}
                className={`admin-filter-tab ${
                  filterStatus === status ? "admin-filter-tab--active" : ""
                }`}
                onClick={() => setFilterStatus(status)}
                style={filterStatus === status && status !== "ALL"
                  ? { borderColor: statusConfig[status]?.color,
                      color: statusConfig[status]?.color }
                  : {}}
              >
                {status === "ALL"
                  ? `All (${packages.length})`
                  : `${statusConfig[status].label} (${
                      packages.filter((p) => p.status === status).length
                    })`}
              </button>
            ))}
          </div>
        </div>

        {/* ── Package Table ────────────────── */}
        {loading ? (
          <div className="track-loading">
            <div className="track-loading-spinner" />
            <div className="track-loading-text">
              <div className="track-loading-title">Loading packages...</div>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="admin-empty">
            <div className="track-empty-icon">📭</div>
            <h3 className="track-empty-title">No packages found</h3>
            <p className="track-empty-sub">
              {searchQ
                ? "Try a different search term"
                : "Add your first package using the button above"}
            </p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tracking Code</th>
                  <th>Product</th>
                  <th>Recipient</th>
                  <th>Route</th>
                  <th>Current Location</th>
                  <th>Status</th>
                  <th>Est. Delivery</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((pkg) => (
                  <tr key={pkg.id} className="admin-table-row">

                    {/* Tracking Code */}
                    <td>
                      <div className="admin-table-code">
                        {pkg.trackingCode}
                      </div>
                      <div className="admin-table-meta">
                        {pkg.serviceType}
                      </div>
                    </td>

                    {/* Product */}
                    <td>
                      <div className="admin-table-product">
                        {pkg.productName}
                      </div>
                      <div className="admin-table-meta">
                        {pkg.productType} · {pkg.weight}
                      </div>
                    </td>

                    {/* Recipient */}
                    <td>
                      <div className="admin-table-name">
                        {pkg.recipientName}
                      </div>
                      <div className="admin-table-meta">
                        {pkg.recipientCity}, {pkg.recipientCountry}
                      </div>
                    </td>

                    {/* Route */}
                    <td>
                      <div className="admin-table-route">
                        <span className="admin-route-from">
                          {pkg.origin}
                        </span>
                        <span className="admin-route-arrow">→</span>
                        <span className="admin-route-to">
                          {pkg.destination}
                        </span>
                      </div>
                    </td>

                    {/* Current Location */}
                    <td>
                      <div className="admin-table-location">
                        📍 {pkg.currentLocation}
                      </div>
                      <div className="admin-table-meta">
                         {pkg.currentLat != null ? pkg.currentLat.toFixed(2) : "0.00"}°,{" "}
                         {pkg.currentLng != null ? pkg.currentLng.toFixed(2) : "0.00"}°
                      </div> 
                    </td>

                    {/* Status */}
                    <td>
                      <StatusBadge status={pkg.status} size="sm" />
                    </td>

                    {/* Est. Delivery */}
                    <td>
                      <div className="admin-table-date">
                        {formatDate(pkg.estimatedDelivery)}
                      </div>
                    </td>

                    {/* Actions */}
                    <td>
                      <div className="admin-table-actions">
                        <button
                          className="admin-action-btn admin-action-btn--update"
                          onClick={() => setEditPkg(pkg)}
                          title="Update location"
                        >
                          📍 Update
                        </button>
                        
                        < a  href={`/track?code=${pkg.trackingCode}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="admin-action-btn admin-action-btn--view"
                          title="View tracking page"
                        >
                          👁️ View
                        </a>
                        <button
                          className="admin-action-btn admin-action-btn--delete"
                          onClick={() => handleDelete(pkg.id)}
                          disabled={deletingId === pkg.id}
                          title="Delete package"
                        >
                          {deletingId === pkg.id ? "..." : "🗑️"}
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* ── Add Package Modal ────────────── */}
      {showAddModal && (
        <AddPackageModal
          onClose={() => setShowAddModal(false)}
          onSuccess={handlePackageAdded}
        />
      )}

      {/* ── Update Location Modal ─────────── */}
      {editPkg && (
        <UpdateLocationModal
          pkg={editPkg}
          onClose={() => setEditPkg(null)}
          onSuccess={handlePackageUpdated}
        />
      )}

    </div>
  )
}