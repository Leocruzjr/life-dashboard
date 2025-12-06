import React, { useEffect, useState } from 'react'
// I'm keeping it simple for now: title, subject line, and a live-updating clock.
function Header({ userName }) {
  const [now, setNow] = useState(new Date())

  // update the time every second so it feels like a live "system status" bar
  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  const formattedTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <header className="app-header">
      <div className="app-header-left">
        <h1 className="app-title">WELCOME TO YOUR LIFE DASHBOARD</h1>
        <p className="app-subtitle">
          SUBJECT ONLINE: <span className="accent-text">{userName}</span>
        </p>
      </div>

      <div className="app-header-right">
        <span className="system-label">SYSTEM TIME</span>
        <span className="system-time">{formattedTime}</span>
      </div>
    </header>
  )
}

export default Header
