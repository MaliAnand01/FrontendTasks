import React, { useState } from "react";
import Task1Todo from "./components/Task1Todo";
import Task2ApiData from "./components/Task2ApiData";
import Task3Search from "./components/Task3Search";
import Task4Counter from "./components/Task4Counter";
import Task5Form from "./components/Task5Form";

const App = () => {
  const [activeTask, setActiveTask] = useState(1);

  const renderTask = () => {
    switch (activeTask) {
      case 1:
        return <Task1Todo />;
      case 2:
        return <Task2ApiData />;
      case 3:
        return <Task3Search />;
      case 4:
        return <Task4Counter />;
      case 5:
        return <Task5Form />;
      default:
        return <Task1Todo />;
    }
  };

  const tasks = [
    { id: 1, name: "Task 1: Todo List" },
    { id: 2, name: "Task 2: API Data" },
    { id: 3, name: "Task 3: Search Filter" },
    { id: 4, name: "Task 4: useReducer Counter" },
    { id: 5, name: "Task 5: Form Validation" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <nav className="w-full md:w-72 bg-white border-r border-gray-200 p-6 shadow-sm md:min-h-screen shrink-0">
        <div className="flex items-center gap-3 mb-8 px-2">
          <h1 className="text-xl font-bold text-gray-800">React Tasks</h1>
        </div>

        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                onClick={() => setActiveTask(task.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 font-medium ${
                  activeTask === task.id
                    ? "bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent"
                }`}
              >
                {task.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-auto">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 min-h-[70vh]">
          {renderTask()}
        </div>
      </main>
    </div>
  );
};

export default App;
