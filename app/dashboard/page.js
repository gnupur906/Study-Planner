"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFire,
  faChartLine,
  faList,
  faCalendarAlt,
  faChartSimple,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "@/components/Navbar";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import TaskFilters from "@/components/TaskFilters";
import AnalyticsDashboard from "@/components/AnalyticsDashboard";
import CalendarView from "@/components/CalendarView";
import StudyTimer from "@/components/StudyTimer";
import ExportButton from "@/components/ExportButton";
import TimerIndicator from "@/components/TimerIndicator";
import { useTasks } from "@/hooks/useTasks";
import { format } from "date-fns";

export default function Dashboard() {
  const [view, setView] = useState("list");
  const [filters, setFilters] = useState({
    search: "",
    type: "",
    priority: "",
    status: "",
  });
  const { tasks, plan, analytics, streak, fetchAll, loading } = useTasks();

  // Timer state (lifted)
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSessionType, setTimerSessionType] = useState("Pomodoro (25 min)");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) window.location.href = "/login";
    else fetchAll();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (
      filters.search &&
      !task.title.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;
    if (filters.type && task.type !== filters.type) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.status && task.status !== filters.status) return false;
    return true;
  });

  // Check if there are incomplete tasks due today
  const todayStr = format(new Date(), "yyyy-MM-dd");
  const incompleteToday = tasks.some(
    (task) =>
      task.status === "pending" &&
      task.deadline &&
      format(new Date(task.deadline), "yyyy-MM-dd") === todayStr,
  );

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      {/* Persistent timer indicator */}
      {timerActive && view !== "timer" && (
        <TimerIndicator
          seconds={timerSeconds}
          sessionType={timerSessionType}
          onGoToTimer={() => setView("timer")}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Learning Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track your progress and stay consistent
            </p>
          </div>
          <div className="flex gap-4">
            <div className="card text-center">
              <FontAwesomeIcon
                icon={faFire}
                className={`text-2xl text-orange-500 ${incompleteToday ? "opacity-50" : "opacity-100"} transition-opacity`}
              />
              <div className="text-2xl font-bold">{streak}</div>
              <div className="text-sm text-gray-500">Days</div>
            </div>
            <div className="card text-center">
              <FontAwesomeIcon
                icon={faChartLine}
                className="text-2xl text-green-500"
              />
              <div className="text-2xl font-bold">
                {analytics.completionRate?.toFixed(0) || 0}%
              </div>
              <div className="text-sm text-gray-500">Completion</div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6 border-b dark:border-gray-700">
          {[
            { key: "list", label: "List", icon: faList },
            { key: "calendar", label: "Calendar", icon: faCalendarAlt },
            { key: "analytics", label: "Analytics", icon: faChartSimple },
            { key: "timer", label: "Timer", icon: faClock },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setView(tab.key)}
              className={`px-4 py-2 capitalize flex items-center gap-2 ${
                view === tab.key
                  ? "border-b-2 border-primary-500 text-primary-500"
                  : "text-gray-500"
              }`}
            >
              <FontAwesomeIcon icon={tab.icon} />
              {tab.label}
            </button>
          ))}
        </div>

        {view === "list" && plan.length > 0 && (
          <div className="card mb-6">
            <h3 className="text-lg font-semibold mb-3">Today's Plan</h3>
            <div className="space-y-2">
              {plan.map((p) => (
                <div
                  key={p._id}
                  className="flex justify-between items-center p-2 bg-primary-50 dark:bg-primary-900/20 rounded"
                >
                  <span>{p.title}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      p.priority === "high"
                        ? "bg-red-100 text-red-700"
                        : p.priority === "medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {p.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "list" && (
          <>
            <div className="flex flex-wrap gap-4 mb-6">
              <TaskFilters filters={filters} setFilters={setFilters} />
              <ExportButton tasks={tasks} />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <TaskForm onTaskCreated={fetchAll} />
              <TaskList tasks={filteredTasks} onTaskUpdated={fetchAll} />
            </div>
          </>
        )}

        {view === "calendar" && (
          <CalendarView tasks={tasks} onTaskUpdate={fetchAll} />
        )}
        {view === "analytics" && (
          <AnalyticsDashboard tasks={tasks} analytics={analytics} />
        )}
        {view === "timer" && (
          <StudyTimer
            seconds={timerSeconds}
            setSeconds={setTimerSeconds}
            isActive={timerActive}
            setIsActive={setTimerActive}
            sessionType={timerSessionType}
            setSessionType={setTimerSessionType}
          />
        )}
      </div>
    </div>
  );
}
