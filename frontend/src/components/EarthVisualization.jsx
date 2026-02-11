import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { debrisAPI } from '../services/api'
import './EarthVisualization.css'

export default function EarthVisualization() {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const debrisGroupRef = useRef(null)
  const [selectedDebris, setSelectedDebris] = useState(null)
  const raycasterRef = useRef(new THREE.Raycaster())
  const mouseRef = useRef(new THREE.Vector2())

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current?.clientWidth / containerRef.current?.clientHeight || 1,
      0.1,
      10000
    )
    camera.position.z = 2.5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(
      containerRef.current?.clientWidth || window.innerWidth,
      containerRef.current?.clientHeight || window.innerHeight
    )
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Create Earth with gradient
    const geometry = new THREE.SphereGeometry(1, 64, 64)
    const material = new THREE.MeshPhongMaterial({
      color: 0x2196f3,
      emissive: 0x0d47a1,
      shininess: 10
    })
    const earth = new THREE.Mesh(geometry, material)
    scene.add(earth)

    // Add atmosphere glow
    const atmosphereGeo = new THREE.SphereGeometry(1.05, 64, 64)
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.1
    })
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat)
    scene.add(atmosphere)

    // Add lighting
    const light = new THREE.DirectionalLight(0xffffff, 1.2)
    light.position.set(5, 3, 5)
    scene.add(light)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    // Add debris
    const debrisGroup = new THREE.Group()
    debrisGroupRef.current = debrisGroup
    scene.add(debrisGroup)

    // Fetch real debris data
    const loadDebris = async () => {
      try {
        const response = await debrisAPI.getAll()
        const debrisData = response.data.data

        debrisGroup.clear()

        debrisData.forEach((d, idx) => {
          const debrisGeo = new THREE.SphereGeometry(0.008, 8, 8)
          
          // Color based on risk level
          let color = 0x00ff88 // LOW - green
          if (d.riskLevel === 'MEDIUM') color = 0xffaa00
          else if (d.riskLevel === 'HIGH') color = 0xff6b6b
          else if (d.riskLevel === 'CRITICAL') color = 0xff0000

          const debrisMat = new THREE.MeshBasicMaterial({ color })
          const debris = new THREE.Mesh(debrisGeo, debrisMat)
          
          const theta = (d.longitude * Math.PI) / 180
          const phi = ((90 - d.latitude) * Math.PI) / 180
          const radius = 1.15 + (d.altitude / 36000) * 0.5 // Normalize altitude
          
          debris.position.x = radius * Math.sin(phi) * Math.cos(theta)
          debris.position.y = radius * Math.cos(phi)
          debris.position.z = radius * Math.sin(phi) * Math.sin(theta)
          
          debris.userData = d
          debrisGroup.add(debris)
        })
      } catch (error) {
        console.error('Failed to load debris:', error)
      }
    }

    loadDebris()
    const debrisInterval = setInterval(loadDebris, 60000) // Reload every minute

    // Mouse interaction
    const onMouseClick = (event) => {
      mouseRef.current.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1
      mouseRef.current.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1

      raycasterRef.current.setFromCamera(mouseRef.current, camera)
      const intersects = raycasterRef.current.intersectObjects(debrisGroup.children)

      if (intersects.length > 0) {
        setSelectedDebris(intersects[0].object.userData)
      }
    }

    renderer.domElement.addEventListener('click', onMouseClick)

    // Handle resize
    const handleResize = () => {
      const width = containerRef.current?.clientWidth || window.innerWidth
      const height = containerRef.current?.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', handleResize)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      earth.rotation.y += 0.0003
      atmosphere.rotation.y += 0.0002
      debrisGroup.rotation.y += 0.0001
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('click', onMouseClick)
      clearInterval(debrisInterval)
      renderer.dispose()
      if (containerRef.current && renderer.domElement.parentNode === containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <>
      <div ref={containerRef} className="earth-visualization"></div>
      {selectedDebris && (
        <div className="debris-info">
          <button className="close-btn" onClick={() => setSelectedDebris(null)}>×</button>
          <h3>{selectedDebris.name}</h3>
          <div className="info-row">
            <span className="label">ID:</span>
            <span>{selectedDebris.id}</span>
          </div>
          <div className="info-row">
            <span className="label">Type:</span>
            <span>{selectedDebris.type}</span>
          </div>
          <div className="info-row">
            <span className="label">Altitude:</span>
            <span>{selectedDebris.altitude.toFixed(1)} km</span>
          </div>
          <div className="info-row">
            <span className="label">Velocity:</span>
            <span>{selectedDebris.velocity.toFixed(2)} km/s</span>
          </div>
          <div className="info-row">
            <span className="label">Mass:</span>
            <span>{selectedDebris.mass.toFixed(2)} kg</span>
          </div>
          <div className={`info-row risk-${selectedDebris.riskLevel.toLowerCase()}`}>
            <span className="label">Risk Level:</span>
            <span className="risk-badge">{selectedDebris.riskLevel}</span>
          </div>
        </div>
      )}
    </>
  )
}
