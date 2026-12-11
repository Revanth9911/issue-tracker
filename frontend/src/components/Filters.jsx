import { STATUSES, PRIORITIES } from '../api.js';

export default function Filters({ filters, onChange }) {
  const set = (field) => (e) => onChange({ ...filters, [field]: e.target.value, page: 1 });

  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search title or description..."
        value={filters.q}
        onChange={set('q')}
      />
      <select value={filters.status} onChange={set('status')} aria-label="Filter by status">
        <option value="">All statuses</option>
        {STATUSES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <select value={filters.priority} onChange={set('priority')} aria-label="Filter by priority">
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => (
          <option key={p}>{p}</option>
        ))}
      </select>
    </div>
  );
}
