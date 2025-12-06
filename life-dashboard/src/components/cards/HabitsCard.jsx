import React from 'react'

// Right now I'm hardcoding some example habits.
// Later these will come from the database and be interactive.
const MOCK_GOOD_HABITS = [
  { id: 1, name: 'Read 20 minutes', progress: 60 },
  { id: 2, name: 'Workout', progress: 40 },
]

const MOCK_BAD_HABITS = [
  { id: 1, name: 'Late-night scrolling', progress: 3 }, // e.g. days clean
  { id: 2, name: 'Sugary drinks', progress: 1 },
]

function HabitsCard() {
  return (
    <section className="card habits-card">
      <div className="card-header">
        <span className="card-label">YOUR HABITS</span>
        <span className="card-meta">MONITORING</span>
      </div>

      <div className="habits-section">
        <h3 className="section-title good">GOOD HABITS</h3>
        <ul className="habits-list">
          {MOCK_GOOD_HABITS.map((habit) => (
            <li key={habit.id} className="habit-row">
              <span className="habit-name">{habit.name}</span>
              <div className="habit-bar-wrapper">
                <div
                  className="habit-bar-fill good"
                  style={{ width: `${habit.progress}%` }}
                />
              </div>
              <span className="habit-percent">{habit.progress}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="habits-section">
        <h3 className="section-title bad">BAD HABITS</h3>
        <ul className="habits-list">
          {MOCK_BAD_HABITS.map((habit) => (
            <li key={habit.id} className="habit-row">
              <span className="habit-name">{habit.name}</span>
              <div className="habit-bar-wrapper">
                <div
                  className="habit-bar-fill bad"
                  style={{ width: `${Math.min(habit.progress * 10, 100)}%` }}
                />
              </div>
              <span className="habit-percent">
                {habit.progress}d
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default HabitsCard
