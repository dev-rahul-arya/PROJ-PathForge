import { Link } from 'react-router-dom'

// A card for one active roadmap. Clicking it opens that roadmap.
function RoadmapCard({ roadmap }) {
  // fill in the little squares based on how far along you are (4 squares total)
  const filledDots = Math.round(roadmap.percent / 25)
  const dots = [0, 1, 2, 3].map((i) => (
    <span key={i} className={i < filledDots ? 'dot dot-on' : 'dot'} />
  ))

  return (
    <Link to={`/roadmap/${roadmap.id}`} className="roadmap-card">
      <div className="roadmap-card-top">
        <div className="roadmap-card-title">{roadmap.title}</div>
        <div className="dots">{dots}</div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: roadmap.percent + '%' }} />
      </div>

      <div className="roadmap-card-bottom">
        <span className="mono">
          {roadmap.done} of {roadmap.total} nodes done
        </span>
        <span>{roadmap.last}</span>
      </div>
    </Link>
  )
}

export default RoadmapCard
