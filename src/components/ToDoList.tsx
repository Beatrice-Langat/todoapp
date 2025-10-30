'use client';

import React, { useEffect, useState } from 'react';

type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

const STORAGE_KEY = 'my_todos_v1';

export default function ToDoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');


  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw));
    } catch (e) {
      console.error('Failed to load todos:', e);
    }
  }, []);

  
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('Failed to save todos:', e);
    }
  }, [todos]);

  
  const handleAdd = (e?: React.FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return; 
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]); // immutable update
    setInput('');
  };

  
  const handleDelete = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };


  const toggleCompleted = (id: string) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const startEditing = (id: string, currentText: string) => {
    setEditingId(id);
    setEditingText(currentText);
  };

  
  const submitEdit = (id: string) => {
    const text = editingText.trim();
    if (!text) return;
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, text } : t)));
    setEditingId(null);
    setEditingText('');
  };

 
  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  return (
    <div className="w-full max-w-xl p-6 bg-white rounded-2xl shadow-md">
      <form onSubmit={handleAdd} className="mb-4 flex gap-2">
        <label htmlFor="new-todo" className="sr-only">Add todo</label>
        <input
          id="new-todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new todo..."
          className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Add
        </button> 
      </form>

      <ul className="space-y-3">
        {todos.length === 0 && (
          <li className="text-center text-sm text-gray-900">No todos yet — add one above.</li>
        )}

        {todos.map(todo => (
          <li
            key={todo.id}
            className="flex items-center justify-between gap-3 p-3 border rounded-md"
          >
            <div className="flex items-center gap-3 min-w-0">
              <input
                id={`chk-${todo.id}`}
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleCompleted(todo.id)}
                className="w-5 h-5"
              />

              {editingId === todo.id ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitEdit(todo.id);
                  }}
                  className="flex items-center gap-2 min-w-0"
                >
                  <input
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="px-2 py-1 border rounded-md min-w-0"
                    aria-label="Edit todo"
                  />
                  <button type="submit" className="px-2 py-1 rounded bg-green-600 text-white">Save</button>
                  <button type="button" onClick={cancelEdit} className="px-2 py-1 rounded bg-gray-300">Cancel</button>
                </form>
              ) : (
                <label htmlFor={`chk-${todo.id}`} className="min-w-0">
                  <div className={`truncate ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                    {todo.text}
                  </div>
                  <div className="text-xs text-gray-400">{new Date(todo.createdAt).toLocaleString()}</div>
                </label>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => startEditing(todo.id, todo.text)}
                className="px-2 py-1 rounded bg-yellow-200 text-sm"
                aria-label={`Edit ${todo.text}`}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(todo.id)}
                className="px-2 py-1 rounded bg-red-500 text-white text-sm"
                aria-label={`Delete ${todo.text}`}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
