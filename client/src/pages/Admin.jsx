import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaUserShield,
  FaUsers,
  FaTrash,
  FaSignInAlt,
  FaUserPlus,
  FaKey,
  FaShieldAlt,
  FaCheckCircle,
  FaServer,
  FaTerminal,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { authAPI, trafficAPI, protectionAPI, detectionAPI } from '../services/api';
import StatCard from '../components/StatCard';

const Admin = ({ initialMode = 'login' }) => {
  const { user, login, logout, isAdmin } = useAuth();
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', role: 'viewer' });
  const [error, setError] = useState('');
  const [isLogin, setIsLogin] = useState(initialMode !== 'register');
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ users: 0, blockedIps: 0, threats: 0 });

  useEffect(() => {
    setIsLogin(initialMode !== 'register');
  }, [initialMode]);

  useEffect(() => {
    if (isAdmin) {
      fetchAdminData();
    }
  }, [isAdmin]);

  const fetchAdminData = async () => {
    try {
      const [usersRes, ipsRes, detectionRes] = await Promise.all([
        authAPI.getUsers(),
        protectionAPI.getBlockedIps(),
        detectionAPI.getStatus(),
      ]);
      setUsers(usersRes.data);
      setStats({
        users: usersRes.data.length,
        blockedIps: ipsRes.data.length,
        threats: detectionRes.data.attackDetected ? 1 : 0,
      });
    } catch {
      // ignore
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(loginForm.email, loginForm.password);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please verify credentials.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await authAPI.register(registerForm);
      alert('Registration successful! Please login with your credentials.');
      setIsLogin(true);
      setRegisterForm({ name: '', email: '', password: '', role: 'viewer' });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm('Revoke access and delete this identity?')) return;
    await authAPI.deleteUser(id);
    fetchAdminData();
  };

  const handleClearLogs = async () => {
    if (!confirm('Clear all network traffic audit logs?')) return;
    await trafficAPI.clearLogs();
    alert('Traffic log buffer cleared.');
  };

  // UNAUTHENTICATED STATE: ASYMMETRIC SPLIT COMPOSITION
  if (!user) {
    return (
      <div className="page-container flex items-center justify-center min-h-[82vh]">
        <div className="w-full max-w-5xl rounded-2xl border border-cyber-border overflow-hidden shadow-2xl glass-panel relative">
          <div className="grid lg:grid-cols-12 min-h-[540px]">
            {/* LEFT COLUMN: CYBERSECURITY TECHNICAL VISUALIZATION */}
            <div className="lg:col-span-6 bg-cyber-bg/90 p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-cyber-border relative overflow-hidden">
              {/* Background ambient accents */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-cyan/10 rounded-full blur-3xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan shadow-neon-cyan">
                    <FaShieldAlt className="text-xl" />
                  </div>
                  <div>
                    <span className="font-cyber font-bold text-slate-100 text-base tracking-wider block">
                      DDoS SHIELD
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                      SOC Gateway Access
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <span className="text-[10px] font-mono text-cyber-cyan font-bold uppercase tracking-wider block">
                    CRYPTOGRAPHIC ACCESS PROTOCOL
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-cyber text-slate-100 leading-tight">
                    Zero-Trust Perimeter Gate
                  </h2>
                  <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                    Authenticate to configure dynamic edge firewall policies, execute synthetic traffic stress tests, and inspect forensic packet streams.
                  </p>
                </div>

                {/* Technical Node Telemetry Strip */}
                <div className="p-4 rounded-xl bg-cyber-surface/90 border border-cyber-border space-y-2.5 font-mono text-xs shadow-inner">
                  <div className="flex items-center justify-between text-slate-200">
                    <span className="flex items-center gap-2">
                      <FaKey className="text-cyber-cyan text-[11px]" /> Token Encryption
                    </span>
                    <span className="text-cyber-cyan font-bold">HMAC-SHA256</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-200">
                    <span className="flex items-center gap-2">
                      <FaServer className="text-cyber-cyan text-[11px]" /> Edge PoPs Armed
                    </span>
                    <span className="text-cyber-cyan font-bold">50+ Anycast Hubs</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-200">
                    <span className="flex items-center gap-2">
                      <FaCheckCircle className="text-cyber-green text-[11px]" /> Security Clearance
                    </span>
                    <span className="text-slate-400">Role-Based RBAC</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-cyber-border flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>IDENTITY PROVIDER: SECURE</span>
                <span className="text-cyber-green font-bold">● 100% AVAILABILITY</span>
              </div>
            </div>

            {/* RIGHT COLUMN: AUTHENTICATION FORM */}
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center bg-cyber-surface/95 backdrop-blur-md">
              <div className="mb-6">
                <span className="text-[10px] font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
                  OPERATOR CLEARANCE
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-cyber text-slate-100">
                  {isLogin ? 'Operator Session Login' : 'Register New Operator'}
                </h3>
                <p className="text-slate-400 text-xs font-mono mt-1">
                  {isLogin ? 'Enter cryptographic credentials' : 'Provision role-based identity'}
                </p>
              </div>

              {isLogin ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-slate-300 mb-1.5 block">
                      Operator ID (Email)
                    </label>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="admin@gmail.com"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300 mb-1.5 block">
                      Security Key (Password)
                    </label>
                    <input
                      type="password"
                      className="input-field"
                      placeholder="••••••••"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      required
                    />
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-cyber-red/10 border border-cyber-red/30 text-cyber-red text-xs font-mono">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2 text-xs font-mono mt-2"
                  >
                    <FaSignInAlt /> AUTHENTICATE OPERATOR
                  </button>

                  <div className="pt-4 text-center text-xs font-mono text-slate-400">
                    Need operator credentials?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(false);
                        setError('');
                      }}
                      className="text-cyber-cyan hover:underline font-bold"
                    >
                      Register Profile
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3.5">
                  <div>
                    <label className="text-xs font-mono text-slate-300 mb-1 block">
                      Operator Call-Sign (Name)
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Operator 01"
                      value={registerForm.name}
                      onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300 mb-1 block">
                      Operator ID (Email)
                    </label>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="operator@ddosshield.io"
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300 mb-1 block">
                      Security Key (Password)
                    </label>
                    <input
                      type="password"
                      className="input-field"
                      placeholder="••••••••"
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-300 mb-1 block">
                      Clearance Level (Role)
                    </label>
                    <select
                      className="input-field bg-cyber-card text-slate-200"
                      value={registerForm.role}
                      onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}
                    >
                      <option value="viewer">Viewer (Read-Only SOC Telemetry)</option>
                      <option value="admin">Admin (Policy Enforcement & Firewall)</option>
                    </select>
                  </div>

                  {error && (
                    <div className="p-3 rounded-xl bg-cyber-red/10 border border-cyber-red/30 text-cyber-red text-xs font-mono">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2 text-xs font-mono mt-2"
                  >
                    <FaUserPlus /> PROVISION OPERATOR
                  </button>

                  <div className="pt-3 text-center text-xs font-mono text-slate-400">
                    Existing operator?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(true);
                        setError('');
                      }}
                      className="text-cyber-cyan hover:underline font-bold"
                    >
                      Session Login
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED STATE: SOC IDENTITY & ADMIN CONSOLE
  return (
    <div className="page-container space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-cyber-border mb-8">
          <div>
            <span className="text-xs font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
              IDENTITY GOVERNANCE & AUDIT CONTROLS
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
              Operator Management Console
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Active Operator: <strong className="text-slate-200">{user.name}</strong> ({user.email}) &bull; Role:{' '}
              <strong className="text-cyber-cyan uppercase">{user.role}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 font-mono text-xs">
            {isAdmin && (
              <button
                onClick={handleClearLogs}
                className="btn-danger flex items-center gap-2 text-xs"
              >
                <FaTrash className="text-[10px]" /> Clear Network Logs
              </button>
            )}
            <button
              onClick={logout}
              className="btn-outline flex items-center gap-2 text-xs"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Tactical Stat Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Registered Identities"
            value={stats.users}
            icon={FaUsers}
            color="cyan"
            subtitle="SYSTEM OPERATORS"
          />
          <StatCard
            title="Quarantined IPs"
            value={stats.blockedIps}
            icon={FaShieldAlt}
            color="red"
            subtitle="ACTIVE FIREWALL BLOCKS"
          />
          <StatCard
            title="Incident Trigger"
            value={stats.threats > 0 ? 'ALERT' : 'CLEAR'}
            icon={FaTerminal}
            color={stats.threats > 0 ? 'red' : 'green'}
            subtitle="THREAT STATUS"
          />
        </div>

        {/* Identity Registry Table */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-cyber-border shadow-cyber-card">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-cyber-border">
            <h2 className="font-cyber font-bold text-sm text-slate-100 flex items-center gap-2">
              <FaUserShield className="text-cyber-cyan" />
              <span>Operator Directory & RBAC Clearances</span>
            </h2>
            <span className="text-[10px] font-mono text-slate-400">
              {users.length} IDENTITIES PROVISIONED
            </span>
          </div>

          <div className="overflow-x-auto font-mono text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 border-b border-cyber-border text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-3">Call-Sign</th>
                  <th className="py-3 px-3">Operator ID (Email)</th>
                  <th className="py-3 px-3">Clearance Tier</th>
                  <th className="py-3 px-3 text-right">Revocation</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr
                    key={u._id}
                    className="border-b border-cyber-border/60 hover:bg-cyber-card/60 transition-colors"
                  >
                    <td className="py-3 px-3 text-slate-100 font-bold">{u.name}</td>
                    <td className="py-3 px-3 text-slate-300">{u.email}</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold border ${
                          u.role === 'admin'
                            ? 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30 shadow-neon-cyan'
                            : 'bg-cyber-card text-slate-400 border-cyber-border'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      {isAdmin && u._id !== user._id && (
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="p-1.5 rounded-lg hover:bg-cyber-red/20 text-cyber-red transition-colors"
                          title="Delete Operator"
                        >
                          <FaTrash className="text-xs" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Admin;
