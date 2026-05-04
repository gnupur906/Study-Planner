"use client";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faClock,
  faLink,
  faCalendarDay,
  faTag,
  faFlag,
} from "@fortawesome/free-solid-svg-icons";

export default function TaskForm({ onTaskCreated }) {
  const [form, setForm] = useState({
    title: "",
    type: "DSA",
    priority: "medium",
    deadline: "",
    estimatedTime: 60,
    resourceUrl: "",
  });
  const [loading, setLoading] = useState(false);

  const createTask = async () => {
    if (!form.title.trim()) return toast.error("Enter title");
    setLoading(true);
    try {
      await axios.post("/api/tasks/create", form, {
        headers: { authorization: localStorage.getItem("token") },
      });
      toast.success("Task added");
      setForm({
        title: "",
        type: "DSA",
        priority: "medium",
        deadline: "",
        estimatedTime: 60,
        resourceUrl: "",
      });
      onTaskCreated();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <FontAwesomeIcon icon={faPlus} /> Add Study Task
      </h3>
      <div className="space-y-3">
        <input
          className="input"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-3">
          <select
            className="input"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option>DSA</option>
            <option>Subject</option>
            <option>Interview</option>
          </select>
          <select
            className="input"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option>low</option>
            <option>medium</option>
            <option>high</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <FontAwesomeIcon
              icon={faCalendarDay}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="date"
              className="input pl-10"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            />
          </div>
          <div className="relative">
            <FontAwesomeIcon
              icon={faClock}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="number"
              className="input pl-10"
              placeholder="Est. time (mins)"
              value={form.estimatedTime}
              onChange={(e) =>
                setForm({ ...form, estimatedTime: parseInt(e.target.value) })
              }
            />
          </div>
        </div>
        <div className="relative">
          <FontAwesomeIcon
            icon={faLink}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            className="input pl-10"
            placeholder="Resource URL (optional)"
            value={form.resourceUrl}
            onChange={(e) => setForm({ ...form, resourceUrl: e.target.value })}
          />
        </div>
        <button
          onClick={createTask}
          disabled={loading}
          className="btn-primary w-full"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}
