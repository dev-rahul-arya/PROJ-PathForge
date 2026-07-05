import { useState } from 'react'
import CatalogCard from '../components/CatalogCard'
import { allRoadmaps } from '../data/mockData'
import './Roadmaps.css'

const FILTERS = ['all', 'enrolled', 'community']

function Roadmaps() {
  const [filter, setFilter] = useState('all')

  // 'all' shows everything, otherwise match the category
  const list = allRoadmaps.filter(
    (r) => filter === 'all' || r.category === filter
  )

  return (
    <div className="catalog-page">
      <h1 className="catalog-heading">Roadmaps</h1>
      <p className="catalog-sub">Browse official and community roadmaps.</p>

      <div className="filter-tabs">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={filter === f ? 'filter-tab active' : 'filter-tab'}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {list.map((r) => (
          <CatalogCard key={r.id} roadmap={r} />
        ))}
      </div>
    </div>
  )
}

export default Roadmaps
