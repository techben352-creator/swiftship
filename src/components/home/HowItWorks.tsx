// ─────────────────────────────────────────────
// No "use client" needed — no interactivity
// This is a pure Server Component
// ─────────────────────────────────────────────

const STEPS = [
    {
      number: "01",
      icon: "📋",
      title: "Book Online",
      description:
        "Fill in your shipment details, choose your service type, and get an instant quote. Takes less than 2 minutes.",
      color: "orange",
    },
    {
      number: "02",
      icon: "🚗",
      title: "We Collect",
      description:
        "Our courier arrives at your location at the scheduled time and collects the package with care.",
      color: "cyan",
    },
    {
      number: "03",
      icon: "🌍",
      title: "We Ship",
      description:
        "Your package travels through our optimised global logistics network — air, sea or ground.",
      color: "orange",
    },
    {
      number: "04",
      icon: "📍",
      title: "Track Live",
      description:
        "Monitor every move in real-time using your unique SwiftShip tracking code. Know exactly where it is.",
      color: "cyan",
    },
    {
      number: "05",
      icon: "✅",
      title: "Delivered",
      description:
        "Secure doorstep delivery with digital proof of receipt, photo confirmation and instant notification.",
      color: "orange",
    },
  ]
  
  export default function HowItWorks() {
    return (
      <section className="section how-it-works" id="how-it-works">
        <div className="container">
  
          {/* ── Section Header ────────────────── */}
          <div className="section-header">
            <div className="section-tag" style={{ color: "var(--cyan)",
              background: "var(--cyan-glow)", borderColor: "rgba(0,201,255,0.2)" }}>
              How It Works
            </div>
            <h2 className="section-title">
              Simple. Fast.{" "}
              <span className="text-cyan">Reliable.</span>
            </h2>
            <p className="section-sub">
              Five simple steps from booking to delivery.
              We handle everything in between.
            </p>
          </div>
  
          {/* ── Steps ─────────────────────────── */}
          <div className="hiw-steps">
  
            {/* Connector line behind the steps */}
            <div className="hiw-connector">
              <div className="hiw-connector-line" />
            </div>
  
            {STEPS.map((step, i) => (
              <div key={i} className="hiw-step">
  
                {/* Number circle */}
                <div
                  className="hiw-step-number"
                  style={{
                    borderColor: step.color === "orange"
                      ? "var(--orange)"
                      : "var(--cyan)",
                    color: step.color === "orange"
                      ? "var(--orange)"
                      : "var(--cyan)",
                    boxShadow: step.color === "orange"
                      ? "0 0 20px var(--orange-glow)"
                      : "0 0 20px var(--cyan-glow)",
                  }}
                >
                  {step.number}
                </div>
  
                {/* Icon */}
                <div className="hiw-step-icon">{step.icon}</div>
  
                {/* Text */}
                <h3 className="hiw-step-title">{step.title}</h3>
                <p className="hiw-step-desc">{step.description}</p>
  
              </div>
            ))}
          </div>
  
          {/* ── Bottom Banner ─────────────────── */}
          <div className="hiw-banner">
            <div className="hiw-banner-left">
              <div className="hiw-banner-icon">⚡</div>
              <div>
                <div className="hiw-banner-title">
                  Ready to ship your first package?
                </div>
                <div className="hiw-banner-sub">
                  Get started in under 2 minutes. No account required.
                </div>
              </div>
            </div>
            <div className="hiw-banner-actions">
              <a href="/track" className="btn-primary">
                Get Started →
              </a>
              <a href="/#services" className="btn-ghost">
                View Services
              </a>
            </div>
          </div>
  
        </div>
      </section>
    )
  }