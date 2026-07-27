import React, { useState, useEffect } from "react";
import { Navbar } from "../shared/components/Navbar.jsx";
import { TaskItem } from "../shared/components/TaskItem.jsx";
import { Modal } from "../shared/components/Modal.jsx";
import { InputField } from "../shared/components/InputField.jsx";
import { Button } from "../shared/components/Button.jsx";
import { Badge } from "../shared/components/Badge.jsx";
import {
  getTasks,
  addTask as apiAddTask,
  toggleTaskCompletion as apiToggleTaskCompletion,
  deleteTask as apiDeleteTask,
  updateTask as apiUpdateTask,
} from "../api/todos.js";
import { getGreeting } from "../utils/helpers.js";
import useAuth from "../shared/hooks/useAuth.js";
import {
  Plus,
  Search,
  Filter,
  Sparkles,
  Flame,
  CheckCircle,
  BarChart2,
  Clock,
  Calendar,
  X,
} from "../assets/icons.js";
import {
  useTasks,
  useAddTask,
  useToggleTask,
  useDeleteTask,
  useUpdateTask,
} from "../shared/hooks/useTasks.js";

export const Dashboard = () => {
  // Store state & actions — this IS your source of truth for tasks now.
  // No local `tasks` useState anymore; the store owns it.

  const { user, fetchCurrentUser } = useAuth();
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCurrentUser().catch((err) => setError(err));
  }, []);

  const { data: tasks = [], isLoading: loading } = useTasks();
  const { mutate: addTask } = useAddTask();
  const { mutate: toggleTask } = useToggleTask();
  const { mutate: deleteTask } = useDeleteTask();
  const { mutate: updateTask } = useUpdateTask();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All"); // 'All' | 'Active' | 'Completed'

  // Quick Task Input state
  const [quickTitle, setQuickTitle] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    category: "Work",
    priority: "Medium",
    dueDate: new Date().toISOString().split("T")[0],
  });

  // useEffect(() => {
  //   fetchTasks();
  // }, []);

  // Filtered tasks logic
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      task.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesPriority =
      selectedPriority === "All" ||
      task.priority?.toLowerCase() === selectedPriority.toLowerCase();

    const matchesStatus =
      statusFilter === "All"
        ? true
        : statusFilter === "Completed"
          ? task.completed
          : !task.completed;

    return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
  });

  const handleToggleTask = (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    toggleTask({ id: taskId, completed: task.completed });
  };

  const handleDeleteTask = (taskId) => {
    deleteTask(taskId); // unchanged, already just an id
  };

  const handleSaveModalTask = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) return;

    if (editingTask) {
      updateTask({ id: editingTask.id, payload: taskForm });
    } else {
      addTask(taskForm);
    }

    setIsModalOpen(false);
  };

  // Action handlers — thin wrappers around store actions
  // const handleToggleTask = (taskId) => {
  //   toggleTaskCompletion(taskId);
  // };

  // const handleDeleteTask = (taskId) => {
  //   deleteTask(taskId);
  // };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;

    addTask({
      title: quickTitle.trim(),
      category: selectedCategory === "All" ? "Focus" : selectedCategory,
      priority: "Medium",
    });

    setQuickTitle("");
  };

  const handleOpenAddModal = () => {
    setEditingTask(null);
    setTaskForm({
      title: "",
      description: "",
      category: "Work",
      priority: "Medium",
      dueDate: new Date().toISOString().split("T")[0],
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setTaskForm({
      title: task.title,
      description: task.description || "",
      category: task.category || "Work",
      priority: task.priority || "Medium",
      dueDate: task.dueDate || new Date().toISOString().split("T")[0],
    });
    setIsModalOpen(true);
  };

  // const handleSaveModalTask = (e) => {
  //   e.preventDefault();
  //   if (!taskForm.title.trim()) return;

  //   if (editingTask) {
  //     updateTask(editingTask.id, taskForm);
  //   } else {
  //     addTask(taskForm);
  //   }

  //   setIsModalOpen(false);
  // };

  // Metrics
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = totalCount - completedCount;

  const categories = ["All", "Work", "Personal", "Health", "Focus"];

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-[#0b1420] text-[#0b1c30] dark:text-[#eaf1ff]">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 md:py-8">
        {/* Welcome & Focus Stats Banner */}
        <section className="bg-gradient-to-r from-[#4f46e5] to-[#3525cd] text-white p-6 md:p-8 rounded-xl shadow-lg mb-8 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Focus & Calm Rhythm</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-headline">
                {getGreeting()}, {user?.firstName || "Alex"}
              </h1>
              <p className="text-indigo-100 text-sm sm:text-base mt-1">
                You have{" "}
                <span className="font-semibold text-white">
                  {pendingCount} active tasks
                </span>{" "}
                for a calm, productive day.
              </p>
            </div>

            {/* Metrics Chips */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/15 text-center min-w-[100px]">
                <div className="flex items-center justify-center gap-1 text-xs text-indigo-200">
                  <BarChart2 className="w-3.5 h-3.5 text-teal-300" />
                  <span>Focus Score</span>
                </div>
                <div className="text-xl font-bold mt-0.5">
                  {totalCount === 0
                    ? 0
                    : Math.round((completedCount / totalCount) * 100)}
                  %
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/15 text-center min-w-[100px]">
                <div className="flex items-center justify-center gap-1 text-xs text-indigo-200">
                  <Flame className="w-3.5 h-3.5 text-amber-300" />
                  <span>Streak</span>
                </div>
                <div className="text-xl font-bold mt-0.5">5 Days</div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Add Bar */}
        <section className="mb-6">
          <form
            onSubmit={handleQuickAdd}
            className="flex items-center gap-2 bg-white dark:bg-[#121f33] p-2 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border border-[#c7c4d8]/40 dark:border-[#213145]"
          >
            <div className="pl-3 text-[#777587]">
              <button onClick={handleOpenAddModal} className="cursor-pointer">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Quick add a new task and press Enter..."
              value={quickTitle}
              onChange={(e) => setQuickTitle(e.target.value)}
              className="w-full py-2 px-2 bg-transparent text-base text-[#0b1c30] dark:text-white focus:outline-none placeholder:text-[#777587]/60"
            />
            <Button
              type="submit"
              size="sm"
              variant="primary"
              disabled={!quickTitle.trim()}
              className="shrink-0"
            >
              Add Task
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleOpenAddModal}
              className="shrink-0 hidden sm:inline-flex"
            >
              Detailed
            </Button>
          </form>
        </section>

        {/* Filters & Search Controls */}
        <section className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#4f46e5] text-white shadow-sm"
                      : "bg-white dark:bg-[#121f33] text-[#464555] dark:text-[#c7c4d8] border border-[#c7c4d8]/40 dark:border-[#213145] hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Status Filter Toggle */}
            <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-[#121f33] p-1 rounded-lg border border-slate-300/50 dark:border-[#213145] self-start sm:self-auto shrink-0">
              {["All", "Active", "Completed"].map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === status
                      ? "bg-white dark:bg-[#213145] text-[#0b1c30] dark:text-white shadow-sm"
                      : "text-[#777587] hover:text-[#0b1c30] dark:hover:text-white"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Priority Row */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:flex-grow">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#777587]" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 bg-white dark:bg-[#121f33] border border-[#c7c4d8]/40 dark:border-[#213145] rounded-lg text-sm text-[#0b1c30] dark:text-white focus:outline-none focus:border-[#4f46e5]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#777587] hover:text-[#0b1c30]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <span className="text-xs font-semibold text-[#777587] uppercase tracking-wider hidden sm:inline">
                Priority:
              </span>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="w-full sm:w-auto py-2 px-3 bg-white dark:bg-[#121f33] border border-[#c7c4d8]/40 dark:border-[#213145] rounded-lg text-sm font-semibold text-[#0b1c30] dark:text-white focus:outline-none cursor-pointer"
              >
                <option value="All">All Priorities</option>
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
            </div>
          </div>
        </section>

        {/* Task List Section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1 mb-2">
            <h2 className="text-lg font-bold font-headline text-[#0b1c30] dark:text-white flex items-center gap-2">
              <span>Task Rhythm</span>
              <span className="text-xs font-semibold text-[#006a61] bg-[#86f2e4]/30 px-2.5 py-0.5 rounded-full">
                {filteredTasks.length}{" "}
                {filteredTasks.length === 1 ? "task" : "tasks"}
              </span>
            </h2>

            {completedCount > 0 && (
              <span className="text-xs text-[#777587]">
                {completedCount} of {totalCount} completed (
                {Math.round((completedCount / totalCount) * 100)}%)
              </span>
            )}
          </div>

          {loading ? (
            <div className="bg-white dark:bg-[#121f33] p-10 rounded-xl border border-[#c7c4d8]/40 dark:border-[#213145] text-center my-6 text-sm text-[#777587]">
              Loading tasks...
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="bg-white dark:bg-[#121f33] p-10 rounded-xl border border-[#c7c4d8]/40 dark:border-[#213145] text-center my-6">
              <div className="w-16 h-16 bg-[#e5eeff] dark:bg-[#213145] text-[#4f46e5] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#0b1c30] dark:text-white">
                All Clear & Focused
              </h3>
              <p className="text-sm text-[#464555] dark:text-[#c7c4d8] mt-1 max-w-sm mx-auto">
                {searchQuery ||
                selectedCategory !== "All" ||
                selectedPriority !== "All"
                  ? "No tasks match your selected search filters."
                  : "No active tasks in your queue. Take a mindful break or add a new goal above."}
              </p>
              <Button
                onClick={handleOpenAddModal}
                variant="primary"
                size="sm"
                className="mt-4 py-3"
              >
                <div className="flex gap-1">
                  <Plus className="w-4 h-4 " />
                  <p>Create Task</p>
                </div>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleTask}
                  onEdit={handleOpenEditModal}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Floating Action Button for Mobile */}
      <button
        onClick={handleOpenAddModal}
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#4f46e5] text-white rounded-full shadow-[0_10px_15px_-3px_rgba(79,70,229,0.4)] flex items-center justify-center hover:bg-[#4338ca] active:scale-95 transition-all z-30 sm:hidden cursor-pointer"
        title="Add new task"
      >
        <Plus className="w-7 h-7" />
      </button>

      {/* Add / Edit Task Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? "Edit Task" : "Create New Task"}
      >
        <form onSubmit={handleSaveModalTask} className="space-y-4">
          <InputField
            id="modal-title"
            name="title"
            label="TASK TITLE"
            type="text"
            placeholder="What needs to be done?"
            value={taskForm.title}
            onChange={(e) =>
              setTaskForm({ ...taskForm, title: e.target.value })
            }
            required
          />

          <div className="space-y-1">
            <label className="text-xs font-semibold tracking-wider text-[#464555] dark:text-[#c7c4d8] uppercase block ml-1">
              DESCRIPTION (OPTIONAL)
            </label>
            <textarea
              rows={3}
              placeholder="Add details, notes or subtasks context..."
              value={taskForm.description}
              onChange={(e) =>
                setTaskForm({ ...taskForm, description: e.target.value })
              }
              className="w-full p-3 bg-white dark:bg-[#121f33] border border-[#c7c4d8] dark:border-[#213145] rounded-lg text-sm text-[#0b1c30] dark:text-white focus:outline-none focus:border-[#4f46e5] placeholder:text-[#777587]/60"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-[#464555] dark:text-[#c7c4d8] uppercase block ml-1">
                CATEGORY
              </label>
              <select
                value={taskForm.category}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, category: e.target.value })
                }
                className="w-full py-3 px-3 bg-white dark:bg-[#121f33] border border-[#c7c4d8] dark:border-[#213145] rounded-lg text-sm font-semibold text-[#0b1c30] dark:text-white focus:outline-none focus:border-[#4f46e5]"
              >
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Health">Health</option>
                <option value="Focus">Focus</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold tracking-wider text-[#464555] dark:text-[#c7c4d8] uppercase block ml-1">
                PRIORITY
              </label>
              <select
                value={taskForm.priority}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, priority: e.target.value })
                }
                className="w-full py-3 px-3 bg-white dark:bg-[#121f33] border border-[#c7c4d8] dark:border-[#213145] rounded-lg text-sm font-semibold text-[#0b1c30] dark:text-white focus:outline-none focus:border-[#4f46e5]"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <InputField
            id="modal-duedate"
            name="dueDate"
            label="DUE DATE"
            type="date"
            value={taskForm.dueDate}
            onChange={(e) =>
              setTaskForm({ ...taskForm, dueDate: e.target.value })
            }
          />

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-[#213145]">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingTask ? "Save Changes" : "Create Task"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;
