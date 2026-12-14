import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaPlay,
  FaStop,
  FaExclamationTriangle,
  FaTerminal,
  FaBolt,
  FaRandom,
  FaServer,
  FaShieldAlt,
  FaSlidersH,
} from 'react-icons/fa';
import { trafficAPI } from '../services/api';
import getSocket from '../services/socket';

const attackTypes = [
  'Normal Traffic',
  'HTTP Flood',
  'SYN Flood',
  'UDP Flood',
  'Botnet Attack',
];

const TrafficSimulator = () => {
  const [form, setForm] = useState({
    numRequests: '50',
    requestRate: '50',
    sourceIp: '',
    attackType: 'HTTP Flood',
  });
  const [state, setState] = useState({ running: false, requestCount: 0, status: 'Idle', logs: [] });
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchState();
    fetchLogs();
    const socket = getSocket();

    socket.on('traffic-update', (data) => {
      setState((s) => ({ ...s, requestCount: data.totalRequests, status: data.status || s.status }));
      if (data.logs) {
        setLogs((prev) => [...data.logs, ...prev].slice(0, 50));
      }
    });

    return () => socket.off('traffic-update');
  }, []);

  const fetchState = async () => {
    try {
      const res = await trafficAPI.getState();
      setState(res.data);
    } catch {
      // ignore
    }
  };

  const fetchLogs = async () => {
    try {
      const res = await trafficAPI.getLogs({ limit: 30 });
      setLogs(res.data.logs);
      setState(res.data.state);
    } catch {
      // ignore
    }
  };

  const handleNormal = async () => {
    setLoading(true);
    try {
      const res = await trafficAPI.simulateNormal({
        requestRate: Number(form.requestRate),
        numRequests: Number(form.numRequests),
        sourceIp: form.sourceIp || undefined,
      });
      setState(res.data.state);
      fetchLogs();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to generate traffic');
    }
    setLoading(false);
  };

  const handleAttack = async () => {
    setLoading(true);
    try {
      const res = await trafficAPI.simulateAttack({
        requestRate: Number(form.requestRate),
        numRequests: Number(form.numRequests),
        sourceIp: form.sourceIp || undefined,
        attackType: form.attackType,
      });
      setState(res.data.state);
      fetchLogs();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to generate attack');
    }
    setLoading(false);
  };

  const handleStop = async () => {
    try {
      const res = await trafficAPI.stop();
      setState(res.data.state);
    } catch {
      // ignore
    }
  };

  const handleQuickPreset = (type, reqs, rate) => {
    setForm({
      ...form,
      attackType: type,
      numRequests: String(reqs),
      requestRate: String(rate),
    });
  };

  const generateRandomIp = () => {
    const ip = `${Math.floor(Math.random() * 220) + 1}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    setForm({ ...form, sourceIp: ip });
  };

  return (
    <div className="page-container space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-cyber-border mb-8">
          <div>
            <span className="text-xs font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
              WAR-GAMES & ADVERSARY STRESS TESTING TERMINAL
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
              Traffic & DDoS Simulator
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Inject synthetic baseline traffic or high-intensity volumetric attack vectors to test real-time defense layers.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-cyber-bg/80 border border-cyber-border">
            <span
              className={`w-2 h-2 rounded-full ${
                state.running ? 'bg-cyber-red animate-ping shadow-neon-red' : 'bg-slate-600'
              }`}
            />
            <span className="text-slate-400">GENERATOR:</span>
            <span
              className={`font-bold ${
                state.running ? 'text-cyber-red' : 'text-slate-400'
              }`}
            >
              {state.status.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Quick Vector Preset Buttons */}
        <div className="mb-8 rounded-2xl p-4 sm:p-5 border border-cyan-500/20 glass-panel shadow-2xl">
          <div className="flex items-center gap-2 mb-3 text-xs font-mono text-slate-400">
            <FaBolt className="text-cyan-400" />
            <span className="font-bold text-white uppercase tracking-wider">
              QUICK THREAT SCENARIO PRESETS:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleQuickPreset('HTTP Flood', 100, 80)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0B101D] hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-cyan-300 font-semibold transition-colors"
            >
              HTTP GET/POST Flood (100 reqs)
            </button>
            <button
              onClick={() => handleQuickPreset('SYN Flood', 150, 100)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0B101D] hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-white font-semibold transition-colors"
            >
              TCP SYN Exhaustion (150 reqs)
            </button>
            <button
              onClick={() => handleQuickPreset('Botnet Attack', 200, 120)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0B101D] hover:bg-slate-800 border border-slate-800 hover:border-rose-500/50 text-rose-400 font-semibold transition-colors"
            >
              Distributed Botnet Swarm (200 reqs)
            </button>
            <button
              onClick={() => handleQuickPreset('Normal Traffic', 50, 30)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0B101D] hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 text-emerald-400 font-semibold transition-colors"
            >
              Organic Normal Baseline (50 reqs)
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Console: Injection Controls */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <FaSlidersH className="text-cyan-400" />
                  <h2 className="text-sm font-cyber font-bold text-white uppercase tracking-wider">
                    Injection Parameters
                  </h2>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 font-bold">CONFIG // L3-L7</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-slate-300 mb-1.5 block">
                    Total Request Volume:{' '}
                    <span className="text-cyan-400 font-bold">{form.numRequests} packets</span>
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="input-field"
                    value={form.numRequests}
                    onChange={(e) => setForm({ ...form, numRequests: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 mb-1.5 block">
                    Injection Velocity Rate:{' '}
                    <span className="text-cyan-400 font-bold">{form.requestRate} req/sec</span>
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="input-field"
                    value={form.requestRate}
                    onChange={(e) => setForm({ ...form, requestRate: e.target.value })}
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-mono text-slate-300">
                      Source IP Address (Origin Vector)
                    </label>
                    <button
                      type="button"
                      onClick={generateRandomIp}
                      className="text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-1 font-bold"
                    >
                      <FaRandom /> Random IP
                    </button>
                  </div>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="e.g. 185.220.101.5 (leave empty for random)"
                    value={form.sourceIp}
                    onChange={(e) => setForm({ ...form, sourceIp: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-300 mb-1.5 block">
                    Attack Signature Profile
                  </label>
                  <select
                    className="input-field bg-[#0B101D] text-white"
                    value={form.attackType}
                    onChange={(e) => setForm({ ...form, attackType: e.target.value })}
                  >
                    {attackTypes.map((t) => (
                      <option key={t} value={t} className="bg-[#0F172A] text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mt-8 pt-4 border-t border-slate-800">
              <button
                onClick={handleNormal}
                disabled={loading}
                className="btn-primary flex items-center gap-2 text-xs font-mono flex-1 min-w-[160px]"
              >
                <FaPlay className="text-[10px]" /> Generate Normal
              </button>
              <button
                onClick={handleAttack}
                disabled={loading}
                className="btn-danger flex items-center gap-2 text-xs font-mono flex-1 min-w-[160px]"
              >
                <FaExclamationTriangle className="text-[10px]" /> Launch Attack
              </button>
              <button
                onClick={handleStop}
                className="btn-outline flex items-center gap-2 text-xs font-mono"
              >
                <FaStop className="text-[10px] text-rose-400" /> Stop
              </button>
            </div>
          </div>

          {/* Right Console: Live Telemetry & Log Table */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 text-center border border-cyan-500/20 glass-panel shadow-2xl">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  CUMULATIVE REQUESTS
                </span>
                <p className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">
                  {state.requestCount.toLocaleString()}
                </p>
                <span className="text-[10px] font-mono text-emerald-400 mt-1 block font-bold">
                  SOCKET STREAM ACTIVE
                </span>
              </div>

              <div className="rounded-2xl p-5 text-center border border-cyan-500/20 glass-panel shadow-2xl">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  CURRENT GENERATOR STATE
                </span>
                <p
                  className={`text-base sm:text-lg font-mono font-bold ${
                    state.running ? 'text-rose-400' : 'text-slate-400'
                  }`}
                >
                  {state.status.toUpperCase()}
                </p>
                <span className="text-[10px] font-mono text-slate-400 mt-1 block">
                  {state.running ? 'INJECTING BURST PACKETS' : 'STANDBY // LISTENING'}
                </span>
              </div>
            </div>

            {/* Live Buffer Table */}
            <div className="rounded-2xl p-5 sm:p-6 border border-cyan-500/20 glass-panel shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <FaServer className="text-cyan-400 text-xs" />
                  <h3 className="font-cyber font-bold text-xs tracking-wider text-white">
                    Raw Packet Stream Buffer
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 font-bold">
                  {logs.length} EVENTS BUFFERED
                </span>
              </div>

              <div className="overflow-x-auto max-h-96 overflow-y-auto font-mono text-xs">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-800 uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-2">Time</th>
                      <th className="py-2.5 px-2">Source IP</th>
                      <th className="py-2.5 px-2">Reqs</th>
                      <th className="py-2.5 px-2">Profile</th>
                      <th className="py-2.5 px-2">Verdict</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => (
                      <tr
                        key={log._id}
                        className="border-b border-slate-800/60 hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-2.5 px-2 text-slate-400">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </td>
                        <td className="py-2.5 px-2 text-cyan-400 font-bold">{log.ip}</td>
                        <td className="py-2.5 px-2 text-slate-200">{log.requests}</td>
                        <td className="py-2.5 px-2 text-slate-400">{log.type}</td>
                        <td className="py-2.5 px-2">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                              log.status === 'Blocked'
                                ? 'severity-critical'
                                : log.status === 'Suspicious'
                                ? 'severity-high'
                                : 'severity-low'
                            }`}
                          >
                            {log.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {logs.length === 0 && (
                  <div className="text-center py-10 text-slate-400 font-mono text-xs">
                    No simulation traffic generated yet. Click &quot;Generate Normal&quot; or &quot;Launch Attack&quot; above.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TrafficSimulator;
