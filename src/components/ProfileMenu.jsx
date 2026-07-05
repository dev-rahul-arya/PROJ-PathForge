import { useNavigate } from 'react-router-dom'
import { User, GitFork, BarChart3, Settings, Sparkles, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// The little popup that shows when you click your avatar.
// Most actions are still placeholders (TODO), but Logout actually works.
function ProfileMenu({ onClose }) {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  const items = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'forks', label: 'My Forks', icon: GitFork },
    { key: 'usage', label: 'Usage', icon: BarChart3 },
    { key: 'settings', label: 'Settings', icon: Settings },
  ]

  function handleClick(key) {
    console.log('profile menu clicked:', key) // TODO: navigate to real pages
    onClose()
  }

  async function handleLogout() {
    await signOut()
    onClose()
    navigate('/')
  }

  return (
    <div className="profile-menu">
      {items.map((item) => (
        <button
          key={item.key}
          className="profile-menu-item"
          onClick={() => handleClick(item.key)}
        >
          <item.icon size={16} />
          <span>{item.label}</span>
        </button>
      ))}

      <div className="profile-menu-sep" />

      <button
        className="profile-menu-item upgrade"
        onClick={() => handleClick('upgrade')}
      >
        <Sparkles size={16} />
        <span>Upgrade to Pro</span>
      </button>

      <div className="profile-menu-sep" />

      <button className="profile-menu-item logout" onClick={handleLogout}>
        <LogOut size={16} />
        <span>Logout</span>
      </button>
    </div>
  )
}

export default ProfileMenu
