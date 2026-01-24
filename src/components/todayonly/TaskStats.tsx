import React from 'react';
import { CheckCircle2, Clock, ListTodo } from 'lucide-react';
import { Task, formatTimeHuman } from '@/lib/storage';

interface TaskStatsProps {
  tasks: Task[];
}

const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const completedCount = tasks.filter(t => t.isCompleted).length;
  const totalCount = tasks.length;
  const totalTime = tasks.reduce((acc, t) => acc + t.elapsedTime, 0);

  if (totalCount === 0) return null;

  const completionPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{completedCount}</span>
              <span className="text-slate-400 dark:text-slate-500"> / {totalCount}</span>
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>

        {/* Time tracked */}
        {totalTime > 0 && (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Clock className="w-4 h-4" />
            <span>{formatTimeHuman(totalTime)} tracked</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskStats;
