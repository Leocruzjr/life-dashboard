import React from 'react'

// This module is mostly for aesthetics.
// I'm faking a "spinning earth" using CSS animations and border lines.
function GlobeModule() {
  return (
    <section className="card globe-card">
      <div className="card-header">
        <span className="card-label">WORLD STATUS</span>
        <span className="card-meta">SIMULATED GLOBE</span>
      </div>

      <div className="globe-wrapper">
        <div className="globe-outer-ring">
          <div className="globe-inner"></div>
        </div>
      </div>

      <p className="card-footer-text">
        Monitoring subject orbit within global system...
      </p>
    </section>
  )
}

export default GlobeModule
