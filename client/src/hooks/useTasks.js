import { useCallback, useEffect, useMemo, useState } from 'react';
import * as taskService from '../services/taskService';
import { isOverdue } from '../utils/date';

export const FILTERS = {
  all: 'All Tasks',
  pending: 'Pending Tasks',
  completed: 'Completed Tasks',
};

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionError, setActionError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  };

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setActionError(null);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((t) => t.status === 'Pending').length,
      completed: tasks.filter((t) => t.status === 'Completed').length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    if (filter === 'pending') return tasks.filter((t) => t.status === 'Pending');
    if (filter === 'completed') return tasks.filter((t) => t.status === 'Completed');
    return tasks;
  }, [tasks, filter]);

  const openCreate = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = async (taskData) => {
    if (editingTask) {
      const updated = await taskService.updateTask(editingTask._id, taskData);
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
      showToast('Task updated successfully.');
    } else {
      const created = await taskService.createTask(taskData);
      setTasks((prev) => [created, ...prev]);
      showToast('Task created successfully.');
    }
    closeForm();
  };

  const handleToggle = async (task) => {
    setActionError(null);
    try {
      const updated = await taskService.toggleTaskComplete(task._id);
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
      showToast(updated.status === 'Completed' ? 'Task marked as completed.' : 'Task moved back to pending.');
    } catch (error) {
      setActionError(error.message);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setActionError(null);
    try {
      await taskService.deleteTask(deleteTarget._id);
      setTasks((prev) => prev.filter((t) => t._id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast('Task deleted successfully.');
    } catch (error) {
      setActionError(error.message);
      setDeleteTarget(null);
    }
  };

  const confirmDelete = handleDelete;

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    stats,
    overdueCount: tasks.filter(isOverdue).length,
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
    loadTasks,
  };
}
