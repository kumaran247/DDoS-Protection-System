import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color = 'cyan', subtitle }) => {
  const colorStyles = {
    cyan: {
      border: 'border-cyan-500/25 hover:border-cyan-400/60 shadow-[0_4px_20px_rgba(0,240,255,0.06)]',
      iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
      valueColor: 'text-white',
      accent: 'bg-cyan-400',
    },
    green: {
      border: 'border-emerald-500/25 hover:border-emerald-400/60 shadow-[0_4px_20px_rgba(16,185,129,0.06)]',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      valueColor: 'text-emerald-400',
      accent: 'bg-emerald-400',
    },
    red: {
      border: 'border-rose-500/25 hover:border-rose-400/60 shadow-[0_4px_20px_rgba(244,63,94,0.06)]',
      iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      valueColor: 'text-rose-400',
      accent: 'bg-rose-400',
    },
    orange: {
      border: 'border-amber-500/25 hover:border-amber-400/60 shadow-[0_4px_20px_rgba(245,158,11,0.06)]',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      valueColor: 'text-amber-400',
      accent: 'bg-amber-400',
    },
    purple: {
      border: 'border-indigo-500/25 hover:border-indigo-400/60 shadow-[0_4px_20px_rgba(99,102,241,0.06)]',
      iconBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      valueColor: 'text-indigo-300',
      accent: 'bg-indigo-400',
    },
  };

  const style = colorStyles[color] || colorStyles.cyan;

  return (
    <motion.div
      className={`neon-card hud-corner rounded-xl p-4 sm:p-5 border ${style.border} flex flex-col justify-between`}
      whileHover={{ translateY: -2 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${style.accent}`} />
            <p className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">{title}</p>
          </div>
          <p className={`text-2xl sm:text-3xl font-bold font-mono tracking-tight ${style.valueColor}`}>
            {value ?? '—'}
          </p>
        </div>
        {Icon && (
          <div className={`p-2.5 rounded-xl border ${style.iconBg} flex items-center justify-center`}>
            <Icon className="text-lg" />
          </div>
        )}
      </div>

      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span className="truncate">{subtitle || 'LIVE TELEMETRY'}</span>
        <span className="text-cyan-400 flex-shrink-0 ml-2">● STREAMING</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
