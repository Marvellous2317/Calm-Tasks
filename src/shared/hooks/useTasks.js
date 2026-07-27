import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getTasks,
  addTask as apiAddTask,
  toggleTaskCompletion as apiToggleTaskCompletion,
  deleteTask as apiDeleteTask,
  updateTask as apiUpdateTask,
} from '../../api/todos';

// READ — replaces fetchTasks + tasks + loading
export const useTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const todos = await getTasks();
      return todos.map((t) => ({
        id: t.id,
        title: t.todo,
        completed: t.completed,
        description: '',
        category: 'Work',
        priority: 'Medium',
        dueDate: '',
      }));
    },
  });
};

// ADD
export const useAddTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: apiAddTask,
    onSuccess: (newTodo, payload) => {
      const newTask = {
        id: newTodo.id,
        title: newTodo.todo,
        completed: newTodo.completed,
        description: payload.description || '',
        category: payload.category || 'Work',
        priority: payload.priority || 'Medium',
        dueDate: payload.dueDate || '',
      };
      queryClient.setQueryData(['tasks'], (old = []) => [newTask, ...old]);
    },
  });
};

// TOGGLE COMPLETE
export const useToggleTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, completed }) => apiToggleTaskCompletion(id, completed),
    onSuccess: (_, { id }) => {
      queryClient.setQueryData(['tasks'], (old = []) =>
        old.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    },
  });
};

// DELETE
export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: apiDeleteTask,
    onSuccess: (_, id) => {
      queryClient.setQueryData(['tasks'], (old = []) =>
        old.filter((t) => t.id !== id)
      );
    },
  });
};

// UPDATE (edit modal)
export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => apiUpdateTask(id, payload),
    onSuccess: (_, { id, payload }) => {
      queryClient.setQueryData(['tasks'], (old = []) =>
        old.map((t) => (t.id === id ? { ...t, ...payload } : t))
      );
    },
  });
};