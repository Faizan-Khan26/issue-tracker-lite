import { useCallback, useEffect, useState } from 'react';
import {
  createIssue,
  deleteIssue,
  fetchIssues,
  fetchIssueStats,
  updateIssue,
} from './api/issueApi';
import IssueFilters from './components/IssueFilters';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import StatsBar from './components/StatsBar';
import Toast from './components/Toast';

const INITIAL_FILTERS = { status: 'All', priority: 'All', search: '' };
const INITIAL_STATS = { total: 0, open: 0, inProgress: 0, resolved: 0 };

export default function App() {
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [issuesRes, statsRes] = await Promise.all([
        fetchIssues(filters),
        fetchIssueStats(),
      ]);
      setIssues(issuesRes.data || []);
      setStats(statsRes.data || INITIAL_STATS);
    } catch (err) {
      setError(err.message || 'Failed to load issues. Check if the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveIssue = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingIssue) {
        await updateIssue(editingIssue._id, formData);
        showToast('success', 'Issue updated successfully.');
        setEditingIssue(null);
      } else {
        await createIssue(formData);
        showToast('success', 'Issue created successfully.');
      }
      await loadData();
      return true;
    } catch (err) {
      showToast('error', err.message || 'Failed to save issue.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updateIssue(id, { status: nextStatus });
      showToast('success', `Status updated to "${nextStatus}".`);
      await loadData();
    } catch (err) {
      showToast('error', err.message || 'Failed to update status.');
    }
  };

  const handleDeleteIssue = async (id) => {
    if (!window.confirm('Delete this issue permanently?')) return;
    try {
      await deleteIssue(id);
      if (editingIssue?._id === id) setEditingIssue(null);
      showToast('success', 'Issue deleted.');
      await loadData();
    } catch (err) {
      showToast('error', err.message || 'Failed to delete issue.');
    }
  };

  return (
    <div className="app-shell">
      <Toast toast={toast} onDismiss={() => setToast(null)} />

      <header className="app-header">
        <div>
          <h1>Issue &amp; Bug Tracker Lite</h1>
          <p className="subtitle">Track, prioritize, and resolve engineering issues in one place.</p>
        </div>
      </header>

      <StatsBar stats={stats} />

      <main className="main-layout">
        <IssueForm
          editingIssue={editingIssue}
          onSubmit={handleSaveIssue}
          onCancelEdit={() => setEditingIssue(null)}
          isSubmitting={isSubmitting}
        />

        <section className="content-area">
          <IssueFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(INITIAL_FILTERS)}
          />

          <IssueList
            issues={issues}
            loading={loading}
            error={error}
            onStatusChange={handleStatusChange}
            onEdit={setEditingIssue}
            onDelete={handleDeleteIssue}
            onRetry={loadData}
          />
        </section>
      </main>
    </div>
  );
}
