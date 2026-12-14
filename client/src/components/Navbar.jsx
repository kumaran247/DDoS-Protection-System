import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUserShield,
  FaClock,
  FaServer,
  FaBolt,
  FaChartBar,
  FaNetworkWired,
  FaFileAlt,
  FaSlidersH,
  FaTerminal,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import NotificationCenter from './NotificationCenter';

const navLinks = [
  { to: '/', label: 'Overview', icon: FaShieldAlt },
  { to: '/dashboard', label: 'Monitoring', icon: FaServer },
  { to: '/detection', label: 'Detection', icon: FaBolt },
  { to: '/protection', label: 'Protection', icon: FaShieldAlt },
  { to: '/simulator', label: 'Simulator', icon: FaTerminal },
  { to: '/analytics', label: 'Analytics', icon: FaChartBar },
  { to: '/architecture', label: 'Architecture', icon: FaNetworkWired },
  { to: '/reports', label: 'Reports', icon: FaFileAlt },
  { to: '/admin', label: 'Admin', icon: FaSlidersH },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [timeString, setTimeString] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toTimeString().split(' ')[0] + ' UTC');
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#06080F]/90 backdrop-blur-2xl border-b border-cyan-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      {/* Precision Telemetry Micro-Bar */}
      <div className="hidden lg:flex justify-between items-center px-6 py-1.5 bg-[#030509]/80 border-b border-slate-800/80 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            SYSTEM: PROTECTED
          </span>
          <span className="text-slate-700">/</span>
          <span className="text-slate-400">EDGE SCRUBBER: <strong className="text-cyan-400 font-semibold">13+ TBPS ANYCAST</strong></span>
          <span className="text-slate-700">/</span>
          <span className="text-slate-400">MITIGATION SLA: <strong className="text-cyan-400 font-semibold">≤ 3.0s</strong></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-slate-400">
            <FaClock className="text-cyan-400 text-[10px]" />
            {timeString}
          </span>
          <span className="text-slate-700">/</span>
          <span className="text-slate-400">INSPECTION LATENCY: <strong className="text-emerald-400 font-semibold">&lt; 0.2ms</strong></span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group select-none">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.15)] group-hover:border-cyan-400 group-hover:bg-cyan-500/20 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.35)] transition-all">
              <FaShieldAlt className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-cyber text-lg font-black tracking-wider text-white group-hover:text-cyan-300 transition-colors">
                  DDoS SHIELD
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
                  Cloud SOC
                </span>
              </div>
              <span className="hidden sm:block text-[10px] font-mono tracking-widest text-slate-400 uppercase -mt-0.5">
                Autonomous Cloud Defense
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0B101D]/80 backdrop-blur-md p-1 rounded-xl border border-slate-800/80 shadow-inner">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)] font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Area: Status, Notification & Auth */}
          <div className="flex items-center gap-3">
            {/* Live Status Pill for Tablet & Desktop */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>ACTIVE</span>
            </div>

            <NotificationCenter />

            {user ? (
              <div className="flex items-center gap-2.5 pl-2 border-l border-slate-800">
                <div className="hidden md:block text-right">
                  <p className="text-xs font-semibold text-white leading-tight">{user.name}</p>
                  <p className="text-[10px] font-mono text-cyan-400 capitalize">{user.role}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition-all"
                  title="Logout Session"
                >
                  <FaSignOutAlt className="text-xs" />
                </button>
              </div>
            ) : (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-[#06080F] border border-cyan-300/40 text-xs font-mono font-bold tracking-wide transition-all shadow-[0_0_16px_rgba(0,240,255,0.25)] hover:shadow-[0_0_22px_rgba(0,240,255,0.4)]"
              >
                <FaUserShield className="text-xs" />
                <span>OPERATOR LOGIN</span>
              </Link>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              className="lg:hidden p-2 rounded-lg bg-[#0F172A] text-slate-200 hover:bg-slate-800 border border-slate-800"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden bg-[#06080F]/98 border-t border-cyan-500/20 px-4 py-4 shadow-2xl backdrop-blur-2xl"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid grid-cols-2 gap-2 mb-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`
                  }
                >
                  <link.icon className="text-sm" />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">System Status:</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                100% OPERATIONAL
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
