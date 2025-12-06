import React from 'react'

// helper function to build an array for the life year boxes
function buildLifeYearsArray(age, lifespan) {
  return Array.from({ length: lifespan }, (_, index) => index < age)
}

// Card that shows the subject (user) and a visual representation of life progress.
function ProfileCard({ user }) {
  const yearsArray = buildLifeYearsArray(user.age, user.lifespan)

  return (
    <section className="card profile-card">
      <div className="card-header">
        <span className="card-label">SUBJECT PROFILE</span>
        <span className="card-meta">ID: 0001</span>
      </div>

      <div className="profile-main">
        {/* Placeholder avatar for now. Later this will be replaced with an uploaded image. */}
        <div className="profile-avatar">
          <span className="avatar-initials">{user.name?.[0] || 'U'}</span>
        </div>

        <div className="profile-info">
          <p className="profile-row">
            <span className="profile-label">SUBJECT:</span>
            <span className="profile-value">{user.name}</span>
          </p>
          <p className="profile-row">
            <span className="profile-label">AGE:</span>
            <span className="profile-value">{user.age}</span>
          </p>
          <p className="profile-row">
            <span className="profile-label">LIFESPAN:</span>
            <span className="profile-value">{user.lifespan} YEARS (EST.)</span>
          </p>
        </div>
      </div>

      <div className="life-years">
        <div className="life-years-header">
          <span className="profile-label">LIFE YEARS</span>
          <span className="profile-value">
            {user.age}/{user.lifespan}
          </span>
        </div>

        <div className="life-years-bar">
          {yearsArray.map((isFilled, index) => (
            <div
              key={index}
              className={`life-year-cell ${isFilled ? 'life-year-filled' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProfileCard
