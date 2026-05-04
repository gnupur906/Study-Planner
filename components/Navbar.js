"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSun,
  faMoon,
  faSignOutAlt,
  faBook,
} from "@fortawesome/free-solid-svg-icons";
import { useTheme } from "./ThemeProvider";
import Link from "next/link";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/dashboard"
            className="text-xl font-bold text-primary-600 dark:text-primary-400 flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faBook} />
            Study Planner
          </Link>
          <div className="flex gap-4 items-center">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <FontAwesomeIcon
                icon={theme === "light" ? faMoon : faSun}
                className={
                  theme === "dark" ? "text-yellow-400" : "text-gray-600"
                }
              />
            </button>
            <button
              onClick={logout}
              className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
            >
              <FontAwesomeIcon icon={faSignOutAlt} /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
