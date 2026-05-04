"use client";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState } from "react";
import { format } from "date-fns";

export default function CalendarView({ tasks, onTaskUpdate }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const tasksOnDate = tasks.filter(
    (t) =>
      t.deadline &&
      format(new Date(t.deadline), "yyyy-MM-dd") ===
        format(selectedDate, "yyyy-MM-dd"),
  );

  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const hasTask = tasks.some(
        (t) =>
          t.deadline &&
          format(new Date(t.deadline), "yyyy-MM-dd") ===
            format(date, "yyyy-MM-dd"),
      );
      return hasTask ? (
        <div className="w-2 h-2 bg-primary-500 rounded-full mx-auto mt-1"></div>
      ) : null;
    }
  };

  return (
    <div className="card">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileContent={tileContent}
            className="border-0 shadow-none"
          />
        </div>
        <div>
          <h3 className="font-semibold mb-3">
            Tasks for {format(selectedDate, "MMMM d, yyyy")}
          </h3>
          {tasksOnDate.length === 0 ? (
            <p className="text-gray-500">No tasks due on this day</p>
          ) : (
            <ul className="space-y-2">
              {tasksOnDate.map((t) => (
                <li key={t._id} className="p-2 border rounded">
                  <div className="font-medium">{t.title}</div>
                  <div className="text-sm text-gray-500">
                    {t.type} • {t.priority}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
