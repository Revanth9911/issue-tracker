import { TRANSITIONS } from '../api.js';

const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');

export default function IssueCard({ issue, onStatus, onEdit, onDelete }) {
  const next = TRANSITIONS[issue.status];

  return (
    <article className="card issue">
      <header>
        <h3>{issue.title}</h3>
        <div className="badges">
          <span className={`badge priority-${slug(issue.priority)}`}>{issue.priority}</span>
          <span className={`badge status-${slug(issue.status)}`}>{issue.status}</span>
        </div>
      </header>

      {issue.description && <p className="desc">{issue.description}</p>}

      <footer>
        <small>
          {issue.assignee ? `Assigned to ${issue.assignee}` : 'Unassigned'} ·{' '}
          {new Date(issue.createdAt).toLocaleDateString()}
        </small>
        <div className="actions">
          {next.map((s) => (
            <button key={s} onClick={() => onStatus(issue, s)}>
              Move to {s}
            </button>
          ))}
          {issue.status !== 'Closed' && <button onClick={() => onEdit(issue)}>Edit</button>}
          <button className="danger" onClick={() => onDelete(issue)}>
            Delete
          </button>
        </div>
      </footer>
    </article>
  );
}
