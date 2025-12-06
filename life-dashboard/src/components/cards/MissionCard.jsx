import React from 'react'

// For now I'm hardcoding example "missions".
// Later I'll wire this up to real tasks stored in the database.
const MOCK_MISSIONS = [
  { id: 1, title: 'Finish OAT practice block', done: false },
  { id: 2, title: 'Ship feature to Life Dashboard', done: false },
  { id: 3, title: '30-minute walk outside', done: true },
]

function MissionCard() {
  return (
    <section className="card mission-card">
      <div className="card-header">
        <span className="card-label">CURRENT MISSION</span>
        <span className="card-meta">TODAY&apos;S PRIORITIES</span>
      </div>

      <ul className="mission-list">
        {MOCK_MISSIONS.map((mission) => (
          <li
            key={mission.id}
            className={`mission-row ${mission.done ? 'mission-done' : ''}`}
          >
            <span className="mission-checkbox">
              {mission.done ? '✔' : '▢'}
            </span>
            <span className="mission-title">{mission.title}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MissionCard
