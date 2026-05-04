"use client";
import axios from "axios";
import toast from "react-hot-toast";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faPen,
  faTrash,
  faCalendarAlt,
  faHourglassHalf,
} from "@fortawesome/free-solid-svg-icons";

export default function TaskList({ tasks, onTaskUpdated }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const deleteTask = async (id) => {
    if (!confirm("Delete this task?")) return;
    try {
      await axios.delete("/api/tasks/delete", {
        data: { id },
        headers: { authorization: localStorage.getItem("token") },
      });
      toast.success("Deleted");
      onTaskUpdated();
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  const updateTask = async (id, updates) => {
    try {
      await axios.put(
        "/api/tasks/update",
        { id, ...updates },
        { headers: { authorization: localStorage.getItem("token") } },
      );
      toast.success("Updated");
      setEditingId(null);
      onTaskUpdated();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  const markComplete = async (id) => {
    try {
      await axios.post(
        "/api/tasks/update",
        { id, status: "completed", completedAt: new Date() },
        { headers: { authorization: localStorage.getItem("token") } },
      );
      toast.success("Great job!");
      onTaskUpdated();
    } catch (err) {
      toast.error("Failed");
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    const weight = { high: 3, medium: 2, low: 1 };
    if (a.status === "completed") return 1;
    if (b.status === "completed") return -1;
    return weight[b.priority] - weight[a.priority];
  });

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">
        Your Tasks ({tasks.length})
      </h3>
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {sortedTasks.map((task) => (
          <div
            key={task._id}
            className="border dark:border-gray-700 rounded-lg p-3 hover:shadow transition"
          >
            {editingId === task._id ? (
              <div className="space-y-2">
                <input
                  className="input text-sm"
                  defaultValue={task.title}
                  onChange={(e) =>
                    setEditForm({ ...editForm, title: e.target.value })
                  }
                />
                <select
                  className="input text-sm"
                  defaultValue={task.type}
                  onChange={(e) =>
                    setEditForm({ ...editForm, type: e.target.value })
                  }
                >
                  <option>DSA</option>
                  <option>Subject</option>
                  <option>Interview</option>
                </select>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateTask(task._id, editForm)}
                    className="btn-primary text-sm px-3 py-1"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="btn-secondary text-sm px-3 py-1"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-medium">{task.title}</h4>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${task.priority === "high" ? "bg-red-100 text-red-700" : task.priority === "medium" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}
                    >
                      {task.priority}
                    </span>
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                      {task.type}
                    </span>
                    {task.status === "completed" && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                        Done
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-1 flex gap-3">
                    {task.deadline && (
                      <span>
                        <FontAwesomeIcon
                          icon={faCalendarAlt}
                          className="mr-1"
                        />{" "}
                        {new Date(task.deadline).toDateString()}
                      </span>
                    )}
                    {task.estimatedTime && (
                      <span>
                        <FontAwesomeIcon
                          icon={faHourglassHalf}
                          className="mr-1"
                        />{" "}
                        {task.estimatedTime} min
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {task.status !== "completed" && (
                    <button
                      onClick={() => markComplete(task._id)}
                      className="text-green-600 hover:text-green-700"
                    >
                      <FontAwesomeIcon icon={faCheck} />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setEditingId(task._id);
                      setEditForm(task);
                    }}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    <FontAwesomeIcon icon={faPen} />
                  </button>
                  <button
                    onClick={() => deleteTask(task._id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
        {sortedTasks.length === 0 && (
          <p className="text-gray-500 text-center py-8">
            No tasks yet. Add your first study task!
          </p>
        )}
      </div>
    </div>
  );
}
