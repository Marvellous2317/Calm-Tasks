// // store/useTaskStore.js
// import { create } from "zustand";
// import {
//   getTasks,
//   addTask,
//   toggleTaskCompletion,
//   deleteTask,
//   updateTask,
// } from "../api/todos";

// const useTaskStore = create((set, get) => ({
//   tasks: [],
//   loading: false,
//   error: null,

//   fetchTasks: async () => {
//     set({ loading: true, error: null });
//     try {
//       const todos = await getTasks();
//       set({
//         tasks: todos.map((t) => ({
//           id: t.id,
//           title: t.todo,
//           completed: t.completed,
//           // enrichment fields default to empty since DummyJSON has none
//           description: '',
//           category: 'Work',
//           priority: 'Medium',
//           dueDate: '',
//         })),
//         loading: false,
//       });
//     } catch (error) {
//       set({ error: error.message, loading: false });
//     }
//   },

//   addTask: async (payload) => {
//     set({ loading: true, error: null });
//     try {
//       const newTodo = await addTask(payload);
//       set((state) => ({
//         tasks: [
//           {
//             id: newTodo.id,
//             title: newTodo.todo,
//             completed: newTodo.completed,
//             description: payload.description || '',
//             category: payload.category || 'Work',
//             priority: payload.priority || 'Medium',
//             dueDate: payload.dueDate || '',
//           },
//           ...state.tasks,
//         ],
//         loading: false,
//       }));
//     } catch (error) {
//       set({ error: error.message, loading: false });
//     }
//   },

//   toggleTaskCompletion: async (id) => {
//     const task = get().tasks.find((t) => t.id === id);
//     if (!task) return;
//     try {
//       await toggleTaskCompletion(id, !task.completed);
//       set((state) => ({
//         tasks: state.tasks.map((t) =>
//           t.id === id ? { ...t, completed: !t.completed } : t
//         ),
//       }));
//     } catch (error) {
//       set({ error: error.message });
//     }
//   },

//   deleteTask: async (id) => {
    
//     try {
//       await deleteTask(id);
//       set((state) => ({
//         tasks: state.tasks.filter((t) => t.id !== id),
//       }));
//     } catch (error) {
//       set({ error: error.message });
//     }
//   },

//   updateTask: async (id, payload) => {
//     try {
//       await updateTask(id, payload);
//       set((state) => ({
//         tasks: state.tasks.map((t) =>
//           t.id === id ? { ...t, ...payload } : t
//         ),
//       }));
//     } catch (error) {
//       set({ error: error.message });
//     }
//   },
// }));

// export default useTaskStore;