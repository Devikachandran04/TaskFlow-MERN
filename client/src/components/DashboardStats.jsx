export default function DashboardStats({ stats }) {
  const cards = [
    { key: 'total', label: 'Total Tasks', icon: 'list', tone: 'total' },
    { key: 'pending', label: 'Pending Tasks', icon: 'clock', tone: 'pending' },
    { key: 'completed', label: 'Completed Tasks', icon: 'check', tone: 'completed' },
  ];

  const icons = {
    list: (
      <>
        <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </>
    ),
    check: (
      <>
        <path d="M22 11.1V12a10 10 0 1 1-5.9-9.1" />
        <path d="M22 4L12 14l-3-3" />
      </>
    ),
  };

  return (
    <section className="stats" aria-label="Task statistics">
      {cards.map((card) => (
        <div className={`stat-card stat-card--${card.tone}`} key={card.key}>
          <div className="stat-card__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {icons[card.icon]}
            </svg>
          </div>
          <div>
            <span className="stat-card__value">{stats[card.key]}</span>
            <span className="stat-card__label">{card.label}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
