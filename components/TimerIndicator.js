"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";

export default function TimerIndicator({ seconds, sessionType, onGoToTimer }) {
  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Short display name
  const shortType = sessionType.includes("Pomodoro")
    ? "Focus"
    : sessionType.includes("Short")
      ? "Break"
      : "Long Break";

  return (
    <div className="fixed top-16 right-4 z-40">
      <button
        onClick={onGoToTimer}
        className="bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2 transition-all"
      >
        <FontAwesomeIcon icon={faClock} className="animate-pulse" />
        <span className="font-mono font-bold">{formatTime()}</span>
        <span className="text-xs bg-white/20 rounded-full px-2 py-0.5">
          {shortType}
        </span>
      </button>
    </div>
  );
}
