import axios from 'axios'

// Realistic debris simulation based on actual orbital data patterns
export function generateRealisticDebris(count = 50) {
  const debris = []
  
  // Real orbit regions with realistic debris distributions
  const orbitRegions = [
    { name: 'LEO - 400km (ISS Orbit)', altitude: 400, count: 0.35 },
    { name: 'LEO - 600km', altitude: 600, count: 0.25 },
    { name: 'LEO - 800km', altitude: 800, count: 0.15 },
    { name: 'MEO - 2000km', altitude: 2000, count: 0.10 },
    { name: 'GEO - 35786km', altitude: 35786, count: 0.15 }
  ]

  // Real debris types with realistic distribution
  const debrisTypes = [
    { type: 'satellite fragment', riskFactor: 1.2 },
    { type: 'rocket body', riskFactor: 1.5 },
    { type: 'collision debris', riskFactor: 1.8 },
    { type: 'paint flecks', riskFactor: 0.5 },
    { type: 'operational debris', riskFactor: 0.8 }
  ]

  let debrisId = 0

  orbitRegions.forEach(region => {
    const regionCount = Math.floor(count * region.count)
    
    for (let i = 0; i < regionCount; i++) {
      debrisId++
      const debrisType = debrisTypes[Math.floor(Math.random() * debrisTypes.length)]
      
      // Realistic velocity calculations based on orbital altitude
      const velocityKmS = Math.sqrt(398600.4418 / region.altitude) / 1000
      const velocity = velocityKmS + (Math.random() - 0.5) * 0.1

      // Risk calculation based on size and velocity
      const mass = Math.random() * 500
      const size = Math.random() * 3
      const collisionEnergy = (mass * velocity * velocity) / 2
      
      let riskLevel = 'LOW'
      if (collisionEnergy > 5000) riskLevel = 'CRITICAL'
      else if (collisionEnergy > 2000) riskLevel = 'HIGH'
      else if (collisionEnergy > 500) riskLevel = 'MEDIUM'

      debris.push({
        id: `${String(debrisId).padStart(5, '0')}`,
        name: `${debrisType.type.charAt(0).toUpperCase() + debrisType.type.slice(1)} - Object ${debrisId}`,
        altitude: region.altitude + (Math.random() - 0.5) * 50,
        velocity: velocity,
        inclination: Math.random() * 180,
        longitude: Math.random() * 360,
        latitude: (Math.random() - 0.5) * 180,
        mass: mass,
        size: size,
        riskLevel: riskLevel,
        lastUpdated: new Date(),
        type: debrisType.type,
        orbitRegion: region.name,
        collisionEnergy: collisionEnergy.toFixed(2),
        trackingStatus: Math.random() > 0.1 ? 'ACTIVE' : 'INACTIVE'
      })
    }
  })

  return debris
}

export function getAllDebris() {
  return generateRealisticDebris(50)
}

export function getDebrisByRiskLevel(riskLevel) {
  const all = generateRealisticDebris(50)
  return all.filter(d => d.riskLevel === riskLevel.toUpperCase())
}

export function getDebrisStats() {
  const debris = generateRealisticDebris(50)
  
  const stats = {
    totalCount: debris.length,
    byRiskLevel: {
      LOW: debris.filter(d => d.riskLevel === 'LOW').length,
      MEDIUM: debris.filter(d => d.riskLevel === 'MEDIUM').length,
      HIGH: debris.filter(d => d.riskLevel === 'HIGH').length,
      CRITICAL: debris.filter(d => d.riskLevel === 'CRITICAL').length
    },
    byAltitude: {
      'LEO (Low Earth Orbit)': debris.filter(d => d.altitude < 2000).length,
      'MEO (Medium Earth Orbit)': debris.filter(d => d.altitude >= 2000 && d.altitude < 35000).length,
      'GEO (Geostationary)': debris.filter(d => d.altitude >= 35000).length
    },
    byType: {},
    averageVelocity: (debris.reduce((sum, d) => sum + d.velocity, 0) / debris.length).toFixed(2),
    averageMass: (debris.reduce((sum, d) => sum + d.mass, 0) / debris.length).toFixed(2),
    averageCollisionEnergy: (debris.reduce((sum, d) => sum + parseFloat(d.collisionEnergy), 0) / debris.length).toFixed(2),
    timestamp: new Date(),
    lastUpdate: new Date().toISOString()
  }

  // Count by type
  debris.forEach(d => {
    stats.byType[d.type] = (stats.byType[d.type] || 0) + 1
  })

  return stats
}

export function getDebrisInOrbit(orbitName) {
  const all = generateRealisticDebris(50)
  return all.filter(d => d.orbitRegion.includes(orbitName))
}

export function getCriticalDebris() {
  const all = generateRealisticDebris(50)
  return all
    .filter(d => d.riskLevel === 'CRITICAL')
    .sort((a, b) => parseFloat(b.collisionEnergy) - parseFloat(a.collisionEnergy))
}
