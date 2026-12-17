export const isOverdue = (task) =>
  task.status !== 'Completed' && new Date(task.deadline).getTime() < Date.now();

export const formatDeadline = (dateStr) => {
  const date = new Date(dateStr);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((target - today) / 86400000);

  const time = date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

  let day;
  if (diffDays === 0) day = 'Today';
  else if (diffDays === 1) day = 'Tomorrow';
  else if (diffDays === -1) day = 'Yesterday';
  else if (diffDays < -1) day = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  else day = date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

  return `${day}, ${time}`;
};

export const getTodayLabel = () =>
  new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

// Format a Date for <input type="datetime-local"> (YYYY-MM-DDTHH:MM)
export const toInputValue = (dateStr) => {
  const d = new Date(dateStr);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
