export default function TrackLoading() {
    return (
      <div className="track-page">
  
        {/* Header skeleton */}
        <div className="track-header">
          <div className="container">
            <div
              className="skeleton"
              style={{ height: 20, width: 100, marginBottom: 16 }}
            />
            <div
              className="skeleton"
              style={{ height: 48, width: 320, marginBottom: 12 }}
            />
            <div
              className="skeleton"
              style={{ height: 20, width: 420 }}
            />
          </div>
        </div>
  
        <div className="container">
          {/* Search box skeleton */}
          <div className="track-search-box" style={{ marginBottom: 40 }}>
            <div
              className="skeleton"
              style={{ height: 54, borderRadius: 10 }}
            />
          </div>
  
          {/* Empty state */}
          <div className="track-loading">
            <div className="track-loading-spinner" />
            <div className="track-loading-text">
              <div className="track-loading-title">
                Loading tracking system...
              </div>
              <div className="track-loading-sub">
                Connecting to global network
              </div>
            </div>
          </div>
        </div>
  
      </div>
    )
  }