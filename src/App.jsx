import { Routes, Route } from 'react-router-dom'
import ProtectedLayout from './components/ProtectedLayout'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Roadmaps from './pages/Roadmaps'
import Roadmap from './pages/Roadmap'
import Starred from './pages/Starred'

function App() {
  return (
    <Routes>
      {/* public pages (no sidebar) */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/signup" element={<Auth mode="signup" />} />

      {/* app pages (need login, show the sidebar) */}
      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/roadmaps" element={<Roadmaps />} />
        <Route path="/roadmap/:id" element={<Roadmap />} />
        <Route path="/starred" element={<Starred />} />
      </Route>
    </Routes>
  )
}

export default App
