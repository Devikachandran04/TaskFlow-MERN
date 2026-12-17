import Header from './components/Header';
import DashboardStats from './components/DashboardStats';
import FilterTabs from './components/FilterTabs';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import { useTasks } from './hooks/useTasks';
import { getTodayLabel } from './utils/date';

export default function App() {
  const {
    tasks,
    stats,
    filter,
    setFilter,
    loading,
    actionError,
    editingTask,
    deleteTarget,
    isFormOpen,
    toast,
    openCreate,
    openEdit,
    closeForm,
    confirmDelete,
    setDeleteTarget,
    handleToggle,
    handleDelete,
    handleSaveTask,
  } = useTasks();

  return (
    <div className="app">
      <Header />
      <main className="container">
        <DashboardStats stats={stats} />
        <section className="tasks-section" aria-label="Task management">
          <div className="tasks-section__head">
            <h2>My Tasks</h2>
            <button className="btn btn--primary" onClick={openCreate} type="button">
              <span className="btn__icon" aria-hidden="true">+</span>
              Add Task
            </button>
          </div>
          <FilterTabs active={filter} onChange={setFilter} counts={stats} />
          {actionError && (
            <div className="alert alert--error" role="alert">{actionError}</div>
          )}
          <TaskList
            tasks={tasks}
            loading={loading}
            onToggle={handleToggle}
            onEdit={openEdit}
            onDelete={setDeleteTarget}
          />
        </section>
      </main>

      {isFormOpen && (
        <TaskForm
          task={editingTask}
          onSave={handleSaveTask}
          onClose={closeForm}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this task?"
        message={deleteTarget ? `"${deleteTarget.title}" will be permanently removed. This cannot be undone.` : ''}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {toast && <Toast message={toast} />}
    </div>
  );
}
