export default function StatsBar({ stats }) {
  const cards = [
    { label: 'Total Issues', value: stats.total, tone: 'total' },
    { label: 'Open', value: stats.open, tone: 'open' },
    { label: 'In Progress', value: stats.inProgress, tone: 'progress' },
    { label: 'Resolved', value: stats.resolved, tone: 'resolved' },
  ];

  return (
    <section className="stats-grid" aria-label="Issue statistics">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card stat-${card.tone}`}>
          <span className="stat-label">{card.label}</span>
          <strong className="stat-value">{card.value}</strong>
        </div>
      ))}
    </section>
  );
}
