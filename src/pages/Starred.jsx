import CatalogCard from '../components/CatalogCard'
import { allRoadmaps } from '../data/mockData'
import './Roadmaps.css'

// Community roadmaps the user has starred.
function Starred() {
  const list = allRoadmaps.filter((r) => r.starred)

  return (
    <div className="catalog-page">
      <h1 className="catalog-heading">Starred Roadmaps</h1>
      <p className="catalog-sub">Community roadmaps you've starred.</p>

      <div className="catalog-grid">
        {list.length === 0 && (
          <p className="catalog-empty">You haven't starred any roadmaps yet.</p>
        )}
        {list.map((r) => (
          <CatalogCard key={r.id} roadmap={r} />
        ))}
      </div>
    </div>
  )
}

export default Starred
