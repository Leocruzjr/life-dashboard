// src/components/cards/NotesCard.jsx
import React from 'react'

// Editable notes area.
// For now it's just a big textarea that syncs to localStorage via the parent hook.
function NotesCard({ notes, onChangeNotes }) {
  const handleChange = (event) => {
    onChangeNotes?.(event.target.value)
  }

  return (
    <section className="card notes-card">
      <div className="card-header">
        <span className="card-label">NOTES</span>
        <span className="card-meta">BRAIN DUMP</span>
      </div>

      <div className="notes-body">
        <textarea
          className="notes-textarea"
          value={notes}
          onChange={handleChange}
          spellCheck={false}
        />
      </div>
    </section>
  )
}

export default NotesCard
