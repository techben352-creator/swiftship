import Link from "next/link"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// No "use client" — no interactivity needed
// Pure Server Component
// ─────────────────────────────────────────────

const FEATURES = [
  { icon: "⚡", text: "Instant booking" },
  { icon: "📍", text: "Real-time tracking" },
  { icon: "🔒", text: "Fully insured" },
  { icon: "🌍", text: "180+ countries" },
  { icon: "24/7", text: "Live support" },
]

export default function CTABanner() {
  return (
    <section className="cta-section">

      {/* ── Background image with overlay ─── */}
      <div className="cta-bg">
        <img
          src="https://images.unsplash.com/photo-1520437358207-323b43b50729?w=1600&q=80"
          alt="Cargo operations"
          className="cta-bg-image"
        />
        <div className="cta-bg-overlay" />
      </div>

      {/* ── Content ───────────────────────── */}
      <div className="container cta-content">

        {/* Tag */}
        <div className="cta-tag">
          <span className="cta-tag-dot" />
          Join 50,000+ businesses shipping with SwiftShip
        </div>

        {/* Headline */}
        <h2 className="cta-headline">
          Ready to Ship Smarter?
        </h2>

        <p className="cta-sub">
          Start shipping in minutes. No lengthy contracts,
          no hidden fees — just reliable global logistics
          at your fingertips.
        </p>

        {/* Feature pills */}
        <div className="cta-features">
          {FEATURES.map((f, i) => (
            <div key={i} className="cta-feature">
              <span className="cta-feature-icon">{f.icon}</span>
              <span className="cta-feature-text">{f.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="cta-buttons">
          <Link href="/track">
            <Button variant="primary" size="lg">
              📦 Start Shipping Today
            </Button>
          </Link>
          <Link href="/#contact">
            <Button variant="outline" size="lg">
              Talk to Sales
            </Button>
          </Link>
        </div>

        {/* Trust note */}
        <p className="cta-trust">
          🔒 SSL Secured · No credit card required to get started ·
          Cancel anytime
        </p>

      </div>
    </section>
  )
}