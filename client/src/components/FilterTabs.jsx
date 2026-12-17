const TABS = [
  { key: 'all', label: 'All Tasks' },
  { key: 'pending', label: 'Pending Tasks' },
  { key: 'completed', label: 'Completed Tasks' },
];

export default function FilterTabs({ active, onChange, counts }) {
  const countFor = (key) => {
    if (key === 'all') return counts.total;
    if (key === 'pending') return counts.pending;
    return counts.completed;
  };

  return (
    <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          aria-selected={active === tab.key}
          className={`filter-tab ${active === tab.key ? 'filter-tab--active' : ''}`}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
          <span className="filter-tab__count">{countFor(tab.key)}</span>
        </button>
      ))}
    </div>
  );
}
