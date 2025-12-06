// src/components/cards/HabitsCard.jsx
import React, { useState } from 'react'

// Habits card now:
// - reads goodHabits / badHabits from props
// - lets me change progress / streak via small number inputs
// - lets me add new habits in each section
function HabitsCard({
  goodHabits,
  badHabits,
  onUpdateGoodHabitProgress,
  onUpdateBadHabitStreak,
  onAddGoodHabit,
  onAddBadHabit,
}) {
  const [goodDraft, setGoodDraft] = useState('')
  const [badDraft, setBadDraft] = useState('')

  const handleGoodProgressChange = (id, value) => {
    const num = Number(value)
    if (Number.isNaN(num)) return

    // clamp between 0 and 100 because it's a percentage
    const clamped = Math.max(0, Math.min(100, num))
    onUpdateGoodHabitProgress?.(id, clamped)
  }

  const handleBadStreakChange = (id, value) => {
    const num = Number(value)
    if (Number.isNaN(num)) return

    const safe = Math.max(0, Math.floor(num))
    onUpdateBadHabitStreak?.(id, safe)
  }

  const handleAddGoodHabit = (event) => {
    event.preventDefault()
    if (!goodDraft.trim()) return
    onAddGoodHabit?.(goodDraft)
    setGoodDraft('')
  }

  const handleAddBadHabit = (event) => {
    event.preventDefault()
    if (!badDraft.trim()) return
    onAddBadHabit?.(badDraft)
    setBadDraft('')
  }

  return (
    <section className="card habits-card">
      <div className="card-header">
        <span className="card-label">YOUR HABITS</span>
        <span className="card-meta">BEHAVIORAL TELEMETRY</span>
      </div>

      {/* GOOD HABITS */}
      <div className="habits-section">
        <h3 className="section-title good">REINFORCE</h3>
        <ul className="habits-list">
          {goodHabits.map((habit) => (
            <li key={habit.id} className="habit-row">
              <span className="habit-name">{habit.name}</span>

              <div className="habit-bar-wrapper">
                <div
                  className="habit-bar-fill good"
                  style={{ width: `${habit.progress}%` }}
                />
              </div>

              <div className="habit-edit">
                <input
                  className="inline-number-input"
                  type="number"
                  min="0"
                  max="100"
                  value={habit.progress}
                  onChange={(e) =>
                    handleGoodProgressChange(habit.id, e.target.value)
                  }
                />
                <span className="habit-percent">%</span>
              </div>
            </li>
          ))}

          {goodHabits.length === 0 && (
            <li className="habit-row">
              <span className="habit-name">
                No good habits defined yet. Add one below.
              </span>
            </li>
          )}
        </ul>

        <form className="habits-add-form" onSubmit={handleAddGoodHabit}>
          <input
            className="log-input"
            type="text"
            placeholder="Add new good habit..."
            value={goodDraft}
            onChange={(e) => setGoodDraft(e.target.value)}
          />
          <button className="log-button" type="submit">
            ADD
          </button>
        </form>
      </div>

      {/* BAD HABITS */}
      <div className="habits-section">
        <h3 className="section-title bad">REDUCE</h3>
        <ul className="habits-list">
          {badHabits.map((habit) => (
            <li key={habit.id} className="habit-row">
              <span className="habit-name">{habit.name}</span>

              <div className="habit-bar-wrapper">
                <div
                  className="habit-bar-fill bad"
                  style={{
                    // streak is in days, I just map it loosely to a % bar
                    width: `${Math.min(habit.cleanStreak * 10, 100)}%`,
                  }}
                />
              </div>

              <div className="habit-edit">
                <input
                  className="inline-number-input"
                  type="number"
                  min="0"
                  value={habit.cleanStreak}
                  onChange={(e) =>
                    handleBadStreakChange(habit.id, e.target.value)
                  }
                />
                <span className="habit-percent">d</span>
              </div>
            </li>
          ))}

          {badHabits.length === 0 && (
            <li className="habit-row">
              <span className="habit-name">
                No bad habits tracked yet. Add one below.
              </span>
            </li>
          )}
        </ul>

        <form className="habits-add-form" onSubmit={handleAddBadHabit}>
          <input
            className="log-input"
            type="text"
            placeholder="Add bad habit to track..."
            value={badDraft}
            onChange={(e) => setBadDraft(e.target.value)}
          />
          <button className="log-button" type="submit">
            ADD
          </button>
        </form>
      </div>
    </section>
  )
}

export default HabitsCard
