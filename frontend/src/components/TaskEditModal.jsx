import { useEffect, useState } from "react";

const moods = ["Calm", "Focused", "Energetic", "Relaxed"];
const priorities = ["High", "Medium", "Low"];

const TaskEditModal = ({ task, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mood: moods[0],
    priority: priorities[1],
    deadline: ""
  });

  useEffect(() => {
    if (!task) return;
    setFormData({
      title: task.title,
      description: task.description ?? "",
      mood: task.mood ?? moods[0],
      priority: task.priority ?? priorities[1],
      deadline: task.deadline ? task.deadline.slice(0, 10) : ""
    });
  }, [task]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.title.trim()) return;
    onSave(formData);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card">
        <header className="modal-header">
          <p className="eyebrow">Adjust Task</p>
          <h2>Edit “{task.title}”</h2>
        </header>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-form__row">
            <label>
              Title
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Deadline
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
              />
            </label>
          </div>

          <label>
            Description
            <textarea
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />
          </label>

          <div className="modal-form__row">
            <label>
              Mood
              <select
                name="mood"
                value={formData.mood}
                onChange={handleChange}
              >
                {moods.map((mood) => (
                  <option key={mood} value={mood}>
                    {mood}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Priority
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" className="secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskEditModal;

