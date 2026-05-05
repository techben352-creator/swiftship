"use client"

import { useState } from "react"

// ─────────────────────────────────────────────
// TESTIMONIALS DATA
// ─────────────────────────────────────────────

const TESTIMONIALS = [
    {
      name: "Amara Nwosu",
      role: "CEO, Lagos Imports Ltd.",
      location: "Lagos, Nigeria",
      avatar: "AN",
      photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&q=80",
      avatarColor: "#FF6B2B",
      rating: 5,
      text: "SwiftShip transformed our import business completely. The real-time tracking gave us the confidence to scale our operations internationally. We went from 10 shipments a month to over 200. Absolutely incredible service.",
      stat: "20x growth in shipments",
    },
    {
      name: "Priya Kapoor",
      role: "E-commerce Director",
      location: "Mumbai, India",
      avatar: "PK",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80",
      avatarColor: "#00C9FF",
      rating: 5,
      text: "The live map tracking is a complete game-changer for our customers. They love seeing exactly where their orders are at any moment. Our return rate dropped by 40% and customer satisfaction hit an all-time high.",
      stat: "40% drop in return rate",
    },
    {
      name: "Daniel Meijer",
      role: "Logistics Manager",
      location: "Amsterdam, Netherlands",
      avatar: "DM",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      avatarColor: "#A78BFA",
      rating: 5,
      text: "Reliable, fast, and completely transparent. SwiftShip's admin dashboard makes managing 500+ monthly shipments feel effortless. The live location update feature is something our old provider never offered.",
      stat: "500+ shipments monthly",
    },
    {
      name: "Sarah Chen",
      role: "Founder, TechExports Asia",
      location: "Singapore",
      avatar: "SC",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
      avatarColor: "#34D399",
      rating: 5,
      text: "From cold-chain electronics to standard parcels — SwiftShip handles everything with the same level of precision. Their support team is available 24/7 and actually resolves issues. Our go-to shipping partner.",
      stat: "99.8% delivery success",
    },
    {
      name: "Carlos Reyes",
      role: "Operations Head",
      location: "Mexico City, Mexico",
      avatar: "CR",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
      avatarColor: "#F59E0B",
      rating: 5,
      text: "We switched from our previous provider after one trial shipment with SwiftShip. The difference in communication and tracking transparency is night and day. Every package feels accounted for.",
      stat: "Switched after 1 shipment",
    },
    {
      name: "Fatima Al-Rashid",
      role: "Supply Chain Lead",
      location: "Dubai, UAE",
      avatar: "FA",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      avatarColor: "#FF6B2B",
      rating: 5,
      text: "Our pharmaceutical shipments require precise temperature control and zero delays. SwiftShip's cold chain service has never missed a single delivery window in 18 months of partnership. Truly world-class.",
      stat: "18 months zero delays",
    },
  ]
// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const current = TESTIMONIALS[active]

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">

        {/* ── Section Header ────────────────── */}
        <div className="section-header">
          <div className="section-tag">Testimonials</div>
          <h2 className="section-title">
            Trusted by Businesses{" "}
            <span className="text-orange">Worldwide</span>
          </h2>
          <p className="section-sub">
            Over 50,000 businesses rely on SwiftShip every day.
            Here is what some of them have to say.
          </p>
        </div>

        {/* ── Main Layout ───────────────────── */}
        <div className="testi-layout">

          {/* Left — Avatar List ───────────────── */}
          <div className="testi-sidebar">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={i}
                className={`testi-sidebar-item ${
                  active === i ? "testi-sidebar-item--active" : ""
                }`}
                onClick={() => setActive(i)}
              >
                {/* Avatar */}
                <div
  className="testi-avatar testi-avatar--sm"
  style={{ border: `1px solid ${t.avatarColor}44` }}
>
  <img
    src={t.photo}
    alt={t.name}
    className="testi-avatar-photo"
  />
</div>

                {/* Name + role */}
                <div className="testi-sidebar-info">
                  <div className="testi-sidebar-name">{t.name}</div>
                  <div className="testi-sidebar-role">{t.location}</div>
                </div>

                {/* Active indicator */}
                {active === i && (
                  <div className="testi-sidebar-dot" />
                )}
              </button>
            ))}
          </div>

          {/* Right — Active Testimonial ───────── */}
          <div className="testi-main" key={active}>

            {/* Stars */}
            <div className="testi-stars">
              {"★".repeat(current.rating)}
            </div>

            {/* Quote */}
            <blockquote className="testi-quote">
              "{current.text}"
            </blockquote>

            {/* Stat highlight */}
            <div className="testi-stat">
              <span className="testi-stat-icon">📈</span>
              <span className="testi-stat-text">{current.stat}</span>
            </div>

            {/* Author */}
            <div className="testi-author">
            <div
  className="testi-avatar testi-avatar--lg"
  style={{ border: `2px solid ${current.avatarColor}` }}
>
  <img
    src={current.photo}
    alt={current.name}
    className="testi-avatar-photo"
  />
</div>
              <div className="testi-author-info">
                <div className="testi-author-name">{current.name}</div>
                <div className="testi-author-role">{current.role}</div>
                <div className="testi-author-location">
                  📍 {current.location}
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="testi-dots">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`testi-dot ${active === i ? "testi-dot--active" : ""}`}
                  onClick={() => setActive(i)}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>

          </div>
        </div>

        {/* ── Trust Logos Strip ─────────────── */}
        <div className="testi-logos">
          <div className="testi-logos-label">
            Trusted by companies in 180+ countries
          </div>
          <div className="testi-logos-grid">
            {[
              "DHL Partner", "FedEx Network", "UPS Alliance",
              "Maersk Certified", "Emirates SkyCargo", "Amazon Logistics",
            ].map((logo, i) => (
              <div key={i} className="testi-logo-item">
                {logo}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}