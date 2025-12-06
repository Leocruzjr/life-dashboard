import React from 'react'

const MOCK_SHORT_TERM = [
  { id: 1, name: 'Study 10 hours this week', progress: 40 },
  { id: 2, name: 'Sleep avg 7h', progress: 55 },
]

const MOCK_LONG_TERM = [
  { id: 1, name: 'Score 320+ on OAT', progress: 25 },
  { id: 2, name: 'Build personal Life OS', progress: 10 },
]

function GoalsSection({ title, items }) {
  return (
    <div className="goals-section">
      <h3 className="section-title">{title}</h3>
      <ul className="goals-list">
        {items.map((goal) => (
          <li key={goal.id} className="goal-row">
            <span className="goal-name">{goal.name}</span>
            <div className="goal-bar-wrapper">
              <div
                className="goal-bar-fill"
                style={{ width: `${goal.progress}%` }}
              />
            </div>
            <span className="goal-percent">{goal.progress}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function GoalsCard() {
  return (
    <section className="card goals-card">
      <div className="card-header">
        <span className="card-label">GOALS</span>
        <span className="card-meta">VECTOR ALIGNMENT</span>
      </div>

      <GoalsSection title="SHORT-TERM" items={MOCK_SHORT_TERM} />
      <GoalsSection title="LONG-TERM" items={MOCK_LONG_TERM} />
    </section>
  )
}

export default GoalsCard
