import { useEffect, useState } from 'react';
import { toInputValue } from '../utils/date';

const PRIORITIES = ['Low', 'Medium', 'High'];

export default function TaskForm({ task, onSave, onClose }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    deadline: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'Medium',
        deadline: toInputValue(task.deadline),
      });
    }
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Task title is required.';
    if (!form.deadline) next.deadline = 'Deadline is required.';
    else if (Number.isNaN(new Date(form.deadline).getTime())) next.deadline = 'Deadline must be a valid date.';
    if (!PRIORITIES.includes(form.priority)) next.priority = 'Priority must be Low, Medium or High.';
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError(null);

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSaving(true);
    try {
      await onSave({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        deadline: new Date(form.deadline).toISOString(),
      });
    } catch (error) {
      setServerError(error.message);
      setSaving(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') onClose();
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose} onKeyDown={handleKeyDown}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={task ? 'Edit task' : 'Add task'}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal__head">
          <h2>{task ? 'Edit Task' : 'Add New Task'}</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="title">Task Title <span className="required">*</span></label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Finish calculus problem set"
              maxLength={120}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="description">Description <span className="optional">(optional)</span></label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Add details, page numbers, or links…"
              maxLength={1000}
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="priority">Priority</label>
              <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              {errors.priority && <span className="field-error">{errors.priority}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="deadline">Deadline <span className="required">*</span></label>
              <input
                id="deadline"
                name="deadline"
                type="datetime-local"
                value={form.deadline}
                onChange={handleChange}
              />
              {errors.deadline && <span className="field-error">{errors.deadline}</span>}
            </div>
          </div>

          {serverError && (
            <div className="alert alert--error" role="alert">{serverError}</div>
          )}

          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? 'Saving…' : task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
