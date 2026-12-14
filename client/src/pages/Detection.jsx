import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaShieldAlt,
  FaExclamationTriangle,
  FaVolumeUp,
  FaVolumeMute,
  FaCrosshairs,
  FaMicrochip,
  FaCheckCircle,
  FaPlay,
  FaServer,
  FaTerminal,
} from 'react-icons/fa';
import { detectionAPI } from '../services/api';
import getSocket from '../services/socket';
import ThreatScore from '../components/ThreatScore';

const Detection = () => {
  const [analysis, setAnalysis] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const audioRef = useRef(null);

  const fetchAnalysis = async () => {
    try {
      const res = await detectionAPI.getStatus();
      setAnalysis(res.data);
    } catch {
      // ignore
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAnalysis();
    const interval = setInterval(fetchAnalysis, 5000);
    const socket = getSocket();

    socket.on('attack-detected', () => {
      fetchAnalysis();
      if (soundEnabled && audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
    });

    return () => {
      clearInterval(interval);
      socket.off('attack-detected');
    };
  }, [soundEnabled]);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await detectionAPI.analyze({ minutes: 5 });
      setAnalysis(res.data);
    } catch {
      // ignore
    }
    setLoading(false);
  };

  if (loading && !analysis) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3 font-mono">
          <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-xs tracking-wider">
            INITIALIZING ANOMALY RADAR...
          </p>
        </div>
      </div>
    );
  }

  const isAttack = analysis?.attackDetected;

  return (
    <div className="page-container space-y-8">
      <audio ref={audioRef} preload="auto">
        <source
          src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGWi77+efTRAMUKfj8LZjHAY4kdfyzHksBSR3x/DdkEAKFF606euoVRQKRp/g8r5sIQUrgc7y2Yk2CBlou+/nn00QDFCn4/C2YxwGOJHX8sx5LAUkd8fw3ZBAC"
          type="audio/wav"
        />
      </audio>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 pb-4 border-b border-slate-800 mb-8">
          <div>
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider block mb-1">
              NEURAL DPI ENGINE // ANOMALY CLASSIFICATION
            </span>
            <h1 className="text-2xl sm:text-3xl font-black font-cyber text-white">
              DDoS Detection & Anomaly Radar
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
              Continuous signature heuristics, volumetric anomaly scanning, and algorithmic mitigation triggers.
            </p>
          </div>

          <div className="flex items-center gap-2.5 font-mono text-xs">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-lg border transition-all ${
                soundEnabled
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                  : 'bg-[#0B101D] text-slate-400 hover:text-white border-slate-800'
              }`}
              title="Toggle audible alarm"
            >
              {soundEnabled ? <FaVolumeUp size={14} /> : <FaVolumeMute size={14} />}
            </button>
            <button
              onClick={handleAnalyze}
              className="btn-primary flex items-center gap-2 text-xs"
            >
              <FaPlay className="text-[9px]" /> Run Deep Analysis
            </button>
          </div>
        </div>

        {/* Hero Radar Status Banner */}
        <div
          className={`rounded-2xl p-6 sm:p-8 mb-8 border shadow-2xl ${
            isAttack
              ? 'border-rose-500/50 bg-rose-500/10 shadow-[0_0_30px_rgba(244,63,94,0.15)]'
              : 'border-cyan-500/20 glass-panel'
          }`}
        >
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    isAttack ? 'bg-rose-500 animate-ping' : 'bg-emerald-400 animate-pulse'
                  }`}
                />
                <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  REAL-TIME VERDICT
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-cyber text-white">
                {isAttack ? 'VOLUMETRIC THREAT ANOMALY DETECTED' : 'TRAFFIC PATTERNS HEALTHY & STABLE'}
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm font-mono leading-relaxed">
                {isAttack
                  ? 'Edge scrubbers actively dropping anomalous packet surges. Layer 3/4 SYN floods and application request spikes intercepted.'
                  : 'Continuous heuristic evaluation active. Packet distributions, TCP handshakes, and HTTP/2 stream rates conform to normal baseline profile.'}
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
                <span>
                  SAMPLING WINDOW: <strong className="text-white">LAST 5 MINUTES</strong>
                </span>
                <span>/</span>
                <span>
                  EVALUATION ENGINE: <strong className="text-cyan-400">DPI LINE-RATE</strong>
                </span>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center md:justify-end">
              <ThreatScore score={analysis?.threatScore ?? 0} size={140} />
            </div>
          </div>
        </div>

        {/* Tactical Anomaly Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 font-mono">
          <div className="p-4 rounded-xl glass-panel border border-slate-800 shadow-sm">
            <span className="text-[10px] text-slate-400 uppercase block mb-1">Total Ingress Sample</span>
            <span className="text-xl font-bold text-white">
              {analysis?.metrics?.requestCount?.toLocaleString() ?? 0} pkts
            </span>
          </div>
          <div className="p-4 rounded-xl glass-panel border border-slate-800 shadow-sm">
            <span className="text-[10px] text-slate-400 uppercase block mb-1">Unique Origin IPs</span>
            <span className="text-xl font-bold text-cyan-400">
              {analysis?.metrics?.uniqueIps ?? 0}
            </span>
          </div>
          <div className="p-4 rounded-xl glass-panel border border-slate-800 shadow-sm">
            <span className="text-[10px] text-slate-400 uppercase block mb-1">Identified Hostile IPs</span>
            <span className="text-xl font-bold text-rose-400">
              {analysis?.metrics?.attackIpCount ?? 0}
            </span>
          </div>
          <div className="p-4 rounded-xl glass-panel border border-slate-800 shadow-sm">
            <span className="text-[10px] text-slate-400 uppercase block mb-1">Normal Ingress Ratio</span>
            <span className="text-xl font-bold text-emerald-400">
              {analysis?.metrics?.normalTrafficRatio ?? '100%'}
            </span>
          </div>
        </div>

        {/* Heuristic Evaluation Rules Grid */}
        <div className="rounded-2xl p-5 sm:p-6 border border-cyan-500/20 glass-panel shadow-2xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800 font-mono">
            <div className="flex items-center gap-2">
              <FaMicrochip className="text-cyan-400" />
              <h3 className="font-cyber font-bold text-sm text-white uppercase tracking-wider">
                Heuristic Anomaly Rule Triggers
              </h3>
            </div>
            <span className="text-[10px] font-mono text-cyan-400 font-bold">
              {analysis?.rules?.length ?? 5} RULES ACTIVE
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
            {analysis?.rules?.map((r, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-colors ${
                  r.triggered
                    ? 'bg-rose-500/10 border-rose-500/40 text-slate-200'
                    : 'bg-[#0B101D] border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-xs">{r.rule}</span>
                  <span
                    className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                      r.triggered
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                        : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    {r.triggered ? 'TRIGGERED' : 'CLEAR'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                  {r.description || 'Threshold evaluation active on incoming stream.'}
                </p>
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                  <span>WEIGHT: {r.weight ?? '1.0'}</span>
                  <span className="text-cyan-400 font-bold">SCORE: +{r.score ?? 0}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Detection;
