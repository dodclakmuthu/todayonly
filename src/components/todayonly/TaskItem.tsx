import React, { useState, useRef, useEffect } from 'react';
import { Task, formatTime } from '@/lib/storage';
import { Check, Play, Pause, Trash2, GripVertical, ChevronDown, ChevronUp, Pencil, ArrowUp, ArrowDown } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onToggleTimer: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, title: string, description: string) => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
  index: number;
  isDragging: boolean;
  dragOverIndex: number | null;
  isFirst?: boolean;
  isLast?: boolean;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggleComplete,
  onToggleTimer,
  onDelete,
  onUpdate,
  onMoveUp,
  onMoveDown,
  onDragStart,
  onDragOver,
  onDragEnd,
  index,
  isDragging,
  dragOverIndex,
  isFirst = false,
  isLast = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [showMobileActions, setShowMobileActions] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditing]);

  // Update edit fields when task changes
  useEffect(() => {
    setEditTitle(task.title);
    setEditDescription(task.description);
  }, [task.title, task.description]);

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, editTitle.trim(), editDescription.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const isDropTarget = dragOverIndex === index;

  return (
    <div
      draggable={!isEditing}
      onDragStart={(e) => onDragStart(e, index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDragEnd={onDragEnd}
      className={`
        group relative rounded-xl border transition-all duration-200
        ${task.isCompleted 
          ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/50' 
          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
        }
        ${isDragging ? 'opacity-50 scale-95' : ''}
        ${isDropTarget ? 'border-blue-400 dark:border-blue-500 border-2' : ''}
        ${task.isRunning ? 'ring-2 ring-blue-400/30 dark:ring-blue-500/30' : ''}
      `}
    >
      {/* Drag handle - desktop only */}
      <div 
        className="absolute left-2 top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-50 transition-opacity hidden sm:block"
        aria-label="Drag to reorder"
      >
        <GripVertical className="w-4 h-4 text-slate-400" />
      </div>

      <div className="pl-4 sm:pl-8 pr-4 py-4">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`
              flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
              transition-all duration-200 mt-0.5 touch-manipulation
              ${task.isCompleted 
                ? 'bg-emerald-500 border-emerald-500 text-white' 
                : 'border-slate-300 dark:border-slate-600 hover:border-emerald-400 dark:hover:border-emerald-500'
              }
            `}
            aria-label={task.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.isCompleted && <Check className="w-4 h-4" strokeWidth={3} />}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  ref={titleInputRef}
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full px-3 py-2 text-base bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                  placeholder="Task title"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 text-slate-600 dark:text-slate-300 resize-none"
                  placeholder="Add a description (optional)"
                  rows={2}
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="px-3 py-1.5 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors touch-manipulation"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1.5 text-sm bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors touch-manipulation"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div 
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setShowMobileActions(!showMobileActions)}
                >
                  <h3 
                    className={`
                      text-base font-medium transition-all
                      ${task.isCompleted 
                        ? 'text-slate-400 dark:text-slate-500 line-through' 
                        : 'text-slate-800 dark:text-slate-100'
                      }
                    `}
                  >
                    {task.title}
                  </h3>
                  {task.description && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsExpanded(!isExpanded);
                      }}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors touch-manipulation"
                      aria-label={isExpanded ? 'Collapse description' : 'Expand description'}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  )}
                </div>
                
                {/* Description (expandable) */}
                {task.description && isExpanded && (
                  <p className={`
                    mt-1 text-sm leading-relaxed
                    ${task.isCompleted 
                      ? 'text-slate-400 dark:text-slate-500' 
                      : 'text-slate-600 dark:text-slate-400'
                    }
                  `}>
                    {task.description}
                  </p>
                )}

                {/* Timer display */}
                {task.elapsedTime > 0 && (
                  <div className={`
                    mt-1 text-xs font-mono
                    ${task.isRunning 
                      ? 'text-blue-500 dark:text-blue-400' 
                      : 'text-slate-400 dark:text-slate-500'
                    }
                  `}>
                    {formatTime(task.elapsedTime)}
                  </div>
                )}

                {/* Mobile actions (shown on tap) */}
                {showMobileActions && (
                  <div className="flex items-center gap-2 mt-3 sm:hidden animate-fade-in">
                    {!task.isCompleted && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleTimer(task.id);
                        }}
                        className={`
                          p-2 rounded-lg transition-all duration-200 touch-manipulation
                          ${task.isRunning 
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                          }
                        `}
                        aria-label={task.isRunning ? 'Pause timer' : 'Start timer'}
                      >
                        {task.isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                    )}
                    
                    {/* Mobile reorder buttons */}
                    {!isFirst && onMoveUp && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveUp();
                        }}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 touch-manipulation"
                        aria-label="Move up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                    )}
                    {!isLast && onMoveDown && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveDown();
                        }}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 touch-manipulation"
                        aria-label="Move down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEditing(true);
                        setShowMobileActions(false);
                      }}
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 touch-manipulation"
                      aria-label="Edit task"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(task.id);
                      }}
                      className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400 touch-manipulation"
                      aria-label="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Desktop Actions */}
          {!isEditing && (
            <div className="hidden sm:flex items-center gap-1 flex-shrink-0">
              {/* Timer button */}
              {!task.isCompleted && (
                <button
                  onClick={() => onToggleTimer(task.id)}
                  className={`
                    p-2 rounded-lg transition-all duration-200
                    ${task.isRunning 
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }
                  `}
                  aria-label={task.isRunning ? 'Pause timer' : 'Start timer'}
                >
                  {task.isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              )}

              {/* Edit button */}
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors opacity-0 group-hover:opacity-100"
                aria-label="Edit task"
              >
                <Pencil className="w-4 h-4" />
              </button>

              {/* Delete button */}
              <button
                onClick={() => onDelete(task.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100"
                aria-label="Delete task"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Running indicator */}
      {task.isRunning && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-b-xl animate-pulse" />
      )}
    </div>
  );
};

export default TaskItem;
