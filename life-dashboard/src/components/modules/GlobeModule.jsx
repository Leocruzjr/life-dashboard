// src/components/modules/GlobeModule.jsx
import React, { useState } from 'react'

// helper to map latitude/longitude onto the front-facing circle of the globe
// this is a simple equirectangular-style projection, just for visuals
function projectLatLonToXY(lat, lon, radius, center) {
  // I'm clamping the values a bit so wild coordinates don't break the UI
  const clampedLat = Math.max(-85, Math.min(85, lat))
  const clampedLon = Math.max(-180, Math.min(180, lon))

  // map longitude [-180, 180] to x offset [-radius, radius]
  const x = center + (clampedLon / 180) * radius

  // map latitude [-90, 90] to y offset, squashed a bit so it looks nicer
  const y = center - (clampedLat / 90) * radius * 0.6

  return { x, y }
}

// This module is now a stylized earth:
// - SVG globe with grid lines + "continents"
// - Button to request geolocation
// - When location is available, a ping appears on the globe
function GlobeModule() {
  const [location, setLocation] = useState(null)
  const [locStatus, setLocStatus] = useState('idle') // idle | requesting | success | error | unsupported

  const handleLocateClick = () => {
    // I only request location when the user explicitly clicks the button
    if (!('geolocation' in navigator)) {
      setLocStatus('unsupported')
      return
    }

    setLocStatus('requesting')

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        })
        setLocStatus('success')
      },
      (err) => {
        console.error('Geolocation error:', err)
        setLocStatus('error')
      }
    )
  }

  // pre-calc ping position if we have coordinates
  const pingPosition =
    location != null
      ? projectLatLonToXY(location.lat, location.lon, 60, 100)
      : null

  // small status line that changes depending on geolocation state
  let statusText = 'Monitoring subject orbit within global system...'

  if (locStatus === 'requesting') {
    statusText = 'Requesting location permissions...'
  } else if (locStatus === 'success' && location) {
    statusText = `Subject coordinates locked: ${location.lat.toFixed(
      2
    )}°, ${location.lon.toFixed(2)}°`
  } else if (locStatus === 'error') {
    statusText = 'Location request failed. Check browser permissions.'
  } else if (locStatus === 'unsupported') {
    statusText = 'Geolocation is not supported in this environment.'
  }

  const isRequesting = locStatus === 'requesting'

  return (
    <section className="card globe-card">
      <div className="card-header">
        <span className="card-label">WORLD STATUS</span>
        <span className="card-meta">SIMULATED GLOBE</span>
      </div>

      <div className="globe-wrapper">
        <div className="globe-outer-ring">
          {/* SVG earth – I’m using a viewBox of 200x200 so math is easy */}
          <svg
            className="globe-svg"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* gradient for ocean glow */}
              <radialGradient id="earthGradient" cx="50%" cy="40%" r="70%">
                <stop offset="0%" stopColor="#24ff7d" stopOpacity="0.55" />
                <stop offset="35%" stopColor="#05a44a" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#02080a" stopOpacity="1" />
              </radialGradient>

              <clipPath id="earthClip">
                <circle cx="100" cy="100" r="70" />
              </clipPath>
            </defs>

            {/* main earth circle */}
            <circle
              cx="100"
              cy="100"
              r="70"
              fill="url(#earthGradient)"
              stroke="#36ff6b"
              strokeWidth="1.5"
            />

            {/* grid + continents rotate slowly to give a “spinning” feel */}
            <g clipPath="url(#earthClip)" className="globe-rotate">
              {/* latitude & longitude lines */}
              <g
                stroke="rgba(54,255,107,0.45)"
                strokeWidth="1"
                fill="none"
                opacity="0.75"
              >
                {/* horizontal (latitude) */}
                <ellipse cx="100" cy="100" rx="68" ry="30" />
                <ellipse cx="100" cy="100" rx="68" ry="15" />
                {/* vertical (longitude) */}
                <ellipse
                  cx="100"
                  cy="100"
                  rx="30"
                  ry="68"
                  transform="rotate(10 100 100)"
                />
                <ellipse
                  cx="100"
                  cy="100"
                  rx="45"
                  ry="68"
                  transform="rotate(-20 100 100)"
                />
              </g>

              {/* super simple "continents" – just shapes to hint land masses */}
              <g fill="rgba(54,255,107,0.75)" opacity="0.85">
                <path d="M80 60 C 92 48 120 50 130 70 C 138 85 132 100 118 108 C 108 114 100 120 90 118 C 82 116 76 108 74 100 C 72 90 74 72 80 60 Z" />
                <path d="M55 115 C 60 110 70 108 80 112 C 88 115 92 122 94 130 C 96 138 93 145 86 150 C 80 154 70 155 63 152 C 57 150 53 143 52 136 C 51 129 52 120 55 115 Z" />
              </g>
            </g>

            {/* location ping – only rendered when we have coordinates */}
            {pingPosition && (
              <circle
                className="globe-ping"
                cx={pingPosition.x}
                cy={pingPosition.y}
                r="3"
              />
            )}
          </svg>
        </div>
      </div>

      <p className="card-footer-text">{statusText}</p>

      <div className="globe-actions">
        <button
          type="button"
          className="globe-button"
          onClick={handleLocateClick}
          disabled={isRequesting}
        >
          {isRequesting ? 'LOCATING…' : 'LOCATE SUBJECT'}
        </button>
        <span className="globe-status-text">
          {/* small hint so I remember why this might not work in dev */}
          Location requires HTTPS or localhost and user permission.
        </span>
      </div>
    </section>
  )
}

export default GlobeModule
