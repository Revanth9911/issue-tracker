import { useEffect, useState } from 'react';
import { PRIORITIES } from '../api.js';

const EMPTY = { title: '', description: '', priority: 'Medium', assignee: '' };

// Client-side checks mirror the backend rules for fast feedback;
// the server remains the source of truth.
function validate(values) {
  const errors = {};
  const title = values.title.trim();
  if (!title) errors.title = 'Title is required';
  else if (title.length < 3) errors.title = 'Title must be at least 3 characters';
  else if (title.length > 120) errors.title = 'Title must be at most 120 characters';
  if (values.description.length > 2000) errors.description = 'Description is too long (max 2000)';
  if (values.assignee.length > 60) errors.assignee = 'Assignee is too long (max 60)';
  return errors;
}

export default function IssueForm({ editing, onSubmit, onCancel }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValues(editing ? { ...EMPTY, ...editing } : EMPTY);
    setErrors({});
    setServerError('');
  }, [editing]);

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    setServerError('');
    try {
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        priority: values.priority,
        assignee: values.assignee.trim(),
      });
      if (!editing) setValues(EMPTY);
    } catch (err) {
      if (err.details) {
        setErrors(Object.fromEntries(err.details.map((d) => [d.field, d.message])));
      }
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? 'Edit issue' : 'New issue'}</h2>

      <label>
        Title
        <input value={values.title} onChange={set('title')} maxLength={130} placeholder="Short summary" />
        {errors.title && <span className="field-error">{errors.title}</span>}
      </label>

      <label>
        Description
        <textarea rows={3} value={values.description} onChange={set('description')} placeholder="Steps to reproduce, expected vs actual..." />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </label>

      <div className="row">
        <label>
          Priority
          <select value={values.priority} onChange={set('priority')}>
            {PRIORITIES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Assignee
          <input value={values.assignee} onChange={set('assignee')} placeholder="Optional" />
          {errors.assignee && <span className="field-error">{errors.assignee}</span>}
        </label>
      </div>

      {serverError && <div className="banner error">{serverError}</div>}

      <div className="actions">
        <button type="submit" className="primary" disabled={saving}>
          {saving ? 'Saving...' : editing ? 'Save changes' : 'Create issue'}
        </button>
        {editing && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
