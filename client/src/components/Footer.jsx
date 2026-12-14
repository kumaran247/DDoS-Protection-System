import { Link } from 'react-router-dom';
import { FaShieldAlt, FaServer, FaLock, FaTerminal } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="relative z-20 border-t border-cyan-500/15 bg-[#06080F] mt-24">
      {/* Precision Telemetry Strip */}
      <div className="border-b border-slate-800/80 bg-[#030509]/80 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              EDGE DEFENSE: ARMED
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400">SOC ENGINE: <strong className="text-white">v3.1-ANYCAST</strong></span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1.5">
              <FaLock className="text-cyan-400 text-[10px]" /> TLS 1.3 / STRICT ENCRYPTION
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-400">
              <FaServer className="text-[10px] text-cyan-400" /> SCRUBBING CAPACITY: <strong className="text-cyan-400">13+ Tbps ANYCAST</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-3 group select-none">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors">
                <FaShieldAlt className="text-sm" />
              </div>
              <span className="font-cyber font-bold text-lg tracking-wider text-white">
                DDoS SHIELD
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed mb-4">
              Autonomous cloud distributed denial-of-service mitigation system. Deep packet inspection, real-time behavioral threat classification, and sub-3-second Layer 3/4/7 automated edge scrubbing.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <FaTerminal className="text-cyan-400" />
              <span>DEFENSE PIPELINE: 0 DOWNTIME // ACTIVE SCRUBBING READY</span>
            </div>
          </div>

          {/* Quick Operations Links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-3">
              Operations Center
            </h4>
            <ul className="space-y-2 text-sm text-slate-400 font-mono">
              <li>
                <Link to="/dashboard" className="hover:text-cyan-300 transition-colors">
                  SOC Monitoring
                </Link>
              </li>
              <li>
                <Link to="/detection" className="hover:text-cyan-300 transition-colors">
                  Detection Radar
                </Link>
              </li>
              <li>
                <Link to="/protection" className="hover:text-cyan-300 transition-colors">
                  Firewall & Policies
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="hover:text-cyan-300 transition-colors">
                  Traffic Simulator
                </Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-cyan-300 transition-colors">
                  Threat Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Architecture & Auditing */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold mb-3">
              Infrastructure
            </h4>
            <ul className="space-y-2 text-sm text-slate-400 font-mono">
              <li>
                <Link to="/architecture" className="hover:text-cyan-300 transition-colors">
                  Topology Blueprint
                </Link>
              </li>
              <li>
                <Link to="/reports" className="hover:text-cyan-300 transition-colors">
                  Forensic Audit Reports
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-cyan-300 transition-colors">
                  Operator Gateway
                </Link>
              </li>
              <li className="pt-2 text-xs text-slate-500 font-mono">
                PoP Nodes: 50+ Global Anycast Centers
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <p>© {new Date().getFullYear()} DDoS Shield Cloud Defense Platform. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span className="text-cyan-400">MISSION-CRITICAL CLOUD AVAILABILITY</span>
            <span className="text-slate-700">/</span>
            <span className="text-emerald-400 font-semibold">ZERO DOWNTIME ARCHITECTURE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
