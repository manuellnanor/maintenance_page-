import { useState, useEffect } from "react";
import { motion, useAnimation } from "motion/react";

interface MaintenanceIllustrationProps {
  onInteractGear: () => void;
}

export default function MaintenanceIllustration({ onInteractGear }: MaintenanceIllustrationProps) {
  const [time, setTime] = useState(new Date());
  const [cactusWiggles, setCactusWiggles] = useState(0);
  const cactusControls = useAnimation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const triggerCactusWiggle = async () => {
    setCactusWiggles((prev) => prev + 1);
    await cactusControls.start({
      rotate: [0, -10, 8, -6, 4, -2, 0],
      transition: { duration: 0.6, ease: "easeInOut" },
    });
  };

  // Calculate hand rotations for the clock
  const hrs = time.getHours();
  const mins = time.getMinutes();
  const secs = time.getSeconds();

  const hrRotation = (hrs % 12) * 30 + mins * 0.5;
  const minRotation = mins * 6;
  const secRotation = secs * 6;

  return (
    <div className="relative w-full max-w-[500px] aspect-square mx-auto flex items-center justify-center select-none" id="illustration-container">
      <svg
        viewBox="0 0 500 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-sm"
        id="maintenance-svg"
      >
        {/* Ground Line */}
        <line
          x1="30"
          y1="380"
          x2="470"
          y2="380"
          stroke="#1e293b"
          strokeWidth="3"
          strokeLinecap="round"
          id="ground-line"
        />

        {/* --- LEFT SIDE DECORATIONS --- */}

        {/* Cactus */}
        <motion.g
          animate={cactusControls}
          onClick={triggerCactusWiggle}
          className="cursor-pointer origin-bottom"
          style={{ transformOrigin: "110px 380px" }}
          whileHover={{ scale: 1.05 }}
          id="cactus-group"
        >
          {/* Pot */}
          <path
            d="M95 345 H125 L121 380 H99 L95 345 Z"
            fill="#e2e8f0"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="92"
            y="340"
            width="36"
            height="5"
            rx="1"
            fill="#cbd5e1"
            stroke="#1e293b"
            strokeWidth="2.5"
          />
          {/* Main stem */}
          <path
            d="M104 310 C104 290 116 290 116 310 V340 H104 V310 Z"
            fill="#10b981"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Left branch */}
          <path
            d="M104 322 C96 322 96 305 102 305 V312 C102 318 104 318 104 318"
            fill="#10b981"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Right branch */}
          <path
            d="M116 315 C124 315 124 298 118 298 V305 C118 311 116 311 116 311"
            fill="#10b981"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Little needles (details) */}
          <line x1="110" y1="295" x2="110" y2="291" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="97" y1="309" x2="93" y2="308" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="123" y1="302" x2="127" y2="301" stroke="#1e293b" strokeWidth="1.5" />
        </motion.g>

        {/* Cactus Counter Indicator */}
        {cactusWiggles > 0 && (
          <foreignObject x="85" y="250" width="60" height="30" id="cactus-bubble">
            <div className="bg-emerald-500 text-white text-[10px] font-mono px-1.5 py-0.5 rounded-full text-center border border-emerald-600 shadow-sm animate-bounce">
              +{cactusWiggles}
            </div>
          </foreignObject>
        )}

        {/* Ladder (Leaning on Monitor) */}
        <g id="ladder-group">
          {/* Left Rail */}
          <line x1="145" y1="260" x2="145" y2="380" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          {/* Right Rail */}
          <line x1="167" y1="260" x2="167" y2="380" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          {/* Rungs */}
          <line x1="145" y1="280" x2="167" y2="280" stroke="#475569" strokeWidth="2.5" />
          <line x1="145" y1="300" x2="167" y2="300" stroke="#475569" strokeWidth="2.5" />
          <line x1="145" y1="320" x2="167" y2="320" stroke="#475569" strokeWidth="2.5" />
          <line x1="145" y1="340" x2="167" y2="340" stroke="#475569" strokeWidth="2.5" />
          <line x1="145" y1="360" x2="167" y2="360" stroke="#475569" strokeWidth="2.5" />
        </g>


        {/* --- MIDDLE: COMPUTER MONITOR --- */}
        <g id="monitor-group">
          {/* Stand Foot */}
          <path
            d="M190 372 C190 365 200 365 210 365 H290 C300 365 310 365 310 372 Y378 H190 V372 Z"
            fill="#e2e8f0"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Neck */}
          <rect
            x="235"
            y="330"
            width="30"
            height="35"
            fill="#cbd5e1"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Shadow under the monitor */}
          <ellipse cx="250" cy="365" rx="50" ry="4" fill="#cbd5e1" opacity="0.6" />

          {/* Main Outer Bezel */}
          <rect
            x="130"
            y="190"
            width="240"
            height="145"
            rx="12"
            fill="#ffffff"
            stroke="#1e293b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Screen Content - Beautiful glowing teal background */}
          <rect
            x="138"
            y="198"
            width="224"
            height="120"
            rx="6"
            fill="#bfdbfe"
            opacity="0.95"
            stroke="#1e293b"
            strokeWidth="2"
          />

          {/* Code/Grid Lines inside Monitor */}
          <line x1="150" y1="215" x2="190" y2="215" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <line x1="150" y1="225" x2="175" y2="225" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <line x1="150" y1="300" x2="210" y2="300" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          
          <circle cx="330" cy="215" r="4" fill="#3b82f6" />
          <circle cx="342" cy="215" r="4" fill="#60a5fa" />

          {/* Sliced illustration code elements */}
          <path d="M150 250 L160 260 L150 270" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="168" y1="270" x2="185" y2="270" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
        </g>


        {/* --- FLOATING PICTURE FRAME (LIFTED BY CRANE) --- */}
        <motion.g
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          id="lifted-frame-group"
        >
          {/* Cable strings connecting hook to frame */}
          <line x1="285" y1="110" x2="250" y2="200" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="285" y1="110" x2="320" y2="200" stroke="#1e293b" strokeWidth="1.5" />

          {/* Picture Frame */}
          <rect
            x="235"
            y="200"
            width="100"
            height="70"
            rx="4"
            fill="#f8fafc"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Inner image area (mountain scene) */}
          <rect
            x="241"
            y="206"
            width="88"
            height="58"
            rx="2"
            fill="#eff6ff"
          />
          {/* Mountain 1 */}
          <path
            d="M241 264 L265 230 L285 264 Z"
            fill="#93c5fd"
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Mountain 2 */}
          <path
            d="M270 264 L295 220 L325 264 Z"
            fill="#60a5fa"
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Sun */}
          <circle cx="310" cy="222" r="5" fill="#f59e0b" stroke="#1e293b" strokeWidth="1.5" />
        </motion.g>


        {/* --- RIGHT SIDE: CONSTRUCTION CRANE --- */}
        <g id="crane-group">
          {/* Vertical Main Truss */}
          <line x1="380" y1="80" x2="380" y2="380" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="400" y1="80" x2="400" y2="380" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
          
          {/* Lattice Inner Zig-Zag Pattern for Tower */}
          <path
            d="M380 380 L400 350 L380 320 L400 290 L380 260 L400 230 L380 200 L400 170 L380 140 L400 110 L380 80"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Crane Cab / Pivot Point */}
          <rect
            x="372"
            y="70"
            width="36"
            height="24"
            rx="3"
            fill="#f59e0b"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="378" y="75" width="12" height="12" fill="#bfdbfe" stroke="#1e293b" strokeWidth="1.5" />

          {/* Counter Weight (Back Arm of Boom) */}
          <line x1="300" y1="80" x2="372" y2="80" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          <rect
            x="310"
            y="80"
            width="25"
            height="18"
            rx="1"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="2"
          />

          {/* Crane Boom (Horizontal Arm) */}
          <line x1="408" y1="80" x2="455" y2="80" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
          
          {/* Top Support Cables */}
          <line x1="390" y1="50" x2="300" y2="80" stroke="#1e293b" strokeWidth="2" />
          <line x1="390" y1="50" x2="455" y2="80" stroke="#1e293b" strokeWidth="2" />
          {/* King Post */}
          <line x1="390" y1="50" x2="390" y2="70" stroke="#1e293b" strokeWidth="3" />

          {/* Trolley and Hoist Rope */}
          <motion.g
            animate={{
              x: [0, -10, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Trolley */}
            <rect
              x="280"
              y="80"
              width="12"
              height="6"
              fill="#1e293b"
            />
            {/* Cable hanging down */}
            <line x1="286" y1="86" x2="286" y2="105" stroke="#1e293b" strokeWidth="1.5" />
            {/* Hook */}
            <path
              d="M283 105 C283 111 289 111 289 108"
              stroke="#1e293b"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </motion.g>
        </g>


        {/* --- TOP LEFT: SPINNING GEARS --- */}
        <g id="gears-group">
          {/* Big Gear */}
          <motion.g
            className="cursor-pointer origin-center"
            style={{ transformOrigin: "160px 110px" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            whileHover={{ scale: 1.08 }}
            onClick={onInteractGear}
            id="gear-big"
          >
            <circle cx="160" cy="110" r="18" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="160" cy="110" r="6" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
            {/* Teeth */}
            <path d="M160 88 V94" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M160 126 V120" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M138 110 H144" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M182 110 H176" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M144 94 L149 99" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M176 126 L171 121" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M144 126 L149 121" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M176 94 L171 99" stroke="#1e293b" strokeWidth="5.5" strokeLinecap="round" />
          </motion.g>

          {/* Small Gear */}
          <motion.g
            className="cursor-pointer origin-center"
            style={{ transformOrigin: "192px 128px" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            whileHover={{ scale: 1.1 }}
            onClick={onInteractGear}
            id="gear-small"
          >
            <circle cx="192" cy="128" r="12" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
            <circle cx="192" cy="128" r="4" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
            {/* Teeth */}
            <path d="M192 112 V116" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M192 144 V140" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M176 128 H180" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M208 128 H204" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M181 117 L184 120" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M203 139 L200 136" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M181 139 L184 136" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
            <path d="M203 117 L200 120" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
          </motion.g>
        </g>


        {/* --- CLOCK (SHOWING CURRENT TIME IN A COMPACT CLOCK DESIGN) --- */}
        <g id="clock-group">
          {/* Clock Dial */}
          <circle cx="236" cy="126" r="22" fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" />
          {/* Ticks */}
          <line x1="236" y1="107" x2="236" y2="110" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="236" y1="145" x2="236" y2="142" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="217" y1="126" x2="220" y2="126" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="255" y1="126" x2="252" y2="126" stroke="#1e293b" strokeWidth="1.5" />
          
          {/* Hour Hand */}
          <motion.line
            x1="236"
            y1="126"
            x2="236"
            y2="116"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ rotate: hrRotation }}
            style={{ transformOrigin: "236px 126px" }}
          />
          {/* Minute Hand */}
          <motion.line
            x1="236"
            y1="126"
            x2="236"
            y2="112"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ rotate: minRotation }}
            style={{ transformOrigin: "236px 126px" }}
          />
          {/* Second Hand */}
          <motion.line
            x1="236"
            y1="126"
            x2="236"
            y2="109"
            stroke="#ef4444"
            strokeWidth="1"
            strokeLinecap="round"
            animate={{ rotate: secRotation }}
            style={{ transformOrigin: "236px 126px" }}
          />
          {/* Pin */}
          <circle cx="236" cy="126" r="2.5" fill="#1e293b" />
        </g>


        {/* --- DECORATIVE FLOATING MAGNIFYING GLASS --- */}
        <motion.g
          animate={{
            y: [0, 6, 0],
            rotate: [0, 4, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="origin-center"
          style={{ transformOrigin: "325px 155px" }}
          id="glass-group"
        >
          {/* Handle */}
          <line x1="334" y1="164" x2="344" y2="174" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          {/* Rim */}
          <circle cx="326" cy="156" r="9" fill="#f8fafc" stroke="#1e293b" strokeWidth="2.5" />
          {/* Glare */}
          <path d="M322 152 A 6 6 0 0 1 330 152" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </motion.g>


        {/* --- RIGHT BOTTOM: WARNING ACCENTS --- */}

        {/* Warning Cone */}
        <g id="cone-group">
          {/* Base */}
          <ellipse cx="425" cy="378" rx="14" ry="3" fill="#1e293b" />
          {/* Body */}
          <path
            d="M416 377 L422 344 H428 L434 377 Z"
            fill="#f97316"
            stroke="#1e293b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* White Stripe */}
          <path
            d="M419 362 L420 355 H430 L431 362 Z"
            fill="#ffffff"
            stroke="#1e293b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Construction Barrier */}
        <g id="barrier-group">
          {/* Left Post */}
          <line x1="448" y1="345" x2="448" y2="380" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          {/* Right Post */}
          <line x1="475" y1="345" x2="475" y2="380" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          
          {/* Striped Board */}
          <rect
            x="442"
            y="346"
            width="38"
            height="14"
            fill="#fde047"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Stripe Details */}
          <path d="M446 347 L454 359" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M456 347 L464 359" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M466 347 L474 359" stroke="#1e293b" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}
