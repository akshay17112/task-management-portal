function StatCard({ label, value, icon }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <div className="stat-info">
        <span className="stat-num">{value ?? '-'}</span>
        <span className="stat-lbl">{label}</span>
      </div>
    </div>
  );
}
export default function Dashboard({ stats }) {
  return (
    <div className="dashboard">
      <StatCard label="Total Tasks" value={stats?.total} icon="📋" />
      <StatCard label="Pending" value={stats?.pending} icon="⏳" />
      <StatCard label="In Progress"value={stats?.in_progress}icon="🔄" />
      <StatCard label="Completed" value={stats?.completed}icon="✅" />
    </div>
  );
}
