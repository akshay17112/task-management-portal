export default function TaskFilters({ filters, onChange, onExport, selectedCount, onBulkDelete }) {
  const hasFilters = filters.search || filters.status || filters.priority;

  return (
    <div className="filter-row">
      <div className="filter-left">
        <input
          className="input"
          type="text"
          placeholder="Search by title"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          style={{ flex: 1, minWidth: '160px' }}
        />

        <select
          className="input select"
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          className="input select"
          value={filters.priority}
          onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        >
          <option value="">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {hasFilters && (
          <button className="btn btn-ghost" onClick={() => onChange({ search: '', status: '', priority: '' })}>
            ✕ Clear
          </button>
        )}
      </div>

      <div className="filter-right">
        {selectedCount > 0 && (
          <button className="btn btn-danger" onClick={onBulkDelete}>
            🗑 Delete ({selectedCount})
          </button>
        )}
        <button className="btn btn-ghost" onClick={onExport}>⬇ Export CSV</button>
      </div>
    </div>
  );
}
