import { X } from 'lucide-react'

// colors for the little resource-type badges
const BADGE_COLORS = {
  video: { bg: 'rgba(129,140,248,0.15)', color: '#818CF8' },
  article: { bg: 'rgba(251,191,36,0.15)', color: '#FBBF24' },
  docs: { bg: 'rgba(96,165,250,0.15)', color: '#60A5FA' },
  course: { bg: 'rgba(248,113,113,0.15)', color: '#F87171' },
  project: { bg: 'rgba(110,231,183,0.15)', color: '#6EE7B7' },
}

function badgeStyle(type) {
  const c = BADGE_COLORS[type] || BADGE_COLORS.article
  return { background: c.bg, color: c.color }
}

const STATUS_OPTIONS = [
  { key: 'notstarted', label: 'Not Started' },
  { key: 'inprogress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
]

function SidePanel({ node, onClose, onStatusChange, onAddResource }) {
  return (
    <div className="side-panel">
      <div className="panel-head">
        <h2 className="panel-title mono">{node.label}</h2>
        <button className="panel-close" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <p className="panel-desc">{node.description}</p>

      {/* status buttons */}
      <div className="status-row">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.key}
            className={node.status === opt.key ? `status-btn ${opt.key} active` : 'status-btn'}
            onClick={() => onStatusChange(opt.key)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* default resources */}
      <div className="panel-label">Default Resources</div>
      <div className="res-list">
        {node.resources.map((res, i) => (
          <div className="res-item" key={i}>
            <div className="res-fav mono">{res.favicon}</div>
            <div className="res-text">
              <div className="res-title">{res.title}</div>
              <div className="res-source">{res.source}</div>
            </div>
            <span className="res-badge" style={badgeStyle(res.type)}>
              {res.type}
            </span>
          </div>
        ))}
      </div>

      <button className="add-res-btn" onClick={onAddResource}>
        + Add your resource
      </button>

      {/* user's own resources */}
      <div className="panel-label">Your Resources</div>
      <div className="res-list">
        {node.userResources.length === 0 && (
          <div className="res-empty">Nothing yet — add what you used to learn this.</div>
        )}
        {node.userResources.map((res, i) => (
          <div className="res-item user" key={i}>
            <div className="res-fav user mono">{res.favicon}</div>
            <div className="res-text">
              <div className="res-title">{res.title}</div>
              <div className="res-source">{res.url}</div>
            </div>
          </div>
        ))}
      </div>

      {/* notes */}
      <div className="panel-label">Notes</div>
      <textarea
        className="panel-notes"
        placeholder="What clicked? What confused you?"
      />

      <div className="panel-date mono">
        {node.status === 'done' ? 'Completed · Jun 28, 2026' : 'Not completed yet'}
      </div>
    </div>
  )
}

export default SidePanel
