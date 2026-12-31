import { useEffect, useState } from "react";
import "./Habits.css";

const STORAGE_KEY = "lifeflow-habits";
const TODO_KEY = "lifeflow-todos";


function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}


function loadHabits() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(TODO_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}


function TodoList() {
  const [tasks, setTasks] = useState(loadTasks);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem(TODO_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(event) {
    event.preventDefault();
    const name = newTask.trim();
    if (name === "") return;

    setTasks([...tasks, { id: Date.now(), name, done: false }]);
    setNewTask("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <section className="habits-todo">
      <h2 className="habits-title">To-Do List 📝</h2>

      <form className="habits-form" onSubmit={addTask}>
        <input
          className="habits-input"
          type="text"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Enter a task, e.g. Submit assignment"
          aria-label="New task"
          maxLength={80}
        />
        <button className="habits-btn habits-btn-primary" type="submit">
          Add Task
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="habits-empty">No tasks yet. Add your first one above.</p>
      ) : (
        <ul className="habits-list">
          {tasks.map((task) => (
            <li
              className={`habits-item ${task.done ? "done" : ""}`}
              key={task.id}
            >
              <label className="habits-check">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className="habits-name">{task.name}</span>
              </label>

              <div className="habits-actions">
                <button
                  className="habits-btn habits-btn-danger"
                  type="button"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Habits() {
  const [habits, setHabits] = useState(loadHabits);
  const [newHabit, setNewHabit] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  const today = getTodayKey();
  const total = habits.length;
  const completed = habits.filter((habit) => habit.doneDate === today).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  function addHabit(event) {
    event.preventDefault();
    const name = newHabit.trim();
    if (name === "") return;

    setHabits([...habits, { id: Date.now(), name, doneDate: "" }]);
    setNewHabit("");
  }


  function toggleHabit(id) {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, doneDate: habit.doneDate === today ? "" : today }
          : habit,
      ),
    );
  }

  function deleteHabit(id) {
    if (!window.confirm("Delete this habit?")) return;
    setHabits(habits.filter((habit) => habit.id !== id));
  }

  function startEditing(habit) {
    setEditingId(habit.id);
    setEditingName(habit.name);
  }

  function saveEdit(event) {
    event.preventDefault();
    const name = editingName.trim();
    if (name === "") return;

    setHabits(
      habits.map((habit) =>
        habit.id === editingId ? { ...habit, name } : habit,
      ),
    );
    setEditingId(null);
  }

  return (
    <div className="habits">
      <h2 className="habits-title">My Habit Tracker 🎯</h2>

      <div className="habits-progress">
        <div className="habits-progress-text">
          <span>
            Today: {completed} of {total} completed
          </span>
          <strong>{percentage}%</strong>
        </div>

        <div
          className="habits-bar"
          role="progressbar"
          aria-label="Daily progress"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="habits-bar-fill" style={{ width: `${percentage}%` }} />
        </div>

        {total > 0 && completed === total && (
          <p className="habits-success">Great job! All habits done today 🎉</p>
        )}
      </div>

      <form className="habits-form" onSubmit={addHabit}>
        <input
          className="habits-input"
          type="text"
          value={newHabit}
          onChange={(event) => setNewHabit(event.target.value)}
          placeholder="Enter a new habit, e.g. Read 10 pages"
          aria-label="New habit"
          maxLength={80}
        />
        <button className="habits-btn habits-btn-primary" type="submit">
          Add Habit
        </button>
      </form>

      {total === 0 ? (
        <p className="habits-empty">No habits yet. Add your first one above.</p>
      ) : (
        <ul className="habits-list">
          {habits.map((habit) => {
            const isDone = habit.doneDate === today;

            if (editingId === habit.id) {
              return (
                <li className="habits-item" key={habit.id}>
                  <form className="habits-edit-form" onSubmit={saveEdit}>
                    <input
                      className="habits-input"
                      type="text"
                      value={editingName}
                      onChange={(event) => setEditingName(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") setEditingId(null);
                      }}
                      aria-label="Edit habit name"
                      maxLength={80}
                      autoFocus
                    />
                    <button
                      className="habits-btn habits-btn-primary"
                      type="submit"
                    >
                      Save
                    </button>
                    <button
                      className="habits-btn"
                      type="button"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </form>
                </li>
              );
            }

            return (
              <li
                className={`habits-item ${isDone ? "done" : ""}`}
                key={habit.id}
              >
                <label className="habits-check">
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => toggleHabit(habit.id)}
                  />
                  <span className="habits-name">{habit.name}</span>
                </label>

                <div className="habits-actions">
                  <button
                    className="habits-btn"
                    type="button"
                    onClick={() => startEditing(habit)}
                  >
                    Edit
                  </button>
                  <button
                    className="habits-btn habits-btn-danger"
                    type="button"
                    onClick={() => deleteHabit(habit.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <TodoList />
    </div>
  );
}

export default Habits;
