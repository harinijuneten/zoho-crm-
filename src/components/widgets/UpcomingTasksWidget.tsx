import React from 'react';
import { Check, Calendar, PhoneCall, CheckSquare } from 'lucide-react';
import { TaskCategory, TaskItem, TaskPriority } from '../../types/crm';

interface UpcomingTasksWidgetProps {
  tasks: TaskItem[];
  onToggleTask: (taskId: string) => void;
}

const PRIORITY_BADGE: Record<TaskPriority, string> = {
  High: 'bg-rose-50 text-rose-700 border-rose-200/70',
  Normal: 'bg-blue-50 text-[#2563EB] border-blue-200/70',
  Low: 'bg-slate-100 text-slate-600 border-slate-200',
};

const CATEGORY_ICON: Record<TaskCategory, React.ComponentType<{ className?: string }>> = {
  Task: CheckSquare,
  Meeting: Calendar,
  Call: PhoneCall,
};

export const UpcomingTasksWidget: React.FC<UpcomingTasksWidgetProps> = ({
  tasks,
  onToggleTask,
}) => {
  const openCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="bg-white rounded-lg border border-slate-200/90 p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-800">
            Upcoming Tasks &amp; Meetings
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {openCount} open {openCount === 1 ? 'item' : 'items'} scheduled
          </p>
        </div>
        <span className="text-[11px] font-medium px-2 py-1 rounded bg-slate-100 text-slate-600">
          My Agenda
        </span>
      </div>

      <div className="divide-y divide-slate-100 overflow-y-auto max-h-[320px] pr-1">
        {tasks.map((task) => {
          const CategoryIcon = CATEGORY_ICON[task.category];

          return (
            <div
              key={task.id}
              className="py-3 first:pt-1 last:pb-1 flex items-start gap-3 group"
            >
              <button
                type="button"
                onClick={() => onToggleTask(task.id)}
                aria-label={`Mark "${task.title}" as ${
                  task.completed ? 'incomplete' : 'complete'
                }`}
                className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  task.completed
                    ? 'bg-[#2563EB] border-[#2563EB] text-white'
                    : 'border-slate-300 bg-white hover:border-[#2563EB]'
                }`}
              >
                {task.completed && <Check className="w-3 h-3 stroke-[2.5]" />}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-[13px] font-medium truncate ${
                      task.completed
                        ? 'line-through text-slate-400'
                        : 'text-slate-800'
                    }`}
                  >
                    {task.title}
                  </p>
                  <span
                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border shrink-0 ${
                      PRIORITY_BADGE[task.priority]
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>

                <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <CategoryIcon className="w-3 h-3 text-slate-400" />
                    {task.category}
                  </span>
                  <span>•</span>
                  <span className="truncate">{task.relatedTo}</span>
                  <span className="ml-auto text-[11px] text-slate-500 shrink-0">
                    {task.dueLabel}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
