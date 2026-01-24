import React from 'react';
import { Calendar, RefreshCw } from 'lucide-react';

interface DayIndicatorProps {
  wasReset: boolean;
}

const DayIndicator: React.FC<DayIndicatorProps> = ({ wasReset }) => {
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div className="text-center mb-8">
      {/* Date display */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
        <Calendar className="w-4 h-4" />
        <span className="font-medium">{dayName}</span>
        <span className="text-slate-400 dark:text-slate-500">•</span>
        <span>{dateStr}</span>
      </div>

      {/* Reset notification */}
      {wasReset && (
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm animate-fade-in">
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Fresh start for today</span>
        </div>
      )}

      {/* Hint */}
      <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
        Tasks reset every day. Nothing is saved.
      </p>
    </div>
  );
};

export default DayIndicator;
