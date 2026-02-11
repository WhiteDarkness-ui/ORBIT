import { useEffect, useRef } from 'react'
import './App.css'
import EarthVisualization from './components/EarthVisualization'
import DebrisStats from './components/DebrisStats'
import AIAnalysis from './components/AIAnalysis'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🛰️ ORBIT Scout</h1>
        <p>Real-Time Space Debris Detection & Visualization</p>
      </header>
      <main className="app-main">
        <EarthVisualization />
        <aside className="app-sidebar">
          <DebrisStats />
          <AIAnalysis />
        </aside>
      </main>
    </div>
  )
}

export default App
