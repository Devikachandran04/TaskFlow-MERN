import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

const extractError = (error) => {
  if (error.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  if (!error.response) return 'Cannot reach the server. Is the backend running?';
  return error.response.data?.error || 'An unexpected error occurred.';
};

export const getTasks = async () => {
  try {
    const { data } = await api.get('/tasks');
    return data.data;
  } catch (error) {
    throw new Error(extractError(error));
  }
};

export const createTask = async (taskData) => {
  try {
    const { data } = await api.post('/tasks', taskData);
    return data.data;
  } catch (error) {
    throw new Error(extractError(error));
  }
};

export const updateTask = async (id, taskData) => {
  try {
    const { data } = await api.put(`/tasks/${id}`, taskData);
    return data.data;
  } catch (error) {
    throw new Error(extractError(error));
  }
};

export const toggleTaskComplete = async (id) => {
  try {
    const { data } = await api.patch(`/tasks/${id}/complete`);
    return data.data;
  } catch (error) {
    throw new Error(extractError(error));
  }
};

export const deleteTask = async (id) => {
  try {
    const { data } = await api.delete(`/tasks/${id}`);
    return data.data;
  } catch (error) {
    throw new Error(extractError(error));
  }
};
