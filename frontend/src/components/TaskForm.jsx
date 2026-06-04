import { useState, useEffect } from 'react';

export default function TaskForm({ task, onSubmit, onClose, loading }) {
  const [form, setForm] = useState({
    title: '', description: '', status: 'Pending', priority: 'Medium', due_date: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'Pending',
        priority: task.priority || 'Medium',
        due_date: task.due_date ? task.due_date.split('T')[0] : '',
      });
    } else {
      setForm({ title: '', description: '', status: 'Pending', priority: 'Medium', due_date: '' });
    }
    setErrors({});
  }, [task]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    else if (form.title.trim().length < 3) errs.title = 'Title must be at least 3 characters';
    else if (form.title.length > 150) errs.title = 'Title is too long';

    if (!form.description.trim()) errs.description = 'Description is required';

    const today = new Date().toISOString().split('T')[0];
    if (form.due_date && form.due_date < today) errs.due_date = 'Due date cannot be in the past';

    return errs;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const onSave = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    const data = { ...form };
    if (!data.due_date) delete data.due_date;

    try {
      await onSubmit(data);
    } catch (err) {
      setErrors({ _form: err.message || 'Something went wrong' });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="modal-title">{task ? 'Edit Task' : 'New Task'}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={onSave} noValidate>
          <div className="modal-body">
            {errors._form && <div className="form-msg">{errors._form}</div>}

            <div className="field-wrap">
              <label className="field-lbl">Title <span className="req">*</span></label>
              <input
                name="title"
                className={`input ${errors.title ? 'has-error' : ''}`}
                type="text"
                value={form.title}
                onChange={onChange}
                placeholder="e.g. Fix login bug"
                maxLength={150}
              />
              {errors.title && <span className="field-err">{errors.title}</span>}
            </div>

            <div className="field-wrap">
              <label className="field-lbl">Description <span className="req">*</span></label>
              <textarea
                name="description"
                className={`input textarea ${errors.description ? 'has-error' : ''}`}
                value={form.description}
                onChange={onChange}
                placeholder="What needs to be done?"
                rows={4}
              />
              {errors.description && <span className="field-err">{errors.description}</span>}
            </div>

            <div className="side-by-side">
              <div className="field-wrap">
                <label className="field-lbl">Status</label>
                <select name="status" className="input select" value={form.status} onChange={onChange}>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="field-wrap">
                <label className="field-lbl">Priority</label>
                <select name="priority" className="input select" value={form.priority} onChange={onChange}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <div className="field-wrap">
              <label className="field-lbl">Due date</label>
              <input
                name="due_date"
                className={`input ${errors.due_date ? 'has-error' : ''}`}
                type="date"
                value={form.due_date}
                onChange={onChange}
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.due_date && <span className="field-err">{errors.due_date}</span>}
            </div>
          </div>

          <div className="modal-foot">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving…' : task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
