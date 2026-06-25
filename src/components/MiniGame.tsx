import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cog, Zap, Award, Sparkles, AlertCircle } from "lucide-react";

interface GearState {
  id: number;
  name: string;
  speed: number; // current speed factor
  targetSpeed: number; // target synchronized speed (e.g., 5)
  size: number;
  color: string;
}

export default function MiniGame() {
  const [gears, setGears] = useState<GearState[]>([
    { id: 1, name: "Core Drive", speed: 2, targetSpeed: 5, size: 40, color: "text-blue-500" },
    { id: 2, name: "Index Sync", speed: 8, targetSpeed: 5, size: 30, color: "text-indigo-500" },
    { id: 3, name: "API Router", speed: 1, targetSpeed: 5, size: 44, color: "text-purple-500" },
    { id: 4, name: "Cache Valve", speed: 9, targetSpeed: 5, size: 26, color: "text-slate-400" },
  ]);

  const [hasWon, setHasWon] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const checkWinCondition = (currentGears: GearState[]) => {
    const isSynced = currentGears.every((gear) => gear.speed === gear.targetSpeed);
    if (isSynced) {
      setHasWon(true);
    }
  };

  const tuneGear = (id: number) => {
    if (hasWon) return;
    setClickCount((c) => c + 1);

    setGears((prev) => {
      const updated = prev.map((gear) => {
        if (gear.id === id) {
          // Cycle through speeds: 1 -> 2 -> 3 -> 4 -> 5 (synchronized) -> 6 -> 7 -> 8 -> 9 -> 1...
          let nextSpeed = gear.speed + 1;
          if (nextSpeed > 9) nextSpeed = 1;
          return { ...gear, speed: nextSpeed };
        }
        return gear;
      });
      checkWinCondition(updated);
      return updated;
    });
  };

  const autoSynchronize = () => {
    const synchronized = gears.map((gear) => ({ ...gear, speed: gear.targetSpeed }));
    setGears(synchronized);
    setHasWon(true);
  };

  const resetGame = () => {
    setGears([
      { id: 1, name: "Core Drive", speed: 2, targetSpeed: 5, size: 40, color: "text-blue-500" },
      { id: 2, name: "Index Sync", speed: 8, targetSpeed: 5, size: 30, color: "text-indigo-500" },
      { id: 3, name: "API Router", speed: 1, targetSpeed: 5, size: 44, color: "text-purple-500" },
      { id: 4, name: "Cache Valve", speed: 9, targetSpeed: 5, size: 26, color: "text-slate-400" },
    ]);
    setHasWon(false);
    setClickCount(0);
  };

  // Calculate sync accuracy (how close each gear is to the target of 5)
  // Distance from 5 can be 0 (perfect) to 4 (max distance)
  // Accuracy = sum(4 - distance) / sum(4) * 100
  const totalMaxDistance = gears.length * 4;
  const currentDistanceSum = gears.reduce((sum, gear) => sum + Math.abs(gear.speed - gear.targetSpeed), 0);
  const accuracy = Math.round(((totalMaxDistance - currentDistanceSum) / totalMaxDistance) * 100);

  return (
    <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col space-y-4" id="mini-game-container">
      <div className="flex justify-between items-center pb-2 border-b border-slate-100">
        <div>
          <h3 className="font-display font-semibold text-slate-800 text-sm flex items-center gap-1.5">
            <Cog className={`w-4 h-4 text-indigo-500 ${hasWon ? "animate-spin" : "animate-pulse"}`} />
            Gear Synchronization
          </h3>
          <p className="text-[10px] text-slate-400">
            Tune the transmission gears to synchronize the grid
          </p>
        </div>
        <span className="text-[10px] font-mono font-semibold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md">
          {hasWon ? "Grid Synced!" : `${accuracy}% Acc`}
        </span>
      </div>

      {/* Play Ground */}
      <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[160px]" id="game-playground">
        <AnimatePresence mode="wait">
          {!hasWon ? (
            <motion.div
              key="game-active"
              className="flex items-center justify-around w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {gears.map((gear) => {
                // Calculate rotation duration based on speed. Speed 5 is synchronized (perfect speed)
                // If speed is 5, rotation duration is 3s.
                // Higher speed is faster (lower duration), speed 1 is slowest.
                const isPerfect = gear.speed === gear.targetSpeed;
                const duration = Math.max(0.4, 6 - gear.speed);

                return (
                  <button
                    key={gear.id}
                    onClick={() => tuneGear(gear.id)}
                    className="flex flex-col items-center space-y-2 group focus:outline-hidden cursor-pointer"
                    title={`Click to adjust speed of ${gear.name}`}
                    id={`game-gear-btn-${gear.id}`}
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration, repeat: Infinity, ease: "linear" }}
                      className={`relative flex items-center justify-center`}
                    >
                      <Cog
                        size={gear.size}
                        className={`${gear.color} transition-colors ${
                          isPerfect ? "drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]" : "opacity-80"
                        }`}
                      />
                      {/* Inner sync dot */}
                      <span className={`absolute w-1.5 h-1.5 rounded-full ${
                        isPerfect ? "bg-emerald-500" : "bg-slate-300"
                      }`} />
                    </motion.div>
                    
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] font-medium text-slate-400 truncate max-w-[65px]">
                        {gear.name}
                      </span>
                      <span className={`text-[10px] font-mono font-semibold ${
                        isPerfect ? "text-emerald-500" : "text-slate-500"
                      }`}>
                        Hz: {gear.speed}
                      </span>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="game-won"
              className="flex flex-col items-center text-center space-y-2 p-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              id="game-victory-card"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 border border-indigo-100"
                >
                  <Award className="w-6 h-6" />
                </motion.div>
                <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1 animate-bounce" />
              </div>

              <h4 className="font-display font-bold text-slate-800 text-xs">
                Perfect Alignment Reached!
              </h4>
              <p className="text-[10px] text-slate-500 max-w-[280px]">
                You successfully synchronized the service transmission grid in <strong className="text-slate-700">{clickCount}</strong> calibrations.
              </p>

              <button
                onClick={resetGame}
                className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-800 transition bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200/50 mt-2 cursor-pointer"
                id="btn-play-again"
              >
                Re-align Gears
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hint & Helper Controls */}
      <div className="flex justify-between items-center text-[10px]" id="game-controls">
        <span className="text-slate-400 flex items-center gap-1 font-medium">
          <AlertCircle className="w-3.5 h-3.5 text-slate-300" />
          Goal: Set all gears to exactly <span className="font-semibold text-slate-600">Hz: 5</span>
        </span>
        
        {!hasWon && (
          <button
            onClick={autoSynchronize}
            className="text-slate-400 hover:text-indigo-600 font-medium transition cursor-pointer"
            id="btn-auto-sync"
          >
            Auto Sync (Cheat)
          </button>
        )}
      </div>
    </div>
  );
}
