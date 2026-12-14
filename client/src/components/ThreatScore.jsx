import { motion } from 'framer-motion';

const ThreatScore = ({ score = 0, size = 130 }) => {
  const getColor = (s) => {
    if (s >= 80) return { main: '#EF4444', glow: 'rgba(239, 68, 68, 0.35)', label: 'CRITICAL THREAT' };
    if (s >= 60) return { main: '#F59E0B', glow: 'rgba(245, 158, 11, 0.35)', label: 'ELEVATED RISK' };
    if (s >= 30) return { main: '#38BDF8', glow: 'rgba(56, 189, 248, 0.35)', label: 'GUARDED' };
    return { main: '#10B981', glow: 'rgba(16, 185, 129, 0.35)', label: 'OPTIMAL / SAFE' };
  };

  const theme = getColor(score);
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(score, 100) / 100) * circumference;

  return (
    <div className="flex flex-col items-center select-none font-mono">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(148, 163, 184, 0.12)"
            strokeWidth="6"
          />
          {/* Outer Dashed HUD Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius + 8}
            fill="none"
            stroke="rgba(0, 240, 255, 0.25)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          {/* Animated Value Arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={theme.main}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </svg>

        {/* Center Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-bold font-mono tracking-tight" style={{ color: theme.main }}>
            {score}
          </span>
          <span className="text-[10px] text-slate-400">/ 100</span>
        </div>
      </div>

      <div className="mt-2 text-center">
        <span
          className="text-[10px] font-mono font-bold tracking-wider px-2.5 py-1 rounded-md border"
          style={{
            color: theme.main,
            borderColor: theme.glow,
            backgroundColor: '#0B101D',
          }}
        >
          {theme.label}
        </span>
        <p className="text-[10px] text-slate-400 mt-1.5">HEURISTIC ANOMALY INDEX</p>
      </div>
    </div>
  );
};

export default ThreatScore;
