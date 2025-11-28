const moods = ["All", "Calm", "Focused", "Energetic", "Relaxed"];
const statusOptions = ["All", "Pending", "Completed"];

const TaskFilters = ({ filters, onChange, onReset, onRefresh }) => {
  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    onChange({ ...filters, [name]: value });
  };

  return (
    <section className="task-filters p-18">
      <div className="task-filters__group">
        <label>
          Mood
          <select
            name="mood"
            value={filters.mood}
            onChange={handleFilterChange}
          >
            {moods.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="task-filters__actions">
        <button type="button" onClick={onRefresh}>
          Refresh
        </button>
        <button type="button" onClick={onReset} className="secondary">
          Reset
        </button>
      </div>
    </section>
  );
};

export default TaskFilters;

