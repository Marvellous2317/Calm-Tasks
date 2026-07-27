import React from 'react';
import { Badge } from './Badge.jsx';
import { formatRelativeTime } from '../../utils/helpers.js';
import { Calendar, Trash, Edit, Clock, CheckSquare } from '../../assets/icons.js';

export const TaskItem = ({
  task,
  onToggleComplete,
  onEdit,
  onDelete
}) => {
  const { id, title, description, category, priority, dueDate, completed, subtasks = [] } = task;

  const completedSubtasks = subtasks.filter((s) => s.completed).length;

  return (
    <div
      className={`group bg-white dark:bg-[#121f33] p-4 sm:p-5 rounded-xl border transition-all duration-200 shadow-sm ${
        completed
          ? 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0f1929]/50 opacity-80'
          : 'border-[#c7c4d8]/40 dark:border-[#213145] hover:border-[#4f46e5]/50 hover:shadow-md'
      }`}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Custom Circular Checkbox */}
        <div className="pt-0.5 shrink-0">
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggleComplete(id)}
            aria-label={`Mark task '${title}' as ${completed ? 'incomplete' : 'complete'}`}
            className="custom-checkbox cursor-pointer"
          />
        </div>

        {/* Task Content */}
        <div className="flex-grow min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`text-base font-semibold text-[#0b1c30] dark:text-white leading-snug transition-all ${
                completed ? 'line-through text-[#777587] dark:text-[#777587]' : ''
              }`}
            >
              {title}
            </h3>

            {/* Actions (visible on hover or focus) */}
            <div className="flex items-center gap-1 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 text-[#777587] hover:text-[#4f46e5] dark:hover:text-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
                title="Edit task"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(id)}
                className="p-1.5 text-[#777587] hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                title="Delete task"
              >
                <Trash className="w-4 h-4" />
              </button>
            </div>
          </div>

          {description && (
            <p
              className={`text-sm text-[#464555] dark:text-[#c7c4d8] mt-1 line-clamp-2 ${
                completed ? 'line-through text-[#777587]/70' : ''
              }`}
            >
              {description}
            </p>
          )}

          {/* Badges and Metadata */}
          <div className="flex flex-wrap items-center gap-2 mt-3 pt-1 text-xs">
            {category && <Badge type="category" value={category} />}
            {priority && <Badge type="priority" value={priority} />}

            {/* Due Date */}
            {dueDate && (
              <span className="inline-flex items-center gap-1 text-[#777587] dark:text-[#c7c4d8] font-medium bg-slate-100 dark:bg-slate-800/60 px-2 py-0.5 rounded-md">
                <Clock className="w-3.5 h-3.5" />
                {formatRelativeTime(dueDate)}
              </span>
            )}

            {/* Subtasks Progress */}
            {subtasks.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[#777587] dark:text-[#c7c4d8] font-medium bg-slate-100 dark:bg-slate-800/60 px-2 py-0.5 rounded-md ml-auto">
                <CheckSquare className="w-3.5 h-3.5 text-[#006a61]" />
                {completedSubtasks}/{subtasks.length} subtasks
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
