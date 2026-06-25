import { motion } from "motion/react";
import MaintenanceIllustration from "./components/MaintenanceIllustration";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafc] text-slate-800 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 font-sans selection:bg-blue-100 selection:text-blue-800" id="main-container">
      
      {/* Central Content Box - Elegant Card Structure */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 sm:p-8 md:p-10 flex flex-col items-center space-y-8"
        id="maintenance-hub-card"
      >
        
        {/* Animated Maintenance Vector Art */}
        <div className="w-full max-w-[380px]" id="illustration-section">
          <MaintenanceIllustration onInteractGear={() => {}} />
        </div>

        {/* Text Headers - Recreating Image Typography */}
        <div className="text-center space-y-2 max-w-md" id="header-section">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#1a365d] tracking-tight">
            We are Under Maintenance.
          </h1>
          <p className="text-sm sm:text-base text-[#2b6cb0] font-medium tracking-wide">
            Will be Back Soon!
          </p>
        </div>

      </motion.div>

      {/* Humble Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-[11px] text-slate-400 mt-6 select-none"
        id="app-version-footer"
      >
        Under Maintenance
      </motion.p>
    </div>
  );
}
