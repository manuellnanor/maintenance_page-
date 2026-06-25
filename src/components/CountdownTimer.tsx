import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, RefreshCw, Plus, Minus } from "lucide-react";

interface CountdownTimerProps {
  onTimeUpdate?: (secondsLeft: number) => void;
}

export default function CountdownTimer({ onTimeUpdate }: CountdownTimerProps) {
  // Target date persisted in localStorage or set to 14 hours from now by default
  const [targetTime, setTargetTime] = useState<number>(() => {
    const saved = localStorage.getItem("maintenance_target_time");
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (parsed > Date.now()) {
        return parsed;
      }
    }
    // Default: 14 hours and 45 minutes from now
    const defaultTarget = Date.now() + (14 * 60 * 60 + 45 * 60) * 1000;
    localStorage.setItem("maintenance_target_time", defaultTarget.toString());
    return defaultTarget;
  });

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalSeconds: 0,
  });

  // Calculate percentage of progress
  // Let's assume the total duration was set to 24 hours initially
  const initialDuration = 24 * 60 * 60 * 1000; // 24 hours in ms
  const [progress, setProgress] = useState(84); // Default elegant start progress

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetTime - Date.now();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 });
        setProgress(100);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      const totalSeconds = Math.floor(difference / 1000);

      setTimeLeft({ days, hours, minutes, seconds, totalSeconds });
      
      // Calculate a realistic progress percentage (e.g. scaling up to 100%)
      const elapsed = initialDuration - difference;
      const calculatedProgress = Math.min(100, Math.max(0, Math.round((elapsed / initialDuration) * 100)));
      // To keep it looking like standard maintenance, let's make it start at 84% minimum
      setProgress(Math.max(84, calculatedProgress));

      if (onTimeUpdate) {
        onTimeUpdate(totalSeconds);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const adjustTargetTime = (minutes: number) => {
    const newTarget = targetTime + minutes * 60 * 1000;
    // Don't allow targets in the past
    if (newTarget > Date.now()) {
      setTargetTime(newTarget);
      localStorage.setItem("maintenance_target_time", newTarget.toString());
    }
  };

  const resetTargetTime = () => {
    const newTarget = Date.now() + (14 * 60 * 60 + 45 * 60) * 1000;
    setTargetTime(newTarget);
    localStorage.setItem("maintenance_target_time", newTarget.toString());
  };

  const formatNumber = (num: number) => String(num).padStart(2, "0");

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full flex flex-col items-center space-y-6" id="countdown-timer-container">
      {/* Time Cards */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md w-full" id="timer-cards-grid">
        {timeUnits.map((unit) => (
          <motion.div
            key={unit.label}
            className="flex flex-col items-center bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs"
            whileHover={{ y: -4, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05)" }}
            id={`timer-${unit.label.toLowerCase()}`}
          >
            <span className="text-2xl sm:text-3xl font-display font-bold text-slate-800 tracking-tight select-all">
              {formatNumber(unit.value)}
            </span>
            <span className="text-[10px] sm:text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar Container */}
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2" id="progress-container">
        <div className="flex justify-between items-center text-xs">
          <span className="font-medium text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
            Maintenance Progress
          </span>
          <span className="font-mono font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
            {progress}% Complete
          </span>
        </div>
        
        {/* Actual Progress Bar */}
        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden p-[2px] border border-slate-200/50" id="progress-bar-track">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            id="progress-bar-fill"
          />
        </div>

        {/* Dynamic Status Text */}
        <p className="text-[11px] text-slate-400 text-center italic mt-1">
          {progress >= 95 
            ? "Finalizing code deployment & performing health checks..." 
            : `System components are upgrading (${progress}% synced). Estimated completion below.`}
        </p>
      </div>

      {/* Controls to Interact with Countdown (Simulated Admin/Tuner) */}
      <div className="flex items-center space-x-2 bg-slate-50 p-1.5 rounded-full border border-slate-200/60" id="timer-adjustment-controls">
        <button
          onClick={() => adjustTargetTime(-30)}
          className="p-1.5 hover:bg-white rounded-full text-slate-500 hover:text-slate-700 transition shadow-xs hover:border hover:border-slate-200"
          title="Subtract 30 minutes"
          id="btn-subtract-time"
        >
          <Minus className="w-4 h-4" />
        </button>
        <span className="text-xs font-mono text-slate-400 px-1 select-none">
          Adjust Estimate
        </span>
        <button
          onClick={() => adjustTargetTime(30)}
          className="p-1.5 hover:bg-white rounded-full text-slate-500 hover:text-slate-700 transition shadow-xs hover:border hover:border-slate-200"
          title="Add 30 minutes"
          id="btn-add-time"
        >
          <Plus className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-slate-200 mx-1" />
        <button
          onClick={resetTargetTime}
          className="p-1.5 hover:bg-white rounded-full text-slate-500 hover:text-blue-500 transition shadow-xs hover:border hover:border-slate-200"
          title="Reset timer"
          id="btn-reset-timer"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
