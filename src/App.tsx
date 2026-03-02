import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MoodBoard from './pages/MoodBoard'
import './App.css'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mood-board" element={<MoodBoard />} />
      </Routes>
    </div>
  )
}


export default App
