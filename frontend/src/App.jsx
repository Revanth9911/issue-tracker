import { useCallback, useEffect, useState } from 'react';
import * as api from './api.js';
import IssueForm from './components/IssueForm.jsx';
import IssueCard from './components/IssueCard.jsx';
import Filters from './components/Filters.jsx';
import StatsBar from './components/StatsBar.jsx';

const LIMIT = 10;

export default function App() {
  const [filters, setFilters] = useState({ q: '', status: '', priority: '', page: 1 });
  const [data, setData] = useState({ items: [], total: 0, pages: 1 });
  const [stats, setStats] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [list, s] = await Promise.all([
        api.listIssues({ ...filters, limit: LIMIT }),
        api.getStats(),
      ]);
      if (filters.page > list.pages) {
        setFilters((current) => ({ ...current, page: list.pages }));
        return;
      }
      setData(list);
      setStats(s);
    } catch (err) {
      setError(err.message || 'Could not reach the server');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Debounce so typing in the search box doesn't fire a request per keystroke.
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function handleSave(values) {
    if (editing) {
      await api.updateIssue(editing._id, values);
      setEditing(null);
    } else {
      await api.createIssue(values);
    }
    await load();
  }

  async function handleStatus(issue, status) {
    try {
      await api.updateIssue(issue._id, { status });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(issue) {
    if (!window.confirm(`Delete "${issue.title}"? This cannot be undone.`)) return;
    try {
      await api.deleteIssue(issue._id);
      if (editing?._id === issue._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Issue Tracker</h1>
      <StatsBar stats={stats} />

      <div className="layout">
        <aside>
          <IssueForm editing={editing} onSubmit={handleSave} onCancel={() => setEditing(null)} />
        </aside>

        <main>
          <Filters filters={filters} onChange={setFilters} />
          {error && <div className="banner error">{error}</div>}
          {loading ? (
            <p className="muted">Loading...</p>
          ) : data.items.length === 0 ? (
            <p className="muted">No issues found. Create one to get started.</p>
          ) : (
            data.items.map((issue) => (
              <IssueCard
                key={issue._id}
                issue={issue}
                onStatus={handleStatus}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            ))
          )}

          {data.pages > 1 && (
            <div className="pager">
              <button
                disabled={filters.page <= 1}
                onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
              >
                Previous
              </button>
              <span>
                Page {filters.page} of {data.pages}
              </span>
              <button
                disabled={filters.page >= data.pages}
                onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
