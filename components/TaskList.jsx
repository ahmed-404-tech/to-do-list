"use client";
import React from "react";

function TaskList({ filter, tasks, setTasks, fetchTasks }) {
  const isComplete = async (id, isCompleted) => {
    setTasks((prev) =>
      prev.map((task) => (task._id === id ? { ...task, isCompleted } : task))
    );

    try {
      await fetch(`/api/todos/${id}`, {
        method: "PUT",
        body: JSON.stringify({ isCompleted }),
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (error) {
      console.error("Failed to update task:", error);
      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? { ...task, isCompleted: !isCompleted } : task
        )
      );
    }
  };

  const deleteTask = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this task?");
    if (!confirm) return;
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    fetchTasks(); 
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.isCompleted;
    if (filter === "pending") return !task.isCompleted;
    return true;
  });

  return (
    <div className="w-full overflow-y-scroll scroll-smooth gap-2 flex flex-col overflow-x-hidden mt-4">
      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
          <div
            className="w-full flex flex-row items-center justify-between border py-2 px-4 overflow-ellipsis rounded-full"
            key={task._id}
          >
            <h2
              onClick={() => isComplete(task._id, !task.isCompleted)}
              className={`text-2xl overflow-ellipsis cursor-pointer hover:text-blue-600 duration-200 ${
                task.isCompleted ? "line-through" : ""
              }`}
            >
              {task.title}
            </h2>

            <button
              onClick={() => deleteTask(task._id)}
              className="w-[30px] h-[30px] cursor-pointer hover:scale-110 duration-200"
            >
              <img src="/icons/delete.png" alt="" />
            </button>
          </div>
        ))
      ) : (
        <p className="text-gray-400 text-center">No tasks found.</p>
      )}
    </div>
  );
}

export default TaskList;
