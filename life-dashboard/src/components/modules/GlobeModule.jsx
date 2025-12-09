import React, { useState, useCallback } from 'react'
import ThreeGlobe from './ThreeGlobe.jsx'

// Helper that tries to turn lat/lon into "City, State, COUNTRY"
async function reverseGeocodeToCity(latitude, longitude) {
  try {
    const params = new URLSearchParams({
      format: 'json',
      lat: String(latitude),
      lon: String(longitude),
    })

    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params.toString()}`,
      {
        headers: {
          // Ask for English labels – this is optional
          'Accept-Language': 'en',
        },
      }
    )

    if (!response.ok) {
      throw new Error('Reverse geocode HTTP error')
    }

    const data = await response.json()
    const address = data.address || {}

    const city =
      address.city || address.town || address.village || address.hamlet
    const state = address.state
    const countryCode = address.country_code
      ? address.country_code.toUpperCase()
      : null

    const parts = [city, state, countryCode].filter(Boolean)
    if (!parts.length) return null

    return parts.join(', ')
  } catch (err) {
    console.warn('Reverse geocode failed, falling back to coordinates:', err)
    return null
  }
}

function GlobeModule() {
  const [coords, setCoords] = useState(null)
  const [status, setStatus] = useState(
    'Location requires HTTPS or localhost and user permission.'
  )
  const [isLocating, setIsLocating] = useState(false)

  const handleLocateSubject = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('Geolocation is not available in this browser.')
      return
    }

    setIsLocating(true)
    setStatus('Scanning global system for subject...')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        setCoords({ latitude, longitude })

        // Try to turn coordinates into a city label
        const label = await reverseGeocodeToCity(latitude, longitude)

        if (label) {
          setStatus(`Subject location locked: ${label}`)
        } else {
          // Fallback to coordinates if we couldn't get a city
          setStatus(
            `Subject coordinates locked: ${latitude.toFixed(
              2
            )}°, ${longitude.toFixed(2)}°`
          )
        }

        setIsLocating(false)
      },
      (error) => {
        console.error('Geolocation error:', error)
        setStatus('Unable to lock subject location. Permission denied?')
        setIsLocating(false)
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
      }
    )
  }, [])

  return (
    <section className="card">
      <div className="card-header">
        <span className="card-label">WORLD STATUS</span>
        <span className="card-meta">SIMULATED GLOBE</span>
      </div>

      <div className="globe-wrapper">
        <div className="globe-outer-ring">
          <div className="globe-3d-shell">
            {/* I pass coords so the globe can ping my approximate location */}
            <ThreeGlobe coords={coords} />
            <div className="globe-3d-overlay" />
          </div>
        </div>
      </div>

      <div className="globe-actions">
        <p className="globe-status-text">{status}</p>

        <button
          type="button"
          className="globe-button"
          onClick={handleLocateSubject}
          disabled={isLocating}
        >
          {isLocating ? 'SCANNING…' : 'LOCATE SUBJECT'}
        </button>

        <p className="card-footer-text">
          Location uses browser geolocation and a public map service to estimate
          your city. Data stays on this device for now.
        </p>
      </div>
    </section>
  )
}

export default GlobeModule
