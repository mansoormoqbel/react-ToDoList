import { useState } from "react";
export default function ToDo() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

     const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, done: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

    return(
    <>
        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
            <h1 className="text-3xl font-bold mb-6">✅ To-Do List</h1>

            <div className="flex gap-2 mb-6">
                <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Enter a new task..."
                className="border p-2 rounded w-64"
                />
                <button
                onClick={addTask}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                Add
                </button>
            </div>

            <ul className="w-80">
                {tasks.map((task) => (
                <li
                    key={task.id}
                    className="flex justify-between items-center bg-white p-3 rounded mb-2 shadow"
                >
                    <span
                    onClick={() => toggleTask(task.id)}
                    className={`cursor-pointer ${task.done ? "line-through text-gray-400" : ""}`}
                    >
                    {task.text}
                    </span>
                    <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-500 hover:text-red-700"
                    >
                    ✕
                    </button>
                </li>
                ))}
            </ul>
        </div>
    </>);
}