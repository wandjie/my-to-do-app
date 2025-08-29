import React, { useState, useEffect } from "react";
import TodoForm from "../composant/TodoForm";
import TodoItem from "../composant/TodoItem";

function App() {
  const [todos, setTodos] = useState(() => {
    // Charger depuis localStorage
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all"); // all, active, done

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text, dueDate, priority) => {
    if (!text.trim()) return;
    setTodos([
      ...todos,
      { 
        id: Date.now(),
        text, 
        done: false, 
        dueDate, 
        priority 
      }
    ]);
  };

  const toggleTodos = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText, newDueDate, newPriority) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, text: newText, dueDate: newDueDate, priority: newPriority } : todo
      )
    );
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === "all") return true;
    if (filter === "active") return !todo.done;
    if (filter === "done") return todo.done;
  });

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4 text-primary">Liste de tâches</h1>

      <TodoForm onAddTodos={addTodo} />

      {/* Filtrage */}
      <div className="d-flex justify-content-center mb-3 gap-2">
        {["all", "active", "done"].map(f => (
          <button
            key={f}
            className={`btn ${filter === f ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter(f)}
          >
            {f === "all" ? "Toutes" : f === "active" ? "À faire" : "Fait"}
          </button>
        ))}
      </div>

      {/* Liste des tâches */}
      <div>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodos={toggleTodos}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
