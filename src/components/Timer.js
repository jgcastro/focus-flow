import { useState, useEffect } from "react";

const Timer = ({ time, mode, onTimerEnd }) => {
  const [timeLeft, setTimeLeft] = useState(time);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    if (timeLeft === 0) {
      setIsRunning(false);
      onTimerEnd();
      return;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prevTimeLeft) => prevTimeLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, timeLeft, onTimerEnd]);

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(time);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleResume = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    setTimeLeft(time);
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="timer-container">
      <div className="timer-display">{formatTime(timeLeft)}</div>
      <div className="timer-controls">
        {!isRunning && timeLeft === time && (
          <button onClick={handleStart}>Start</button>
        )}
        {isRunning && <button onClick={handlePause}>Pause</button>}
        {!isRunning && timeLeft !== time && timeLeft !== 0 && (
          <button onClick={handleResume}>Resume</button>
        )}
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleStop}>Stop</button>
      </div>
    </div>
  );
};

export default Timer;
