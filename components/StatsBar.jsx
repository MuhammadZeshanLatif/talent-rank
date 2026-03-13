export default function StatsBar() {
  return (
    <div className="stats-section">
      <div className="stats-bar">
        <p className="stats-label">Trusted. Tested. Proven.</p>
        <div className="stats-sep" />
        <div className="stat">
          <div className="stat-num">500K+</div>
          <div className="stat-desc">Assessments Taken</div>
        </div>
        <div className="stats-sep" />
        <div className="stat">
          <div className="stat-num">92%</div>
          <div className="stat-desc">Accuracy Rate</div>
        </div>
        <div className="stats-sep" />
        <div className="stat">
          <div className="stat-num">4.9</div>
          <div className="stat-desc">Satisfaction</div>
        </div>
      </div>
    </div>
  );
}
