import "../styles/StatsBar.css";

export default function StatsBar({ total, filtered, searchQuery }) {
  const stats = [
    {
      label: "Total de Membros",
      value: total || 0,
      icon: "👥",
      color: "blue"
    },
    {
      label: "Resultados",
      value: searchQuery ? filtered : total,
      icon: "🔎",
      color: "green"
    },
    {
      label: "Equipe",
      value: "TeamBase",
      icon: "🏢",
      color: "purple"
    },
    {
      label: "Sistema",
      value: "Online",
      icon: "🚀",
      color: "orange"
    }
  ];

  return (
    <div className="stats-bar">
      {stats.map((s, i) => (
        <div
          className={`stat-card stat-card--${s.color}`}
          key={i}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="stat-icon">{s.icon}</div>

          <div className="stat-content">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>

          <div className="stat-glow" />
        </div>
      ))}
    </div>
  );
}