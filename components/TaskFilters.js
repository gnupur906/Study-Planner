"use client";
export default function TaskFilters({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap gap-3">
      <input
        type="text"
        placeholder="Search tasks..."
        className="input w-48"
        value={filters.search}
        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
      />
      <select
        className="input w-32"
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="">All Types</option>
        <option>DSA</option>
        <option>Subject</option>
        <option>Interview</option>
      </select>
      <select
        className="input w-32"
        value={filters.priority}
        onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
      >
        <option value="">All Priorities</option>
        <option>low</option>
        <option>medium</option>
        <option>high</option>
      </select>
      <select
        className="input w-32"
        value={filters.status}
        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
      >
        <option value="">All Status</option>
        <option>pending</option>
        <option>completed</option>
      </select>
      <button
        onClick={() =>
          setFilters({ search: "", type: "", priority: "", status: "" })
        }
        className="btn-secondary"
      >
        Clear
      </button>
    </div>
  );
}
