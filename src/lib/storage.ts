/**
 * LocalStorage utility module for TodayOnly
 * Handles all data persistence with daily reset logic
 */

// Task interface - the core data structure
export interface Task {
    id: string;
    title: string;
    description: string;
    createdAt: string; // ISO date string
    elapsedTime: number; // seconds
    // elapsedTime accumulated before the current running session
    elapsedBeforeStart?: number;
    isRunning: boolean;
    isCompleted: boolean;
    startAt?: number | null; // timestamp when timer was started
}

// Storage keys
const STORAGE_KEYS = {
    TASKS: 'todayonly_tasks',
    DATE: 'todayonly_date',
    THEME: 'theme',
    HAS_SEEN_INTRO: 'todayonly_has_seen_intro',
    TIMER_START: 'todayonly_timer_start', // Track when timer was started for accurate time
} as const;

/**
 * Get today's date in YYYY-MM-DD format
 */
export const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
};

/**
 * Check if we need to reset tasks (new day)
 * Returns true if tasks were reset
 */
export const checkAndResetIfNewDay = (): boolean => {
    const storedDate = localStorage.getItem(STORAGE_KEYS.DATE);
    const today = getTodayDate();

    if (storedDate !== today) {
        // New day! Clear all tasks
        localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify([]));
        localStorage.setItem(STORAGE_KEYS.DATE, today);
        localStorage.removeItem(STORAGE_KEYS.TIMER_START);
        return true;
    }

    return false;
};

/**
 * Get all tasks from localStorage
 */
export const getTasks = (): Task[] => {
    try {
        const tasks = localStorage.getItem(STORAGE_KEYS.TASKS);
        return tasks ? JSON.parse(tasks) : [];
    } catch {
        return [];
    }
};

/**
 * Save all tasks to localStorage
 */
export const saveTasks = (tasks: Task[]): void => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    localStorage.setItem(STORAGE_KEYS.DATE, getTodayDate());
};

/**
 * Generate a unique ID for a task
 */
export const generateId = (): string => {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Create a new task with defaults
 */
export const createTask = (title: string, description: string = ''): Task => {
    return {
        id: generateId(),
        title: title.trim(),
        description: description.trim(),
        createdAt: new Date().toISOString(),
        elapsedTime: 0,
        elapsedBeforeStart: 0,
        startAt: null,
        isRunning: false,
        isCompleted: false,
    };
};

/**
 * Check if user has seen the intro/landing
 */
export const hasSeenIntro = (): boolean => {
    return localStorage.getItem(STORAGE_KEYS.HAS_SEEN_INTRO) === 'true';
};

/**
 * Mark intro as seen
 */
export const markIntroSeen = (): void => {
    localStorage.setItem(STORAGE_KEYS.HAS_SEEN_INTRO, 'true');
};

/**
 * Store timer start timestamp for accurate elapsed time calculation
 */
export const setTimerStart = (taskId: string, timestamp: number): void => {
    localStorage.setItem(STORAGE_KEYS.TIMER_START, JSON.stringify({ taskId, timestamp }));
};

/**
 * Get timer start info
 */
export const getTimerStart = (): { taskId: string; timestamp: number } | null => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.TIMER_START);
        return data ? JSON.parse(data) : null;
    } catch {
        return null;
    }
};

/**
 * Clear timer start
 */
export const clearTimerStart = (): void => {
    localStorage.removeItem(STORAGE_KEYS.TIMER_START);
};

/**
 * Format seconds to mm:ss display
 */
export const formatTime = (seconds: number): string => {
    const secs = seconds % 60;
    const minsTotal = Math.floor(seconds / 60);

    // If less than 1 hour, show mm:ss
    if (seconds < 3600) {
        const mins = minsTotal % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    // 1 hour or more: show hh:mm:ss (hours can be >24)
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Format seconds to human readable (e.g., "1h 23m" or "45m")
 */
export const formatTimeHuman = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
        return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
};
