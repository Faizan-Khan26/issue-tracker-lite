const STATUS_OPTIONS = ['All', 'Open', 'In Progress', 'Resolved'];
const PRIORITY_OPTIONS = ['All', 'Low', 'Medium', 'High', 'Critical'];

export default function IssueFilters({ filters, onChange, onReset }) {
  const hasActiveFilters =
    filters.status !== 'All' || filters.priority !== 'All' || filters.search.trim() !== '';

  return (
    <section className="filters-bar" aria-label="Filter issues">
      <input
        type="search"
        className="input search-input"
        placeholder="Search title, description, or assignee..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        aria-label="Search issues"
      />

      <select
        className="input select-input"
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
        aria-label="Filter by status"
      >
        {STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>
            Status: {status}
          </option>
        ))}
      </select>

      <select
        className="input select-input"
        value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        aria-label="Filter by priority"
      >
        {PRIORITY_OPTIONS.map((priority) => (
          <option key={priority} value={priority}>
            Priority: {priority}
          </option>
        ))}
      </select>

      {hasActiveFilters && (
        <button type="button" className="btn btn-secondary" onClick={onReset}>
          Clear
        </button>
      )}
    </section>
  );
}
