import { useState } from "react";
import Timer from "./Timer";
import LogForm from "./LogForm";
import "../App.css";

const TIMER_DURATIONS = {
  Pomodoro: 25 * 60,
  ShortBreak: 5 * 60,
  LongBreak: 15 * 60,
};

const TimerPage = ({ onLogout }) => {
  const [currentMode, setCurrentMode] = useState("Pomodoro");
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [logs, setLogs] = useState([]);
  const [showLogForm, setShowLogForm] = useState(false);

  const handleModeChange = (mode) => {
    setCurrentMode(mode);
  };

  const handleTimerEnd = () => {
    if (currentMode === "Pomodoro") {
      setShowLogForm(true);
      setPomodoroCount((prevCount) => prevCount + 1);
    } else {
      setCurrentMode("Pomodoro");
    }
  };

  const handleLogSubmit = (note) => {
    const newLog = { id: Date.now(), note };
    setLogs((prevLogs) => [...prevLogs, newLog]);
    setShowLogForm(false);

    if (pomodoroCount % 4 === 0) {
      setCurrentMode("LongBreak");
    } else {
      setCurrentMode("ShortBreak");
    }
  };

  const time = TIMER_DURATIONS[currentMode];
  const modeClass = `timer-page-container mode-${currentMode}`;

  return (
    <div className={modeClass}>
      <header className="app-header">
        <h2 className="logo">FocusFlow Timer</h2>
        <button onClick={onLogout} className="btn-logout">
          Logout
        </button>
      </header>

      <div className="card timer-card">
        <div className="mode-buttons">
          <button
            disabled={showLogForm}
            onClick={() => handleModeChange("Pomodoro")}
            className={currentMode === "Pomodoro" ? "active" : ""}
          >
            Pomodoro
          </button>
          <button
            disabled={showLogForm}
            onClick={() => handleModeChange("ShortBreak")}
            className={currentMode === "ShortBreak" ? "active" : ""}
          >
            Short Break
          </button>
          <button
            disabled={showLogForm}
            onClick={() => handleModeChange("LongBreak")}
            className={currentMode === "LongBreak" ? "active" : ""}
          >
            Long Break
          </button>
        </div>

        {showLogForm ? (
          <LogForm onSubmit={handleLogSubmit} />
        ) : (
          <Timer
            key={currentMode}
            mode={currentMode}
            time={time}
            onTimerEnd={handleTimerEnd}
          />
        )}
      </div>

      <div className="logs-section">
        <h3>Tasks Completed:</h3>
        <ul className="log-list">
          {logs.map((log) => (
            <li key={log.id}>{log.note}</li>
          ))}
        </ul>
      </div>

      <footer>
        <p>
          {pomodoroCount} {pomodoroCount === 1 ? "Pomodoro" : "Pomodoros"}{" "}
          completed
        </p>
      </footer>
    </div>
  );
};

export default TimerPage;
