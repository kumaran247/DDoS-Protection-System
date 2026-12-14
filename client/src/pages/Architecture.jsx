import { motion } from 'framer-motion';
import {
  FaUsers,
  FaGlobe,
  FaCloud,
  FaBalanceScale,
  FaShieldAlt,
  FaFire,
  FaServer,
  FaDatabase,
  FaLock,
  FaCodeBranch,
} from 'react-icons/fa';
import ArchitectureFlow from '../components/ArchitectureFlow';
import EnterpriseArchitectureDiagram from '../components/EnterpriseArchitectureDiagram';

const cloudArchitecture = [
  {
    name: 'User Layer',
    icon: FaUsers,
    purpose: 'End users accessing applications through browsers, mobile apps, and APIs.',
    securityRole: 'Source of both legitimate traffic and potential attack vectors.',
    advantages: ['Global reach', 'Multiple client profiles', 'Diverse access patterns'],
  },
  {
    name: 'Internet Transit Layer',
    icon: FaGlobe,
    purpose: 'Public network infrastructure connecting worldwide clients to edge scrubbers.',
    securityRole: 'Primary pathway for DDoS volumetric reflection and flood injection.',
    advantages: ['Anycast BGP routing', 'Autonomous dispersion', 'Multi-tier uplinks'],
  },
  {
    name: 'Anycast Edge Scrubber',
    icon: FaCloud,
    purpose: 'Global Anycast scrubbing nodes absorb volumetric attacks at border PoPs.',
    securityRole: 'Absorbs multi-terabit floods before packets reach origin networks.',
    advantages: ['Edge drop line-rate', 'SYN cookie proxying', '< 0.2ms latency overhead'],
  },
  {
    name: 'Load Balancer Cluster',
    icon: FaBalanceScale,
    purpose: 'Distributes traffic evenly across compute instances for maximum resiliency.',
    securityRole: 'Prevents localized node saturation and triggers auto-scaling policies.',
    advantages: ['Active health checks', 'Dynamic traffic shifting', 'Zero single-point failure'],
  },
  {
    name: 'Web Application Firewall (WAF)',
    icon: FaShieldAlt,
    purpose: 'Inspects HTTP/HTTPS payloads, filters SQLi, and mitigates HTTP/2 exploits.',
    securityRole: 'Full Layer 7 application barrier with real-time heuristic rule matching.',
    advantages: ['OWASP Top 10 mitigation', 'Custom regex rules', 'Challenge-less bot detection'],
  },
  {
    name: 'DDoS Heuristic Mitigation Core',
    icon: FaFire,
    purpose: 'Dedicated machine learning and behavioral anomaly scoring pipeline.',
    securityRole: 'Core intelligence distinguishing organic surges from botnet floods.',
    advantages: ['Sub-second vector isolation', 'Adaptive rate limits', 'Autonomous IP shunning'],
  },
  {
    name: 'Cloud Compute Pods',
    icon: FaServer,
    purpose: 'Isolated containerized compute instances executing application logic.',
    securityRole: 'Protected destination layer accessible only via clean conduits.',
    advantages: ['Elastic auto-scaling', 'Strict ingress firewalling', 'Fast recovery'],
  },
  {
    name: 'Encrypted Database Core',
    icon: FaDatabase,
    purpose: 'Encrypted persistence layer for transaction and system data.',
    securityRole: 'Zero public exposure; queries validated through application tier.',
    advantages: ['TLS 1.3 encrypted transit', 'Encrypted at rest', 'Continuous audit logs'],
  },
];

const Architecture = () => {
  return (
    <div className="page-container space-y-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-cyber-border mb-8">
          <div>
            <span className="text-xs font-mono text-cyber-cyan font-bold uppercase tracking-wider block mb-1">
              SYSTEM TOPOLOGY & DEFENSE-IN-DEPTH BLUEPRINT
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
              Cloud Security Architecture
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Interactive multi-stage defense pipeline protecting mission-critical cloud compute infrastructure.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono px-3.5 py-1.5 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan shadow-neon-cyan">
            <FaCodeBranch className="text-cyber-cyan" />
            <span className="text-slate-400">TOPOLOGY:</span>
            <span className="font-bold">8 DEFENSE TIERS</span>
          </div>
        </div>

        {/* Global Interactive Topology Diagram */}
        <div className="mb-12">
          <EnterpriseArchitectureDiagram />
        </div>

        {/* Deep Dive Interactive Flow Conduit */}
        <div className="mb-12">
          <ArchitectureFlow
            components={cloudArchitecture}
            title="Autonomous Multi-Tier Defense Conduit"
          />
        </div>

        {/* Deep Dive Security Principles */}
        <div className="grid md:grid-cols-3 gap-6 font-mono text-xs">
          {[
            {
              title: 'Defense in Depth',
              badge: 'RESILIENCE',
              text: 'Multiple security layers ensure that if one layer is saturated by novel vectors, downstream scrubbers and rate limiters continue neutralizing threats without disruption.',
            },
            {
              title: 'Edge Traffic Scrubbing',
              badge: 'SUB-3S SLA',
              text: 'Volumetric blasts are absorbed and dropped across 50+ Anycast scrubbing centers before malicious packets can traverse into origin server clusters.',
            },
            {
              title: 'Zero Origin Exposure',
              badge: 'MASKED ORIGIN',
              text: 'Origin server IPs remain completely concealed behind Anycast reverse proxies and encrypted GRE/IPsec clean conduits.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="glass-panel rounded-2xl p-6 border border-cyber-border shadow-cyber-card flex flex-col justify-between hover:border-cyber-cyan/50 hover:shadow-neon-cyan transition-all"
            >
              <div>
                <span className="text-[10px] text-cyber-cyan font-bold tracking-widest block mb-2 px-2.5 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 w-fit">
                  {item.badge}
                </span>
                <h3 className="text-base font-bold font-cyber text-slate-100 mb-2">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">{item.text}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-cyber-border text-[10px] text-cyber-green font-bold flex items-center gap-1.5">
                <FaLock className="text-[9px]" /> ZERO TRUST VERIFIED
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Architecture;
