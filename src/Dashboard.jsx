import React, { useState } from "react";

const menuItems = [
  { label: "Mes tâches", href: "#" },
];

const taskStates = ["todo", "pending", "in progress", "done"];

function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newState, setNewState] = useState("todo");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null); // id of task being edited
  const [filterState, setFilterState] = useState("all");

  const addTask = (event) => {
    if (event) event.preventDefault();
    if (!newTitle.trim()) return;
    if (editingId !== null) {
      // update existing
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingId ? { ...t, title: newTitle.trim(), description: newDescription.trim(), state: newState } : t
        )
      );
    } else {
      setTasks((prev) => [
        ...prev,
        { id: Date.now(), title: newTitle.trim(), description: newDescription.trim(), state: newState },
      ]);
    }
    setNewTitle("");
    setNewDescription("");
    setNewState("todo");
    setEditingId(null);
    setIsModalOpen(false);
  };

  const updateTaskState = (id, state) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, state } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="dashboard">
      <aside className="sidebar" aria-label="Navigation principale">
        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <a key={item.label} href={item.href} className="sidebar-link">
              {item.label}
            </a>
          ))}
        </nav>
        <button className="logout-btn" onClick={onLogout} type="button">
          Déconnexion
        </button>
      </aside>
      <div className="main-content">
        <header>
        </header>
        <section className="content">
          <div className="filter-bar">
            <label>
              Afficher :
              <select
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
              >
                <option value="all">Toutes</option>
                {taskStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="tasks-grid" aria-live="polite">
            {tasks.filter(t => filterState === "all" || t.state === filterState).length === 0 && (
              <p>Aucune tâche pour le moment.</p>
            )}
            {tasks
              .filter(t => filterState === "all" || t.state === filterState)
              .map((task) => {
              const stateClass = `state-${task.state.replace(/\s+/g, "-")}`;
              return (
                <div key={task.id} className={`task-card ${stateClass}`}>
                  <h3>{task.title}</h3>
                  {task.description && <p className="task-desc">{task.description}</p>}
                  <label>
                    État:
                    <select
                      value={task.state}
                      onChange={(e) => updateTaskState(task.id, e.target.value)}
                    >
                      {taskStates.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="card-actions">
                    <button
                      className="edit-btn"
                      type="button"
                      onClick={() => {
                        setEditingId(task.id);
                        setNewTitle(task.title);
                        setNewDescription(task.description || "");
                        setNewState(task.state);
                        setIsModalOpen(true);
                      }}
                    >
                      Modifier
                    </button>
                    <button
                      className="delete-btn"
                      type="button"
                      onClick={() => deleteTask(task.id)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* floating action button */}
      <button
        className="fab"
        aria-label="Ajouter une tâche"
        onClick={() => {
          setEditingId(null);
          setNewTitle("");
          setNewDescription("");
          setNewState("todo");
          setIsModalOpen(true);
        }}
      >
        +
      </button>

      {/* modal dialog */}
      {isModalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-content">
            <h2>{editingId !== null ? "Modifier tâche" : "Nouvelle tâche"}</h2>
            <form className="task-form" onSubmit={addTask} aria-label="Créer tâche">
              <input
                type="text"
                placeholder="Titre de la tâche"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
              <textarea
                placeholder="Description (optionnelle)"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                rows={2}
              />
              <select
                value={newState}
                onChange={(e) => setNewState(e.target.value)}
              >
                {taskStates.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <div className="modal-buttons">
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Annuler
                </button>
                <button type="submit">Ajouter</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
