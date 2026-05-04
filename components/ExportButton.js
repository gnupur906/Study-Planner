"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileCsv, faFileCode } from "@fortawesome/free-solid-svg-icons";

export default function ExportButton({ tasks }) {
  const exportData = (format) => {
    const data = tasks.map((t) => ({
      title: t.title,
      type: t.type,
      priority: t.priority,
      status: t.status,
      deadline: t.deadline,
      estimatedTime: t.estimatedTime,
    }));
    if (format === "csv") {
      const headers = Object.keys(data[0] || {}).join(",");
      const rows = data.map((obj) => Object.values(obj).join(","));
      const csv = [headers, ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `study_tasks_${new Date().toISOString().split("T")[0]}.csv`;
      link.click();
    } else {
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `study_tasks_${new Date().toISOString().split("T")[0]}.json`;
      link.click();
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => exportData("csv")}
        className="btn-secondary text-sm flex items-center gap-1"
      >
        <FontAwesomeIcon icon={faFileCsv} /> Export CSV
      </button>
      <button
        onClick={() => exportData("json")}
        className="btn-secondary text-sm flex items-center gap-1"
      >
        <FontAwesomeIcon icon={faFileCode} /> Export JSON
      </button>
    </div>
  );
}
