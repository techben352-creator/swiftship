"use client"

// ─────────────────────────────────────────────
// "use client" means this component runs in the
// browser, not on the server. We need this because
// we use useState and track scroll position.
// (explained more in the lesson below)
// ─────────────────────────────────────────────

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Button from "@/components/ui/Button"

// ─────────────────────────────────────────────
// NAV LINKS
// Only public links — NO admin link here
// ─────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home",      href: "/" },
  { label: "Track",     href: "/track" },
  { label: "Services",  href: "/#services" },
  { label: "About",     href: "/#how-it-works" },
  { label: "Contact",   href: "/#contact" },
]

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function Navbar() {
  const pathname = usePathname()         // current page URL
  const [scrolled, setScrolled] = useState(false)  // has user scrolled?
  const [menuOpen, setMenuOpen] = useState(false)   // mobile menu open?

  // ── Listen for scroll ──────────────────────
  // When user scrolls past 20px, add a solid
  // background to the navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)

    // Cleanup: remove listener when component unmounts
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // ── Close menu on route change ─────────────
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-inner container">

        {/* ── Logo ─────────────────────────── */}
        <Link href="/" className="navbar-logo">
          Swift<span className="navbar-logo-accent">Ship</span>
          <span className="navbar-logo-tag">™</span>
        </Link>

        {/* ── Desktop Nav Links ─────────────── */}
        <nav className="navbar-links">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`navbar-link ${
                pathname === link.href ? "navbar-link-active" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop CTA Buttons ───────────── */}
        <div className="navbar-actions">
          <Link href="/track">
            <Button variant="outline" size="sm">
              Track Package
            </Button>
          </Link>
          <Link href="/track">
            <Button variant="primary" size="sm">
              Ship Now
            </Button>
          </Link>
        </div>

        {/* ── Mobile Hamburger Button ───────── */}
        <button
          className="navbar-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger-line ${menuOpen ? "line-top-open" : ""}`} />
          <span className={`hamburger-line ${menuOpen ? "line-mid-open" : ""}`} />
          <span className={`hamburger-line ${menuOpen ? "line-bot-open" : ""}`} />
        </button>
      </div>

      {/* ── Mobile Menu ───────────────────── */}
      <div className={`navbar-mobile ${menuOpen ? "navbar-mobile-open" : ""}`}>
        <nav className="navbar-mobile-links">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`navbar-mobile-link ${
                pathname === link.href ? "navbar-mobile-link-active" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile CTA buttons */}
        <div className="navbar-mobile-actions">
          <Link href="/track" className="w-full">
            <Button variant="outline" size="md" fullWidth>
              Track Package
            </Button>
          </Link>
          <Link href="/track" className="w-full">
            <Button variant="primary" size="md" fullWidth>
              Ship Now
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}