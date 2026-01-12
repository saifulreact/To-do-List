import React, { useState, useEffect } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import FilterButtons from './components/FilterButtons';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  
  const [filter, setFilter] = useState('all');

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text,
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const pendingCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 My To-Do List</h1>
        <p>{pendingCount} task{pendingCount !== 1 ? 's' : ''} pending</p>
      </header>
      
      <main className="app-main">
        <AddTodo onAdd={addTodo} />
        
        <div className="todo-controls">
          <FilterButtons currentFilter={filter} onFilterChange={setFilter} />
          {todos.some(todo => todo.completed) && (
            <button 
              className="clear-btn"
              onClick={clearCompleted}
            >
              Clear Completed
            </button>
          )}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {todos.length === 0 && (
          <div className="empty-state">
            <p>🎉 No tasks yet! Add your first todo above.</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Total: {todos.length} tasks | Completed: {todos.filter(t => t.completed).length}</p>
      </footer>
    </div>
  );
}

export default App;