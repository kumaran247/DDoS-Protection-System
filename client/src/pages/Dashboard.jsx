import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  FaGlobe,
  FaBan,
  FaFire,
  FaUsers,
  FaExclamationTriangle,
  FaShieldAlt,
  FaTerminal,
  FaServer,
  FaLock,
  FaCheckCircle,
  FaClock,
} from 'react-icons/fa';
import StatCard from '../components/StatCard';
import getSocket from '../services/socket';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const socket = getSocket();
    socket.emit('subscribe-dashboard');

    socket.on('dashboard-update', (data) => {
      setStats(data);
    });

    return () => socket.off('dashboard-update');
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: '#94A3B8',
          font: { family: 'JetBrains Mono', size: 11 },
          boxWidth: 12,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(11, 16, 29, 0.95)',
        titleColor: '#F8FAFC',
        bodyColor: '#CBD5E1',
        borderColor: 'rgba(56, 189, 248, 0.25)',
        borderWidth: 1,
        padding: 10,
        boxPadding: 4,
        titleFont: { family: 'JetBrains Mono', size: 12 },
        bodyFont: { family: 'JetBrains Mono', size: 11 },
      },
    },
    scales: {
      x: {
        ticks: { color: '#64748B', font: { family: 'JetBrains Mono', size: 10 } },
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
      },
      y: {
        ticks: { color: '#64748B', font: { family: 'JetBrains Mono', size: 10 } },
        grid: { color: 'rgba(255, 255, 255, 0.04)' },
      },
    },
  };

  const hours = stats?.hourlyData?.map((h) => h.hour) || [];

  // Multi-stream network traffic dataset
  const combinedChartData = {
    labels: hours,
    datasets: [
      {
        label: 'Incoming Requests',
        data: stats?.hourlyData?.map((h) => h.requests) || [],
        borderColor: '#00F0FF',
        backgroundColor: 'rgba(0, 240, 255, 0.12)',
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 2,
        pointHoverRadius: 5,
      },
      {
        label: 'Blocked Malicious',
        data: stats?.hourlyData?.map((h) => h.blocked) || [],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 2,
        pointHoverRadius: 5,
      },
      {
        label: 'Attack Spikes',
        data: stats?.hourlyData?.map((h) => h.attacks) || [],
        borderColor: '#F59E0B',
        backgroundColor: 'transparent',
        borderDash: [4, 4],
        borderWidth: 1.5,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const isAttack = stats?.status && stats.status !== 'SAFE';

  return (
    <div className="page-container space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {/* SOC COMMAND HEADER & STATUS STRIP */}
        <div className="rounded-2xl p-5 sm:p-6 border border-cyan-500/20 mb-8 glass-panel shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                  SECURITY OPERATIONS CENTER // COMMAND BRIDGE
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-cyber text-white">
                DDoS SHIELD SYSTEM {isAttack ? 'UNDER THREAT' : 'ACTIVE'}
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
                Real-time Socket.IO telemetry pipeline & automated edge scrubbing
              </p>
            </div>

            {/* Dynamic Status Indicator */}
            {stats && (
              <div
                className={`px-4 py-3 rounded-xl border flex items-center gap-3 backdrop-blur-md font-mono ${
                  !isAttack
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/15 border-rose-500/50 text-rose-400 animate-pulse'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      !isAttack ? 'bg-emerald-400' : 'bg-rose-500'
                    } animate-ping`}
                  />
                  <span
                    className={`w-2 h-2 rounded-full absolute ${
                      !isAttack ? 'bg-emerald-400' : 'bg-rose-500'
                    }`}
                  />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wider uppercase">
                    STATUS: {stats.status}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    THREAT SCORE: <strong className="text-white">{stats.threatScore ?? 0}</strong>/100
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* TACTICAL METRIC STRIP (5 METRICS) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <StatCard
            title="Ingress Traffic"
            value={stats?.totalRequests?.toLocaleString()}
            icon={FaGlobe}
            color="cyan"
            subtitle="GLOBAL INGRESS"
          />
          <StatCard
            title="Blocked at Edge"
            value={stats?.blockedRequests?.toLocaleString()}
            icon={FaBan}
            color="red"
            subtitle="ZERO ORIGIN EXPOSURE"
          />
          <StatCard
            title="Attack Waves"
            value={stats?.attackAttempts?.toLocaleString()}
            icon={FaFire}
            color="orange"
            subtitle="SCRUBBED SESSIONS"
          />
          <StatCard
            title="Active Sessions"
            value={stats?.activeUsers ?? 0}
            icon={FaUsers}
            color="cyan"
            subtitle="AUTHENTICATED CLIENTS"
          />
          <StatCard
            title="Threat Elevation"
            value={stats?.threatLevel || 'Low'}
            icon={FaExclamationTriangle}
            color={
              stats?.threatLevel === 'Critical' || stats?.threatLevel === 'High'
                ? 'red'
                : stats?.threatLevel === 'Medium'
                ? 'orange'
                : 'green'
            }
            subtitle="VERDICT STATUS"
          />
        </div>

        {/* LIVE TRAFFIC VISUALIZATION (MAIN SOC CHART) */}
        <div className="rounded-2xl p-5 sm:p-6 border border-cyan-500/20 mb-8 glass-panel shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-3 border-b border-slate-800">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-1 font-bold">
                LIVE TRAFFIC VISUALIZATION
              </span>
              <h2 className="text-base sm:text-lg font-bold font-cyber text-white">
                Multi-Stream Network Telemetry
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                LIVE STREAM
              </span>
              <span>SAMPLING: 1-HOUR SLICES</span>
            </div>
          </div>

          <div className="h-72 sm:h-80 w-full">
            {hours.length > 0 ? (
              <Line data={combinedChartData} options={chartOptions} />
            ) : (
              <div className="h-full flex items-center justify-center text-xs font-mono text-slate-400">
                Awaiting telemetry stream data...
              </div>
            )}
          </div>
        </div>

        {/* THREAT ACTIVITY & PROTECTION STATUS SPLIT PANEL */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Module A: Threat Activity */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <FaExclamationTriangle className="text-amber-400 text-sm" />
                  <h3 className="font-cyber font-bold text-sm text-white">
                    Threat Activity & Classification
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-slate-400">HEURISTIC EVALUATION</span>
              </div>

              <div className="space-y-4 font-mono text-xs">
                <div>
                  <div className="flex justify-between mb-1.5 text-slate-200">
                    <span>Threat Severity Gauge</span>
                    <span className="text-cyan-400 font-bold">{stats?.threatScore ?? 0} / 100</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        (stats?.threatScore || 0) > 70
                          ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]'
                          : (stats?.threatScore || 0) > 40
                          ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]'
                          : 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]'
                      }`}
                      style={{ width: `${Math.min(stats?.threatScore || 0, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#0B101D] border border-slate-800">
                    <span className="text-[10px] text-slate-400 block mb-1">CURRENT ELEVATION</span>
                    <span
                      className={`font-bold text-sm ${
                        stats?.threatLevel === 'Critical' || stats?.threatLevel === 'High'
                          ? 'text-rose-400'
                          : stats?.threatLevel === 'Medium'
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {stats?.threatLevel || 'Low'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0B101D] border border-slate-800">
                    <span className="text-[10px] text-slate-400 block mb-1">DETECTION ACTION</span>
                    <span className={`font-bold text-sm ${isAttack ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {isAttack ? 'Active Line Drop' : 'Passive Monitoring'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>ZERO FALSE POSITIVES</span>
              <span className="text-cyan-400 font-semibold">CALIBRATION: CONTINUOUS</span>
            </div>
          </div>

          {/* Module B: Protection Status */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <FaShieldAlt className="text-cyan-400 text-sm" />
                  <h3 className="font-cyber font-bold text-sm text-white">
                    Protection System Status
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-mono font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  SYSTEM PROTECTED
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B101D] border border-slate-800">
                  <span className="text-slate-400">DDoS Protection Engine</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <FaCheckCircle className="text-[11px]" /> ARMED & ACTIVE
                  </span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B101D] border border-slate-800">
                  <span className="text-slate-400">Origin IP Masking</span>
                  <span className="text-cyan-400 font-bold">100% CLOAKED</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B101D] border border-slate-800">
                  <span className="text-slate-400">Hardware Scrubbing PoPs</span>
                  <span className="text-white font-bold">50+ Anycast Centers</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B101D] border border-slate-800">
                  <span className="text-slate-400">Mitigation SLA (L3/L4)</span>
                  <span className="text-cyan-400 font-bold">≤ 3.0 Seconds</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex items-center justify-between">
              <span>UPTIME SLA: 99.999%</span>
              <span className="text-emerald-400 font-bold">0 PACKET LOSS IN CLEAN PIPES</span>
            </div>
          </div>
        </div>

        {/* LIVE INCIDENT & FORENSIC PACKET STREAM */}
        <div className="rounded-2xl p-5 sm:p-6 border border-cyan-500/20 glass-panel shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <FaTerminal className="text-cyan-400" />
              <h3 className="font-cyber font-bold text-sm tracking-wider text-white">
                Recent Security Events & Forensic Stream
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>LOG BUFFER ACTIVE</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Timestamp (UTC)</th>
                  <th className="py-3 px-3">Source IP</th>
                  <th className="py-3 px-3">Packet Volume</th>
                  <th className="py-3 px-3">Security Verdict</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentActivity?.map((log) => (
                  <tr
                    key={log._id}
                    className="border-b border-slate-800/60 hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-3 text-slate-400">
                      [{new Date(log.timestamp).toLocaleTimeString()}]
                    </td>
                    <td className="py-3 px-3 text-cyan-400 font-bold">{log.ip}</td>
                    <td className="py-3 px-3 text-slate-200">{log.requests} pkts</td>
                    <td className="py-3 px-3">
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold inline-flex items-center gap-1.5 ${
                          log.status === 'Blocked'
                            ? 'severity-critical'
                            : log.status === 'Suspicious'
                            ? 'severity-high'
                            : 'severity-low'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!stats?.recentActivity?.length && (
              <div className="text-center py-12 space-y-2">
                <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-slate-400 text-xs font-mono">
                  Awaiting Socket.IO stream packet updates...
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
