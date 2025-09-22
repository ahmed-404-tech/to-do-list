"use client";
import React, { useState } from "react";

function TaskForm({ onAdd }) {
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [title, setTitle] = useState("");

  const addTag = (e) => {
    e.preventDefault();
    const newTag = tagInput.trim();
    if (!newTag) return;

    if (tags.length >= 5) {
      alert("You can't add more than 5 tags");
      return;
    }
    if (tags.map((t) => t.toLowerCase()).includes(newTag.toLowerCase())) {
      alert("Tag already exists");
      return;
    }

    setTags((prev) => [...prev, newTag]);
    setTagInput("");
  };

  const removeTag = (index) => {
    setTags((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        tags,
      }),
    });

    setTitle("");
    setTags([]);
    onAdd?.(); 
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex items-center gap-2">
      <input
        type="text"
        name="title"
        placeholder="What do you want to do?"
        className="outline-0 border border-gray-500 w-full h-14 rounded-full text-lg px-2 pl-4"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button
        type="submit"
        className="w-[20%] bg-blue-600 h-14 rounded-full text-white text-lg cursor-pointer hover:bg-blue-400 duration-200"
      >
        Save Task
      </button>
    </form>
  );
}

export default TaskForm;
