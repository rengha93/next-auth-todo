"use client";

import React, { useMemo, useState } from "react";
import {
  CheckIcon,
  PlusIcon,
  PencilSquareIcon,
  TrashIcon,
  XMarkIcon,
  ListBulletIcon,
  ClipboardDocumentListIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/16/solid";

export default function TodoList() {
  const [newTodoText, setNewTodoText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodoId, setEditingTodoId] = useState(null);
  const [editingTodoText, setEditingTodoText] = useState("");
  const [filter, setFilter] = useState();

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (newTodoText.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: newTodoText.trim(),
      completed: false,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setNewTodoText("");
  };

  const handleSaveEdit = (id) => {
    if (editingTodoText.trim() === "") return;

    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: editingTodoText.trim() } : todo
      )
    );
    setEditingTodoId(null);
    setEditingTodoText("");
  };

  const handleCancelEdit = () => {
    setEditingTodoId(null);
    setEditingTodoText("");
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = useMemo(() => {
    if (filter === "active") {
      return todos.filter((todo) => !todo.completed);
    }
    if (filter === "completed") {
      return todos.filter((todo) => todo.completed);
    }
    return todos;
  }, [todos, filter]);

  return (
    <main className="max-w-5xl mx-auto flex flex-col items-center text-center p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Tasks</h2>

      <form
        onSubmit={handleAddTodo}
        className="flex gap-4 w-full max-w-md items-center mb-6"
      >
        <input
          type="text"
          placeholder="Add your todo..."
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          className="flex-grow p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-800"
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-gray-800 text-white rounded-lg px-4 py-3 hover:bg-gray-700"
        >
          <PlusIcon className="w-5 h-5" />
          Add Task
        </button>
      </form>

      {/* Filters */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`btn-secondary flex items-center gap-1 ${
            filter === "all" ? "bg-blue-100 text-gray-700 font-semibold" : ""
          }`}
        >
          <ListBulletIcon className="h-5 w-5" /> All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`btn-secondary flex items-center gap-1 ${
            filter === "active" ? "bg-blue-100 text-gray-700 font-semibold" : ""
          }`}
        >
          <ClipboardDocumentListIcon className="h-5 w-5" /> Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`btn-secondary flex items-center gap-1 ${
            filter === "completed"
              ? "bg-blue-100 text-gray-700 font-semibold"
              : ""
          }`}
        >
          <ClipboardDocumentCheckIcon className="h-5 w-5" /> Completed
        </button>
      </div>

      <ul className="w-full max-w-md space-y-4">
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                setTodos((prevTodos) =>
                  prevTodos.map((t) =>
                    t.id === todo.id ? { ...t, completed: !t.completed } : t
                  )
                )
              }
              className="h-5 w-5 text-gray-600 rounded focus:ring-gray-500 mr-3 cursor-pointer"
            />

            {editingTodoId === todo.id ? (
              <div className="flex-grow flex items-center gap-2">
                <input
                  type="text"
                  value={editingTodoText}
                  onChange={(e) => setEditingTodoText(e.target.value)}
                  className="flex-grow p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800"
                />
                <button
                  onClick={() => handleSaveEdit(todo.id)}
                  className="text-gray-700 hover:text-green-600"
                >
                  <CheckIcon className="w-5 h-5" />
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="text-gray-700 hover:text-gray-500"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center w-full">
                <span
                  className={`${
                    todo.completed ? "line-through text-gray-400" : ""
                  } text-left`}
                >
                  {todo.text}
                </span>
                <div className="flex gap-3 ml-4">
                  <button
                    onClick={() => {
                      setEditingTodoId(todo.id);
                      setEditingTodoText(todo.text);
                    }}
                    className="text-gray-500 hover:text-blue-600"
                  >
                    <PencilSquareIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteTodo(todo.id)}
                    className="text-gray-500 hover:text-red-600"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
