import React, { useState } from "react";

function TodoForm({ onAddTodos }) {
  const [text, setText] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Normale");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTodos(text, dueDate, priority);
    setText("");
    setDueDate("");
    setPriority("Normale");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-2">
        <input
          type="text"
          className="form-control"
          placeholder="Nouvelle tâche"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <input
          type="date"
          className="form-control"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <select
          className="form-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Normale</option>
          <option>Haute</option>
          <option>Basse</option>
        </select>
      </div>
      <button type="submit" className="btn btn-success w-100">
        Ajouter
      </button>
    </form>
  );
}

export default TodoForm;
