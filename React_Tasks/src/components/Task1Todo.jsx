import React, { useState } from "react";

const Task1Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    
    const newTask = {
      id: crypto.randomUUID(),
      text: input,
      completed: false,
    };
    
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const handleToggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const handleDeleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-8 border-b pb-4">
        <h2 className="text-3xl font-bold text-gray-800">Todo List</h2>
        <p className="text-gray-500 mt-1">Manage your daily tasks.</p>
      </div>

      <form onSubmit={handleAddTask} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
        >
          Add
        </button>
      </form>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-1.5 text-sm rounded-full font-semibold transition-colors ${
            filter === "all" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={`px-4 py-1.5 text-sm rounded-full font-semibold transition-colors ${
            filter === "pending" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-4 py-1.5 text-sm rounded-full font-semibold transition-colors ${
            filter === "completed" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          Completed
        </button>
      </div>

      <ul className="space-y-3 mb-8 min-h-[200px]">
        {filteredTasks.length === 0 ? (
          <li className="text-center text-gray-400 py-8">No tasks found.</li>
        ) : (
          filteredTasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between p-4 border rounded-xl group transition-colors ${
                task.completed ? "bg-gray-50 border-gray-100 opacity-60" : "bg-white border-gray-200 hover:border-indigo-300"
              }`}
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />
                <span
                  className={`font-medium text-lg ${
                    task.completed ? "text-gray-400 line-through" : "text-gray-700"
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="text-red-400 hover:text-red-600 font-medium text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>

      <div className="flex justify-between items-center text-sm font-medium text-gray-500 pt-4 border-t border-gray-200">
        <span className="bg-gray-100 px-3 py-1 rounded-full">
          Total: {totalTasks}
        </span>
        <div className="flex gap-4">
          <span className="text-amber-600">Pending: {pendingTasks}</span>
          <span className="text-green-600">Completed: {completedTasks}</span>
        </div>
      </div>
    </div>
  );
};

export default Task1Todo;
