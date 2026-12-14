import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaExclamationCircle } from 'react-icons/fa';
import { useNotifications } from '../context/NotificationContext';

const severityClass = {
  Low: 'severity-low',
  Medium: 'severity-medium',
  High: 'severity-high',
  Critical: 'severity-critical',
};

const NotificationCenter = () => {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markRead } = useNotifications();

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2.5 rounded-xl border border-slate-800 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all text-slate-300 hover:text-cyan-300"
        title="Incident Notification Center"
      >
        <FaBell className="text-sm" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 rounded-full text-[10px] font-mono font-bold flex items-center justify-center text-white shadow-sm animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute right-0 top-14 w-84 sm:w-96 max-h-96 overflow-y-auto neon-card hud-corner rounded-2xl border border-cyan-500/30 z-50 shadow-2xl backdrop-blur-2xl bg-[#0B101D]/95"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaExclamationCircle className="text-cyan-400 text-xs" />
                <h4 className="font-cyber font-bold text-xs tracking-wider text-white">
                  SOC Incident Feed
                </h4>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold">
                {unreadCount} UNREAD
              </span>
            </div>

            {notifications.length === 0 ? (
              <p className="p-6 text-slate-400 text-xs font-mono text-center">
                All threat logs nominal. No active incident alerts.
              </p>
            ) : (
              notifications.slice(0, 10).map((n) => (
                <div
                  key={n._id}
                  className={`p-3.5 border-b border-slate-800/80 cursor-pointer hover:bg-slate-800/40 transition-colors ${
                    !n.read ? 'bg-cyan-500/5' : ''
                  }`}
                  onClick={() => markRead(n._id)}
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <span className="text-xs font-cyber font-bold text-white tracking-wide">
                      {n.type}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${severityClass[n.severity]}`}>
                      {n.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-mono leading-relaxed">{n.message}</p>
                </div>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationCenter;
