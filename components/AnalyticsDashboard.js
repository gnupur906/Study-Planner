"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { format, subDays } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTasks,
  faCheckCircle,
  faPercentage,
  faHourglassHalf,
} from "@fortawesome/free-solid-svg-icons";

export default function AnalyticsDashboard({ tasks, analytics }) {
  const completedByDay = () => {
    const last7Days = [...Array(7)].map((_, i) =>
      subDays(new Date(), i).toDateString(),
    );
    const counts = {};
    tasks
      .filter((t) => t.status === "completed")
      .forEach((t) => {
        const day = new Date(t.completedAt || t.createdAt).toDateString();
        counts[day] = (counts[day] || 0) + 1;
      });
    return last7Days.reverse().map((day) => ({
      day: format(new Date(day), "EEE"),
      completed: counts[day] || 0,
    }));
  };

  const typeData = [
    { name: "DSA", value: tasks.filter((t) => t.type === "DSA").length },
    {
      name: "Subject",
      value: tasks.filter((t) => t.type === "Subject").length,
    },
    {
      name: "Interview",
      value: tasks.filter((t) => t.type === "Interview").length,
    },
  ];
  const priorityData = [
    { name: "High", value: tasks.filter((t) => t.priority === "high").length },
    {
      name: "Medium",
      value: tasks.filter((t) => t.priority === "medium").length,
    },
    { name: "Low", value: tasks.filter((t) => t.priority === "low").length },
  ];
  const COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Daily Completion (Last 7 days)</h3>
          <LineChart width={400} height={250} data={completedByDay()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="completed" stroke="#3b82f6" />
          </LineChart>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Tasks by Type</h3>
          <PieChart width={300} height={250}>
            <Pie
              data={typeData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {typeData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Tasks by Priority</h3>
          <BarChart width={350} height={250} data={priorityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#f59e0b" />
          </BarChart>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Summary</h3>
          <div className="space-y-2 text-lg">
            <p>
              <FontAwesomeIcon icon={faTasks} className="mr-2 text-blue-500" />{" "}
              Total Tasks: {tasks.length}
            </p>
            <p>
              <FontAwesomeIcon
                icon={faCheckCircle}
                className="mr-2 text-green-500"
              />{" "}
              Completed: {tasks.filter((t) => t.status === "completed").length}
            </p>
            <p>
              <FontAwesomeIcon
                icon={faPercentage}
                className="mr-2 text-purple-500"
              />{" "}
              Completion Rate: {analytics.completionRate?.toFixed(1) || 0}%
            </p>
            <p>
              <FontAwesomeIcon
                icon={faHourglassHalf}
                className="mr-2 text-orange-500"
              />{" "}
              Avg Est. Time:{" "}
              {Math.round(
                tasks.reduce((acc, t) => acc + (t.estimatedTime || 0), 0) /
                  (tasks.length || 1),
              )}{" "}
              min
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
