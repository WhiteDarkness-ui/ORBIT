import React, { useState, useEffect } from 'react'
import { debrisAPI } from '../services/api'
import './DebrisStats.css'

export default function DebrisStats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await debrisAPI.getStats()
        setStats(response.data.data)
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    fetchStats()
    const interval = setInterval(fetchStats, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  if (loading) return <div className="stats-container">Loading...</div>
  if (error) return <div className="stats-container">Error: {error}</div>
  if (!stats) return null

  return (
    <div className="stats-container">
      <h2>🛰️ Debris Statistics</h2>
      
      <div className="stat-grid">
        <div className="stat-card total">
          <div className="stat-value">{stats.totalCount}</div>
          <div className="stat-label">Total Objects</div>
        </div>

        <div className="stat-card">
          <div className="stat-value risk-low">{stats.byRiskLevel.LOW}</div>
          <div className="stat-label">Low Risk</div>
        </div>

        <div className="stat-card">
          <div className="stat-value risk-medium">{stats.byRiskLevel.MEDIUM}</div>
          <div className="stat-label">Medium Risk</div>
        </div>

        <div className="stat-card">
          <div className="stat-value risk-high">{stats.byRiskLevel.HIGH}</div>
          <div className="stat-label">High Risk</div>
        </div>

        <div className="stat-card">
          <div className="stat-value risk-critical">{stats.byRiskLevel.CRITICAL}</div>
          <div className="stat-label">Critical Risk</div>
        </div>
      </div>

      <div className="stat-section">
        <h3>Debris by Orbit Type</h3>
        <div className="orbit-stats">
          <div className="orbit-stat">
            <span>LEO</span>
            <span className="orbit-count">{stats.byAltitude['LEO (Low Earth Orbit)']}</span>
          </div>
          <div className="orbit-stat">
            <span>MEO</span>
            <span className="orbit-count">{stats.byAltitude['MEO (Medium Earth Orbit)']}</span>
          </div>
          <div className="orbit-stat">
            <span>GEO</span>
            <span className="orbit-count">{stats.byAltitude['GEO (Geostationary)']}</span>
          </div>
        </div>
      </div>

      <div className="stat-section">
        <p className="average-velocity">⚡ Avg Velocity: {stats.averageVelocity} km/s</p>
      </div>
    </div>
  )
}
