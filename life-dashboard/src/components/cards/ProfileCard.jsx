// src/components/cards/ProfileCard.jsx
import React, { useRef } from 'react'
import SubjectHeadOrb from '../modules/SubjectHeadOrb.jsx'

// Turns an image into a green Matrix-style head with vertical code columns.
// Here we do NOT heavily pixelate, so the face stays recognizable.
function createMatrixHeadFromImage(img) {
  const SIZE = 170 // slightly larger for a crisp render

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  canvas.width = SIZE
  canvas.height = SIZE

  // --- Step 1: crop to a centered square and scale normally ---------------
  const minSide = Math.min(img.width, img.height)
  const sx = (img.width - minSide) / 2
  const sy = (img.height - minSide) / 2

  ctx.imageSmoothingEnabled = true
  ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, SIZE, SIZE)

  // --- Step 2: convert to green-tinted image ------------------------------
  const imageData = ctx.getImageData(0, 0, SIZE, SIZE)
  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const brightness = (r + g + b) / 3

    // map brightness into green only
    data[i] = 0 // R
    data[i + 1] = brightness // G
    data[i + 2] = 0 // B
  }

  ctx.putImageData(imageData, 0, 0)

  // --- Step 3: radial shading for a 3D-ish sphere feel --------------------
  const gradient = ctx.createRadialGradient(
    SIZE * 0.35,
    SIZE * 0.25,
    SIZE * 0.25,
    SIZE * 0.6,
    SIZE * 0.85,
    SIZE * 1.0
  )
  gradient.addColorStop(0, 'rgba(0, 255, 128, 0.95)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.95)')

  ctx.globalCompositeOperation = 'multiply'
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, SIZE, SIZE)

  // --- Step 4: vertical "code rain" overlay -------------------------------
  ctx.globalCompositeOperation = 'screen'

  for (let x = 0; x < SIZE; x += 3) {
    const alpha = 0.18 + Math.random() * 0.25
    const colGrad = ctx.createLinearGradient(x, 0, x, SIZE)
    colGrad.addColorStop(0, `rgba(0, 255, 70, ${alpha})`)
    colGrad.addColorStop(0.4, `rgba(0, 255, 70, ${alpha * 0.5})`)
    colGrad.addColorStop(1, `rgba(0, 255, 70, 0)`)

    ctx.fillStyle = colGrad
    ctx.fillRect(x, 0, 2, SIZE)
  }

  ctx.globalCompositeOperation = 'source-over'

  return canvas.toDataURL('image/png')
}

// Profile card shows subject identity + life progress + avatar / orb.
function ProfileCard({ user, onUpdateUserAvatar }) {
  const lifespan = user.lifespan ?? 85
  const age = Number.isFinite(user.age) ? user.age : 0
  const clampedAge = Math.max(0, Math.min(lifespan, age))

  const fileInputRef = useRef(null)

  const initials =
    (user.name || '')
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'YOU'

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      console.warn('Selected file is not an image')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const dataUrl = createMatrixHeadFromImage(img)
        // Save processed avatar (used both in orb & persisted state)
        onUpdateUserAvatar?.(dataUrl)
      }
      img.src = e.target.result
    }
    reader.readAsDataURL(file)
  }

  const lifeCells = []
  for (let i = 0; i < lifespan; i += 1) {
    const filled = i < clampedAge
    lifeCells.push(
      <div
        key={i}
        className={`life-year-cell${filled ? ' life-year-filled' : ''}`}
      />
    )
  }

  return (
    <section className="card profile-card">
      <div className="card-header">
        <span className="card-label">SUBJECT PROFILE</span>
        <span className="card-meta">IDENTITY / LIFE PROGRESS</span>
      </div>

      <div className="profile-main">
        <div className="profile-avatar">
          {user.avatarDataUrl ? (
            // 🔥 3D spinning orb using the processed matrix selfie
            <SubjectHeadOrb textureUrl={user.avatarDataUrl} />
          ) : (
            // Fallback: plain initials if no selfie yet
            <span className="avatar-initials">{initials}</span>
          )}
        </div>

        <div className="profile-info">
          <div className="profile-row">
            <span className="profile-label">SUBJECT</span>
            <span className="profile-value">{user.name}</span>
          </div>

          <div className="profile-row">
            <span className="profile-label">AGE</span>
            <span className="profile-value">{clampedAge}</span>
            <span className="profile-value-muted">/ {lifespan} YEARS</span>
          </div>
        </div>
      </div>

      <div className="life-years">
        <div className="life-years-header">
          <span className="profile-label">LIFE YEARS</span>
          <span className="profile-value">
            {clampedAge}/{lifespan} &nbsp;(
            {((clampedAge / lifespan) * 100).toFixed(1)}%)
          </span>
        </div>
        <div className="life-years-bar">{lifeCells}</div>
      </div>

      <div className="avatar-upload-section">
        <button
          type="button"
          className="avatar-upload-button"
          onClick={handleUploadClick}
        >
          UPLOAD SELFIE
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="avatar-file-input"
          onChange={handleFileChange}
        />
        <p className="avatar-helper-text">
          Image is processed locally into a matrix-style green head and stored
          only in this browser.
        </p>
      </div>
    </section>
  )
}

export default ProfileCard