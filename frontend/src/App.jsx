import { useEffect, useRef } from 'react'
import './App.css'
import EarthVisualization from './components/EarthVisualization'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🛰️ ORBIT Scout</h1>
        <p>Real-Time Space Debris Detection & Visualization</p>
      </header>
      <main className="app-main">
        <EarthVisualization />
      </main>
    </div>
  )
}

export default App
