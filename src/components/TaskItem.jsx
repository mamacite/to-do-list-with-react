"use client"

import { CheckCircle2, Circle, Trash2 } from "lucide-react"

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <button
        className="task-checkbox"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {task.completed ? (
          <CheckCircle2 size={20} className="icon-completed" />
        ) : (
          <Circle size={20} className="icon-incomplete" />
        )}
      </button>
      <span className="task-text">{task.text}</span>
      <button className="delete-button" onClick={() => onDelete(task.id)} aria-label="Delete task">
        <Trash2 size={18} />
      </button>
    </div>
  )
}

export default TaskItem
