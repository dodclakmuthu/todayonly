import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Task,
  getTasks,
  saveTasks,
  createTask,
  checkAndResetIfNewDay,
  setTimerStart,
  getTimerStart,
  clearTimerStart,
} from '@/lib/storage';

/**
 * Custom hook for managing tasks with timer functionality
 * Handles all task CRUD operations, timer logic, and drag-drop reordering
 */
export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [wasReset, setWasReset] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize tasks and check for daily reset
  useEffect(() => {
    const didReset = checkAndResetIfNewDay();
    setWasReset(didReset);
    
    const loadedTasks = getTasks();
    
    // Restore timer state if there was a running timer
    const timerInfo = getTimerStart();
    if (timerInfo) {
      const now = Date.now();
      const elapsed = Math.floor((now - timerInfo.timestamp) / 1000);
      
      // Update the task with accumulated time
      const updatedTasks = loadedTasks.map(task => {
        if (task.id === timerInfo.taskId && task.isRunning) {
          return { ...task, elapsedTime: task.elapsedTime + elapsed };
        }
        return task;
      });
      
      setTasks(updatedTasks);
      saveTasks(updatedTasks);
      
      // Update timer start to now
      const runningTask = updatedTasks.find(t => t.isRunning);
      if (runningTask) {
        setTimerStart(runningTask.id, now);
      }
    } else {
      setTasks(loadedTasks);
    }
  }, []);

  // Timer tick effect
  useEffect(() => {
    const runningTask = tasks.find(t => t.isRunning);
    
    if (runningTask) {
      timerRef.current = setInterval(() => {
        setTasks(prevTasks => {
          const updated = prevTasks.map(task => {
            if (task.isRunning) {
              return { ...task, elapsedTime: task.elapsedTime + 1 };
            }
            return task;
          });
          saveTasks(updated);
          return updated;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [tasks.find(t => t.isRunning)?.id]);

  // Save tasks whenever they change
  useEffect(() => {
    if (tasks.length > 0 || getTasks().length > 0) {
      saveTasks(tasks);
    }
  }, [tasks]);

  // Add a new task
  const addTask = useCallback((title: string, description: string = '') => {
    const newTask = createTask(title, description);
    setTasks(prev => [...prev, newTask]);
  }, []);

  // Update a task
  const updateTask = useCallback((id: string, title: string, description: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, title, description } : task
    ));
  }, []);

  // Delete a task
  const deleteTask = useCallback((id: string) => {
    setTasks(prev => {
      const task = prev.find(t => t.id === id);
      if (task?.isRunning) {
        clearTimerStart();
      }
      return prev.filter(t => t.id !== id);
    });
  }, []);

  // Toggle task completion
  const toggleComplete = useCallback((id: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        // If completing a running task, stop the timer
        if (!task.isCompleted && task.isRunning) {
          clearTimerStart();
          return { ...task, isCompleted: true, isRunning: false };
        }
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    }));
  }, []);

  // Toggle timer for a task (only one can run at a time)
  const toggleTimer = useCallback((id: string) => {
    setTasks(prev => {
      const task = prev.find(t => t.id === id);
      if (!task) return prev;

      // If starting this timer, stop all others
      if (!task.isRunning) {
        setTimerStart(id, Date.now());
        return prev.map(t => ({
          ...t,
          isRunning: t.id === id,
        }));
      } else {
        // Stopping this timer
        clearTimerStart();
        return prev.map(t => ({
          ...t,
          isRunning: t.id === id ? false : t.isRunning,
        }));
      }
    });
  }, []);

  // Reorder tasks (for drag and drop)
  const reorderTasks = useCallback((fromIndex: number, toIndex: number) => {
    setTasks(prev => {
      const newTasks = [...prev];
      const [movedTask] = newTasks.splice(fromIndex, 1);
      newTasks.splice(toIndex, 0, movedTask);
      return newTasks;
    });
  }, []);

  // Clear reset notification after it's been shown
  const clearResetNotification = useCallback(() => {
    setWasReset(false);
  }, []);

  return {
    tasks,
    wasReset,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    toggleTimer,
    reorderTasks,
    clearResetNotification,
  };
};
