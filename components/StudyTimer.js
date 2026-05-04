"use client";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faUndo } from "@fortawesome/free-solid-svg-icons";

export default function StudyTimer({
  seconds,
  setSeconds,
  isActive,
  setIsActive,
  sessionType,
  setSessionType,
}) {
  const durations = {
    "Pomodoro (25 min)": 25 * 60,
    "Short Break (5 min)": 5 * 60,
    "Long Break (15 min)": 15 * 60,
  };

  useEffect(() => {
    let interval;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds((s) => s - 1), 1000);
    } else if (isActive && seconds === 0) {
      setIsActive(false);
      toast.success("Time's up! Great focus session.");
      new Audio("/notification.mp3")
        .play()
        .catch((e) => console.log("Audio not supported"));
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, setSeconds, setIsActive]);

  const startTimer = () => {
    if (seconds === 0) setSeconds(durations[sessionType]);
    setIsActive(true);
  };

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="card text-center max-w-md mx-auto">
      <h3 className="text-2xl font-bold mb-6">Study Timer</h3>
      <select
        className="input w-48 mb-4"
        value={sessionType}
        onChange={(e) => {
          setSessionType(e.target.value);
          setSeconds(0);
          setIsActive(false);
        }}
      >
        <option>Pomodoro (25 min)</option>
        <option>Short Break (5 min)</option>
        <option>Long Break (15 min)</option>
      </select>
      <div className="text-6xl font-mono font-bold my-6">{formatTime()}</div>
      <div className="flex gap-3 justify-center">
        <button
          onClick={startTimer}
          disabled={isActive}
          className="btn-primary flex items-center gap-2"
        >
          <FontAwesomeIcon icon={faPlay} /> Start
        </button>
        <button
          onClick={() => setIsActive(false)}
          className="btn-secondary flex items-center gap-2"
        >
          <FontAwesomeIcon icon={faPause} /> Pause
        </button>
        <button
          onClick={() => {
            setIsActive(false);
            setSeconds(0);
          }}
          className="btn-secondary flex items-center gap-2"
        >
          <FontAwesomeIcon icon={faUndo} /> Reset
        </button>
      </div>
    </div>
  );
}
