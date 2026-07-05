import { NavLink } from 'react-router-dom'
import './Sidebar.css'

// Left icon rail. Home and Roadmaps go to real pages, the other two are
// placeholders for now (TODO: build Resources + Settings pages later).
function Sidebar() {
  return (
    <nav className="sidebar">
      {/* logo */}
      <div className="sidebar-logo" title="PathForge">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <line x1="7" y1="7" x2="19" y2="19" stroke="#6EE7B7" strokeWidth="1.6" />
          <circle cx="7" cy="7" r="4" fill="#0F0F0F" stroke="#6EE7B7" strokeWidth="1.6" />
          <circle cx="19" cy="19" r="4" fill="#6EE7B7" />
        </svg>
      </div>

      <NavLink to="/" className="sidebar-btn" title="Home" end>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" strokeWidth="1.5">
          <rect x="2.5" y="2.5" width="13" height="13" rx="2.5" />
        </svg>
      </NavLink>

      <NavLink to="/roadmap/fullstack" className="sidebar-btn" title="Roadmaps">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" strokeWidth="1.5">
          <line x1="3" y1="5" x2="15" y2="5" />
          <line x1="3" y1="9" x2="15" y2="9" />
          <line x1="3" y1="13" x2="15" y2="13" />
        </svg>
      </NavLink>

      <button className="sidebar-btn" title="Resources (coming soon)">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#6B7280" strokeWidth="1.5">
          <rect x="3" y="3" width="12" height="12" rx="2" />
          <line x1="6.5" y1="9" x2="11.5" y2="9" />
        </svg>
      </button>

      <button className="sidebar-btn" title="Settings (coming soon)">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#6B7280" strokeWidth="1.5">
          <rect x="4" y="4" width="10" height="10" rx="2" transform="rotate(45 9 9)" />
        </svg>
      </button>

      {/* user avatar sits at the bottom */}
      <div className="sidebar-avatar" title="Arjun">AR</div>
    </nav>
  )
}

export default Sidebar
