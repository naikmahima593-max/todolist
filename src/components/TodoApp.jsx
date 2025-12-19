import { useEffect, useState } from "react";

function TodoApp() {
  /* ===============================
     STATE MANAGEMENT
     =============================== */

  // Load todos from LocalStorage (runs once)
  const [todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : [];
  });

  // Input field state
  const [task, setTask] = useState("");

  /* ===============================
     LOCAL STORAGE LOGIC
     =============================== */

  // Save todos whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  /* ===============================
     FUNCTIONS
     =============================== */

  // Add new todo
  const addTodo = () => {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  // Enter key support
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  // Toggle completed state
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  /* ===============================
     UI
     =============================== */

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="title">TODO - ITEMS</h1>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? "done" : ""}`}
            >
              <span>{todo.text}</span>

              <div className="actions">
                <button
                  className="complete-btn"
                  onClick={() => toggleComplete(todo.id)}
                >
                  ✓
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>

        <input
          className="todo-input"
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
}

export default TodoApp;
