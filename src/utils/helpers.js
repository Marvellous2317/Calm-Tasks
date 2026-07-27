// Helper utilities for CalmTasks

// Date formatting
export const formatDate = (dateString) => {
  if (!dateString) return 'No due date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = date.getTime() - now.getTime();
  const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Tomorrow';
  if (diffInDays === -1) return 'Yesterday';
  if (diffInDays > 1 && diffInDays <= 7) return `In ${diffInDays} days`;
  if (diffInDays < -1) return `${Math.abs(diffInDays)} days overdue`;

  return formatDate(dateString);
};

// Form validation
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validatePassword = (password) => {
  return password && password.length >= 8;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

// Category styling helpers
export const getCategoryColor = (category = '') => {
  const cat = category.toLowerCase();
  switch (cat) {
    case 'work':
      return {
        bg: 'bg-blue-100 dark:bg-blue-900/30',
        text: 'text-blue-800 dark:text-blue-300',
        border: 'border-blue-200 dark:border-blue-800/50'
      };
    case 'personal':
      return {
        bg: 'bg-teal-100 dark:bg-teal-900/30',
        text: 'text-teal-800 dark:text-teal-300',
        border: 'border-teal-200 dark:border-teal-800/50'
      };
    case 'health':
      return {
        bg: 'bg-emerald-100 dark:bg-emerald-900/30',
        text: 'text-emerald-800 dark:text-emerald-300',
        border: 'border-emerald-200 dark:border-emerald-800/50'
      };
    case 'focus':
      return {
        bg: 'bg-indigo-100 dark:bg-indigo-900/30',
        text: 'text-indigo-800 dark:text-indigo-300',
        border: 'border-indigo-200 dark:border-indigo-800/50'
      };
    default:
      return {
        bg: 'bg-slate-100 dark:bg-slate-800',
        text: 'text-slate-800 dark:text-slate-300',
        border: 'border-slate-200 dark:border-slate-700'
      };
  }
};

// Priority styling helpers
export const getPriorityBadge = (priority = '') => {
  const p = priority.toLowerCase();
  switch (p) {
    case 'high':
      return {
        label: 'High Priority',
        bg: 'bg-rose-100 dark:bg-rose-950/50',
        text: 'text-rose-700 dark:text-rose-300',
        dot: 'bg-rose-500'
      };
    case 'medium':
      return {
        label: 'Medium',
        bg: 'bg-amber-100 dark:bg-amber-950/50',
        text: 'text-amber-700 dark:text-amber-300',
        dot: 'bg-amber-500'
      };
    case 'low':
      return {
        label: 'Low',
        bg: 'bg-sky-100 dark:bg-sky-950/50',
        text: 'text-sky-700 dark:text-sky-300',
        dot: 'bg-sky-500'
      };
    default:
      return {
        label: 'Normal',
        bg: 'bg-gray-100 dark:bg-gray-800',
        text: 'text-gray-700 dark:text-gray-300',
        dot: 'bg-gray-400'
      };
  }
};

// Greeting time
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

// // Focus score calculator
// export const calculateFocusScore = (tasks = []) => {
//   if (tasks.length === 0) return 100;
//   const completed = tasks.filter(t => t.completed).length;
//   const percentage = Math.round((completed / tasks.length) * 100);
//   return percentage;
// };
