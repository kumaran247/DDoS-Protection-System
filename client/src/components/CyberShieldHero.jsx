import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaShieldAlt,
  FaServer,
  FaDesktop,
  FaRobot,
  FaSkullCrossbones,
  FaCheckCircle,
  FaBan,
  FaBolt,
  FaCogs,
  FaExclamationTriangle,
} from 'react-icons/fa';

const CyberShieldHero = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [mode, setMode] = useState('attack'); // 'attack' or 'baseline'
  const [mitigatedCount, setMitigatedCount] = useState(184290);
  const [scrubRate, setScrubRate] = useState('14.2 Gbps');
  const [threatVerdict, setThreatVerdict] = useState('AUTONOMOUS INTERCEPTION ACTIVE');

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const handleResize = () => {
      if (!container) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Layout Nodes Coordinates relative to width & height
    const getLayout = () => {
      const isMobile = width < 500;
      return {
        // Top Ingress Nodes
        users: { x: width * 0.2, y: 44, label: 'Legit Users', color: '#10B981' },
        bots: { x: width * 0.5, y: 44, label: 'Bot Swarms', color: '#F59E0B' },
        attackers: { x: width * 0.8, y: 44, label: 'Attackers', color: '#EF4444' },
        
        // Mid-Level Inspection / Shield
        analyzer: { x: width * 0.5, y: height * 0.38 },
        shield: { x: width * 0.5, y: height * 0.52, radius: isMobile ? 38 : 46 },
        
        // Bottom Destinations
        cloudApp: { x: width * 0.25, y: height - 48, label: 'Protected Cloud App' },
        blackhole: { x: width * 0.75, y: height - 48, label: 'Blocked at Edge' },
      };
    };

    let layout = getLayout();
    let particles = [];
    let sparks = [];
    let lastSpawn = Date.now();
    let shieldPulse = 0;

    class Packet {
      constructor(sourceType) {
        this.type = sourceType; // 'legit', 'bot', 'attack'
        this.t = 0; // Progress 0 -> 1

        if (sourceType === 'legit') {
          this.color = '#10B981';
          this.speed = 0.007 + Math.random() * 0.003;
          this.startX = layout.users.x + (Math.random() - 0.5) * 20;
          this.startY = layout.users.y + 12;
        } else if (sourceType === 'bot') {
          this.color = '#F59E0B';
          this.speed = 0.008 + Math.random() * 0.004;
          this.startX = layout.bots.x + (Math.random() - 0.5) * 20;
          this.startY = layout.bots.y + 12;
        } else {
          this.color = '#EF4444';
          this.speed = 0.009 + Math.random() * 0.005;
          this.startX = layout.attackers.x + (Math.random() - 0.5) * 20;
          this.startY = layout.attackers.y + 12;
        }

        this.x = this.startX;
        this.y = this.startY;
        this.size = sourceType === 'attack' ? 2.6 : 2.2;
      }

      update() {
        this.t += this.speed;

        if (this.t < 0.45) {
          // Phase 1: From Ingress Source down into Traffic Analyzer / Shield
          const normT = this.t / 0.45;
          let sourceX = layout.users.x;
          if (this.type === 'bot') sourceX = layout.bots.x;
          if (this.type === 'attack') sourceX = layout.attackers.x;

          this.x = sourceX + (layout.analyzer.x - sourceX) * normT;
          this.y = layout.users.y + 16 + (layout.analyzer.y - (layout.users.y + 16)) * normT;
        } else if (this.t < 0.55) {
          // Phase 2: Traversing the DDoS Shield Inspection Barrier
          const normT = (this.t - 0.45) / 0.1;
          this.x = layout.analyzer.x + (layout.shield.x - layout.analyzer.x) * normT;
          this.y = layout.analyzer.y + (layout.shield.y - layout.analyzer.y) * normT;

          // Impact trigger on entering shield
          if (Math.random() > 0.85 && this.type !== 'legit') {
            sparks.push(new Spark(this.x, this.y, this.type === 'attack' ? '#f43f5e' : '#f59e0b'));
          }
        } else {
          // Phase 3: Post-Inspection Split
          const normT = (this.t - 0.55) / 0.45;

          if (this.type === 'legit') {
            // Legit traffic routes smoothly into Cloud App destination
            this.x = layout.shield.x + (layout.cloudApp.x - layout.shield.x) * normT;
            this.y = layout.shield.y + (layout.cloudApp.y - 18 - layout.shield.y) * normT;
          } else {
            // Malicious and bots are scrubbed and diverted into Edge Drop / Blackhole
            this.x = layout.shield.x + (layout.blackhole.x - layout.shield.x) * normT;
            this.y = layout.shield.y + (layout.blackhole.y - 18 - layout.shield.y) * normT;
            if (this.t > 0.95) setMitigatedCount((prev) => prev + 1);
          }
        }

        return this.t < 1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    class Spark {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = (Math.random() - 0.5) * 4;
        this.alpha = 1;
        this.color = color;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.04;
        return this.alpha > 0;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 2, 2);
        ctx.restore();
      }
    }

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      shieldPulse += 0.05;

      // Draw faint grid topology guidelines
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;

      // Ingress lines down to Analyzer
      [layout.users, layout.bots, layout.attackers].forEach((src) => {
        ctx.beginPath();
        ctx.moveTo(src.x, src.y + 14);
        ctx.lineTo(layout.analyzer.x, layout.analyzer.y);
        ctx.strokeStyle = 'rgba(42, 36, 33, 0.08)';
        ctx.stroke();
      });

      // Egress lines: Shield to Cloud App (Clean Pipe)
      ctx.beginPath();
      ctx.moveTo(layout.shield.x, layout.shield.y);
      ctx.lineTo(layout.cloudApp.x, layout.cloudApp.y - 16);
      ctx.strokeStyle = 'rgba(230, 59, 46, 0.35)';
      ctx.stroke();

      // Egress lines: Shield to Drop Sink (Blocked)
      ctx.beginPath();
      ctx.moveTo(layout.shield.x, layout.shield.y);
      ctx.lineTo(layout.blackhole.x, layout.blackhole.y - 16);
      ctx.strokeStyle = 'rgba(186, 83, 43, 0.35)';
      ctx.stroke();

      ctx.setLineDash([]);

      // Central Shield Barrier Ring
      const pulseSize = Math.sin(shieldPulse) * 3;
      ctx.beginPath();
      ctx.arc(layout.shield.x, layout.shield.y, layout.shield.radius + pulseSize, 0, Math.PI * 2);
      ctx.strokeStyle = mode === 'attack' ? 'rgba(230, 59, 46, 0.7)' : 'rgba(230, 59, 46, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner Rotating Ticks
      ctx.save();
      ctx.translate(layout.shield.x, layout.shield.y);
      ctx.rotate(shieldPulse * 0.4);
      ctx.beginPath();
      ctx.arc(0, 0, layout.shield.radius - 8, 0, Math.PI * 2);
      ctx.setLineDash([6, 12]);
      ctx.strokeStyle = 'rgba(230, 59, 46, 0.3)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Spawn traffic packets
      const now = Date.now();
      const interval = mode === 'attack' ? 70 : 220;
      if (now - lastSpawn > interval && particles.length < 65) {
        lastSpawn = now;

        // Always spawn clean user traffic
        particles.push(new Packet('legit'));

        if (mode === 'attack') {
          // Burst of attack packets and bots
          particles.push(new Packet('attack'));
          particles.push(new Packet('attack'));
          if (Math.random() > 0.5) particles.push(new Packet('bot'));
        } else {
          // Small intermittent bot
          if (Math.random() > 0.7) particles.push(new Packet('bot'));
        }
      }

      // Update & Draw Packets
      particles = particles.filter((pkt) => {
        const alive = pkt.update();
        if (alive) pkt.draw();
        return alive;
      });

      // Update & Draw Sparks
      sparks = sparks.filter((spk) => {
        const alive = spk.update();
        if (alive) spk.draw();
        return alive;
      });

      animationId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[520px] sm:h-[560px] rounded-2xl bg-[#0B101D]/90 border border-cyan-500/20 p-4 sm:p-6 overflow-hidden select-none shadow-[0_20px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl"
    >
      {/* Canvas Layer for Network Packets */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* Top Telemetry Header */}
      <div className="relative z-20 flex items-center justify-between pb-3 border-b border-slate-800 text-[11px] font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-white font-semibold uppercase tracking-wider">
            TRAFFIC ANALYSIS & DEFENSE PIPELINE
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">MODE:</span>
          <span className={`font-bold ${mode === 'attack' ? 'text-rose-400' : 'text-emerald-400'}`}>
            {mode === 'attack' ? 'HIGH VOLUMETRIC ATTACK' : 'BASELINE FLOW'}
          </span>
        </div>
      </div>

      {/* DOM Node Badges for Visual Hierarchy */}
      {/* 1. TOP: Ingress Sources */}
      <div className="relative z-20 pt-2 grid grid-cols-3 gap-2 text-center">
        {/* Legit Users */}
        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <FaDesktop className="text-[11px]" />
            <span>Legit Users</span>
          </div>
          <span className="text-[9px] font-mono text-emerald-300/80">HTTPS / CLEAN</span>
        </div>

        {/* Bots */}
        <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <FaRobot className="text-[11px]" />
            <span>Bot Swarms</span>
          </div>
          <span className="text-[9px] font-mono text-amber-300/80">SCRAPERS / HTTP/2</span>
        </div>

        {/* Attackers */}
        <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex flex-col items-center">
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <FaSkullCrossbones className="text-[11px]" />
            <span>Attackers</span>
          </div>
          <span className="text-[9px] font-mono text-rose-300/80">SYN / UDP / FLOOD</span>
        </div>
      </div>

      {/* 2. CENTER: The DDoS Shield Core Badge */}
      <div className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0F172A] border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.4)]">
          <FaShieldAlt className="text-2xl sm:text-3xl" />
        </div>
        <div className="mt-2 text-center bg-[#0F172A]/90 px-3 py-1 rounded-lg border border-cyan-500/30 shadow-md">
          <div className="text-[11px] font-cyber font-bold text-white tracking-wider">
            DDoS SHIELD
          </div>
          <div className="text-[9px] font-mono text-cyan-400 font-bold">
            DPI & HEURISTIC ENGINE
          </div>
        </div>
      </div>

      {/* 3. BOTTOM: Bifurcated Destinations */}
      <div className="absolute bottom-16 inset-x-4 sm:inset-x-6 z-20 grid grid-cols-2 gap-4 sm:gap-8">
        {/* Left: Protected Cloud App */}
        <div className="p-3 sm:p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-left">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs sm:text-sm">
              <FaServer className="text-emerald-400" />
              <span>CLOUD APPLICATION</span>
            </div>
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              100% PROTECTED
            </span>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-300 font-mono">
            Legitimate requests delivered cleanly with zero latency degradation.
          </p>
          <div className="mt-2 text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
            <FaCheckCircle className="text-[9px]" /> 99.999% Service Continuity
          </div>
        </div>

        {/* Right: Dropped / Blocked At Edge */}
        <div className="p-3 sm:p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-left">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs sm:text-sm">
              <FaBan className="text-rose-400" />
              <span>MALICIOUS DROPPED</span>
            </div>
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[9px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
              0% LEAKAGE
            </span>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-300 font-mono">
            Floods absorbed at Anycast PoPs before reaching origin infrastructure.
          </p>
          <div className="mt-2 text-[10px] font-mono text-rose-400 font-bold flex items-center gap-1">
            <FaBan className="text-[9px]" /> {mitigatedCount.toLocaleString()} Packets Scrubbed
          </div>
        </div>
      </div>

      {/* Bottom Interactive Trigger Bar */}
      <div className="absolute bottom-3 inset-x-4 sm:inset-x-6 z-20 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-slate-400">TEST VECTOR:</span>
          <button
            onClick={() => setMode('baseline')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
              mode === 'baseline'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Baseline Flow
          </button>
          <button
            onClick={() => setMode('attack')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1 ${
              mode === 'attack'
                ? 'bg-rose-500/15 text-rose-300 border border-rose-500/40 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FaBolt className="text-[9px]" /> Volumetric Surge
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-slate-400 text-[11px]">
          <span>INSPECTION: <strong className="text-emerald-400">&lt; 0.2ms</strong></span>
          <span>SLA: <strong className="text-cyan-400">≤ 3.0s</strong></span>
        </div>
      </div>
    </div>
  );
};

export default CyberShieldHero;
