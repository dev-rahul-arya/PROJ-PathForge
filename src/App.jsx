import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Roadmap from './pages/Roadmap'

// Main layout: the icon rail on the left stays fixed, the page changes on the right.
function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/roadmap/:id" element={<Roadmap />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
