import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import RoadmapCard from '../components/RoadmapCard'
import Heatmap from '../components/Heatmap'
import { currentUser, stats, roadmaps, heatmap, lastNode } from '../data/mockData'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      {/* greeting */}
      <h1 className="greeting">Good morning, {currentUser.name}</h1>
      <p className="greeting-sub">Your roadmap. Your pace. Your proof.</p>

      {/* stat cards */}
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.label} value={s.value} label={s.label} flame={s.flame} />
        ))}
      </div>

      {/* active roadmaps */}
      <div className="section">
        <div className="section-title">Active Roadmaps</div>
        <div className="roadmaps-grid">
          {roadmaps.map((r) => (
            <RoadmapCard key={r.id} roadmap={r} />
          ))}
        </div>
      </div>

      {/* weekly activity */}
      <div className="section">
        <div className="section-title">Weekly Activity</div>
        <Heatmap weeks={heatmap} />
      </div>

      {/* continue where you left off */}
      <div className="section">
        <div className="section-title">Continue Where You Left Off</div>
        <div className="continue-card">
          <div className="continue-left">
            <div className="continue-icon">
              <span className="continue-dot" />
            </div>
            <div>
              <div className="continue-node mono">{lastNode.title}</div>
              <div className="continue-meta">
                {lastNode.roadmapTitle} · {lastNode.status}
              </div>
            </div>
          </div>
          <div className="continue-actions">
            <Link to={`/roadmap/${lastNode.roadmapId}`} className="btn btn-outline">
              View node
            </Link>
            {/* TODO: wire this up once the roadmap page + modal exist */}
            <button className="btn btn-primary">Mark done</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
