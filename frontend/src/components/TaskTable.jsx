import Pagination from './Pagination';

function getStatusBadge(status) {
  if (status === 'Completed') return 'badge badge-done';
  if (status === 'In Progress') return 'badge badge-progress';
  return 'badge badge-pending';
}

function getPriorityBadge(priority) {
  if (priority === 'High') return 'badge badge-high';
  if (priority === 'Low') return 'badge badge-low';
  return 'badge badge-medium';
}

function formatDate(d) {
  if (!d) return '-';
  return new Date(d).toLocaleDateString();
}

export default function TaskTable({
  tasks, loading, error, pagination,
  selectedIds, onSelectAll, onSelectOne,
  onEdit, onDelete, onPageChange,
}) {
  const allSelected = tasks.length > 0 && tasks.every((t) => selectedIds.includes(t.id));

  if (loading) {
    return <div className="card state-box"><p>Loading...</p></div>;
  }

  if (error) {
    return <div className="card state-box state-error"><p>{error}</p></div>;
  }

  if (tasks.length === 0) {
    return <div className="card state-box"><p>No tasks found.</p></div>;
  }

  return (
    <div className="card table-card">
      <div className="table-scroll">
        <table className="table">
          <thead>
            <tr>
              <th className="check-col">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={(e) => onSelectAll(e.target.checked)}
                />
              </th>
              <th>Title</th>
              <th className="col-desc">Description</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className={task.status === 'Completed' ? 'row-done' : ''}>
                <td className="check-col">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(task.id)}
                    onChange={(e) => onSelectOne(task.id, e.target.checked)}
                  />
                </td>
                <td><span className="task-name">{task.title}</span></td>
                <td className="desc-col" title={task.description}>{task.description}</td>
                <td><span className={getStatusBadge(task.status)}>{task.status}</span></td>
                <td><span className={getPriorityBadge(task.priority)}>{task.priority}</span></td>
                <td className="date-col">{formatDate(task.due_date)}</td>
                <td className="date-col">{formatDate(task.created_at)}</td>
                <td>
                  <div className="action-col">
                    <button className="btn btn-sm btn-secondary" onClick={() => onEdit(task)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(task)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="tbl-foot">
        <span className="result-info">Showing {tasks.length} of {pagination.total} tasks</span>
        <Pagination page={pagination.page} totalPages={pagination.totalPages} onPageChange={onPageChange} />
      </div>
    </div>
  );
}
