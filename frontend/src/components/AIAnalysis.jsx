import React, { useState, useEffect } from 'react'
import { debrisAPI } from '../services/api'
import './AIAnalysis.css'

export default function AIAnalysis() {
  const [analysis, setAnalysis] = useState(null)
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('analysis')
  const [error, setError] = useState(null)

  const fetchAnalysis = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await debrisAPI.analyze()
      setAnalysis(response.data)
    } catch (err) {
      setError('Failed to fetch analysis: ' + err.message)
    }
    setLoading(false)
  }

  const fetchInsights = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await debrisAPI.getInsights()
      setInsights(response.data)
    } catch (err) {
      setError('Failed to fetch insights: ' + err.message)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchAnalysis()
  }, [])

  return (
    <div className="ai-analysis-container">
      <h2>🤖 AI Analysis</h2>
      
      <div className="tab-buttons">
        <button
          className={`tab-btn ${activeTab === 'analysis' ? 'active' : ''}`}
          onClick={() => { setActiveTab('analysis'); fetchAnalysis(); }}
        >
          Risk Analysis
        </button>
        <button
          className={`tab-btn ${activeTab === 'insights' ? 'active' : ''}`}
          onClick={() => { setActiveTab('insights'); fetchInsights(); }}
        >
          Insights
        </button>
      </div>

      <div className="analysis-content">
        {loading && <div className="loading">Analyzing with Claude AI...</div>}
        {error && <div className="error">{error}</div>}
        
        {!loading && activeTab === 'analysis' && analysis && (
          <div className="analysis-text">
            <div className="ai-response">{analysis.analysis}</div>
            <div className="metadata">
              <span>Analyzed {analysis.debrisCount} high-risk objects</span>
              <span className="model">Claude 3.5 Sonnet</span>
            </div>
          </div>
        )}

        {!loading && activeTab === 'insights' && insights && (
          <div className="insights-text">
            <div className="ai-response">{insights.insights}</div>
            <div className="metadata">
              <span>Dataset: {insights.debrisCount} tracked objects</span>
              <span className="model">Claude 3.5 Sonnet</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
