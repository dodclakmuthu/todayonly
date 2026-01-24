import React from 'react';
import { Sunrise, PartyPopper } from 'lucide-react';

interface EmptyStateProps {
  hasCompletedTasks: boolean;
  totalTasks: number;
}

const EmptyState: React.FC<EmptyStateProps> = ({ hasCompletedTasks, totalTasks }) => {
  // All tasks completed
  if (hasCompletedTasks && totalTasks > 0) {
    return (
      <div className="text-center py-12 px-4">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
          <PartyPopper className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
          You did it!
        </h3>
        <p className="text-slate-600 dark:text-slate-400">
          All tasks complete. See you tomorrow.
        </p>
      </div>
    );
  }

  // No tasks yet
  return (
    <div className="text-center py-12 px-4">
      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
        <Sunrise className="w-8 h-8 text-blue-600 dark:text-blue-400" />
      </div>
      <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">
        What matters today?
      </h3>
      <p className="text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
        Add your first task. Keep it simple. Focus on what's important right now.
      </p>
    </div>
  );
};

export default EmptyState;
