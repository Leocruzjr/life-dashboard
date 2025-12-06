// src/components/cards/GoalsCard.jsx
import React, { useState } from 'react'

// Small reusable section for short-term and long-term goals.
// I keep this dumb and controlled so the parent decides how to store state.
function GoalsSection({
  title,
  items,
  onUpdateProgress,
  onAddGoal,
  placeholder,
}) {
  const [draft, setDraft] = useState('')

  const handleProgressChange = (id, value) => {
    const num = Number(value)
    if (Number.isNaN(num)) return
    const clamped = Math.max(0, Math.min(100, num))
    onUpdateProgress?.(id, clamped)
  }

  const handleAddGoal = (event) => {
    event.preventDefault()
    if (!draft.trim()) return
    onAddGoal?.(draft)
    setDraft('')
  }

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
            <div className="goal-edit">
              <input
                className="inline-number-input"
                type="number"
                min="0"
                max="100"
                value={goal.progress}
                onChange={(e) =>
                  handleProgressChange(goal.id, e.target.value)
                }
              />
              <span className="goal-percent">%</span>
            </div>
          </li>
        ))}

        {items.length === 0 && (
          <li className="goal-row">
            <span className="goal-name">
              No goals here yet. Add one below.
            </span>
          </li>
        )}
      </ul>

      <form className="goals-add-form" onSubmit={handleAddGoal}>
        <input
          className="log-input"
          type="text"
          placeholder={placeholder}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="log-button" type="submit">
          ADD
        </button>
      </form>
    </div>
  )
}

function GoalsCard({
  shortTermGoals,
  longTermGoals,
  onUpdateShortTermGoalProgress,
  onUpdateLongTermGoalProgress,
  onAddShortTermGoal,
  onAddLongTermGoal,
}) {
  return (
    <section className="card goals-card">
      <div className="card-header">
        <span className="card-label">GOALS</span>
        <span className="card-meta">VECTOR ALIGNMENT STATUS</span>
      </div>

      <GoalsSection
        title="SHORT-TERM (DAYS / WEEKS)"
        items={shortTermGoals}
        onUpdateProgress={onUpdateShortTermGoalProgress}
        onAddGoal={onAddShortTermGoal}
        placeholder="Add a short-term goal..."
      />

      <GoalsSection
        title="LONG-TERM (MONTHS / YEARS)"
        items={longTermGoals}
        onUpdateProgress={onUpdateLongTermGoalProgress}
        onAddGoal={onAddLongTermGoal}
        placeholder="Add a long-term goal..."
      />
    </section>
  )
}

export default GoalsCard
