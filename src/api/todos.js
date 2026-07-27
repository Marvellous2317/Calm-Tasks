// utils/api/axios.js
import axiosInstance from "./axios";

export const getTasks = async () => {
  const response = await axiosInstance.get('/todos');
  return response.data.todos; // DummyJSON wraps the array in { todos, total, skip, limit }
};

export const addTask = async (payload) => {
  const response = await axiosInstance.post('/todos/add', {
    todo: payload.title,
    completed: false,
    userId: 5, // hardcode or pull from a logged-in user
  });
  return response.data;
};

export const toggleTaskCompletion = async (id, completed) => {
  const response = await axiosInstance.put(`/todos/${id}`, { completed });
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await axiosInstance.delete(`/todos/${id}`);
  return response.data;
};

export const updateTask = async (id, payload) => {
  const response = await axiosInstance.put(`/todos/${id}`, {
    todo: payload.title,
    completed: payload.completed,
  });
  return response.data;
};