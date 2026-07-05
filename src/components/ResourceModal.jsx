import { Play } from 'lucide-react'

// Figure out a rough preview from the pasted link.
// (The real version would fetch the page title/thumbnail — for now we just
// guess the type from the URL.)
function guessResource(url) {
  const lower = url.toLowerCase()
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return { provider: 'YouTube', type: 'video', title: 'YouTube video' }
  }
  if (lower.includes('github.com')) {
    return { provider: 'GitHub', type: 'project', title: 'GitHub repository' }
  }
  return { provider: 'Website', type: 'article', title: 'Web article' }
}

function ResourceModal({ nodeTitle, url, setUrl, onClose, onSave }) {
  const hasUrl = url.trim().length > 0
  const preview = hasUrl ? guessResource(url) : null

  return (
    // click the dark backdrop to close, but not the card itself
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">
          How did you learn <span className="mono modal-node">{nodeTitle}</span>?
        </h2>

        <input
          className="modal-input mono"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a link — YouTube, docs, article, anything"
        />

        {hasUrl && (
          <div className="modal-preview">
            <div className="preview-thumb">
              <Play size={20} fill="#6EE7B7" stroke="#6EE7B7" />
            </div>
            <div className="preview-text">
              <div className="preview-provider">{preview.provider}</div>
              <div className="preview-title">{preview.title}</div>
              <div className="preview-url mono">{url}</div>
            </div>
            <span className="res-badge preview-badge">{preview.type}</span>
          </div>
        )}

        <textarea className="modal-notes" placeholder="Any notes for yourself?" />

        <div className="modal-actions">
          <button className="btn btn-primary" onClick={() => onSave(preview)}>
            Save &amp; Mark Done
          </button>
          <button className="modal-skip" onClick={onClose}>
            Skip for now
          </button>
        </div>

        <div className="modal-hint">
          This builds your learning record — only visible to you unless you share.
        </div>
      </div>
    </div>
  )
}

export default ResourceModal
