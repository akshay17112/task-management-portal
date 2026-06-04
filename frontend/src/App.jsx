import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TaskFilters from './components/TaskFilters';
import TaskTable from './components/TaskTable';
import TaskForm from './components/TaskForm';
import ConfirmDialog from './components/ConfirmDialog';
import { taskService } from './services/taskService';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [taskEdit, setTaskEdit] = useState(null);
  const [taskDel, setTaskDel] = useState(null);
  const [multiDelete, setMultiDelete] = useState(false);
  const [selected, setSelected] = useState([]);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [toast, setToast] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        setTaskEdit(null);
        setFormOpen(true);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const loadStats = async () => {
    try {
      const res = await taskService.getStats();
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      setError(null);
      try {
        const res = await taskService.getTasks({ page, limit: 10, ...filters });
        setTasks(res.data);
        setPagination(res.pagination);
        setSelected([]);
      } catch (err) {
        setError(err.message || 'Failed to load tasks.');
      } finally {
        setLoading(false);
      }
    }
    fetchTasks();
  }, [page, filters, refresh]);

  useEffect(() => {
    loadStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const notify = (msg, type = 'success') => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 3000);
  };
  const applyFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };
  const saveTask = async (data) => {
    setSaving(true);
    try {
      if (taskEdit) {
        await taskService.updateTask(taskEdit.id, data);
        notify('Task updated.');
      } else {
        await taskService.createTask(data);
        notify('Task created.');
      }
      setFormOpen(false);
      setTaskEdit(null);
      setRefresh(r => r + 1);
      loadStats();
    } finally {
      setSaving(false);
    }
  };

  const doDelete = async () => {
    try {
      await taskService.deleteTask(taskDel.id);
      notify('Task deleted.');
      setTaskDel(null);
      setRefresh(r => r + 1);
      loadStats();
    } catch (err) {
      notify(err.message || 'Delete failed.', 'error');
    }
  };
  const deleteSelected = async () => {
    try {
      await taskService.bulkDelete(selected);
      notify(`${selected.length} tasks deleted.`);
      setMultiDelete(false);
      setSelected([]);
      setRefresh(r => r + 1);
      loadStats();
    } catch (err) {
      notify(err.message || 'Something went wrong.', 'error');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="logo">📋</span>
            <h1 className="app-name">Task Management Portal</h1>
          </div>
          <div className="header-right">
            <button className="btn btn-ghost" style={{ padding: '8px 10px' }} onClick={() => setDarkMode((d) => !d)}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button className="btn btn-primary" onClick={() => { setTaskEdit(null); setFormOpen(true); }}>
              + New Task
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <Dashboard stats={stats} />

        <div className="filter-card">
          <TaskFilters
            filters={filters}
            onChange={applyFilter}
            onExport={() => taskService.exportCSV(filters)}
            selectedCount={selected.length}
            onBulkDelete={() => setMultiDelete(true)}
          />
        </div>

        <TaskTable
          tasks={tasks}
          loading={loading}
          error={error}
          pagination={pagination}
          selectedIds={selected}
          onSelectAll={(checked) => setSelected(checked ? tasks.map((t) => t.id) : [])}
          onSelectOne={(id, checked) => setSelected((prev) => checked ? [...prev, id] : prev.filter((x) => x !== id))}
          onEdit={(task) => { setTaskEdit(task); setFormOpen(true); }}
          onDelete={setTaskDel}
          onPageChange={setPage}
        />
      </main>

      {formOpen && (
        <TaskForm
          task={taskEdit}
          onSubmit={saveTask}
          onClose={() => { setFormOpen(false); setTaskEdit(null); }}
          loading={saving}
        />
      )}

      {taskDel && (
        <ConfirmDialog
          title="Delete Task"
          message={`Are you sure you want to delete "${taskDel.title}"?`}
          onConfirm={doDelete}
          onCancel={() => setTaskDel(null)}
        />
      )}

      {multiDelete && (
        <ConfirmDialog
          title="Delete Selected"
          message={`Delete ${selected.length} selected task(s)? This cannot be undone.`}
          onConfirm={deleteSelected}
          onCancel={() => setMultiDelete(false)}
        />
      )}
      {toast && (
        <div className={`toast ${toast.type === 'success' ? 'toast-ok' : 'toast-err'}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
