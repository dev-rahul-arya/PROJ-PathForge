// GitHub-style activity heatmap. Takes a 2D array of activity levels (0-4).

// pick a green shade for each activity level
function shade(level) {
  if (level <= 0) return '#1A1A1A'
  if (level === 1) return 'rgba(110,231,183,0.22)'
  if (level === 2) return 'rgba(110,231,183,0.5)'
  if (level === 3) return 'rgba(110,231,183,0.75)'
  return '#6EE7B7'
}

function Heatmap({ weeks }) {
  return (
    <div className="heatmap-card">
      <div className="heatmap-grid">
        {weeks.map((days, c) => (
          <div key={c} className="heatmap-col">
            {days.map((level, r) => (
              <div
                key={r}
                className="heatmap-cell"
                style={{ background: shade(level) }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="heatmap-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className="legend-box"
            style={{ background: shade(level) }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export default Heatmap
