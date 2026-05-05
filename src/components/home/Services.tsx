import Image from "next/image"

// ─────────────────────────────────────────────
// SERVICES DATA
// ─────────────────────────────────────────────

const SERVICES = [
  {
    icon: "✈️",
    title: "Air Freight",
    badge: "Fastest",
    badgeColor: "orange",
    description:
      "Next-day and 2-day international delivery across 180+ countries. Priority handling and real-time flight tracking included.",
    features: ["Next-day delivery", "Priority handling", "Live flight tracking"],
    image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=600&q=80",
    alt: "Cargo aircraft",
  },
  {
    icon: "🚢",
    title: "Ocean Freight",
    badge: "Most Economical",
    badgeColor: "cyan",
    description:
      "Cost-effective sea shipping for large or heavy cargo worldwide. Full container and partial container loads available.",
    features: ["Full & partial loads", "Port-to-port tracking", "Customs clearance"],
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&q=80",
    alt: "Cargo ship at sea",
  },
  {
    icon: "🚚",
    title: "Ground Delivery",
    badge: "Most Reliable",
    badgeColor: "green",
    description:
      "Domestic and cross-border ground shipping with GPS tracking. Door-to-door service with signature confirmation.",
    features: ["GPS tracking", "Door-to-door", "Signature confirmation"],
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
    alt: "Delivery truck",
  },
  {
    icon: "📦",
    title: "Warehousing",
    badge: "Flexible",
    badgeColor: "orange",
    description:
      "Secure short and long-term storage with full inventory management, pick-and-pack, and fulfillment services.",
    features: ["Inventory management", "Pick & pack", "Same-day fulfillment"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
    alt: "Warehouse interior",
  },
  {
    icon: "🧊",
    title: "Cold Chain",
    badge: "Specialized",
    badgeColor: "cyan",
    description:
      "Temperature-controlled logistics for pharmaceuticals, food, and sensitive materials. Monitored end-to-end.",
    features: ["Temp monitoring", "Pharma certified", "End-to-end cold chain"],
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&q=80",
    alt: "Cold storage facility",
  },
  {
    icon: "🔒",
    title: "Secure Cargo",
    badge: "Premium",
    badgeColor: "orange",
    description:
      "High-value shipment handling with enhanced security protocols, tamper-proof packaging and armed escort options.",
    features: ["Tamper-proof seals", "Armed escort", "Insurance included"],
    image: "https://images.unsplash.com/photo-1567361808960-dec9cb578182?w=600&q=80",
    alt: "Secure cargo vault",
  },
]

// ─────────────────────────────────────────────
// BADGE COLOR MAP
// ─────────────────────────────────────────────

const badgeStyles: Record<string, { color: string; bg: string; border: string }> = {
  orange: {
    color: "var(--orange)",
    bg: "var(--orange-glow)",
    border: "rgba(255, 107, 43, 0.25)",
  },
  cyan: {
    color: "var(--cyan)",
    bg: "var(--cyan-glow)",
    border: "rgba(0, 201, 255, 0.25)",
  },
  green: {
    color: "#34D399",
    bg: "rgba(52, 211, 153, 0.1)",
    border: "rgba(52, 211, 153, 0.25)",
  },
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">

        {/* ── Section Header ────────────────── */}
        <div className="section-header">
          <div className="section-tag">Our Services</div>
          <h2 className="section-title">
            End-to-End Logistics{" "}
            <span className="text-orange">Solutions</span>
          </h2>
          <p className="section-sub">
            From a single envelope to a full container — we handle every
            shipment with the same level of precision and care.
          </p>
        </div>

        {/* ── Services Grid ─────────────────── */}
        <div className="services-grid">
          {SERVICES.map((service, i) => {
            const badge = badgeStyles[service.badgeColor]
            return (
              <div key={i} className="service-card">

                {/* Image */}
                <div className="service-card-image">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="service-card-photo"
                  />
                  {/* Overlay gradient */}
                  <div className="service-card-overlay" />

                  {/* Badge on image */}
                  <span
                    className="service-card-badge"
                    style={{
                      color: badge.color,
                      background: badge.bg,
                      border: `1px solid ${badge.border}`,
                    }}
                  >
                    {service.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="service-card-content">
                  <div className="service-card-icon">{service.icon}</div>

                  <h3 className="service-card-title">{service.title}</h3>

                  <p className="service-card-desc">{service.description}</p>

                  {/* Features list */}
                  <ul className="service-card-features">
                    {service.features.map((f, j) => (
                      <li key={j} className="service-card-feature">
                        <span className="service-feature-dot" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button className="service-card-cta">
                    Learn More →
                  </button>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}