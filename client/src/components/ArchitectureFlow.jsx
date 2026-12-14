import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaCheck, FaChevronRight } from 'react-icons/fa';

const ArchitectureFlow = ({ components, title = 'Architecture Flow' }) => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="glass-panel hud-corner rounded-2xl p-6 sm:p-8 border border-cyber-border shadow-cyber-card relative overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-[10px] font-mono text-cyber-cyan font-bold uppercase tracking-widest block mb-1">
          INSPECTION & SCRUBBING CONDUIT
        </span>
        <h3 className="text-xl sm:text-3xl font-black font-cyber text-slate-100 tracking-wide">
          {title}
        </h3>
        <p className="text-slate-400 text-xs sm:text-sm mt-1.5 font-mono">
          Click any security layer node to inspect internal packet filtering mechanisms and policies.
        </p>
      </div>

      <div className="flex flex-col items-center gap-3">
        {components.map((comp, index) => (
          <div key={comp.name} className="flex flex-col items-center w-full max-w-xl">
            <motion.button
              onClick={() => setSelected(comp)}
              className="w-full rounded-xl p-4 sm:p-4 text-left cursor-pointer transition-all duration-200 relative group overflow-hidden border border-cyber-border/80 bg-cyber-bg/70 hover:border-cyber-cyan/60 hover:bg-cyber-surface/90 hover:shadow-neon-cyan"
              whileHover={{ translateY: -2 }}
              whileTap={{ scale: 0.99 }}
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyber-cyan group-hover:w-1.5 group-hover:shadow-[0_0_12px_#00F0FF] transition-all" />

              <div className="flex items-center justify-between gap-4 pl-3">
                <div className="flex items-center gap-4">
                  {/* Layer index pill */}
                  <span className="text-xs font-mono font-bold text-slate-500 w-6">
                    0{index + 1}
                  </span>

                  <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan text-lg group-hover:scale-110 group-hover:bg-cyber-cyan/20 transition-all shadow-neon-cyan">
                    <comp.icon />
                  </div>
                  <div>
                    <span className="font-cyber font-bold text-slate-100 text-sm sm:text-base block group-hover:text-cyber-cyan transition-colors">
                      {comp.name}
                    </span>
                    <span className="text-slate-400 text-xs line-clamp-1 font-sans">
                      {comp.purpose}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-cyber-cyan text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="hidden sm:inline font-semibold">INSPECT</span>
                  <FaChevronRight className="text-[10px]" />
                </div>
              </div>
            </motion.button>

            {/* Conduit arrow */}
            {index < components.length - 1 && (
              <div className="flex flex-col items-center py-1.5 relative font-mono text-cyber-cyan/50 text-xs">
                <div className="w-px h-5 bg-gradient-to-b from-cyber-border to-cyber-cyan/40" />
                <span className="-mt-1 text-cyber-cyan text-[10px]">↓</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Layer Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="rounded-2xl p-6 sm:p-8 max-w-lg w-full relative overflow-hidden bg-cyber-surface border border-cyber-cyan/40 shadow-2xl hud-corner"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-5 pb-4 border-b border-cyber-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center text-cyber-cyan text-xl shadow-neon-cyan">
                    <selected.icon />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyber-cyan font-bold uppercase tracking-wider block">
                      DEFENSE LAYER SPECIFICATION
                    </span>
                    <h4 className="text-xl font-cyber font-bold text-slate-100">
                      {selected.name}
                    </h4>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-cyber-card transition-colors"
                >
                  <FaTimes size={16} />
                </button>
              </div>

              <div className="space-y-4 text-xs font-mono text-slate-300">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
                    Functional Purpose
                  </span>
                  <p className="text-slate-200 leading-relaxed font-sans text-sm">
                    {selected.purpose}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
                    Security & Mitigation Role
                  </span>
                  <p className="text-cyber-green leading-relaxed font-semibold">
                    {selected.securityRole}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-2">
                    Key Defensive Capabilities
                  </span>
                  <div className="space-y-1.5">
                    {selected.advantages.map((adv, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <FaCheck className="text-cyber-cyan text-[10px]" />
                        <span className="text-slate-200">{adv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-cyber-border flex justify-end">
                <button
                  onClick={() => setSelected(null)}
                  className="btn-primary text-xs"
                >
                  Close Specification
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArchitectureFlow;
