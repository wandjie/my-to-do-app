import React, { useState } from "react";

function TodoItem({ todo, toggleTodos, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || "");
  const [editPriority, setEditPriority] = useState(todo.priority || "Normale");

  const handleSave = () => {
    editTodo(todo.id, editText, editDueDate, editPriority);
    setIsEditing(false);
  };

  return (
    <div className="d-flex justify-content-between align-items-center p-3 mb-2 border rounded bg-light">
      {isEditing ? (
        <div className="flex-grow-1 me-2">
          <input
            type="text"
            className="form-control mb-1"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <input
            type="date"
            className="form-control mb-1"
            value={editDueDate}
            onChange={(e) => setEditDueDate(e.target.value)}
          />
          <select
            className="form-select mb-1"
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
          >
            <option>Normale</option>
            <option>Haute</option>
            <option>Basse</option>
          </select>
        </div>
      ) : (
        <div className="d-flex align-items-center flex-grow-1">
          <input
            type="checkbox"
            className="form-check-input me-2"
            checked={todo.done}
            onChange={() => toggleTodos(todo.id)}
          />
          <div>
            <span className={todo.done ? "text-decoration-line-through" : ""}>
              {todo.text}
            </span>
            {todo.dueDate && (
              <span className="ms-2 badge bg-warning text-dark">{todo.dueDate}</span>
            )}
            {todo.priority && (
              <span className={`ms-2 badge ${
                todo.priority === "Haute" ? "bg-danger" :
                todo.priority === "Basse" ? "bg-secondary" : "bg-primary"
              }`}>{todo.priority}</span>
            )}
          </div>
        </div>
      )}

      <div className="d-flex gap-2">
        {isEditing ? (
          <button className="btn btn-success btn-sm" onClick={handleSave}>
            Sauvegarder
          </button>
        ) : (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setIsEditing(true)}
          >
            Éditer
          </button>
        )}
        <button className="btn btn-danger btn-sm" onClick={() => deleteTodo(todo.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
