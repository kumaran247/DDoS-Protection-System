import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt,
  FaGlobe,
  FaServer,
  FaNetworkWired,
  FaLock,
  FaBolt,
  FaBan,
  FaCheckCircle,
  FaTimes,
  FaDesktop,
  FaLayerGroup,
  FaExchangeAlt,
  FaProjectDiagram,
  FaTerminal,
  FaCogs,
  FaRoute,
} from 'react-icons/fa';

export const ARCHITECTURE_MODES = [
  {
    id: 'unified',
    label: 'Global Scrubbing Matrix',
    tag: 'ALL-VECTOR DEFENSE',
    icon: FaProjectDiagram,
    desc: 'Unified multi-terabit edge Anycast defense protecting Web, Network subnets, and individual IP endpoints.',
  },
  {
    id: 'website',
    label: 'Website Protection',
    tag: 'LAYER 7 & WAF',
    icon: FaGlobe,
    desc: 'Reverse proxy via DNS routing that masks origin IPs and neutralizes HTTP floods, slowloris & botnets.',
  },
  {
    id: 'network',
    label: 'Network Protection',
    tag: 'LAYER 3 & 4 BGP',
    icon: FaNetworkWired,
    desc: 'BGP Anycast routing and multi-terabit packet scrubbing via GRE tunnels & Equinix Fabric Cross Connects.',
  },
  {
    id: 'individual-ip',
    label: 'Individual IP Protection',
    tag: 'NON-HTTP & DIRECT IP',
    icon: FaServer,
    desc: 'Dedicated single-server protection for gaming, VoIP, SIP, and non-HTTP infrastructure with direct routing.',
  },
];

const NODE_DETAILS = {
  'threat-actors': {
    title: 'Distributed Threat Sources & Botnets',
    tier: 'Public Internet / Threat Ingress',
    icon: FaBan,
    status: 'HOSTILE INGRESS DETECTED',
    statusColor: 'text-rose-400',
    protocols: ['SYN Floods', 'UDP Reflection', 'HTTP/2 Rapid Reset', 'DNS Amplification', 'NTP Floods'],
    specs: [
      { label: 'Observed Attack Vectors', val: 'L3, L4, L7 Distributed Blasts' },
      { label: 'Attack Vector Scale', val: 'Up to Multi-Terabit Volumetric Spikes' },
      { label: 'Origin Exposure', val: '0% - Origin IP Concealed' },
    ],
    mechanism: 'Malicious threat actors and infected botnets broadcast massive volumetric floods and sophisticated layer 7 request storms targeting public endpoints.',
    mitigation: 'Traffic is automatically intercepted at the nearest Anycast edge scrubbing center before reaching private application boundaries.',
  },
  'legit-users': {
    title: 'Legitimate Global Clients',
    tier: 'Authorized Traffic Ingress',
    icon: FaDesktop,
    status: 'AUTHORIZED TRAFFIC',
    statusColor: 'text-emerald-400',
    protocols: ['HTTPS (TLS 1.3)', 'HTTP/2 & HTTP/3', 'Clean TCP/UDP', 'Valid REST/gRPC'],
    specs: [
      { label: 'Average Global Latency', val: '< 50ms Worldwide' },
      { label: 'User Experience Impact', val: 'Zero CAPTCHAs / Zero Disruption' },
      { label: 'Availability SLA', val: '99.999% Service Continuity' },
    ],
    mechanism: 'Authorized customers, API clients, and application users access web services and mission-critical endpoints seamlessly.',
    mitigation: 'Fast Anycast routing directs clients to the geographically optimal scrubbing PoP, inspecting session fingerprints with sub-millisecond overhead.',
  },
  'anycast-edge': {
    title: 'Anycast Distributed Edge Network',
    tier: 'Global Border Infrastructure (13+ Tbps)',
    icon: FaRoute,
    status: 'OPTIMAL ROUTING ACTIVE',
    statusColor: 'text-cyan-400',
    protocols: ['BGP Anycast', 'Geo-DNS Anycast', 'ECMP Routing', 'Auto-Failover'],
    specs: [
      { label: 'Global Scrubbing Capacity', val: '13.0+ Tbps Mesh' },
      { label: 'Routing Mechanism', val: 'BGP Route Reflection & Geo-DNS' },
      { label: 'Anycast Scrubbing PoPs', val: '50+ Global Scrubbing Centers' },
    ],
    mechanism: 'Announces customer subnet IP ranges or proxies domain DNS globally via Anycast. Attack traffic is automatically dispersed across dozens of high-capacity scrubbing centers.',
    mitigation: 'Prevents volumetric concentration on any single point of presence by dividing multi-hundred-gigabit attacks into easily absorbable localized fractions.',
  },
  'scrubbing-engine': {
    title: 'Autonomous Behavioral Scrubbing Engine',
    tier: 'Multi-Layer Packet Inspection Core',
    icon: FaShieldAlt,
    status: 'SCRUBBING ACTIVE - ARMED',
    statusColor: 'text-cyan-300',
    protocols: ['DPI Deep Packet Inspection', 'SYN Proxying', 'Behavioral Anomaly AI', 'Dynamic Rate Limiting'],
    specs: [
      { label: 'Mitigation Time SLA', val: 'Guaranteed 3 Seconds or Less' },
      { label: 'Scrubbing Overhead', val: '< 0.2ms Inspection Latency' },
      { label: 'False Positive Ratio', val: '< 0.001% (Enterprise Calibrated)' },
    ],
    mechanism: 'Executes line-rate deep packet inspection. Hardware scrubbing engines perform SYN cookies verification, protocol anomaly drops, and AI-driven behavioral scoring.',
    mitigation: '100% of malicious packets are instantly dropped at the edge. Legitimate sessions are tagged, verified, and placed into clean conduit pipes.',
  },
  'cloud-waf': {
    title: 'Enterprise Cloud WAF & Bot Protection',
    tier: 'Layer 7 Application Security Shield',
    icon: FaLock,
    status: 'INSPECTION ACTIVE',
    statusColor: 'text-purple-400',
    protocols: ['OWASP Top 10', 'HTTP/2 Rapid Reset', 'Bad Bot Signature Scrubber', 'API Schema Validation'],
    specs: [
      { label: 'Origin Cloaking', val: 'True Origin IP 100% Masked via DNS' },
      { label: 'L7 Attack Mitigation', val: 'Sub-second Behavioral Blocking' },
      { label: 'Encrypted Acceleration', val: 'TLS 1.3 Edge Termination' },
    ],
    mechanism: 'Inspects all inbound HTTP/HTTPS requests. Filters out malicious payloads, scraper bots, layer 7 HTTP flood loops, and zero-day vulnerabilities.',
    mitigation: 'Blocks rogue streams, issues challenge-less fingerprint verification, and forwards only sanitized HTTP requests to the backend web application.',
  },
  'clean-conduit': {
    title: 'Secure Clean Traffic Conduit',
    tier: 'Encrypted Transport Backbone',
    icon: FaExchangeAlt,
    status: 'ENCRYPTED TUNNELS OPERATIONAL',
    statusColor: 'text-emerald-400',
    protocols: ['GRE Encapsulation', 'IPsec Tunnels', 'Equinix Fabric Cross Connect', 'Direct Connect'],
    specs: [
      { label: 'Conduit Latency', val: 'Zero Packet Loss / Sub-ms Transit' },
      { label: 'Bandwidth Surcharge', val: '$0 - Clean Traffic Only' },
      { label: 'Switchover Speed', val: 'Instant Autonomous Failover' },
    ],
    mechanism: 'Pure, verified traffic is funneled through dedicated encrypted GRE tunnels, reverse proxy TLS streams, or private cross-connects directly to customer data centers.',
    mitigation: 'Ensures origin servers receive only clean, legitimate traffic without consuming expensive host bandwidth on attack packets.',
  },
  'origin-cluster': {
    title: 'Protected Origin Infrastructure',
    tier: 'Enterprise Customer Origin / Subnet',
    icon: FaServer,
    status: 'PROTECTED - 100% HEALTHY',
    statusColor: 'text-cyan-400',
    protocols: ['App Servers', 'Database Clusters', 'Corporate Subnets', 'Dedicated Gaming/VoIP IPs'],
    specs: [
      { label: 'Host CPU / Memory Load', val: 'Normal Baseline (Zero Attack Burden)' },
      { label: 'Service Availability', val: '100% Uptime Guaranteed' },
      { label: 'Origin Ingress', val: '100% Verified Legitimate Traffic' },
    ],
    mechanism: 'Customer application workloads, APIs, enterprise subnets, and single-host IPs operate with uncompromised performance even during continuous multi-hour DDoS campaigns.',
    mitigation: 'Protected behind the shield, never exposed to raw internet traffic directly.',
  },
};

export default function EnterpriseArchitectureDiagram() {
  const [activeMode, setActiveMode] = useState('unified');
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  const selectedNode = selectedNodeId ? NODE_DETAILS[selectedNodeId] : null;

  return (
    <div className="glass-panel hud-corner rounded-2xl p-6 sm:p-8 border border-cyber-border shadow-cyber-card relative overflow-hidden">
      {/* HEADER WITH SLA BADGES */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-cyber-border">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-[11px] font-mono font-semibold text-cyber-cyan mb-3 shadow-neon-cyan">
            <FaProjectDiagram className="text-xs" /> ENTERPRISE MITIGATION PIPELINE
          </div>
          <h3 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
            Interactive Cloud Defense Architecture
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl font-sans leading-relaxed">
            Explore how the 13+ Tbps Anycast scrubbing fabric protects websites, entire autonomous subnets, and dedicated IPs against Layer 3, 4, and 7 DDoS attacks with a guaranteed 3-second SLA.
          </p>
        </div>

        {/* Real-time SLA Badges */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <div className="px-3.5 py-2 rounded-xl bg-cyber-bg/80 border border-cyber-border text-right shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Mitigation SLA</span>
            <span className="text-sm font-bold text-cyber-green">≤ 3.0 Seconds</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-cyber-bg/80 border border-cyber-border text-right shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Global Capacity</span>
            <span className="text-sm font-bold text-cyber-cyan">13.0+ Tbps</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-cyber-bg/80 border border-cyber-border text-right shadow-sm">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">Global Latency</span>
            <span className="text-sm font-bold text-cyber-cyan">&lt; 50ms Worldwide</span>
          </div>
        </div>
      </div>

      {/* ARCHITECTURE MODE SELECTOR TABS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6 font-mono text-xs">
        {ARCHITECTURE_MODES.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={`p-4 rounded-xl text-left transition-all relative border ${
                isActive
                  ? 'bg-cyber-surface/90 border-cyber-cyan text-slate-100 shadow-neon-cyan'
                  : 'bg-cyber-bg/60 border-cyber-border text-slate-400 hover:text-slate-200 hover:border-cyber-cyan/40 hover:bg-cyber-surface/60'
              }`}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-colors ${
                    isActive
                      ? 'bg-cyber-cyan text-slate-950 font-bold shadow-neon-cyan'
                      : 'bg-cyber-card text-cyber-cyan'
                  }`}
                >
                  <Icon />
                </div>
                <span
                  className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded tracking-wider ${
                    isActive
                      ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40'
                      : 'bg-cyber-card text-slate-400 border border-cyber-border/60'
                  }`}
                >
                  {mode.tag}
                </span>
              </div>
              <h4
                className={`text-sm font-cyber font-bold mb-1 transition-colors ${
                  isActive ? 'text-slate-100' : 'text-slate-300'
                }`}
              >
                {mode.label}
              </h4>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                {mode.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* ARCHITECTURAL CANVAS / INTERACTIVE PIPELINE */}
      <div className="relative rounded-2xl bg-cyber-bg/90 border border-cyber-border p-5 md:p-8 overflow-hidden shadow-inner">
        {/* Subtle grid and decorative background scanlines */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.08)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Live Active Mode Indicator Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-cyber-border mb-6 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-ping" />
            <span className="text-cyber-cyan font-bold uppercase tracking-wider">
              ACTIVE DEFENSE TOPOLOGY: {ARCHITECTURE_MODES.find((m) => m.id === activeMode)?.label}
            </span>
          </div>
          <div className="text-slate-400 flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-cyber-red font-medium">
              <span className="w-2 h-2 rounded-full bg-cyber-red inline-block animate-pulse" />
              Attack Stream (Filtered at Edge)
            </span>
            <span className="flex items-center gap-1.5 text-cyber-green font-medium">
              <span className="w-2 h-2 rounded-full bg-cyber-green inline-block" />
              Clean Conduit (Forwarded)
            </span>
          </div>
        </div>

        {/* VISUAL DIAGRAM PIPELINE */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 items-center relative z-10">
          {/* STEP 1: INGRESS SOURCES (3 COLS) */}
          <div className="md:col-span-3 space-y-4">
            {/* Hostile Ingress Node */}
            <motion.div
              onClick={() => setSelectedNodeId('threat-actors')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer p-4 rounded-xl bg-cyber-red/10 border border-cyber-red/30 hover:border-cyber-red transition-all relative group shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-cyber-red uppercase tracking-wider">
                  INGRESS // HOSTILE
                </span>
                <span className="w-2 h-2 rounded-full bg-cyber-red animate-ping" />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyber-red/20 border border-cyber-red/40 flex items-center justify-center text-cyber-red text-lg">
                  <FaBan />
                </div>
                <div>
                  <h5 className="font-cyber font-bold text-slate-100 text-xs sm:text-sm">
                    DDoS Botnets & Floods
                  </h5>
                  <span className="text-[10px] text-slate-400 font-mono block">
                    {activeMode === 'website'
                      ? 'HTTP/2 Rapid Reset & Bots'
                      : activeMode === 'network'
                      ? 'SYN / UDP 100+ Gbps Blast'
                      : activeMode === 'individual-ip'
                      ? 'Direct IP Protocol Floods'
                      : 'Volumetric & Protocol Blasts'}
                  </span>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-cyber-red/20 text-[10px] font-mono text-cyber-red flex items-center justify-between">
                <span>SEVERITY: CRITICAL</span>
                <span className="underline group-hover:text-slate-100 transition-colors">Inspect Node</span>
              </div>
            </motion.div>

            {/* Legitimate Traffic Node */}
            <motion.div
              onClick={() => setSelectedNodeId('legit-users')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer p-4 rounded-xl bg-cyber-green/10 border border-cyber-green/30 hover:border-cyber-green transition-all relative group shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-cyber-green uppercase tracking-wider">
                  INGRESS // AUTHORIZED
                </span>
                <span className="w-2 h-2 rounded-full bg-cyber-green" />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyber-green/20 border border-cyber-green/40 flex items-center justify-center text-cyber-green text-lg">
                  <FaDesktop />
                </div>
                <div>
                  <h5 className="font-cyber font-bold text-slate-100 text-xs sm:text-sm">
                    Legitimate Users & APIs
                  </h5>
                  <span className="text-[10px] text-slate-400 font-mono block">
                    {activeMode === 'website'
                      ? 'Clean HTTPS & API Requests'
                      : activeMode === 'network'
                      ? 'Corporate & Branch Packets'
                      : activeMode === 'individual-ip'
                      ? 'Gaming & Mission-Critical TCP/UDP'
                      : 'Standard Global Clients'}
                  </span>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-cyber-green/20 text-[10px] font-mono text-cyber-green flex items-center justify-between">
                <span>LATENCY: &lt; 50ms</span>
                <span className="underline group-hover:text-slate-100 transition-colors">Inspect Node</span>
              </div>
            </motion.div>
          </div>

          {/* CONNECTOR ARROWS 1 */}
          <div className="md:col-span-1 flex flex-col items-center justify-center py-2 text-center">
            <div className="space-y-6 w-full flex flex-col items-center">
              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-full h-1 bg-gradient-to-r from-cyber-red to-cyber-cyan rounded-full"
              />
              <span className="text-[10px] font-mono text-cyber-cyan font-bold bg-cyber-card px-2 py-0.5 rounded border border-cyber-border shadow-sm">
                ANYCAST
              </span>
              <motion.div
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                className="w-full h-1 bg-gradient-to-r from-cyber-cyan to-cyber-green rounded-full"
              />
            </div>
          </div>

          {/* STEP 2: GLOBAL SCRUBBING & EDGE PROXY LAYER (4 COLS) */}
          <div className="md:col-span-4 space-y-4">
            <motion.div
              onClick={() => setSelectedNodeId(activeMode === 'website' ? 'cloud-waf' : 'scrubbing-engine')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer p-5 rounded-2xl bg-cyber-surface/90 border border-cyber-cyan/50 hover:border-cyber-cyan transition-all relative overflow-hidden shadow-neon-cyan group"
            >
              <div className="absolute -right-8 -top-8 w-24 h-24 bg-cyber-cyan/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30">
                  {activeMode === 'website'
                    ? 'LAYER 7 CLOUD WAF PROXY'
                    : activeMode === 'network'
                    ? 'BGP ANYCAST 13+ TBPS SCRUBBER'
                    : activeMode === 'individual-ip'
                    ? 'DEDICATED IP PACKET SCRUBBER'
                    : '13+ TBPS GLOBAL SCRUBBING MESH'}
                </span>
                <span className="text-[10px] font-mono text-cyber-green font-bold">
                  SLA: ≤ 3 SECONDS
                </span>
              </div>

              <div className="flex items-start gap-3.5 mb-3">
                <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan text-2xl group-hover:scale-110 transition-transform shadow-neon-cyan">
                  {activeMode === 'website' ? <FaLock /> : <FaShieldAlt />}
                </div>
                <div>
                  <h5 className="font-cyber font-bold text-slate-100 text-sm sm:text-base">
                    {activeMode === 'website'
                      ? 'DNS Masking & Cloud WAF'
                      : activeMode === 'network'
                      ? 'BGP Routing & Terabit PoP'
                      : activeMode === 'individual-ip'
                      ? 'IP Range Remapping Engine'
                      : 'Autonomous Threat Scrubber'}
                  </h5>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-sans leading-relaxed">
                    {activeMode === 'website'
                      ? 'Origin IP masked via DNS. HTTP/S traffic proxied; malicious bot requests dropped instantly.'
                      : activeMode === 'network'
                      ? 'Flow telemetry detects volumetric bursts and triggers sub-second BGP scrubbing switchover.'
                      : activeMode === 'individual-ip'
                      ? 'All ingress/egress for single IP routed through scrubbing proxy. Absorbs multi-vector floods.'
                      : 'Hardware-accelerated packet inspection dropping 100% of malicious packets at the edge.'}
                  </p>
                </div>
              </div>

              {/* Edge Scrubbing Action Visualization */}
              <div className="mt-3 pt-3 border-t border-cyber-border grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="p-2 rounded bg-cyber-red/10 border border-cyber-red/30 text-cyber-red flex items-center gap-1.5">
                  <FaBan className="text-cyber-red" />
                  <span>Attacks Dropped at Edge</span>
                </div>
                <div className="p-2 rounded bg-cyber-green/10 border border-cyber-green/30 text-cyber-green flex items-center gap-1.5">
                  <FaCheckCircle className="text-cyber-green" />
                  <span>Clean Conduit Passed</span>
                </div>
              </div>
            </motion.div>

            {/* Anycast Route Details Node */}
            <motion.div
              onClick={() => setSelectedNodeId('anycast-edge')}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="cursor-pointer p-3.5 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyber-cyan/50 transition-all flex items-center justify-between text-xs font-mono text-slate-400 hover:text-slate-200"
            >
              <div className="flex items-center gap-2 text-cyber-cyan">
                <FaRoute className="text-cyber-cyan" />
                <span className="font-semibold">Anycast Edge Telemetry: 50+ Global PoPs</span>
              </div>
              <span className="text-[10px] underline text-cyber-cyan/80 hover:text-cyber-cyan">Deep Dive</span>
            </motion.div>
          </div>

          {/* CONNECTOR ARROWS 2 */}
          <div className="md:col-span-1 flex flex-col items-center justify-center py-2 text-center">
            <div className="space-y-3 w-full flex flex-col items-center">
              <span className="text-[9px] font-mono text-cyber-cyan font-bold bg-cyber-cyan/10 px-1.5 py-0.5 rounded border border-cyber-cyan/30">
                {activeMode === 'network' ? 'GRE/FABRIC' : 'SECURE TLS'}
              </span>
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-full h-1 bg-gradient-to-r from-cyber-cyan to-cyber-green rounded-full"
              />
              <span className="text-[9px] font-mono text-cyber-green font-semibold">CLEAN PIPE</span>
            </div>
          </div>

          {/* STEP 3: PROTECTED ORIGIN INFRASTRUCTURE (3 COLS) */}
          <div className="md:col-span-3 space-y-4">
            <motion.div
              onClick={() => setSelectedNodeId('origin-cluster')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer p-4 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyber-green/50 transition-all relative group shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold text-cyber-green uppercase tracking-wider">
                  ORIGIN // PROTECTED
                </span>
                <span className="text-[10px] font-mono text-cyber-green font-bold flex items-center gap-1">
                  <FaCheckCircle /> 100% ONLINE
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyber-green/10 border border-cyber-green/30 flex items-center justify-center text-cyber-green text-lg">
                  <FaServer />
                </div>
                <div>
                  <h5 className="font-cyber font-bold text-slate-100 text-xs sm:text-sm">
                    {activeMode === 'website'
                      ? 'Web Servers & REST APIs'
                      : activeMode === 'network'
                      ? 'Enterprise Subnet Infrastructure'
                      : activeMode === 'individual-ip'
                      ? 'Dedicated Host / Game Server'
                      : 'Origin Cloud Infrastructure'}
                  </h5>
                  <span className="text-[10px] text-cyber-green font-mono block">
                    Zero Malicious Packets
                  </span>
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-cyber-border text-[10px] font-mono text-slate-400 flex items-center justify-between">
                <span>HOST CPU LOAD: &lt; 5%</span>
                <span className="underline group-hover:text-slate-100 transition-colors">Inspect Node</span>
              </div>
            </motion.div>

            {/* Clean Conduit Node */}
            <motion.div
              onClick={() => setSelectedNodeId('clean-conduit')}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="cursor-pointer p-3.5 rounded-xl bg-cyber-card/80 border border-cyber-border hover:border-cyber-cyan/50 transition-all flex items-center justify-between text-xs font-mono text-slate-400 hover:text-slate-200"
            >
              <div className="flex items-center gap-2 text-cyber-cyan">
                <FaExchangeAlt />
                <span className="font-semibold">
                  {activeMode === 'network'
                    ? 'Tunnel: GRE & Equinix Fabric'
                    : activeMode === 'website'
                    ? 'Conduit: Encrypted Reverse Proxy'
                    : 'Direct Clean Egress Tunnel'}
                </span>
              </div>
              <span className="text-[10px] underline text-cyber-cyan/80 hover:text-cyber-cyan">Specs</span>
            </motion.div>
          </div>
        </div>

        {/* COMPARATIVE DEPLOYMENT METHODS FOOTER */}
        <div className="mt-8 pt-6 border-t border-cyber-border grid sm:grid-cols-3 gap-4 text-xs font-sans">
          <div className="p-4 rounded-xl bg-cyber-card/80 border border-cyber-border">
            <div className="text-cyber-cyan font-mono font-bold mb-1.5 flex items-center gap-2">
              <FaGlobe /> Website Defense Deployment
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Activated in minutes via a simple DNS CNAME update. No hardware or software installation required; masks origin IP globally.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-cyber-card/80 border border-cyber-border">
            <div className="text-cyber-cyan font-mono font-bold mb-1.5 flex items-center gap-2">
              <FaNetworkWired /> Network Subnet Deployment
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              BGP Anycast routing with GRE tunnels or direct Cross Connects (Equinix Fabric). Flow-based monitoring with instant switchover.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-cyber-card/80 border border-cyber-border">
            <div className="text-cyber-cyan font-mono font-bold mb-1.5 flex items-center gap-2">
              <FaServer /> Individual IP Deployment
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Safeguards non-HTTP assets, single servers, and regulated endpoints by tunneling all ingress/egress through dedicated scrubbing IPs.
            </p>
          </div>
        </div>
      </div>

      {/* NODE INSPECTION TELEMETRY MODAL */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNodeId(null)}
          >
            <motion.div
              className="rounded-2xl p-6 sm:p-8 max-w-xl w-full relative overflow-hidden bg-cyber-surface border border-cyber-cyan/40 shadow-2xl hud-corner"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-cyber-cyan" />

              <div className="flex justify-between items-start mb-5 pl-2 pb-4 border-b border-cyber-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan text-2xl shadow-neon-cyan">
                    <selectedNode.icon />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyber-cyan font-bold uppercase tracking-wider block">
                      {selectedNode.tier}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-cyber font-bold text-slate-100">
                      {selectedNode.title}
                    </h4>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedNodeId(null)}
                  className="text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-cyber-card"
                >
                  <FaTimes size={18} />
                </button>
              </div>

              <div className="space-y-4 pl-2 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-cyber-bg/80 border border-cyber-border flex items-center justify-between">
                  <span className="font-mono text-slate-400 uppercase text-xs">Operational Status</span>
                  <span className={`font-mono font-bold text-xs ${selectedNode.statusColor}`}>
                    {selectedNode.status}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
                    Functional Mechanism:
                  </span>
                  <p className="text-slate-300 leading-relaxed font-sans text-xs sm:text-sm">{selectedNode.mechanism}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30">
                  <span className="text-cyber-cyan text-xs font-cyber font-semibold block mb-1">
                    DEFENSE MITIGATION STRATEGY
                  </span>
                  <p className="text-slate-200 text-xs leading-relaxed font-sans font-medium">
                    {selectedNode.mitigation}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                    Key Performance Specifications:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedNode.specs.map((sp) => (
                      <div
                        key={sp.label}
                        className="p-2.5 rounded-lg bg-cyber-bg/80 border border-cyber-border text-[11px]"
                      >
                        <span className="text-slate-500 block font-mono text-[10px]">{sp.label}</span>
                        <span className="text-slate-200 font-mono font-bold text-xs">{sp.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1.5">
                    Protocols & Attack Vectors Inspected:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNode.protocols.map((proto) => (
                      <span
                        key={proto}
                        className="px-2.5 py-1 rounded bg-cyber-card border border-cyber-border text-cyber-cyan text-[11px] font-mono font-semibold"
                      >
                        {proto}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-cyber-border text-right pl-2">
                <button
                  onClick={() => setSelectedNodeId(null)}
                  className="btn-primary font-cyber text-xs px-5 py-2"
                >
                  Close Telemetry
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
