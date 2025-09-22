"use client";
import React from "react";

function Filters({ active, setActive }) {
  const buttonStyle = (type) =>
    `border-2 border-blue-600 rounded-full py-1 px-4 duration-200 cursor-pointer 
     ${
       active === type
         ? "bg-blue-600 text-white"
         : "text-blue-600 hover:bg-blue-600 hover:text-white"
     }`;

  return (
    <div className="w-full flex gap-6 items-start justify-start">
      <button className={buttonStyle("all")} onClick={() => setActive("all")}>
        All Tasks
      </button>
      <button
        className={buttonStyle("completed")}
        onClick={() => setActive("completed")}
      >
        Completed
      </button>
      <button
        className={buttonStyle("pending")}
        onClick={() => setActive("pending")}
      >
        Pending
      </button>
    </div>
  );
}

export default Filters;
