import { useState, useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Map,
  Library,
  Star,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'
import ProfileMenu from './ProfileMenu'
import { currentUser } from '../data/mockData'
import './Sidebar.css'

function Sidebar() {
  const [expanded, setExpanded] = useState(false) // starts as the icon-only rail
  const [menuOpen, setMenuOpen] = useState(false)
  const footerRef = useRef(null)

  // close the profile popup when you click anywhere outside of it
  useEffect(() => {
    if (!menuOpen) return
    function handleClickOutside(e) {
      if (footerRef.current && !footerRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [menuOpen])

  return (
    <nav className={expanded ? 'sidebar expanded' : 'sidebar'}>
      {/* logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo" title="PathForge">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <line x1="7" y1="7" x2="19" y2="19" stroke="#6EE7B7" strokeWidth="1.6" />
            <circle cx="7" cy="7" r="4" fill="#0F0F0F" stroke="#6EE7B7" strokeWidth="1.6" />
            <circle cx="19" cy="19" r="4" fill="#6EE7B7" />
          </svg>
        </div>
        {expanded && <span className="brand">PathForge</span>}
      </div>

      {/* nav links */}
      <div className="sidebar-nav">
        <NavLink to="/dashboard" className="nav-item" title="Home">
          <LayoutDashboard size={18} />
          {expanded && <span className="nav-label">Home</span>}
        </NavLink>

        <NavLink to="/roadmaps" className="nav-item" title="Roadmaps">
          <Map size={18} />
          {expanded && <span className="nav-label">Roadmaps</span>}
        </NavLink>

        {/* not built yet */}
        <button className="nav-item" title="Resources (coming soon)">
          <Library size={18} />
          {expanded && <span className="nav-label">Resources</span>}
        </button>

        <NavLink to="/starred" className="nav-item" title="Starred">
          <Star size={18} />
          {expanded && <span className="nav-label">Starred</span>}
        </NavLink>
      </div>

      {/* profile + popup */}
      <div className="sidebar-footer" ref={footerRef}>
        <button
          className="profile-btn"
          title={currentUser.name}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="avatar">{currentUser.initials}</span>
          {expanded && <span className="profile-name">{currentUser.name}</span>}
        </button>
        {menuOpen && <ProfileMenu onClose={() => setMenuOpen(false)} />}
      </div>

      {/* collapse / expand pill — sits on the rail border, half in / half out */}
      <button
        className="rail-pill"
        title={expanded ? 'Collapse' : 'Expand'}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <ChevronsLeft size={14} /> : <ChevronsRight size={14} />}
      </button>
    </nav>
  )
}

export default Sidebar
