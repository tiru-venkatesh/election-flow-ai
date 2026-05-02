/**
 * Simulator.jsx
 * Interactive election simulator.
 * - User sets number of voters via a range slider
 * - User names two parties
 * - On "Run Election", votes are randomly distributed between the two parties
 * - Results shown with animated percentage bars and winner announcement
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Sub-component: animated percentage bar ───────────── */
const PercentBar = ({ percent, color, delay = 0 }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(percent), 100 + delay);
    return () => clearTimeout(timer);
  }, [percent, delay]);

  return (
    <div className="w-full h-2.5 bg-slate-700/60 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ width: `${width}%`, backgroundColor: color }}
      />
    </div>
  );
};

/* ── Sub-component: single party result row ───────────── */
const PartyResult = ({ name, votes, percent, total, color, isWinner, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -16 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.35, ease: "easeOut" }}
    className={`
      p-4 rounded-xl border transition-colors
      ${isWinner
        ? "bg-brand-400/10 border-brand-300/30"
        : "bg-slate-900/40 border-slate-700/40"}
    `}
  >
    <div className="flex justify-between items-center mb-2">
      {/* Party name + winner crown */}
      <div className="flex items-center gap-2">
        <span
          className="w-3 h-3 rounded-sm flex-shrink-0"
          style={{ backgroundColor: color }}
        />
        <span className="font-display font-bold text-sm text-slate-200">{name}</span>
        {isWinner && (
          <motion.span
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: delay + 0.4, type: "spring", stiffness: 300 }}
            className="text-base leading-none"
            title="Winner"
          >
            🏆
          </motion.span>
        )}
      </div>
      {/* Percentage */}
      <span
        className="font-display font-bold text-lg"
        style={{ color }}
      >
        {percent}%
      </span>
    </div>

    {/* Animated bar */}
    <PercentBar percent={percent} color={color} delay={delay * 1000} />

    {/* Vote count */}
    <p className="text-xs text-slate-500 mt-2">
      {votes.toLocaleString()} votes out of {total.toLocaleString()}
    </p>
  </motion.div>
);

/* ── Main Simulator component ─────────────────────────── */
const Simulator = () => {
  const [voterCount, setVoterCount] = useState(10000);
  const [partyAName, setPartyAName] = useState("Green Alliance");
  const [partyBName, setPartyBName] = useState("Blue Wave");
  const [results, setResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const resultsRef = useRef(null);

  // Run the election simulation with a slight delay for drama
  const runElection = () => {
    setIsRunning(true);
    setResults(null);

    setTimeout(() => {
      // Random split between 30%–70% for Party A to keep it interesting
      const splitA = 0.30 + Math.random() * 0.40;
      const votesA = Math.round(voterCount * splitA);
      const votesB = voterCount - votesA;
      const pctA = Math.round((votesA / voterCount) * 100);
      const pctB = 100 - pctA;
      const margin = Math.abs(votesA - votesB);
      const winner = votesA >= votesB ? partyAName : partyBName;

      setResults({ votesA, votesB, pctA, pctB, margin, winner, total: voterCount });
      setIsRunning(false);

      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
    }, 800);
  };

  return (
    <div className="space-y-6">

      {/* ── Controls ───────────────────────────────────── */}
      <div className="grid md:grid-cols-2 gap-4">

        {/* Voter count input */}
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 space-y-4">
          <div>
            <label className="block text-xs font-display font-bold tracking-widest uppercase text-slate-500 mb-1">
              Total voters
            </label>
            <p className="font-display font-bold text-4xl text-white">
              {voterCount.toLocaleString()}
            </p>
          </div>
          <input
            type="range"
            min="100"
            max="1000000"
            step="100"
            value={voterCount}
            onChange={(e) => setVoterCount(Number(e.target.value))}
            className="w-full accent-brand-300 cursor-pointer"
            aria-label="Number of voters"
          />
          <div className="flex justify-between text-xs text-slate-600 font-body">
            <span>100</span>
            <span>1,000,000</span>
          </div>
        </div>

        {/* Party name inputs */}
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl p-5 space-y-3">
          <label className="block text-xs font-display font-bold tracking-widest uppercase text-slate-500">
            Party names
          </label>

          {/* Party A */}
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-sm bg-brand-300 flex-shrink-0" />
            <input
              type="text"
              value={partyAName}
              onChange={(e) => setPartyAName(e.target.value || "Party A")}
              maxLength={24}
              placeholder="Party A name"
              className="flex-1 bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-300/50 focus:border-brand-300/50 transition-all"
            />
          </div>

          {/* Party B */}
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-sm bg-blue-400 flex-shrink-0" />
            <input
              type="text"
              value={partyBName}
              onChange={(e) => setPartyBName(e.target.value || "Party B")}
              maxLength={24}
              placeholder="Party B name"
              className="flex-1 bg-slate-900/60 border border-slate-700/60 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 transition-all"
            />
          </div>

          {/* Run button */}
          <motion.button
            onClick={runElection}
            disabled={isRunning}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full mt-2 py-2.5 px-4 rounded-xl bg-brand-400 hover:bg-brand-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-display font-bold text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            {isRunning ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Counting votes...
              </span>
            ) : (
              "Run Election ↗"
            )}
          </motion.button>
        </div>
      </div>

      {/* ── Results ────────────────────────────────────── */}
      <div ref={resultsRef}>
        <AnimatePresence mode="wait">
          {results ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-3"
            >
              {/* Winner banner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-brand-400/15 border border-brand-300/30"
              >
                <span className="text-3xl leading-none">🎉</span>
                <div>
                  <p className="text-xs font-display font-bold tracking-widest uppercase text-brand-200 mb-0.5">
                    Election Result
                  </p>
                  <p className="font-display font-bold text-lg text-white">
                    {results.winner} wins!
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Margin: {results.margin.toLocaleString()} votes (
                    {Math.abs(results.pctA - results.pctB)}%)
                  </p>
                </div>
              </motion.div>

              {/* Party result bars */}
              <PartyResult
                name={partyAName}
                votes={results.votesA}
                percent={results.pctA}
                total={results.total}
                color="#97c459"
                isWinner={results.votesA >= results.votesB}
                delay={0.1}
              />
              <PartyResult
                name={partyBName}
                votes={results.votesB}
                percent={results.pctB}
                total={results.total}
                color="#60a5fa"
                isWinner={results.votesB > results.votesA}
                delay={0.2}
              />

              {/* Meta stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="grid grid-cols-3 gap-3 pt-1"
              >
                {[
                  { label: "Total Cast", value: results.total.toLocaleString() },
                  { label: "Margin", value: results.margin.toLocaleString() },
                  {
                    label: "Turnout",
                    value: `${Math.round(70 + Math.random() * 25)}%`,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-slate-800/50 border border-slate-700/40 rounded-xl p-3 text-center"
                  >
                    <p className="text-[10px] font-display font-bold tracking-widest uppercase text-slate-500">
                      {stat.label}
                    </p>
                    <p className="font-display font-bold text-lg text-slate-200 mt-1">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          ) : !isRunning ? (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-12 text-slate-600 text-sm gap-2"
            >
              <span className="text-3xl opacity-40">🗳️</span>
              <p>Set voter count, name your parties, then run the election</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Simulator;
