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

            // Update the task with accumulated time and ensure startAt is reset to now
            const updatedTasks = loadedTasks.map(task => {
                if (task.id === timerInfo.taskId && task.isRunning) {
                    const base = typeof task.elapsedBeforeStart === 'number' ? task.elapsedBeforeStart : task.elapsedTime;
                    const newElapsed = base + elapsed;
                    return { ...task, elapsedTime: newElapsed, elapsedBeforeStart: newElapsed, startAt: now, isRunning: true };
                }
                return task;
            });

            setTasks(updatedTasks);
            saveTasks(updatedTasks);

            // Update timer start to now
            setTimerStart(timerInfo.taskId, now);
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
                            const base = typeof task.elapsedBeforeStart === 'number' ? task.elapsedBeforeStart : task.elapsedTime;
                            const runningSince = task.startAt ?? getTimerStart()?.timestamp ?? Date.now();
                            const delta = Math.floor((Date.now() - runningSince) / 1000);
                            const display = base + delta;
                            return { ...task, elapsedTime: display };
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
                // If completing a running task, stop the timer and accumulate elapsed
                if (!task.isCompleted && task.isRunning) {
                    const base = typeof task.elapsedBeforeStart === 'number' ? task.elapsedBeforeStart : task.elapsedTime;
                    const delta = Math.floor((Date.now() - (task.startAt ?? Date.now())) / 1000);
                    const newElapsed = base + delta;
                    clearTimerStart();
                    return { ...task, isCompleted: true, isRunning: false, startAt: null, elapsedTime: newElapsed, elapsedBeforeStart: newElapsed };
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

            const now = Date.now();

            // If starting this timer, stop all others and start this one
            if (!task.isRunning) {
                setTimerStart(id, now);
                return prev.map(t => {
                    // Stop any other running task and accumulate its elapsed
                    if (t.isRunning && t.id !== id) {
                        const baseOther = typeof t.elapsedBeforeStart === 'number' ? t.elapsedBeforeStart : t.elapsedTime;
                        const deltaOther = Math.floor((now - (t.startAt ?? now)) / 1000);
                        const newElapsedOther = baseOther + deltaOther;
                        return { ...t, isRunning: false, startAt: null, elapsedTime: newElapsedOther, elapsedBeforeStart: newElapsedOther };
                    }

                    // Start the selected task
                    if (t.id === id) {
                        const base = typeof t.elapsedBeforeStart === 'number' ? t.elapsedBeforeStart : t.elapsedTime;
                        return { ...t, isRunning: true, startAt: now, elapsedBeforeStart: base };
                    }

                    return t;
                });
            } else {
                // Stopping this timer: accumulate elapsed and clear start
                clearTimerStart();
                return prev.map(t => {
                    if (t.id === id && t.isRunning) {
                        const base = typeof t.elapsedBeforeStart === 'number' ? t.elapsedBeforeStart : t.elapsedTime;
                        const delta = Math.floor((now - (t.startAt ?? now)) / 1000);
                        const newElapsed = base + delta;
                        return { ...t, isRunning: false, startAt: null, elapsedTime: newElapsed, elapsedBeforeStart: newElapsed };
                    }
                    return t;
                });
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
