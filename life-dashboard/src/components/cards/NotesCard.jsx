import React from 'react'

// This will eventually become an editable notes area.
// Right now it's just a visual placeholder so I can see
// how it fits in the overall layout.
function NotesCard() {
  return (
    <section className="card notes-card">
      <div className="card-header">
        <span className="card-label">NOTES</span>
        <span className="card-meta">BRAIN DUMP</span>
      </div>

      <div className="notes-body">
        <p className="notes-placeholder">
          // jot down quick thoughts, ideas, reminders here...
        </p>
      </div>
    </section>
  )
}

export default NotesCard
