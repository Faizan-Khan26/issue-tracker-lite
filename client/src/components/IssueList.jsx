const PRIORITY_CLASS = {
  Low: 'badge-low',
  Medium: 'badge-medium',
  High: 'badge-high',
  Critical: 'badge-critical',
};

const STATUS_OPTIONS = ['Open', 'In Progress', 'Resolved'];

export default function IssueList({
  issues,
  loading,
  error,
  onStatusChange,
  onEdit,
  onDelete,
  onRetry,
}) {
  if (loading) {
    return (
      <div className="panel state-box">
        <p>Loading issues...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="panel state-box state-error">
        <p>{error}</p>
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="panel state-box">
        <p>No issues match your current filters. Create one using the form!</p>
      </div>
    );
  }

  return (
    <div className="issue-list">
      {issues.map((issue) => (
        <article key={issue._id} className="panel issue-card">
          <div className="issue-top">
            <div className="issue-title-group">
              <span className={`badge ${PRIORITY_CLASS[issue.priority] || 'badge-medium'}`}>
                {issue.priority}
              </span>
              <h3>{issue.title}</h3>
            </div>

            <select
              className={`status-select status-${issue.status.toLowerCase().replace(/\s+/g, '-')}`}
              value={issue.status}
              onChange={(e) => onStatusChange(issue._id, e.target.value)}
              aria-label={`Change status for ${issue.title}`}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {issue.description && <p className="issue-desc">{issue.description}</p>}

          <div className="issue-footer">
            <div className="issue-meta">
              <span>Assignee: <strong>{issue.assignee || 'Unassigned'}</strong></span>
              <span>Created: {new Date(issue.createdAt).toLocaleDateString()}</span>
            </div>

            <div className="issue-actions">
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onEdit(issue)}>
                Edit
              </button>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => onDelete(issue._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
