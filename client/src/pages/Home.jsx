import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt,
  FaGlobe,
  FaServer,
  FaNetworkWired,
  FaBolt,
  FaMicrochip,
  FaLock,
  FaChartLine,
  FaSearch,
  FaCheckCircle,
  FaArrowRight,
  FaTerminal,
  FaSlidersH,
  FaCheck,
  FaCogs,
  FaCloud,
} from 'react-icons/fa';
import CyberShieldHero from '../components/CyberShieldHero';

// 6 Deployment Environments (matching the reference 6-col industry grid)
const deploymentSectors = [
  { icon: '🌐', label: 'Web Apps & APIs', desc: 'HTTP/2, REST, GraphQL' },
  { icon: '☁️', label: 'Cloud VPCs & Subnets', desc: 'AWS, GCP, Azure, Hybrid' },
  { icon: '💳', label: 'FinTech & Banking', desc: 'PCI-DSS Conduits' },
  { icon: '🎮', label: 'Gaming & UDP Servers', desc: 'Zero-Jitter Filtering' },
  { icon: '🏢', label: 'Enterprise DNS & BGP', desc: 'Anycast Scrubbing PoPs' },
  { icon: '📡', label: 'IoT & Edge Gateways', desc: 'MQTT & Stream Shield' },
];

// 6 Core Features (matching reference 3x2 / 2x3 grid)
const coreFeatures = [
  {
    icon: FaGlobe,
    title: 'Anycast Edge Scrubbing',
    desc: 'Disperses multi-terabit volumetric floods across 50+ global scrubbing nodes before traffic touches origin.',
  },
  {
    icon: FaMicrochip,
    title: 'Behavioral DPI & Heuristics',
    desc: 'Deep packet inspection evaluates TCP flags, handshake asymmetries, and HTTP stream fingerprints in real time.',
  },
  {
    icon: FaShieldAlt,
    title: 'Dynamic IP Shunning',
    desc: 'Automated line-rate packet drops synchronized live with MongoDB threat store for immediate attack isolation.',
  },
  {
    icon: FaBolt,
    title: 'HTTP/2 Rapid-Reset Guard',
    desc: 'Heuristic monitor flags and throttles rapid stream cancellations, neutralizing modern Layer 7 swarms.',
  },
  {
    icon: FaChartLine,
    title: 'Real-Time SOC Telemetry',
    desc: 'Sub-second WebSocket pipeline streams live packet rate fluctuations, threat elevations, and incident logs.',
  },
  {
    icon: FaLock,
    title: 'Origin IP Cloaking',
    desc: 'Origin infrastructure remains 100% concealed behind Anycast proxies and encrypted GRE/IPsec conduits.',
  },
];

// 3 How It Works Steps (matching reference 3-step grid with numbers 01, 02, 03)
const howItWorksSteps = [
  {
    step: '01',
    title: 'Route Traffic to Edge',
    desc: 'Point domain DNS records or announce BGP Anycast routes to our global scrubbing perimeter. Your origin IP stays completely masked.',
  },
  {
    step: '02',
    title: 'Autonomous Line-Rate Scrubbing',
    desc: 'Multi-terabit hardware filters and anomaly heuristics drop SYN, UDP, and Layer 7 bot floods in under 3 seconds.',
  },
  {
    step: '03',
    title: 'Sanitized Traffic Delivery',
    desc: 'Clean legitimate requests reach origin servers with sub-0.2ms inspection latency and 99.999% uptime SLA.',
  },
];

// Sample Target IP presets for quick testing
const sampleTargets = [
  { ip: '198.51.100.24', type: 'Web App Ingress', status: 'PROTECTED', latency: '0.18ms' },
  { ip: 'api.cloud-defense.io', type: 'REST API Proxy', status: 'ACTIVE SCRUBBING', latency: '0.12ms' },
  { ip: '10.0.4.12', type: 'Database VPC Subnet', status: 'ISOLATED', latency: '0.24ms' },
];

const Home = () => {
  const [searchTarget, setSearchTarget] = useState('');
  const [inspectedResult, setInspectedResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleInspect = (target) => {
    const val = target || searchTarget;
    if (!val.trim()) return;

    setIsScanning(true);
    setTimeout(() => {
      setInspectedResult({
        target: val,
        status: 'SHIELDED & PROXIED',
        sla: '≤ 3.0s Auto Mitigation',
        latency: (Math.random() * 0.15 + 0.12).toFixed(2) + 'ms',
        pop: 'Frankfurt Anycast Node #04',
        layers: ['Layer 3/4 Scrubbing', 'Cloud WAF L7', 'TCP SYN Cookie', 'HTTP/2 Guard'],
        threatScore: '0.04 (NORMAL)',
        dropRate: '100% Malicious Dropped',
      });
      setIsScanning(false);
    }, 450);
  };

  return (
    <div className="relative min-h-screen text-[#F8FAFC]">
      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-24 md:space-y-36">

        {/* ============================================================ */}
        {/* SECTION 1: HERO SECTION                                      */}
        {/* ============================================================ */}
        <section className="home-hero flex flex-col justify-center items-center text-center space-y-6 max-w-5xl mx-auto relative pt-8 sm:pt-14">
          {/* Top Status Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-xs font-mono font-medium text-cyan-300 shadow-[0_0_16px_rgba(0,240,255,0.15)]"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="tracking-wider">AUTONOMOUS CLOUD DEFENSE PLATFORM</span>
          </motion.div>

          {/* Impact Gradient Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black tracking-tight leading-[1.05] text-white font-cyber"
          >
            Defend Your Cloud Against DDoS Floods.<br />
            <span className="gradient-text-cyan">In Real Time.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mx-auto font-sans"
          >
            Intelligent Layer 3, 4, and 7 volumetric scrubbing, behavioral anomaly heuristics, and instant threat shunning for modern web services and enterprise subnets.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center pt-2"
          >
            <Link
              to="/dashboard"
              className="btn-primary px-7 py-3.5 text-sm flex items-center gap-2"
            >
              <span>Launch SOC Dashboard</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="#inspect"
              className="btn-outline px-6 py-3.5 text-sm flex items-center gap-2"
            >
              <FaSearch className="w-3.5 h-3.5 text-cyan-400" />
              <span>Inspect Active Target</span>
            </a>
          </motion.div>

          {/* Telemetry Micro-Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl font-mono text-xs"
          >
            <div className="p-3.5 rounded-2xl border border-slate-800 bg-[#0B101D]/80 backdrop-blur-md shadow-sm text-center">
              <span className="block text-white font-bold text-sm">13+ Tbps</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Global Capacity</span>
            </div>
            <div className="p-3.5 rounded-2xl border border-slate-800 bg-[#0B101D]/80 backdrop-blur-md shadow-sm text-center">
              <span className="block text-cyan-400 font-bold text-sm">≤ 3.0s</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Mitigation SLA</span>
            </div>
            <div className="p-3.5 rounded-2xl border border-slate-800 bg-[#0B101D]/80 backdrop-blur-md shadow-sm text-center">
              <span className="block text-emerald-400 font-bold text-sm">&lt; 0.2ms</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Inspection Lag</span>
            </div>
            <div className="p-3.5 rounded-2xl border border-slate-800 bg-[#0B101D]/80 backdrop-blur-md shadow-sm text-center">
              <span className="block text-white font-bold text-sm">100%</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider">Origin Cloaked</span>
            </div>
          </motion.div>

          {/* Interactive Live Network Defense Canvas Simulation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="w-full pt-8"
          >
            <CyberShieldHero />
          </motion.div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 2: UNIVERSAL DEPLOYMENT (6-COL INDUSTRY GRID)        */}
        {/* ============================================================ */}
        <section className="p-6 md:p-8 rounded-3xl glass-panel space-y-6 shadow-2xl">
          <p className="text-center text-[11px] font-bold uppercase tracking-widest text-cyan-400 font-mono">
            UNIVERSAL DEPLOYMENT ACROSS ANY CLOUD INFRASTRUCTURE
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {deploymentSectors.map((sec, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-slate-800/80 bg-[#0B101D]/90 text-xs font-semibold flex flex-col items-center gap-2 hover:scale-105 hover:bg-[#0F172A] hover:border-cyan-400/40 hover:shadow-[0_4px_20px_rgba(0,240,255,0.12)] transition-all cursor-default shadow-sm"
              >
                <span className="text-2xl">{sec.icon}</span>
                <span className="text-white font-medium">{sec.label}</span>
                <span className="text-[10px] text-slate-400 font-mono">{sec.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 3: FULL-STACK CORE DEFENSE FEATURES                  */}
        {/* ============================================================ */}
        <section className="p-6 md:p-8 rounded-3xl glass-panel space-y-8 shadow-2xl">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-cyber">
              Full-Stack Core Defense Features
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Everything required to orchestrate multi-layer packet scrubbing and automated threat isolation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-[#0B101D]/90 rounded-2xl border border-slate-800/80 space-y-3 hover:border-cyan-400/40 hover:shadow-[0_8px_24px_rgba(0,240,255,0.1)] transition-all group"
                >
                  <span className="p-3 bg-cyan-500/10 border border-cyan-500/25 rounded-xl text-cyan-400 inline-block group-hover:bg-cyan-500/20 group-hover:shadow-[0_0_16px_rgba(0,240,255,0.25)] transition-all">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">{feat.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 4: HOW IT WORKS (3-STEP BENTO CARDS)                 */}
        {/* ============================================================ */}
        <section className="p-6 md:p-8 rounded-3xl glass-panel space-y-8 shadow-2xl">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-cyber">
              How DDoS Protection Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Deploy automated cloud protection in three autonomous stages.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {howItWorksSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-[#0B101D]/90 border border-slate-800/80 relative space-y-3 hover:border-cyan-400/40 hover:shadow-[0_8px_24px_rgba(0,240,255,0.1)] transition-all"
              >
                <span className="text-4xl font-extrabold text-cyan-500/20 font-mono absolute top-4 right-4 select-none">
                  {step.step}
                </span>
                <h4 className="font-bold text-sm text-white pt-1">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 5: INTERACTIVE TARGET INSPECTION                     */}
        {/* ============================================================ */}
        <section
          id="inspect"
          className="p-6 md:p-8 rounded-3xl glass-panel shadow-2xl space-y-6 max-w-2xl mx-auto"
        >
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white font-cyber">
              Inspect IP or Domain Protection Status
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto font-sans">
              Scan your origin IP address or enter a domain name below to inspect real-time defense posture &amp; scrubbing health.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleInspect();
            }}
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
          >
            <div className="relative flex-1">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTarget}
                onChange={(e) => setSearchTarget(e.target.value)}
                placeholder="IP / Domain (e.g. 198.51.100.24)..."
                className="w-full py-3 pl-10 pr-3 premium-input text-xs font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={isScanning}
              className="btn-primary py-3 px-5 text-xs disabled:opacity-50"
            >
              {isScanning ? 'Analyzing...' : 'Analyze Target'}
            </button>
          </form>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px] font-mono">
            <span className="text-slate-400">Presets:</span>
            {sampleTargets.map((samp) => (
              <button
                key={samp.ip}
                type="button"
                onClick={() => {
                  setSearchTarget(samp.ip);
                  handleInspect(samp.ip);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-800 bg-[#0F172A] hover:bg-slate-800 text-cyan-300 hover:border-cyan-500/40 transition-colors"
              >
                {samp.ip}
              </button>
            ))}
          </div>

          {/* Dynamic Inspection Results Card */}
          <AnimatePresence>
            {inspectedResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-5 rounded-2xl bg-[#0B101D]/95 border border-cyan-500/30 text-xs font-mono space-y-3 pt-4 mt-4 shadow-xl"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white font-bold">{inspectedResult.target}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold text-[10px]">
                    {inspectedResult.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-slate-400 text-[11px]">
                  <div>
                    <span className="text-slate-500 block text-[9px]">Mitigation SLA</span>
                    <span className="text-white font-semibold">{inspectedResult.sla}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px]">Inspection Latency</span>
                    <span className="text-cyan-400 font-semibold">{inspectedResult.latency}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px]">Nearest Scrubbing Node</span>
                    <span className="text-white font-semibold">{inspectedResult.pop}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] text-slate-400 mr-1">Active Rules:</span>
                  {inspectedResult.layers.map((layer, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-[#0F172A] border border-slate-800 text-[10px] text-cyan-300">
                      {layer}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-3 justify-end">
                  <Link
                    to="/simulator"
                    className="px-3.5 py-1.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <FaBolt className="text-cyan-400 text-[10px]" />
                    <span>Test in Simulator</span>
                  </Link>
                  <Link
                    to="/protection"
                    className="btn-primary px-3.5 py-1.5 text-xs flex items-center gap-1.5"
                  >
                    <FaShieldAlt className="text-xs" />
                    <span>Configure Firewall</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ============================================================ */}
        {/* SECTION 6: SAAS LICENSING & DEPLOYMENT PLANS (4-TIER CARDS)  */}
        {/* ============================================================ */}
        <section id="pricing" className="p-6 md:p-8 rounded-3xl glass-panel space-y-8 shadow-2xl">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-cyber">
              SaaS Licensing &amp; Deployment Plans
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Scale protected subnets, scrubbing throughput, and SOC seats dynamically.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* Plan 1: Free Sandbox */}
            <div className="p-6 rounded-2xl bg-[#0B101D]/90 border border-slate-800/80 flex flex-col gap-4 relative hover:border-slate-700 transition-all">
              <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded bg-slate-800 text-[8px] font-bold text-slate-300 uppercase tracking-wider font-mono border border-slate-700">
                No Card Needed
              </span>
              <div>
                <h4 className="font-bold text-sm text-white">Community Sandbox</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Explore DDoS Shield risk-free</p>
              </div>
              <p className="text-2xl font-extrabold text-cyan-400 font-mono">
                $0<span className="text-xs text-slate-400 font-normal">/forever</span>
              </p>
              <ul className="text-xs text-slate-400 space-y-2 flex-1 border-t border-slate-800 pt-3">
                <li className="flex items-center gap-1.5">• 1 Ingress DNS Proxy Node</li>
                <li className="flex items-center gap-1.5">• Standard Layer 3/4 Rate Limits</li>
                <li className="flex items-center gap-1.5">• Full Attack Simulator Access</li>
              </ul>
              <Link
                to="/simulator"
                className="w-full text-center py-2.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-cyan-500/40 transition-colors text-xs font-bold mt-2 cursor-pointer"
              >
                Start Free Sandbox
              </Link>
            </div>

            {/* Plan 2: Cloud Starter */}
            <div className="p-6 rounded-2xl bg-[#0B101D]/90 border border-slate-800/80 flex flex-col gap-4 hover:border-slate-700 transition-all">
              <div>
                <h4 className="font-bold text-sm text-white">Cloud Starter</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">For small web apps &amp; API services</p>
              </div>
              <p className="text-2xl font-extrabold text-white font-mono">
                $49<span className="text-xs text-slate-400 font-normal">/mo</span>
              </p>
              <ul className="text-xs text-slate-400 space-y-2 flex-1 border-t border-slate-800 pt-3">
                <li>• Up to 10 Protected Domains</li>
                <li>• Automated SYN &amp; UDP Drops</li>
                <li>• 1 Operator SOC Console Seat</li>
              </ul>
              <Link
                to="/protection"
                className="w-full text-center py-2.5 rounded-lg border border-slate-800 text-slate-200 hover:bg-[#0F172A] hover:border-cyan-500/40 transition-colors text-xs font-bold mt-2 cursor-pointer"
              >
                Deploy Starter
              </Link>
            </div>

            {/* Plan 3: Enterprise Defense (Recommended) */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0F172A] to-[#0B101D] border-2 border-cyan-400 flex flex-col gap-4 relative shadow-[0_0_30px_rgba(0,240,255,0.18)]">
              <span className="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 text-[9px] font-bold text-[#06080F] uppercase tracking-wider font-mono shadow-[0_0_12px_rgba(0,240,255,0.4)]">
                Recommended
              </span>
              <div>
                <h4 className="font-bold text-sm text-white">Enterprise Defense</h4>
                <p className="text-[10px] text-cyan-300 mt-0.5">For high-traffic platforms &amp; APIs</p>
              </div>
              <p className="text-2xl font-extrabold text-cyan-400 font-mono">
                $199<span className="text-xs text-slate-400 font-normal">/mo</span>
              </p>
              <ul className="text-xs text-slate-300 space-y-2 flex-1 border-t border-cyan-500/20 pt-3">
                <li className="flex items-center gap-1.5"><FaCheck className="text-cyan-400 text-[10px]" /> Unlimited Protected Subnets</li>
                <li className="flex items-center gap-1.5"><FaCheck className="text-cyan-400 text-[10px]" /> HTTP/2 Rapid-Reset Guard</li>
                <li className="flex items-center gap-1.5"><FaCheck className="text-cyan-400 text-[10px]" /> Guaranteed ≤ 3.0s SLA</li>
                <li className="flex items-center gap-1.5"><FaCheck className="text-cyan-400 text-[10px]" /> 5 Operator SOC Seats</li>
              </ul>
              <Link
                to="/dashboard"
                className="w-full text-center py-2.5 rounded-lg btn-primary text-xs font-bold mt-2 cursor-pointer"
              >
                Launch Enterprise
              </Link>
            </div>

            {/* Plan 4: Global Infrastructure */}
            <div className="p-6 rounded-2xl bg-[#0B101D]/90 border border-slate-800/80 flex flex-col gap-4 hover:border-slate-700 transition-all">
              <div>
                <h4 className="font-bold text-sm text-white">Global Infrastructure</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">For telecom &amp; financial institutions</p>
              </div>
              <p className="text-2xl font-extrabold text-white font-mono">
                Custom
              </p>
              <ul className="text-xs text-slate-400 space-y-2 flex-1 border-t border-slate-800 pt-3">
                <li>• Dedicated BGP Prefix (/24 ASN)</li>
                <li>• Direct GRE / IPsec Tunnels</li>
                <li>• 24/7 Dedicated SOC Operations</li>
              </ul>
              <Link
                to="/architecture"
                className="w-full text-center py-2.5 rounded-lg border border-slate-800 text-slate-200 hover:bg-[#0F172A] hover:border-cyan-500/40 transition-colors text-xs font-bold mt-2 cursor-pointer"
              >
                Explore Architecture
              </Link>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SECTION 7: TESTIMONIAL & PLATFORM SUMMARY CARD               */}
        {/* ============================================================ */}
        <section className="p-6 md:p-8 rounded-3xl glass-panel shadow-2xl space-y-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            {/* Quote / Case Study */}
            <div className="space-y-2.5">
              <h4 className="font-bold text-lg text-white font-cyber">
                &quot;Absorbed a 520 Gbps multi-vector flood in 2.2 seconds&quot;
              </h4>
              <p className="text-xs italic text-slate-300 leading-relaxed font-sans">
                &quot;During our peak seasonal campaign, an automated bot swarm combined with a UDP amplification surge hit our APIs. DDoS Shield scrubbed every malicious packet at line rate with zero dropped checkout transactions.&quot;
              </p>
              <span className="text-[10px] text-cyan-400 font-mono font-bold block">
                — Marcus Vance, Principal Site Reliability Engineer, FinTech Global
              </span>
            </div>

            {/* Platform Summary */}
            <div className="space-y-3 md:border-l md:border-slate-800 md:pl-6 text-xs text-slate-400 leading-relaxed font-sans">
              <h5 className="font-bold text-sm text-white font-cyber">Platform Summary</h5>
              <p>
                DDoS Shield orchestrates real-time packet inspection, automated line-rate drop, and WebSocket SOC telemetry across distributed Anycast scrubbing centers to protect web services, APIs, and cloud subnets.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
                <Link to="/simulator" className="text-cyan-400 hover:underline">
                  Attack Simulator →
                </Link>
                <span className="text-slate-600">•</span>
                <Link to="/detection" className="text-cyan-400 hover:underline">
                  Detection Radar →
                </Link>
                <span className="text-slate-600">•</span>
                <Link to="/protection" className="text-cyan-400 hover:underline">
                  Firewall Policies →
                </Link>
              </div>
            </div>
          </div>

          {/* Clean Bottom Mini-Footer Row */}
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-400 font-mono">
            <span>© 2026 DDoS Shield Cloud Defense. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link to="/architecture" className="hover:text-white transition-colors">
                Architecture
              </Link>
              <Link to="/analytics" className="hover:text-white transition-colors">
                Analytics
              </Link>
              <Link to="/reports" className="hover:text-white transition-colors">
                Incident Reports
              </Link>
              <Link to="/admin" className="text-cyan-400 hover:underline transition-colors">
                Operator SOC Login
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Home;
