import { Navigate, Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAuth } from '../context/AuthContext'

// Wraps all the app pages. If you're not logged in it sends you to /login,
// otherwise it shows the sidebar + the page.
function ProtectedLayout() {
  const { session, loading } = useAuth()

  if (loading) {
    return <div className="app-loading">Loading…</div>
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Outlet />
      </main>
    </div>
  )
}

export default ProtectedLayout
