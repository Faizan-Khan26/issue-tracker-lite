import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Open',
  assignee: '',
};

export default function IssueForm({ editingIssue, onSubmit, onCancelEdit, isSubmitting }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingIssue) {
      setForm({
        title: editingIssue.title || '',
        description: editingIssue.description || '',
        priority: editingIssue.priority || 'Medium',
        status: editingIssue.status || 'Open',
        assignee: editingIssue.assignee === 'Unassigned' ? '' : editingIssue.assignee || '',
      });
      setValidationError('');
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingIssue]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = form.title.trim();

    if (trimmedTitle.length < 3) {
      setValidationError('Title must be at least 3 characters long.');
      return;
    }

    if (trimmedTitle.length > 120) {
      setValidationError('Title cannot exceed 120 characters.');
      return;
    }

    setValidationError('');
    const success = await onSubmit({
      ...form,
      title: trimmedTitle,
      description: form.description.trim(),
      assignee: form.assignee.trim() || 'Unassigned',
    });

    if (success && !editingIssue) {
      setForm(EMPTY_FORM);
    }
  };

  return (
    <aside className="panel form-panel">
      <div className="panel-header">
        <h2>{editingIssue ? 'Edit Issue' : 'Report New Issue'}</h2>
        {editingIssue && (
          <button type="button" className="btn-link" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {validationError && <p className="form-error">{validationError}</p>}

        <label className="field">
          <span>Title *</span>
          <input
            type="text"
            className="input"
            placeholder="e.g., Login button unresponsive on mobile"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            maxLength={120}
            required
          />
        </label>

        <label className="field">
          <span>Description</span>
          <textarea
            className="input textarea"
            rows={3}
            placeholder="Steps to reproduce or additional context..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            maxLength={2000}
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Priority</span>
            <select
              className="input"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </label>

          <label className="field">
            <span>Status</span>
            <select
              className="input"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </label>
        </div>

        <label className="field">
          <span>Assignee</span>
          <input
            type="text"
            className="input"
            placeholder="e.g., Faizan (defaults to Unassigned)"
            value={form.assignee}
            onChange={(e) => setForm({ ...form, assignee: e.target.value })}
            maxLength={60}
          />
        </label>

        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : editingIssue ? 'Update Issue' : 'Create Issue'}
        </button>
      </form>
    </aside>
  );
}
