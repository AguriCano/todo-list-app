import React, { useState } from 'react';
import './TodoList.css';

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Do Laundry', completed: true }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim() !== "") {
      setTodos([...todos, { 
        id: Date.now(), 
        text: inputValue, 
        completed: false 
      }]);
      setInputValue("");
    }
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (todo) => {
    setEditId(todo.id);
    setEditValue(todo.text);
  };

  const saveEdit = (id) => {
    if (editValue.trim() !== "") {
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, text: editValue } : todo
      ));
      setEditId(null);
    }
  };

  const cancelEdit = () => {
    setEditId(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  return (
    <div className="container">
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="app-header">
        <h1>Todo List App</h1>
      </header>
      
      <main id="main-content" role="main" className="main-content">
        {/* Sección New Item */}
        <section className="input-section" aria-labelledby="new-item-heading">
          <h2 id="new-item-heading">New Item</h2>
          
          <div className="input-group">
            <label htmlFor="new-task-input" className="sr-only">
              New task
            </label>
            <input 
              id="new-task-input"
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter task..."
              aria-label="Nueva tarea"
              aria-describedby="input-hint"
            />
            <span id="input-hint" className="sr-only">
              Press Enter or the Add button to add the task
            </span>
          </div>
          
          <button 
            onClick={handleAdd}
            aria-label="Add new task"
            className="add-button"
          >
            Add
          </button>
        </section>

        {/* Sección Todo List */}
        <section className="list-section" aria-labelledby="list-heading">
          <h1 id="list-heading">Todo List</h1>
          
          <div className="list-info" role="status" aria-live="polite">
            <span>Total: {todos.length} task{todos.length !== 1 ? 's' : ''}</span>
            <span> | Completed: {todos.filter(t => t.completed).length}</span>
          </div>
          
          {todos.length === 0 ? (
            <p className="empty-message" role="alert">
              There are no tasks. Add a new one!
            </p>
          ) : (
            <ul role="list" aria-label="Task list" className="todo-list">
              {todos.map((todo, index) => (
                <li 
                  key={todo.id} 
                  role="listitem"
                  className={`todo-item ${todo.completed ? 'completed-item' : ''}`}
                  aria-label={`Tarea ${index + 1}: ${todo.text}`}
                >
                  {editId === todo.id ? (
                    /* Modo Edición */
                    <div className="edit-mode" role="form" aria-label="Formulario de edición">
                      <label htmlFor={`edit-input-${todo.id}`} className="sr-only">
                        Edit task
                      </label>
                      <input 
                        id={`edit-input-${todo.id}`}
                        type="text" 
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyPress={(e) => handleEditKeyPress(e, todo.id)}
                        className="edit-input"
                        autoFocus
                        aria-label="Assignment text in editing"
                      />
                      <div className="edit-buttons">
                        <button 
                          className="save-btn"
                          onClick={() => saveEdit(todo.id)}
                          aria-label={`Save task changes ${todo.text}`}
                        >
                          Save
                        </button>
                        <button 
                          className="cancel-btn"
                          onClick={cancelEdit}
                          aria-label={`Cancel task editing ${todo.text}`}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Modo Visualización */
                    <>
                      <div className="todo-content">
                        <input 
                          type="checkbox" 
                          id={`checkbox-${todo.id}`}
                          checked={todo.completed}
                          onChange={() => toggleComplete(todo.id)}
                          aria-label={`Mark task "${todo.text}" como ${todo.completed ? 'pendiente' : 'completada'}`}
                          className="todo-checkbox"
                        />
                        <label 
                          htmlFor={`checkbox-${todo.id}`}
                          className={`todo-text ${todo.completed ? 'completed' : ''}`}
                        >
                          {todo.text}
                        </label>
                      </div>
                      
                      <div className="action-buttons" role="group" aria-label={`Actions for the task ${todo.text}`}>
                        <button 
                          className="edit-btn"
                          onClick={() => startEditing(todo)}
                          aria-label={`Edit task: ${todo.text}`}
                          title="Edit task"
                        >
                          Edit
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(todo.id)}
                          aria-label={`Delete task: ${todo.text}`}
                          title="Delete task"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="app-footer" role="contentinfo">
        <p>
          {todos.filter(t => !t.completed).length} pending{todos.filter(t => !t.completed).length !== 1 ? 's' : ''} task{todos.filter(t => !t.completed).length !== 1 ? 's' : ''}
        </p>
      </footer>
    </div>
  );
}

export default TodoList;