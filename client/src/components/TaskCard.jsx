import { formatDeadline, isOverdue } from '../utils/date';

const priorityMeta = {
  Low: 'priority-badge--low',
  Medium: 'priority-badge--medium',
  High: 'priority-badge--high',
};

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task);
  const completed = task.status === 'Completed';

  return (
    <article className={`task-card ${completed ? 'task-card--completed' : ''} ${overdue ? 'task-card--overdue' : ''}`}>
      <div className="task-card__top">
        <button
          type="button"
          className={`check-btn ${completed ? 'check-btn--checked' : ''}`}
          onClick={() => onToggle(task)}
          title={completed ? 'Mark as pending' : 'Mark as completed'}
          aria-label={completed ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
        >
          {completed && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          )}
        </button>
        <div className="task-card__heading">
          <h3 className={`task-card__title ${completed ? 'task-card__title--done' : ''}`}>{task.title}</h3>
          <div className="task-card__badges">
            <span className={`priority-badge ${priorityMeta[task.priority] || 'priority-badge--medium'}`}>
              {task.priority}
            </span>
            {overdue && <span className="overdue-badge">Overdue</span>}
          </div>
        </div>
        <span className={`status-pill ${completed ? 'status-pill--completed' : 'status-pill--pending'}`}>
          {task.status}
        </span>
      </div>

      {task.description && <p className="task-card__desc">{task.description}</p>}

      <div className="task-card__footer">
        <span className={`task-card__deadline ${overdue ? 'task-card__deadline--overdue' : ''}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 3" />
          </svg>
          {formatDeadline(task.deadline)}
        </span>
        <div className="task-card__actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => onEdit(task)}>Edit</button>
          <button type="button" className="btn btn--danger btn--sm" onClick={() => onDelete(task)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
