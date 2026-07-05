import { useParams, Link } from 'react-router-dom'

// Placeholder for now. The real node-graph canvas + side panel + modal
// come next (this is the core screen from the mockup).
function Roadmap() {
  const { id } = useParams()

  return (
    <div style={{ padding: 40 }}>
      <Link to="/" style={{ color: 'var(--muted)', fontSize: 13 }}>
        ← Back to dashboard
      </Link>
      <h1 style={{ color: 'var(--text-strong)', marginTop: 16 }}>
        Roadmap: {id}
      </h1>
      <p style={{ color: 'var(--muted)' }}>
        The roadmap canvas is coming next.
      </p>
    </div>
  )
}

export default Roadmap
