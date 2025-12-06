// src/components/modules/GlobeModule.jsx
import React, { useState } from 'react'
import ThreeGlobe from './ThreeGlobe.jsx'

// Globe module card:
// - shows a 3D spinning Earth
// - uses browser geolocation to "lock" subject coordinates
function GlobeModule() {
  const [location, setLocation] = useState(null)
  const [locStatus, setLocStatus] = useState('idle') // idle | requesting | success | error | unsupported

  const handleLocateClick = () => {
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
          <ThreeGlobe />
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
          Location requires HTTPS or localhost and user permission.
        </span>
      </div>
    </section>
  )
}

export default GlobeModule
