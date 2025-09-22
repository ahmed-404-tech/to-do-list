import React from "react";

function Profile() {
  return (
    <div className="w-full h-20 flex gap-4 items-center border-b">
      <div className="w-[50px] h-[50px] border border-gray-400 rounded-full overflow-hidden">
        <img
          src="/icons/user.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col">
        <h2 className="font-bold text-slate-800">Ahmed Abdulsalam</h2>
        <p className="text-slate-600">
          Todos: <span className="font-bold text-slate-800">40</span>
        </p>
      </div>
    </div>
  );
}

export default Profile;
