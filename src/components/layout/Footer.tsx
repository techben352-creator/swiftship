"use client"

import Link from "next/link"

// ─────────────────────────────────────────────
// FOOTER LINK DATA
// Keeping data separate from markup makes it
// easy to add/remove links without touching JSX
// ─────────────────────────────────────────────

const FOOTER_LINKS = {
  services: [
    { label: "Air Freight",       href: "/#services" },
    { label: "Ocean Freight",     href: "/#services" },
    { label: "Ground Delivery",   href: "/#services" },
    { label: "Warehousing",       href: "/#services" },
    { label: "Cold Chain",        href: "/#services" },
    { label: "Secure Cargo",      href: "/#services" },
  ],
  company: [
    { label: "About Us",          href: "/#about" },
    { label: "How It Works",      href: "/#how-it-works" },
    { label: "Testimonials",      href: "/#testimonials" },
    { label: "Careers",           href: "#" },
    { label: "Press",             href: "#" },
    { label: "Partners",          href: "#" },
  ],
  support: [
    { label: "Track a Package",   href: "/track" },
    { label: "Help Center",       href: "#" },
    { label: "Contact Us",        href: "/#contact" },
    { label: "File a Claim",      href: "#" },
    { label: "Shipping Guide",    href: "#" },
    { label: "API Docs",          href: "#" },
  ],
}

const SOCIAL_LINKS = [
  { label: "Twitter",   href: "#", icon: "𝕏" },
  { label: "LinkedIn",  href: "#", icon: "in" },
  { label: "Instagram", href: "#", icon: "IG" },
  { label: "Facebook",  href: "#", icon: "f" },
]

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function Footer() {
  const currentYear = new Date().getFullYear()
  // #region agent log
  fetch("http://127.0.0.1:7275/ingest/e2bca949-cf6a-4594-99d3-a06eacfcdcfd", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "e0c9a5",
    },
    body: JSON.stringify({
      sessionId: "e0c9a5",
      runId: "pre-fix",
      hypothesisId: "H2",
      location: "src/components/layout/Footer.tsx:49",
      message: "Footer render runtime and interactive form presence",
      data: {
        runtime: typeof window === "undefined" ? "server" : "client",
        hasNewsletterFormOnSubmit: true,
        currentYear,
      },
      timestamp: Date.now(),
    }),
  }).catch(() => {})
  // #endregion

  return (
    <footer className="footer">
      <div className="container">

        {/* ── Top Section ───────────────────── */}
        <div className="footer-top">

          {/* Brand Column */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              Swift<span className="footer-logo-accent">Ship</span>
              <span className="footer-logo-tag">™</span>
            </Link>

            <p className="footer-tagline">
              Global logistics reimagined. Precision delivery,
              real-time tracking, and customer-first service —
              everywhere on earth.
            </p>

            {/* Contact info */}
            <div className="footer-contact">
              <div className="footer-contact-item">
                <span className="footer-contact-icon">📞</span>
                <span>+1 (800) SWIFT-99</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">✉️</span>
                <span>support@swiftship.com</span>
              </div>
              <div className="footer-contact-item">
                <span className="footer-contact-icon">🕐</span>
                <span>24/7 Global Support</span>
              </div>
            </div>

            {/* Social links */}
            <div className="footer-social">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="footer-social-btn"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="footer-links-grid">
            {/* Services */}
            <div className="footer-col">
              <h4 className="footer-col-title">Services</h4>
              <ul className="footer-col-links">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="footer-col">
              <h4 className="footer-col-title">Company</h4>
              <ul className="footer-col-links">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="footer-col">
              <h4 className="footer-col-title">Support</h4>
              <ul className="footer-col-links">
                {FOOTER_LINKS.support.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Newsletter Strip ──────────────── */}
        <div className="footer-newsletter">
          {/* #region agent log */}
          {(() => {
            fetch("http://127.0.0.1:7275/ingest/e2bca949-cf6a-4594-99d3-a06eacfcdcfd", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Debug-Session-Id": "e0c9a5",
              },
              body: JSON.stringify({
                sessionId: "e0c9a5",
                runId: "pre-fix",
                hypothesisId: "H3",
                location: "src/components/layout/Footer.tsx:148",
                message: "Rendering newsletter block containing form handler",
                data: { rendersNewsletterStrip: true },
                timestamp: Date.now(),
              }),
            }).catch(() => {})
            return null
          })()}
          {/* #endregion */}
          <div className="footer-newsletter-text">
            <h4 className="footer-newsletter-title">
              Stay updated on your shipments
            </h4>
            <p className="footer-newsletter-sub">
              Get delivery alerts, shipping tips and company news.
            </p>
          </div>
          <form
            className="footer-newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="input footer-newsletter-input"
            />
            <button type="submit" className="btn-primary footer-newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>

        {/* ── Bottom Bar ────────────────────── */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} SwiftShip™ Global Logistics. All rights reserved.
          </p>

          <div className="footer-legal">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <a key={item} href="#" className="footer-legal-link">
                  {item}
                </a>
              )
            )}
          </div>

          {/*trust badges */}
          <div className="footer-trust">
            <span className="footer-trust-badge">🔒 SSL Secured</span>
            <span className="footer-trust-badge">✈️ 180+ Countries</span>
            <span className="footer-trust-badge">⭐ 4.9/5 Rating</span>
          </div>
        </div>

      </div>
    </footer>
  )
}