import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [plan, setPlan] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    setLoading(true);
    try {
      const headers = { authorization: token };
      const [t, p, a, s] = await Promise.all([
        axios.get("/api/tasks/get", { headers }),
        axios.get("/api/planner", { headers }),
        axios.get("/api/analytics", { headers }),
        axios.get("/api/streak", { headers }),
      ]);
      setTasks(t.data);
      setPlan(p.data);
      setAnalytics(a.data);
      setStreak(s.data.streak);
    } catch (err) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  return { tasks, plan, analytics, streak, loading, fetchAll };
}
