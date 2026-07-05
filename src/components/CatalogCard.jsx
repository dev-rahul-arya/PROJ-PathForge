import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

// A roadmap card used on the Roadmaps list + Starred pages.
function CatalogCard({ roadmap }) {
  return (
    <Link to={`/roadmap/${roadmap.id}`} className="catalog-card">
      <div className="catalog-card-top">
        <span className={`cat-badge ${roadmap.category}`}>{roadmap.category}</span>
        {roadmap.starred && <Star size={16} fill="#FBBF24" stroke="#FBBF24" />}
      </div>
      <div className="catalog-card-title">{roadmap.title}</div>
      <p className="catalog-card-desc">{roadmap.description}</p>
      <div className="catalog-card-meta mono">
        {roadmap.nodeCount} nodes · {roadmap.author}
      </div>
    </Link>
  )
}

export default CatalogCard
