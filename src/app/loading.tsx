// ─────────────────────────────────────────────
// Next.js shows this automatically while a
// page or data is loading.
// It replaces the blank white flash you'd
// normally see between page navigations.
// ─────────────────────────────────────────────

export default function Loading() {
    return (
      <div className="global-loading">
        <div className="global-loading-inner">
  
          {/* Animated logo */}
          <div className="global-loading-logo">
            Swift<span className="navbar-logo-accent">Ship</span>
          </div>
  
          {/* Spinner */}
          <div className="global-loading-spinner" />
  
          {/* Text */}
          <div className="global-loading-text">
            Loading...
          </div>
  
        </div>
      </div>
    )
  }