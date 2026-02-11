import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './EarthVisualization.css'

export default function EarthVisualization() {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene()
    sceneRef.current = scene

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      10000
    )
    camera.position.z = 2.5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 1)
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Create Earth
    const geometry = new THREE.SphereGeometry(1, 64, 64)
    const material = new THREE.MeshPhongMaterial({
      color: 0x4a90e2,
      emissive: 0x112244,
      shininess: 5
    })
    const earth = new THREE.Mesh(geometry, material)
    scene.add(earth)

    // Add lighting
    const light = new THREE.DirectionalLight(0xffffff, 1)
    light.position.set(5, 3, 5)
    scene.add(light)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    // Add some sample debris
    const debrisGroup = new THREE.Group()
    scene.add(debrisGroup)

    for (let i = 0; i < 20; i++) {
      const debrisGeo = new THREE.SphereGeometry(0.01, 8, 8)
      const debrisMat = new THREE.MeshBasicMaterial({ color: Math.random() * 0xffffff })
      const debris = new THREE.Mesh(debrisGeo, debrisMat)
      
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      debris.position.x = 1.2 * Math.sin(phi) * Math.cos(theta)
      debris.position.y = 1.2 * Math.sin(phi) * Math.sin(theta)
      debris.position.z = 1.2 * Math.cos(phi)
      
      debrisGroup.add(debris)
    }

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      earth.rotation.y += 0.0005
      debrisGroup.rotation.y += 0.0003
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className="earth-visualization"></div>
}
