/**
 * StepDetails.jsx
 * Expanded detail panel that appears below the StepCard grid when a step is selected.
 * Displays: explanation, 3 key how-it-works bullets, and a real-world example.
 *
 * Props:
 *   step — the currently selected step object from stepsData.js (or null)
 */

import { motion, AnimatePresence } from "framer-motion";

const StepDetails = ({ step }) => {
  return (
    <AnimatePresence mode="wait">
      {step && (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-6 rounded-2xl border border-slate-700/60 bg-slate-800/50 backdrop-blur-sm overflow-hidden"
        >
          {/* ── Header ─────────────────────────────────── */}
          <div className={`p-6 bg-gradient-to-br ${step.color} border-b border-slate-700/50`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl leading-none">{step.icon}</span>
              <div>
                <span
                  className={`text-xs font-display font-bold tracking-widest uppercase ${step.accentColor}`}
                >
                  {step.tag}
                </span>
                <h2 className="font-display font-bold text-xl text-white mt-0.5">
                  {step.name}
                </h2>
              </div>
            </div>

            {/* Plain-language explanation */}
            <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
              {step.explanation}
            </p>
          </div>

          {/* ── Body: bullets + example ─────────────────── */}
          <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">

            {/* How it works — 3 bullet steps */}
            <div className="p-6">
              <h3 className="text-xs font-display font-bold tracking-widest uppercase text-slate-500 mb-4">
                How it works
              </h3>
              <ol className="space-y-4">
                {step.bullets.map((bullet, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.3 }}
                    className="flex items-start gap-3"
                  >
                    {/* Step number circle */}
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-400/30 border border-brand-300/40 flex items-center justify-center text-[11px] font-display font-bold text-brand-200 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-slate-300 leading-relaxed">{bullet}</span>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Real-world example */}
            <div className="p-6">
              <h3 className="text-xs font-display font-bold tracking-widest uppercase text-slate-500 mb-4">
                Real-world example
              </h3>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="rounded-xl bg-slate-900/60 border border-slate-700/40 p-4"
              >
                {/* Example badge */}
                <span className="inline-block text-[10px] font-display font-bold tracking-widest uppercase text-brand-200 bg-brand-400/20 px-2 py-0.5 rounded-full mb-3">
                  Example
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">{step.example}</p>
              </motion.div>

              {/* Fun motivational tag */}
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <span className="text-brand-300">✓</span>
                <span>Every vote shapes history — including yours</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StepDetails;
