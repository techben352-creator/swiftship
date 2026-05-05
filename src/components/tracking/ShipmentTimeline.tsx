import { TrackingEvent } from "@/types"
import { formatDateTime } from "@/lib/utils"

// ─────────────────────────────────────────────
// PROPS
// ─────────────────────────────────────────────

interface ShipmentTimelineProps {
  events: TrackingEvent[]
}

// ─────────────────────────────────────────────
// COMPONENT
// Renders the full history of a shipment
// Most recent event shown at the top
// ─────────────────────────────────────────────

export default function ShipmentTimeline({
  events,
}: ShipmentTimelineProps) {
  // Reverse so newest event is at the top
  const sorted = [...events].reverse()

  if (sorted.length === 0) {
    return (
      <div className="timeline-empty">
        No tracking events yet.
      </div>
    )
  }

  return (
    <div className="timeline">
      {sorted.map((event, i) => {
        const isLatest = i === 0

        return (
          <div
            key={event.id}
            className={`timeline-item ${
              isLatest ? "timeline-item--latest" : ""
            }`}
          >
            {/* ── Left — icon + line ──────── */}
            <div className="timeline-left">

              {/* Circle icon */}
              <div
                className={`timeline-circle ${
                  isLatest
                    ? "timeline-circle--active"
                    : "timeline-circle--done"
                }`}
              >
                {isLatest ? (
                  <span className="timeline-circle-dot" />
                ) : (
                  <span className="timeline-check">✓</span>
                )}
              </div>

              {/* Vertical connector line */}
              {i < sorted.length - 1 && (
                <div className="timeline-line" />
              )}
            </div>

            {/* ── Right — event content ───── */}
            <div className="timeline-content">

              {/* Status label */}
              <div className="timeline-status">
                {isLatest && (
                  <span className="timeline-latest-tag">Latest</span>
                )}
                {event.status}
              </div>

              {/* Location */}
              <div className="timeline-location">
                📍 {event.location}
              </div>

              {/* Description */}
              <div className="timeline-desc">
                {event.description}
              </div>

              {/* Date & time */}
              <div className="timeline-date">
                🕐 {formatDateTime(event.createdAt)}
              </div>

            </div>
          </div>
        )
      })}
    </div>
  )
}