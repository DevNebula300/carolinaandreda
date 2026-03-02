import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import PasswordGate from './components/PasswordGate'
import Home from './pages/Home'
import MoodBoard from './pages/MoodBoard'
import './App.css'

function App() {
  const [unlocked, setUnlocked] = useState(false)

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />
  }

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mood-board" element={<MoodBoard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
