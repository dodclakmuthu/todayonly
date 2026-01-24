import React, { useState, useEffect, useCallback } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { hasSeenIntro, markIntroSeen } from '@/lib/storage';
import Header from '@/components/todayonly/Header';
import Footer from '@/components/todayonly/Footer';
import Hero from '@/components/todayonly/Hero';
import DayIndicator from '@/components/todayonly/DayIndicator';
import TaskStats from '@/components/todayonly/TaskStats';
import TaskList from '@/components/todayonly/TaskList';
import AddTask from '@/components/todayonly/AddTask';
import EmptyState from '@/components/todayonly/EmptyState';
import KeyboardShortcuts from '@/components/todayonly/KeyboardShortcuts';

/**
 * TodayOnly - A minimal daily todo app
 * 
 * Core philosophy:
 * - Tasks exist ONLY for today
 * - Every day starts with a clean slate
 * - Privacy-first, zero friction
 * - Reduce overwhelm and guilt from unfinished tasks
 */
const AppLayout: React.FC = () => {
  const [showHero, setShowHero] = useState(!hasSeenIntro());
  const [showShortcuts, setShowShortcuts] = useState(false);
  const {
    tasks,
    wasReset,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    toggleTimer,
    reorderTasks,
    clearResetNotification,
  } = useTasks();

  // Clear reset notification after 5 seconds
  useEffect(() => {
    if (wasReset) {
      const timer = setTimeout(() => {
        clearResetNotification();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [wasReset, clearResetNotification]);

  // Global keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Don't trigger shortcuts when typing in inputs
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }

    // ? to show keyboard shortcuts
    if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      setShowShortcuts(prev => !prev);
    }

    // Escape to close shortcuts modal
    if (e.key === 'Escape' && showShortcuts) {
      setShowShortcuts(false);
    }
  }, [showShortcuts]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Handle getting started from hero
  const handleGetStarted = () => {
    markIntroSeen();
    setShowHero(false);
  };

  // Show hero for first-time users
  if (showHero) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
        <Header />
        <Hero onGetStarted={handleGetStarted} />
        <Footer />
      </div>
    );
  }

  // Check if all tasks are completed
  const allCompleted = tasks.length > 0 && tasks.every(t => t.isCompleted);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 flex flex-col">
      <Header />
      
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-8">
        {/* Day indicator */}
        <DayIndicator wasReset={wasReset} />

        {/* Task stats (only show if there are tasks) */}
        <TaskStats tasks={tasks} />

        {/* Task list or empty state */}
        {tasks.length === 0 ? (
          <EmptyState hasCompletedTasks={false} totalTasks={0} />
        ) : allCompleted ? (
          <>
            <EmptyState hasCompletedTasks={true} totalTasks={tasks.length} />
            <div className="mt-6">
              <TaskList
                tasks={tasks}
                onToggleComplete={toggleComplete}
                onToggleTimer={toggleTimer}
                onDelete={deleteTask}
                onUpdate={updateTask}
                onReorder={reorderTasks}
              />
            </div>
          </>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleComplete={toggleComplete}
            onToggleTimer={toggleTimer}
            onDelete={deleteTask}
            onUpdate={updateTask}
            onReorder={reorderTasks}
          />
        )}

        {/* Add task form */}
        <div className="mt-6">
          <AddTask onAdd={addTask} />
        </div>

        {/* Keyboard shortcuts hint - desktop only */}
        <div className="mt-8 text-center hidden sm:block">
          <button
            onClick={() => setShowShortcuts(true)}
            className="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
          >
            Press <kbd className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-slate-500 dark:text-slate-400 font-mono text-[10px]">?</kbd> for keyboard shortcuts
          </button>
        </div>

        {/* Mobile hint */}
        <div className="mt-6 text-center sm:hidden">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Tap a task to see more options
          </p>
        </div>
      </main>

      <Footer />

      {/* Keyboard shortcuts modal */}
      <KeyboardShortcuts 
        isOpen={showShortcuts} 
        onClose={() => setShowShortcuts(false)} 
      />
    </div>
  );
};

export default AppLayout;
