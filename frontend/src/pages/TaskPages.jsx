import { useContext, useEffect, useMemo, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import TaskFilters from "../components/TaskFilters";

const TasksPage = () => {
  const {
    tasks,
    loading,
    error,
    isMutating,
    filters,
    createTask,
    modifyTask,
    removeTask,
    toggleTaskCompletion,
    updateFilters,
    resetFilters,
    refreshTasks
  } = useContext(TaskContext);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const readableDate = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  const readableTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const startOfToday = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  }, [now]);

  const priorityRank = { High: 0, Medium: 1, Low: 2 };
  const sortByPriority = (a, b) => {
    const rankA = priorityRank[a.priority] ?? 3;
    const rankB = priorityRank[b.priority] ?? 3;
    if (rankA !== rankB) return rankA - rankB;
    return new Date(a.deadline || 0) - new Date(b.deadline || 0);
  };

  const formatTime = (value) => {
    if (!value) return "Anytime";
    return new Date(value).toLocaleString("en-US", {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const todayTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (!task.deadline || task.completed) return false;
        const deadline = new Date(task.deadline);
        return (
          deadline.getFullYear() === now.getFullYear() &&
          deadline.getMonth() === now.getMonth() &&
          deadline.getDate() === now.getDate()
        );
      })
      .sort(sortByPriority);
  }, [tasks, now]);

  const overdueTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (!task.deadline || task.completed) return false;
        const deadline = new Date(task.deadline);
        return deadline < startOfToday;
      })
      .sort(sortByPriority);
  }, [tasks, startOfToday]);

  return (
    <main className="tasks-page">
      <section className="tasks-dashboard">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Today</p>
            <h1>{readableDate}</h1>
            <p>Line up your energy with the plan that feels sustainable.</p>
          </div>
          <div className="time-chip">
            <span role="img" aria-label="hourglass">
              ⏳
            </span>
            <div>
              <p className="time-chip__time">{readableTime}</p>
              <small>Stay present, flow lightly.</small>
            </div>
          </div>
        </header>

        <div className="daily-panels">
          {overdueTasks.length > 0 && (
            <section className="daily-panel daily-panel--overdue">
              <header>
                <div>
                  <p className="eyebrow">Overdue</p>
                  <h3>Catch up now</h3>
                </div>
                <span className="panel-count">{overdueTasks.length} tasks</span>
              </header>
              <div className="daily-panel__list">
                {overdueTasks.map((task) => (
                  <div key={task._id} className="daily-task-row">
                    <div>
                      <p className="daily-task-row__title">{task.title}</p>
                      <p className="daily-task-row__meta">
                        {task.description || "No notes yet"}
                      </p>
                    </div>
                    <div className="daily-task-row__badges">
                      <span
                        className={`task-pill task-pill--priority-${task.priority?.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                      <span className="task-pill task-pill--mood">
                        Mood: {task.mood}
                      </span>
                      <span className="daily-task-row__time">
                        Due {formatTime(task.deadline)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="daily-panel">
            <header>
              <div>
                <p className="eyebrow">Today</p>
                <h3>Today’s Tasks</h3>
              </div>
              <span className="panel-count">{todayTasks.length} tasks</span>
            </header>
            {todayTasks.length === 0 ? (
              <p className="daily-panel__empty">
                No tasks due today. Assign deadlines to organize your day.
              </p>
            ) : (
              <div className="daily-panel__list">
                {todayTasks.map((task) => (
                  <div key={task._id} className="daily-task-row">
                    <div>
                      <p className="daily-task-row__title">{task.title}</p>
                      <p className="daily-task-row__meta">
                        {task.description || "No notes yet"}
                      </p>
                    </div>
                    <div className="daily-task-row__badges">
                      <span
                        className={`task-pill task-pill--priority-${task.priority?.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                      <span className="task-pill task-pill--mood">
                        Mood: {task.mood}
                      </span>
                      <span className="daily-task-row__time">
                        Due {formatTime(task.deadline)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>

      <div className="tasks-content">
        <aside className="tasks-content__form">
          <TaskForm onSubmit={createTask} />
        </aside>
        <section className="tasks-content__main">
          <TaskFilters
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            onRefresh={refreshTasks}
          />

          <section className="tasks-page__list">
            {loading && <p className="info-text">Loading tasks...</p>}
            {isMutating && !loading && (
              <p className="info-text">Syncing changes...</p>
            )}
            {error && !loading && <p className="error-text">{error}</p>}
            {!loading && !error && tasks.length === 0 && (
              <p className="info-text">No tasks match your filters.</p>
            )}
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskItem
                  key={task._id}
                  task={task}
                  onUpdate={modifyTask}
                  onDelete={removeTask}
                  onToggleComplete={toggleTaskCompletion}
                />
              ))}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
};

export default TasksPage;
