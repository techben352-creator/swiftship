"use client"

import { useEffect, useState } from "react"

// ─────────────────────────────────────────────
// PROPS
// The map needs lat, lng and location name
// ─────────────────────────────────────────────

interface LiveMapProps {
  lat: number
  lng: number
  location: string
  status: string
}

// ─────────────────────────────────────────────
// COMPONENT
// We use OpenStreetMap via an iframe
// No API key needed — completely free
// ─────────────────────────────────────────────

export default function LiveMap({
  lat,
  lng,
  location,
  status,
}: LiveMapProps) {
  const [loaded, setLoaded] = useState(false)

  // ── Build the map URL ──────────────────────
  // OpenStreetMap embed URL with bounding box
  // bbox = left,bottom,right,top
  const offset = 3
  const safeLat = lat ?? 0
  const safeLng = lng ?? 0
  const bbox = `${safeLng - offset},${safeLat - offset},${safeLng + offset},${safeLat + offset}`
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${safeLat},${safeLng}`
  return (
    <div className="livemap">

      {/* ── Map iframe ────────────────────── */}
      <div className="livemap-frame-wrap">

        {/* Loading skeleton shown until map loads */}
        {!loaded && (
          <div className="livemap-skeleton">
            <div className="livemap-skeleton-icon">🗺️</div>
            <div className="livemap-skeleton-text">Loading map...</div>
          </div>
        )}

        <iframe
          src={mapUrl}
          className="livemap-frame"
          title="Live Package Location"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0 }}
        />
      </div>

      {/* ── Live location badge ────────────── */}
      <div className="livemap-badge">
        <div className="livemap-badge-dot" />
        <div className="livemap-badge-info">
          <span className="livemap-badge-label">LIVE LOCATION</span>
          <span className="livemap-badge-location">📍 {location}</span>
        </div>
      </div>

      {/* ── Coordinates row ───────────────── */}
     
      <div className="livemap-coords">
       <div className="livemap-coord">
       <span className="livemap-coord-label">Latitude</span>
       <span className="livemap-coord-value">
       {lat != null ? lat.toFixed(4) : "N/A"}°
        </span>
        </div>
       <div className="livemap-coord-divider" />
       <div className="livemap-coord">
       <span className="livemap-coord-label">Longitude</span>
       <span className="livemap-coord-value">
       {lng != null ? lng.toFixed(4) : "N/A"}°
       </span>
      </div>
       <div className="livemap-coord-divider" />
       <div className="livemap-coord">
      <span className="livemap-coord-label">Status</span>
      <span className="livemap-coord-value text-orange">
      {status.replace(/_/g, " ")}
      </span>
    </div>
    </div>

      {/* ── Open in Google Maps link ───────── */}
      
        <a href={`https://www.google.com/maps?q=${lat},${lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="livemap-external"
      >
        Open in Google Maps ↗
      </a>

    </div>
  )
}