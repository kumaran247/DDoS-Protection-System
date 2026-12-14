import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaBan,
  FaShieldAlt,
  FaRobot,
  FaFire,
  FaTrash,
  FaCheck,
  FaExclamationCircle,
  FaSlidersH,
} from 'react-icons/fa';
import { protectionAPI, trafficAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Protection = () => {
  const { isAdmin } = useAuth();
  const [blockedIps, setBlockedIps] = useState([]);
  const [firewallRules, setFirewallRules] = useState([]);
  const [rateLimit, setRateLimit] = useState({ limit: 100, allowed: 0, blocked: 0, remaining: 100 });
  const [blockForm, setBlockForm] = useState({ ip: '', reason: 'DDoS Attack' });
  const [ruleForm, setRuleForm] = useState({ type: 'IP Block', value: '', description: '' });
  const [captcha, setCaptcha] = useState({ a: 0, b: 0, answer: '', result: null });

  useEffect(() => {
    fetchData();
    generateCaptcha();
    const interval = setInterval(fetchRateLimit, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [ips, rules] = await Promise.all([
        protectionAPI.getBlockedIps(),
        protectionAPI.getFirewallRules(),
      ]);
      setBlockedIps(ips.data);
      setFirewallRules(rules.data);
      fetchRateLimit();
    } catch {
      // ignore
    }
  };

  const fetchRateLimit = async () => {
    try {
      const res = await trafficAPI.getRateLimit();
      setRateLimit(res.data);
    } catch {
      // ignore
    }
  };

  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ a, b, answer: '', result: null });
  };

  const handleBlockIp = async (e) => {
    e.preventDefault();
    if (!isAdmin) return alert('Admin access required');
    try {
      await protectionAPI.blockIp(blockForm);
      setBlockForm({ ip: '', reason: 'DDoS Attack' });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to block IP');
    }
  };

  const handleUnblock = async (ip) => {
    if (!isAdmin) return alert('Admin access required');
    await protectionAPI.unblockIp(ip);
    fetchData();
  };

  const handleAddRule = async (e) => {
    e.preventDefault();
    if (!isAdmin) return alert('Admin access required');
    try {
      await protectionAPI.addFirewallRule(ruleForm);
      setRuleForm({ type: 'IP Block', value: '', description: '' });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add rule');
    }
  };

  const handleDeleteRule = async (id) => {
    if (!isAdmin) return alert('Admin access required');
    await protectionAPI.deleteFirewallRule(id);
    fetchData();
  };

  const handleCaptcha = async () => {
    const res = await protectionAPI.verifyCaptcha({
      answer: captcha.answer,
      expected: captcha.a + captcha.b,
    });
    setCaptcha((c) => ({ ...c, result: res.data.passed }));
  };

  const allowedPercent = Math.min((rateLimit.allowed / rateLimit.limit) * 100, 100);

  return (
    <div className="page-container space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-cyber-border mb-8">
          <div>
            <span className="text-xs font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
              EDGE DEFENSE POLICIES & ENFORCEMENT
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
              Protection & Firewall Matrix
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Dynamic rate limiting, perimeter IP shunning, bot challenge gates, and custom packet rules.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan shadow-neon-cyan">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse" />
            <span className="text-slate-400">WAF ENGINE:</span>
            <span className="font-bold">ARMED</span>
          </div>
        </div>

        {/* Rate Limiting & CAPTCHA Verification Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Rate Limiting Scrubber */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 font-mono">
                <div className="flex items-center gap-2">
                  <FaFire className="text-cyan-400 text-sm" />
                  <h2 className="font-cyber font-bold text-sm text-white uppercase tracking-wider">
                    Rate Limiting Scrubber
                  </h2>
                </div>
                <span className="text-[10px] text-cyan-400 font-bold">WINDOW: 60 SECONDS</span>
              </div>

              <p className="text-slate-400 text-xs font-mono mb-4">
                Configured Ingress Threshold: <strong className="text-white">{rateLimit.limit} req/min</strong> per source IP
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6 font-mono">
                <div className="p-3.5 rounded-xl bg-[#0B101D] text-center border border-slate-800">
                  <p className="text-emerald-400 text-2xl font-bold">{rateLimit.allowed}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Allowed</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0B101D] text-center border border-slate-800">
                  <p className="text-rose-400 text-2xl font-bold">{rateLimit.blocked}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Throttled</p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0B101D] text-center border border-slate-800">
                  <p className="text-cyan-400 text-2xl font-bold">{rateLimit.remaining}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Remaining</p>
                </div>
              </div>

              {/* Progress Gauge */}
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
                  <span>Bandwidth Ingress Utilization</span>
                  <span className="text-cyan-400 font-bold">{Math.round(allowedPercent)}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-500 transition-all duration-500 shadow-[0_0_10px_rgba(0,240,255,0.4)]"
                    style={{ width: `${allowedPercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
              <span>ALGORITHM: TOKEN BUCKET</span>
              <span className="text-emerald-400 font-bold">ACTIVE IN HARDWARE</span>
            </div>
          </div>

          {/* CAPTCHA Human Challenge Gateway */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 font-mono">
                <div className="flex items-center gap-2">
                  <FaRobot className="text-cyan-400 text-sm" />
                  <h2 className="font-cyber font-bold text-sm text-white uppercase tracking-wider">
                    Challenge Verification Gateway
                  </h2>
                </div>
                <span className="text-[10px] text-slate-400">HUMAN ATTESTATION</span>
              </div>

              <p className="text-slate-400 text-xs font-mono mb-4">
                Challenge presented to flagged or high-frequency anomalous sessions before allowing ingress to origin servers.
              </p>

              <div className="p-4 rounded-xl bg-[#0B101D] text-center border border-slate-800 mb-4 font-mono">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block mb-1">
                  COMPUTATIONAL PROOF OF WORK
                </span>
                <p className="text-2xl font-black font-mono text-cyan-400 tracking-widest">
                  {captcha.a} + {captcha.b} = ?
                </p>
              </div>

              <div className="flex gap-2.5">
                <input
                  type="number"
                  className="input-field mono font-bold"
                  placeholder="Enter answer"
                  value={captcha.answer}
                  onChange={(e) => setCaptcha({ ...captcha, answer: e.target.value, result: null })}
                />
                <button
                  onClick={handleCaptcha}
                  className="btn-primary text-xs font-mono whitespace-nowrap px-5"
                >
                  Verify
                </button>
              </div>

              {captcha.result !== null && (
                <div
                  className={`mt-4 p-3 rounded-lg border flex items-center gap-2 text-xs font-mono ${
                    captcha.result
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  }`}
                >
                  {captcha.result ? <FaCheck /> : <FaExclamationCircle />}
                  <span>
                    {captcha.result
                      ? 'VERIFICATION PASSED: Session Validated & Whitelisted'
                      : 'VERIFICATION FAILED: Request dropped by Edge Firewall'}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] font-mono text-slate-400 flex justify-between">
              <span>ZERO-KNOWLEDGE GATE</span>
              <span className="text-cyan-400 font-bold">ARMED</span>
            </div>
          </div>
        </div>

        {/* IP Shunning & Edge Firewall Rules Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* IP Shunning Console */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 font-mono">
              <div className="flex items-center gap-2">
                <FaBan className="text-rose-400 text-sm" />
                <h2 className="font-cyber font-bold text-sm text-white uppercase tracking-wider">
                  Active IP Blacklist
                </h2>
              </div>
              <span className="text-[10px] text-rose-400 font-bold">{blockedIps.length} IPS SHUNNED</span>
            </div>

            <form onSubmit={handleBlockIp} className="flex gap-2 mb-4 font-mono">
              <input
                className="input-field text-xs"
                placeholder="Target IPv4 Address (e.g. 185.220.101.5)"
                value={blockForm.ip}
                onChange={(e) => setBlockForm({ ...blockForm, ip: e.target.value })}
                required
              />
              <button
                type="submit"
                className="btn-danger text-xs whitespace-nowrap px-4"
                disabled={!isAdmin}
                title={!isAdmin ? 'Admin login required' : ''}
              >
                Drop IP
              </button>
            </form>

            <div className="space-y-2 max-h-56 overflow-y-auto font-mono text-xs">
              {blockedIps.map((b) => (
                <div
                  key={b._id}
                  className="flex justify-between items-center p-3 rounded-xl bg-[#0B101D] border border-slate-800 hover:border-rose-500/40 transition-all"
                >
                  <div>
                    <span className="text-xs font-bold text-rose-400 block">{b.ip}</span>
                    <p className="text-[10px] text-slate-400">{b.reason}</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => handleUnblock(b.ip)}
                      className="text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-500/30 transition-all"
                    >
                      Restore
                    </button>
                  )}
                </div>
              ))}
              {blockedIps.length === 0 && (
                <p className="text-slate-400 text-xs font-mono text-center py-6">
                  No active IP blacklists. Infrastructure clean.
                </p>
              )}
            </div>
          </div>

          {/* Edge Firewall Rules */}
          <div className="rounded-2xl p-6 border border-cyan-500/20 glass-panel shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 font-mono">
              <div className="flex items-center gap-2">
                <FaShieldAlt className="text-cyan-400 text-sm" />
                <h2 className="font-cyber font-bold text-sm text-white uppercase tracking-wider">
                  Edge Firewall Policies
                </h2>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold">{firewallRules.length} POLICIES</span>
            </div>

            <form onSubmit={handleAddRule} className="space-y-2.5 mb-4 font-mono">
              <div className="grid grid-cols-2 gap-2">
                <select
                  className="input-field bg-[#0B101D] text-xs"
                  value={ruleForm.type}
                  onChange={(e) => setRuleForm({ ...ruleForm, type: e.target.value })}
                >
                  <option value="IP Block" className="bg-[#0F172A] text-white">IP Block</option>
                  <option value="Country Block" className="bg-[#0F172A] text-white">Country Block</option>
                  <option value="User Agent Block" className="bg-[#0F172A] text-white">User Agent Block</option>
                </select>
                <input
                  className="input-field text-xs"
                  placeholder="Pattern Value"
                  value={ruleForm.value}
                  onChange={(e) => setRuleForm({ ...ruleForm, value: e.target.value })}
                  required
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full text-xs py-2.5"
                disabled={!isAdmin}
                title={!isAdmin ? 'Admin login required' : ''}
              >
                Deploy Firewall Policy
              </button>
            </form>

            <div className="space-y-2 max-h-56 overflow-y-auto font-mono text-xs">
              {firewallRules.map((r) => (
                <div
                  key={r._id}
                  className="flex justify-between items-center p-3 rounded-xl bg-[#0B101D] border border-slate-800 hover:border-cyan-500/40 transition-all"
                >
                  <div>
                    <span className="text-cyan-400 text-xs font-bold block">{r.type}</span>
                    <p className="text-slate-200">{r.value}</p>
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => handleDeleteRule(r._id)}
                      className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400 transition-colors"
                      title="Delete Policy"
                    >
                      <FaTrash size={11} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Protection;
