import Link from "next/link"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// Next.js automatically shows this page when
// a route is not found (404 error)
// No need to configure anything — just create
// this file and Next.js handles the rest
// ─────────────────────────────────────────────

export default function NotFound() {
  return (
    <div className="notfound-page">

      {/* Background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow--cyan" />
        <div className="hero-glow hero-glow--orange" />
      </div>

      {/* Content */}
      <div className="notfound-content">

        {/* Big 404 */}
        <div className="notfound-code">404</div>

        {/* Icon */}
        <div className="notfound-icon">📦</div>

        {/* Text */}
        <h1 className="notfound-title">
          Package Not Found
        </h1>
        <p className="notfound-sub">
          Looks like this page got lost in transit.
          It may have been moved, deleted, or never existed.
        </p>

        {/* Actions */}
        <div className="notfound-actions">
          <Link href="/">
            <Button variant="primary" size="lg">
              ← Back to Home
            </Button>
          </Link>
          <Link href="/track">
            <Button variant="outline" size="lg">
              Track a Package
            </Button>
          </Link>
        </div>

        {/* Quick links */}
        <div className="notfound-links">
          <span className="notfound-links-label">
            Quick links:
          </span>
          {[
            { label: "Home",     href: "/" },
            { label: "Track",    href: "/track" },
            { label: "Services", href: "/#services" },
            { label: "Contact",  href: "/#quote" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="notfound-link"
            >
              {link.label}
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}