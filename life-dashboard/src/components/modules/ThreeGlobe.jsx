// src/components/modules/ThreeGlobe.jsx
import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

// This component mounts a Three.js scene into a small circular container
// and draws a textured Earth that slowly rotates on its Y axis.
function ThreeGlobe() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 140
    const height = container.clientHeight || 140

    // --- Scene / camera / renderer setup ----------------------------------
    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      35,
      width / height,
      0.1,
      100
    )
    camera.position.z = 3

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true, // let the card background show through
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // --- Earth mesh --------------------------------------------------------
    const textureLoader = new THREE.TextureLoader()

    // equirectangular world map (must exist at this path)
    const earthTexture = textureLoader.load('/textures/earth-map.jpg')

    const earthGeometry = new THREE.SphereGeometry(1, 64, 64)
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
    })

    const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial)
    // tilt the axis a bit like the real Earth
    earthMesh.rotation.z = 0.41 // ~23.5 degrees
    scene.add(earthMesh)

    // --- Lighting ----------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0x88ffbb, 0.7)
    scene.add(ambientLight)

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.1)
    mainLight.position.set(3, 2, 2)
    scene.add(mainLight)

    const rimLight = new THREE.DirectionalLight(0x00ff88, 0.4)
    rimLight.position.set(-2, -1, -3)
    scene.add(rimLight)

    // --- Animation loop ----------------------------------------------------
    let frameId

    const animate = () => {
      frameId = requestAnimationFrame(animate)

      // spin around Y axis – this is what makes it look like a globe
      earthMesh.rotation.y += 0.003

      renderer.render(scene, camera)
    }

    animate()

    // --- Handle resizes ----------------------------------------------------
    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || 140
      const h = container.clientHeight || 140

      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    // --- Cleanup on unmount ------------------------------------------------
    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()

      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }

      earthGeometry.dispose()
      earthMaterial.dispose()
      earthTexture.dispose?.()
      renderer.dispose()
    }
  }, [])

  return (
    <div className="globe-3d-shell" ref={containerRef}>
      {/* HUD-style overlay on top of the canvas */}
      <div className="globe-3d-overlay" />
    </div>
  )
}

// 🔥 THIS LINE IS THE IMPORTANT PART 🔥
export default ThreeGlobe
