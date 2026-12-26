
import React, { useState, useEffect } from "react";

import TodoItem from "./components/TodoItem";
import NoteCard from "./components/NoteCard";

function App() {
  // To-Do states
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });

  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all");

  // Notes states
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("notes")) || [];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Study");
  const [search, setSearch] = useState("");
  const [editingNoteId, setEditingNoteId] = useState(null);

  // Save data in local storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add task
  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ]);

    setTask("");
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(tasks.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  // Edit task
  const editTask = (selectedTask) => {
    const updatedText = prompt(
      "Edit your task:",
      selectedTask.text
    );

    if (updatedText && updatedText.trim()) {
      setTasks(tasks.map((item) =>
        item.id === selectedTask.id
          ? { ...item, text: updatedText }
          : item
      ));
    }
  };

  // Add or update note
  const addNote = () => {
    if (!title.trim() || !content.trim()) return;

    if (editingNoteId !== null) {
      setNotes(notes.map((note) =>
        note.id === editingNoteId
          ? { ...note, title, content, category }
          : note
      ));

      setEditingNoteId(null);
    } else {
      setNotes([
        ...notes,
        {
          id: Date.now(),
          title,
          content,
          category
        }
      ]);
    }

    setTitle("");
    setContent("");
    setCategory("Study");
  };

  // Edit note
  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setEditingNoteId(note.id);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // Filter tasks
  const filteredTasks = tasks.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  // Search notes
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <header>
        <h1>My Productivity App</h1>
        <p>Manage your tasks and notes easily!</p>
      </header>

      {/* TO-DO SECTION */}
      <section className="section">
        <h2>My To-Do List</h2>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter a new task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
        </div>

        {filteredTasks.map((item) => (
          <TodoItem
            key={item.id}
            task={item}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        ))}
      </section>

      {/* NOTES SECTION */}
      <section className="section">
        <h2>My Notes</h2>

        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
          <option value="Ideas">Ideas</option>
        </select>

        <button onClick={addNote}>
          {editingNoteId !== null ? "Update Note" : "Add Note"}
        </button>

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="notes-container">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={editNote}
              onDelete={deleteNote}
            />
          ))}
        </div>
      </section>

    </div>
  );
}

export default App;

