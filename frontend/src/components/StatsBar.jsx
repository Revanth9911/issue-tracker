import { STATUSES } from '../api.js';

export default function StatsBar({ stats }) {
  return (
    <div className="stats">
      {STATUSES.map((s) => (
        <div key={s} className="stat">
          <strong>{stats?.[s] ?? 0}</strong>
          <span>{s}</span>
        </div>
      ))}
    </div>
  );
}
