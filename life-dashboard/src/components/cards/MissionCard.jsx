// src/components/cards/MissionCard.jsx
import React from 'react'

// Card for today's missions.
// Missions come from props so I can hook them up to localStorage / backend.
function MissionCard({ missions, onToggleMission }) {
  // simple click handler that flips the "done" flag for a mission
  const handleMissionClick = (id) => {
    // I let the parent (App + hook) actually update the state
    onToggleMission?.(id)
  }

  return (
    <section className="card mission-card">
      <div className="card-header">
        <span className="card-label">CURRENT MISSION</span>
        <span className="card-meta">TODAY&apos;S PRIORITIES</span>
      </div>

      <ul className="mission-list">
        {missions.map((mission) => (
          <li
            key={mission.id}
            className={`mission-row ${mission.done ? 'mission-done' : ''}`}
            onClick={() => handleMissionClick(mission.id)}
          >
            <span className="mission-checkbox">
              {mission.done ? '✔' : '▢'}
            </span>
            <span className="mission-title">{mission.title}</span>
          </li>
        ))}
        {missions.length === 0 && (
          <li className="mission-row mission-empty">
            <span className="mission-title">
              No missions defined for today. Add some in a future version. 🚀
            </span>
          </li>
        )}
      </ul>
    </section>
  )
}

export default MissionCard
