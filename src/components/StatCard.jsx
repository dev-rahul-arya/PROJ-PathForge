// One stat box on the dashboard (number + label).
function StatCard({ value, label, flame }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        {flame && (
          <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
            <path
              d="M8 1 C10 4 12 5 12 9 A4 4 0 0 1 4 9 C4 6 6 6 6 4 C7 5 8 5 8 1 Z"
              fill="#F87171"
              opacity="0.9"
            />
          </svg>
        )}
        <span className="stat-value mono">{value}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default StatCard
