// src/components/layout/Header.jsx
import React, { useEffect, useState } from 'react'

// Top header bar for the dashboard.
// I show the app title, subject name, and a small "SYSTEM ONLINE" status
// with a live-updating clock to make it feel like a real control panel.
function Header({ userName }) {
  // I keep the current time in state so I can re-render every second.
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timerId = setInterval(() => {
      setNow(new Date())
    }, 1000)

    // clean up when the component unmounts
    return () => clearInterval(timerId)
  }, [])

  // formatting the time in a "system clock" 24h style
  const timeString = now.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <header className="app-header">
      <div className="app-header-left">
        <h1 className="app-title">WELCOME TO YOUR LIFE DASHBOARD</h1>
        <p className="app-subtitle">
          SUBJECT: <span className="accent-text">{userName}</span> &nbsp;//&nbsp;
          STATUS: <span className="accent-text">ONLINE</span>
        </p>
      </div>

      <div className="app-header-right">
        <div className="status-pill">
          <span className="status-dot" />
          <span className="status-text">SYSTEM STABLE</span>
        </div>
        <span className="system-label">LOCAL TIME</span>
        <span className="system-time">{timeString}</span>
      </div>
    </header>
  )
}

export default Header
