import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import StatCard from '../components/StatCard';
import {
  FaCrosshairs,
  FaUserSecret,
  FaChartLine,
  FaMountain,
  FaBullseye,
  FaGlobeAmericas,
  FaCompass,
} from 'react-icons/fa';
import { analyticsAPI } from '../services/api';

const COLORS = ['#00F0FF', '#10B981', '#F59E0B', '#EF4444', '#818CF8'];

const Analytics = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    analyticsAPI
      .getData()
      .then((res) => setData(res.data))
      .catch(() => {});
  }, []);

  const pieData = data
    ? [
        { name: 'Normal Ingress', value: data.trafficDistribution.normal },
        { name: 'Suspicious Anomalies', value: data.trafficDistribution.suspicious },
        { name: 'Blocked Malicious', value: data.trafficDistribution.blocked },
      ]
    : [];

  return (
    <div className="page-container space-y-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-cyber-border mb-8">
          <div>
            <span className="text-xs font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
              HISTORICAL TELEMETRY & THREAT SIGNATURE METRICS
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
              Threat Intelligence Analytics
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Aggregated traffic distribution, attack vectors, ingress growth, and global adversary origins.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan shadow-neon-cyan">
            <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-ping" />
            <span className="font-bold">ANALYTICS ENGINE ARMED</span>
          </div>
        </div>

        {/* Tactical Stat Cards (5 metrics) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <StatCard
            title="Targeted Endpoint"
            value={data?.mostTargetedEndpoint?.endpoint || '—'}
            subtitle={data?.mostTargetedEndpoint ? `${data.mostTargetedEndpoint.count} hits` : ''}
            icon={FaCrosshairs}
            color="cyan"
          />
          <StatCard
            title="Top Attacker IP"
            value={data?.mostFrequentAttacker?.ip || '—'}
            subtitle={data?.mostFrequentAttacker ? `${data.mostFrequentAttacker.count} pkts` : ''}
            icon={FaUserSecret}
            color="red"
          />
          <StatCard
            title="Avg Throughput"
            value={data?.averageTraffic ?? '—'}
            icon={FaChartLine}
            color="purple"
            subtitle="INGRESS RATE"
          />
          <StatCard
            title="Peak Ingress"
            value={data?.peakTraffic ?? '—'}
            icon={FaMountain}
            color="orange"
            subtitle="MAX VOLUMETRIC SPIKE"
          />
          <StatCard
            title="Detection Accuracy"
            value={`${data?.detectionAccuracy ?? 0}%`}
            icon={FaBullseye}
            color="green"
            subtitle="FALSE POSITIVES <0.01%"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Traffic Distribution Donut */}
          <div className="glass-panel p-5 rounded-xl border border-cyber-border shadow-cyber-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-cyber-border font-mono">
              <h3 className="font-cyber font-bold text-xs tracking-wider text-slate-100">
                Traffic Distribution Breakdown
              </h3>
              <span className="text-[10px] text-cyber-cyan font-bold px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30">RATIO</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  dataKey="value"
                  stroke="#0B101D"
                  strokeWidth={2}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#0B101D',
                    border: '1px solid rgba(0, 240, 255, 0.3)',
                    borderRadius: '8px',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px',
                    color: '#F1F5F9',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  }}
                />
                <Legend
                  wrapperStyle={{
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px',
                    color: '#94A3B8',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Daily Attacks Bar Chart */}
          <div className="glass-panel p-5 rounded-xl border border-cyber-border shadow-cyber-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-cyber-border font-mono">
              <h3 className="font-cyber font-bold text-xs tracking-wider text-slate-100">
                Daily Incident Frequency
              </h3>
              <span className="text-[10px] text-cyber-red font-bold px-2 py-0.5 rounded bg-cyber-red/10 border border-cyber-red/30">INCIDENTS</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={data?.dailyAttacks || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <Tooltip
                  contentStyle={{
                    background: '#0B101D',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    borderRadius: '8px',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px',
                    color: '#F1F5F9',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  }}
                />
                <Bar dataKey="count" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Ingress Velocity Trend */}
          <div className="glass-panel p-5 rounded-xl border border-cyber-border shadow-cyber-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-cyber-border font-mono">
              <h3 className="font-cyber font-bold text-xs tracking-wider text-slate-100">
                Ingress Request Velocity
              </h3>
              <span className="text-[10px] text-cyber-cyan font-bold px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30">REQ VOLUME</span>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={data?.trafficGrowth || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.06)" />
                <XAxis dataKey="date" tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                <Tooltip
                  contentStyle={{
                    background: '#0B101D',
                    border: '1px solid rgba(0, 240, 255, 0.3)',
                    borderRadius: '8px',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '11px',
                    color: '#F1F5F9',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="requests"
                  stroke="#00F0FF"
                  strokeWidth={2.5}
                  dot={{ fill: '#00F0FF', r: 3, stroke: '#0B101D', strokeWidth: 1 }}
                  activeDot={{ r: 5, fill: '#00F0FF', stroke: '#FFFFFF', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Adversary Geolocation Origins */}
        {data?.geolocation?.length > 0 && (
          <div className="glass-panel p-6 rounded-xl border border-cyber-border shadow-cyber-card">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-cyber-border font-mono">
              <div className="flex items-center gap-2">
                <FaGlobeAmericas className="text-cyber-cyan text-sm" />
                <h3 className="font-cyber font-bold text-sm tracking-wider text-slate-100">
                  Global Threat Geolocation Matrix
                </h3>
              </div>
              <span className="text-[10px] text-cyber-cyan font-bold px-2.5 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/30">
                GEO-IP ADVERSARY TELEMETRY
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 font-mono">
              {data.geolocation.map((loc) => (
                <div
                  key={loc.country}
                  className="p-3.5 rounded-lg bg-cyber-bg/80 border border-cyber-border text-center hover:border-cyber-cyan/50 hover:shadow-neon-cyan transition-all group"
                >
                  <div className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-xs font-bold text-cyber-cyan bg-cyber-cyan/10 border border-cyber-cyan/30 group-hover:scale-110 transition-transform">
                    {loc.count}
                  </div>
                  <p className="text-xs font-bold text-slate-100 truncate">{loc.country}</p>
                  <p className="text-[10px] text-slate-400 mt-1 flex items-center justify-center gap-1">
                    <FaCompass className="text-[8px] text-cyber-cyan" />
                    {loc.lat.toFixed(1)}°, {loc.lng.toFixed(1)}°
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Analytics;
