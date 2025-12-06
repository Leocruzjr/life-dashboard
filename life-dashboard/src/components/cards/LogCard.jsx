// src/components/cards/LogCard.jsx
import React, { useState } from 'react'

// Mission log shows recent entries and lets me append a new one for today.
function LogCard({ logEntries, onAddLogEntry }) {
  const [draft, setDraft] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!draft.trim()) return

    onAddLogEntry?.(draft)
    setDraft('')
  }

  return (
    <section className="card log-card">
      <div className="card-header">
        <span className="card-label">MISSION LOG</span>
        <span className="card-meta">DAILY OUTPUT TRACE</span>
      </div>

      <form className="log-form" onSubmit={handleSubmit}>
        <input
          className="log-input"
          type="text"
          placeholder="What did you move forward today?"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="log-button" type="submit">
          LOG
        </button>
      </form>

      <ul className="log-list">
        {logEntries.map((log) => (
          <li key={log.id} className="log-row">
            <span className="log-date">{log.date}</span>
            <span className="log-entry">{log.entry}</span>
          </li>
        ))}
        {logEntries.length === 0 && (
          <li className="log-row">
            <span className="log-entry">
              No entries yet. First log will show up here.
            </span>
          </li>
        )}
      </ul>
    </section>
  )
}

export default LogCard
