"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) router.push("/dashboard");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-5xl font-bold text-gray-800 dark:text-white">
          Smart Study Planner
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Track your study & interview preparation efficiently
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => router.push("/login")}
            className="btn-primary text-lg px-8 py-3"
          >
            Login
          </button>
          <button
            onClick={() => router.push("/signup")}
            className="btn-secondary text-lg px-8 py-3"
          >
            Signup
          </button>
        </div>
      </div>
    </div>
  );
}
