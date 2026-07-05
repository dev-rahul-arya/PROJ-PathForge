import { useState } from 'react'
import { Check, X } from 'lucide-react'

// Simple share popup. The link is a random dummy for now
// (real share links get generated on the backend later).
function ShareModal({ link, onClose }) {
  const [copied, setCopied] = useState(false)

  function copyLink() {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="share-card" onClick={(e) => e.stopPropagation()}>
        <div className="share-head">
          <h2 className="modal-title">Share this roadmap</h2>
          <button className="panel-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <p className="share-desc">Anyone with the link can view this roadmap.</p>

        <div className="share-row">
          <input className="share-input mono" value={link} readOnly />
          <button className="btn btn-primary share-copy" onClick={copyLink}>
            {copied ? (
              <>
                <Check size={16} /> Copied
              </>
            ) : (
              'Copy link'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ShareModal
