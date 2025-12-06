// src/components/modules/SubjectHeadOrb.jsx
import React from 'react'

/**
 * Faux-3D spinning orb for the subject head.
 * Uses CSS perspective + rotateY to simulate a 3D spin,
 * but keeps everything in plain React (no Canvas / three.js here).
 */
function SubjectHeadOrb({ textureUrl }) {
  if (!textureUrl) return null

  return (
    <div className="subject-orb-faux3d">
      <img
        src={textureUrl}
        alt="Subject avatar in matrix style"
        className="subject-orb-image"
      />
      <div className="subject-orb-glow" />
    </div>
  )
}

export default SubjectHeadOrb
