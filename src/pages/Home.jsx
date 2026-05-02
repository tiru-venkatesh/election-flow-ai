/**
 * Home.jsx
 * The main page of ElectionFlow AI.
 * Orchestrates:
 *   1. Hero section with tagline and live badge
 *   2. Tab navigation (Steps | Simulator | AI Chat)
 *   3. Steps section — StepCard grid + StepDetails panel
 *   4. Simulator section — Simulator component
 *   5. AI Chat section — ChatBox component
 *   6. Footer
 */

import { useState } from "react";
import { motion } from "framer-motion";
import StepCard from "../components/StepCard";
import StepDetails from "../components/StepDetails";
import Simulator from "../components/Simulator";
import ChatBox from "../components/ChatBox";
import { STEPS } from "../data/stepsData";

/* ── Tab definition ────────────────────────────────────── */
const TABS = [
  { id: "steps",    label: "📋 Election Steps" },
  { id: "simulate", label: "🗳️ Simulator" },
  { id: "chat",     label: "🤖 AI Tutor" },
];

/* ── Section wrapper with consistent spacing ───────────── */
const Section = ({ title, subtitle, children }) => (
  <div className="space-y-4">
    {(title || subtitle) && (
      <div>
        {title && (
          <h2 className="font-display font-bold text-xl text-white">{title}</h2>
        )}
        {subtitle && (
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
    )}
    {children}
  </div>
);

/* ── Main Home page ────────────────────────────────────── */
const Home = () => {
  const [activeTab, setActiveTab] = useState("steps");
  const [activeStepId, setActiveStepId] = useState(null);

  const activeStep = STEPS.find((s) => s.id === activeStepId) ?? null;

  const handleStepClick = (id) => {
    // Toggle: clicking the same card again collapses the detail panel
    setActiveStepId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-slate-950 font-body">

      {/* ── Hero ──────────────────────────────────────── */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          {/* Brand */}
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
              Election<span className="text-brand-200">Flow</span>{" "}
              <span className="text-brand-300">AI</span>
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block mt-0.5">
              Understand democracy, one step at a time
            </p>
          </div>

          {/* Live badge */}
          <div className="flex items-center gap-2 bg-slate-800 border border-slate-700/60 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-brand-300 rounded-full animate-pulse-dot" />
            <span className="text-xs font-display font-bold text-slate-400 tracking-widest uppercase">
              Live
            </span>
          </div>
        </div>
      </header>

      {/* ── Hero banner ─────────────────────────────── */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-brand-600/10 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span className="inline-block text-xs font-display font-bold tracking-widest uppercase text-brand-300 bg-brand-400/10 border border-brand-300/20 px-3 py-1 rounded-full mb-4">
              Hackathon Project · ElectionFlow AI
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight max-w-xl">
              Democracy explained{" "}
              <span className="text-brand-200">simply</span>,{" "}
              <span className="text-brand-300">visually</span>,{" "}
              <span className="text-slate-400">for everyone.</span>
            </h2>
            <p className="mt-4 text-slate-400 text-base max-w-lg leading-relaxed">
              Explore how elections work, simulate your own vote count, and ask our
              AI tutor anything — built for curious minds of all ages.
            </p>

            {/* Stat pills */}
            <div className="flex flex-wrap gap-3 mt-6">
              {[
                { emoji: "🌍", label: "195 countries hold elections" },
                { emoji: "🗳️", label: "640M+ voted in India 2024" },
                { emoji: "⚡", label: "Every vote shapes history" },
              ].map((stat) => (
                <span
                  key={stat.label}
                  className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/60 border border-slate-700/40 px-3 py-1.5 rounded-full"
                >
                  <span>{stat.emoji}</span>
                  {stat.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main content ─────────────────────────────── */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* Tab navigation */}
        <div className="flex gap-1 p-1 bg-slate-800/60 border border-slate-700/40 rounded-xl w-fit">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2 rounded-lg text-sm font-display font-bold transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-brand-300/50
                ${activeTab === tab.id
                  ? "bg-brand-400 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"}
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Tab: Election Steps ────────────────────── */}
        {activeTab === "steps" && (
          <motion.div
            key="steps"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Section
              title="The 4 Stages of an Election"
              subtitle="Click any card to learn what happens at each stage — with real-world examples."
            >
              {/* Step cards grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STEPS.map((step, index) => (
                  <StepCard
                    key={step.id}
                    step={step}
                    isActive={activeStepId === step.id}
                    onClick={() => handleStepClick(step.id)}
                    index={index}
                  />
                ))}
              </div>

              {/* Detail panel — appears below when a step is selected */}
              <StepDetails step={activeStep} />

              {/* Prompt if nothing selected */}
              {activeStepId === null && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center text-sm text-slate-600 py-4"
                >
                  ☝️ Click a card above to explore that stage in detail
                </motion.p>
              )}
            </Section>
          </motion.div>
        )}

        {/* ── Tab: Simulator ─────────────────────────── */}
        {activeTab === "simulate" && (
          <motion.div
            key="simulate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Section
              title="Run Your Own Election"
              subtitle="Set the number of voters, name two parties, and watch democracy happen in real time."
            >
              <Simulator />
            </Section>
          </motion.div>
        )}

        {/* ── Tab: AI Chat ────────────────────────────── */}
        {activeTab === "chat" && (
          <motion.div
            key="chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Section
              title="Ask the AI Tutor"
              subtitle="Ask anything about elections — I'll explain it like you're 15, not a political science professor."
            >
              <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-5">
                <ChatBox />
              </div>
            </Section>
          </motion.div>
        )}
      </main>

      {/* ── Footer ──────────────────────────────────── */}
      <footer className="border-t border-slate-800 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600 font-body">
            ElectionFlow AI — Built for education, not politics.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-700">
            <span>React + Tailwind + Framer Motion</span>
            <span>·</span>
            <span>Hackathon 2025</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
