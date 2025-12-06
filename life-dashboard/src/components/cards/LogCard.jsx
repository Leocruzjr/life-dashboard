import React from 'react'

const MOCK_LOG = [
  { id: 1, date: '2025-12-05', entry: 'Completed 2 OAT practice sets.' },
  { id: 2, date: '2025-12-04', entry: 'Cleaned apartment + cooked at home.' },
  { id: 3, date: '2025-12-03', entry: 'Shipped layout for Life Dashboard v1.' },
]

// Simple read-only mission log for now.
// Later I'll add a form at the bottom to add new entries.
function LogCard() {
  return (
    <section className="card log-card">
      <div className="card-header">
        <span className="card-label">MISSION LOG</span>
        <span className="card-meta">RECENT ENTRIES</span>
      </div>

      <ul className="log-list">
        {MOCK_LOG.map((log) => (
          <li key={log.id} className="log-row">
            <span className="log-date">{log.date}</span>
            <span className="log-entry">{log.entry}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default LogCard
