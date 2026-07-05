import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Roadmaps from './pages/Roadmaps'
import Roadmap from './pages/Roadmap'
import Starred from './pages/Starred'

// Main layout: the icon rail on the left stays fixed, the page changes on the right.
function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/roadmaps" element={<Roadmaps />} />
          <Route path="/roadmap/:id" element={<Roadmap />} />
          <Route path="/starred" element={<Starred />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
