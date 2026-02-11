// Mock space debris data - in production, this would come from NASA/ESA APIs
function generateMockDebris() {
  const debris = [];
  const altitudes = [400, 500, 600, 800, 1000, 2000, 35786];
  
  for (let i = 0; i < 50; i++) {
    const altitude = altitudes[Math.floor(Math.random() * altitudes.length)];
    debris.push({
      id: `DEBRIS_${String(i + 1).padStart(4, '0')}`,
      name: `Space Debris Object #${i + 1}`,
      altitude: altitude + Math.random() * 100,
      velocity: 7.5 + Math.random() * 0.5,
      inclination: Math.random() * 180,
      longitude: Math.random() * 360,
      latitude: (Math.random() - 0.5) * 180,
      mass: Math.random() * 100,
      size: Math.random() * 2,
      riskLevel: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'][Math.floor(Math.random() * 4)],
      lastUpdated: new Date(),
      type: ['satellite fragment', 'rocket body', 'collision debris', 'operational debris'][Math.floor(Math.random() * 4)]
    });
  }
  
  return debris;
}

export function getAllDebris() {
  return generateMockDebris();
}

export function getDebrisByRiskLevel(riskLevel) {
  const all = generateMockDebris();
  return all.filter(d => d.riskLevel === riskLevel.toUpperCase());
}

export function getDebrisStats() {
  const debris = generateMockDebris();
  
  return {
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
    averageVelocity: (debris.reduce((sum, d) => sum + d.velocity, 0) / debris.length).toFixed(2),
    timestamp: new Date()
  };
}
