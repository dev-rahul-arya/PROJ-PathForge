import { User, GitFork, BarChart3, Settings, Sparkles, LogOut } from 'lucide-react'

// The little popup that shows when you click your avatar.
// For now the actions just close the menu (TODO: hook these up to real pages).
function ProfileMenu({ onClose }) {
  const items = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'forks', label: 'My Forks', icon: GitFork },
    { key: 'usage', label: 'Usage', icon: BarChart3 },
    { key: 'settings', label: 'Settings', icon: Settings },
  ]

  function handleClick(key) {
    console.log('profile menu clicked:', key) // TODO: navigate somewhere
    onClose()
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

      <button
        className="profile-menu-item logout"
        onClick={() => handleClick('logout')}
      >
        <LogOut size={16} />
        <span>Logout</span>
      </button>
    </div>
  )
}

export default ProfileMenu
