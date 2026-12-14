import { motion } from 'framer-motion';
import { FaCloud, FaServer, FaShieldAlt } from 'react-icons/fa';

const CloudAnimation = ({ className = '' }) => {
  const nodes = [
    { top: '15%', left: '8%', icon: FaCloud, label: 'US-EAST-EDGE', delay: 0 },
    { top: '25%', left: '82%', icon: FaCloud, label: 'EU-WEST-SCRUBBER', delay: 1 },
    { top: '65%', left: '12%', icon: FaServer, label: 'CORE-CLUSTER-01', delay: 2 },
    { top: '70%', left: '85%', icon: FaShieldAlt, label: 'WAF-GATEWAY-APAC', delay: 1.5 },
  ];

  return (
    <div className={`relative overflow-hidden pointer-events-none ${className}`}>
      {/* Ambient gradient glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      {nodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-cyan-500/20 bg-cyber-dark/40 backdrop-blur-sm"
          style={{ top: node.top, left: node.left }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.35, 0.7, 0.35],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: node.delay,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <node.icon className="text-cyan-400 text-xs" />
          <span className="text-[10px] font-mono text-gray-400 tracking-wider">
            {node.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default CloudAnimation;
