"use client";
import Filters from "@/components/Filters";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { useState, useEffect } from "react";

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await fetch("/api/todos");
    setTasks(await res.json());
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <main className="w-[90%] h-[90%] bg-white rounded-lg drop-shadow-lg flex flex-row p-4 gap-6">
      <div className="w-full flex flex-col gap-4">
        <TaskForm onAdd={fetchTasks} />
        <Filters active={filter} setActive={setFilter} /> 
        <TaskList filter={filter} tasks={tasks} setTasks={setTasks} fetchTasks={fetchTasks}/>
      </div>
    </main>
  );
}
