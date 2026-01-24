import React, { useState } from 'react';
import { Task } from '@/lib/storage';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onToggleTimer: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string, description: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggleComplete,
  onToggleTimer,
  onDelete,
  onUpdate,
  onReorder,
}) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // Set drag image
    const element = e.target as HTMLElement;
    e.dataTransfer.setDragImage(element, 0, 0);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragIndex !== null && dragIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragEnd = () => {
    if (dragIndex !== null && dragOverIndex !== null && dragIndex !== dragOverIndex) {
      onReorder(dragIndex, dragOverIndex);
    }
    setDragIndex(null);
    setDragOverIndex(null);
  };

  // Separate incomplete and completed tasks
  const incompleteTasks = tasks.filter(t => !t.isCompleted);
  const completedTasks = tasks.filter(t => t.isCompleted);

  // Get original indices for reordering
  const getOriginalIndex = (task: Task) => tasks.findIndex(t => t.id === task.id);

  return (
    <div className="space-y-6">
      {/* Incomplete tasks */}
      {incompleteTasks.length > 0 && (
        <div className="space-y-3">
          {incompleteTasks.map((task, localIndex) => {
            const originalIndex = getOriginalIndex(task);
            return (
              <TaskItem
                key={task.id}
                task={task}
                index={originalIndex}
                onToggleComplete={onToggleComplete}
                onToggleTimer={onToggleTimer}
                onDelete={onDelete}
                onUpdate={onUpdate}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
                isDragging={dragIndex === originalIndex}
                dragOverIndex={dragOverIndex}
                isFirst={localIndex === 0}
                isLast={localIndex === incompleteTasks.length - 1}
                onMoveUp={localIndex > 0 ? () => {
                  const prevTask = incompleteTasks[localIndex - 1];
                  const prevOriginalIndex = getOriginalIndex(prevTask);
                  onReorder(originalIndex, prevOriginalIndex);
                } : undefined}
                onMoveDown={localIndex < incompleteTasks.length - 1 ? () => {
                  const nextTask = incompleteTasks[localIndex + 1];
                  const nextOriginalIndex = getOriginalIndex(nextTask);
                  onReorder(originalIndex, nextOriginalIndex);
                } : undefined}
              />
            );
          })}
        </div>
      )}

      {/* Completed tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          {incompleteTasks.length > 0 && (
            <div className="flex items-center gap-3 py-2">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              <span className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider">
                Completed ({completedTasks.length})
              </span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            </div>
          )}
          {completedTasks.map((task) => {
            const originalIndex = getOriginalIndex(task);
            return (
              <TaskItem
                key={task.id}
                task={task}
                index={originalIndex}
                onToggleComplete={onToggleComplete}
                onToggleTimer={onToggleTimer}
                onDelete={onDelete}
                onUpdate={onUpdate}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
                isDragging={dragIndex === originalIndex}
                dragOverIndex={dragOverIndex}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TaskList;
