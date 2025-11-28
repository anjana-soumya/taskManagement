import { useState } from "react";
import TaskEditModal from "./TaskEditModal";

const TaskItem = ({ task, onUpdate, onDelete, onToggleComplete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const priorityLabel = task.priority ?? "Medium";
  const formattedDeadline = task.deadline
    ? new Date(task.deadline).toLocaleDateString()
    : "No deadline";

  return (
    <>
      <article className={`task-card ${task.completed ? "task-card--done" : ""}`}>
        <div className="task-card__body">
          <header>
            <p className="task-card__mood">{task.mood}</p>
            <span
              className={`priority priority--${priorityLabel.toLowerCase()}`}
            >
              {priorityLabel}
            </span>
          </header>
          <h3>{task.title}</h3>
          {task.description && <p className="task-card__description">{task.description}</p>}
          <p className="task-card__deadline">Deadline: {formattedDeadline}</p>
        </div>

        <footer className="task-card__footer">
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button
            className="secondary"
            disabled={task.completed}
            onClick={() => onToggleComplete(task._id, !task.completed)}
          >
            {task.completed ? "Completed" : "Mark Done"}
          </button>
          <button className="danger" onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </footer>
      </article>

      {isEditing && (
        <TaskEditModal
          task={task}
          onSave={(updates) => {
            onUpdate(task._id, updates);
            setIsEditing(false);
          }}
          onClose={() => setIsEditing(false)}
        />
      )}
    </>
  );
};

export default TaskItem;
