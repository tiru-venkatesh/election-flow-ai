/**
 * StepCard.jsx
 * A single clickable card representing one stage of the election process.
 * Shows the step number, icon, and name. Highlights when active.
 *
 * Props:
 *   step       — step data object from stepsData.js
 *   isActive   — boolean, whether this card is currently selected
 *   onClick    — callback function when the card is clicked
 *   index      — number, used for staggered animation delay
 */

import { motion } from "framer-motion";

const StepCard = ({ step, isActive, onClick, index }) => {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.97 }}
      className={`
        relative w-full text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2 focus:ring-offset-slate-900
        ${
          isActive
            ? "bg-brand-400/20 border-brand-300 shadow-lg shadow-brand-400/10"
            : "bg-slate-800/60 border-slate-700/60 hover:bg-slate-800 hover:border-slate-600"
        }
      `}
      aria-pressed={isActive}
      aria-label={`Select ${step.name}`}
    >
      {/* Active indicator dot */}
      {isActive && (
        <motion.span
          layoutId="active-dot"
          className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-200"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400 }}
        />
      )}

      {/* Step number badge */}
      <span
        className={`
          inline-block text-[10px] font-display font-bold tracking-widest uppercase mb-3 px-2 py-0.5 rounded-full
          ${isActive ? "bg-brand-300/30 text-brand-100" : "bg-slate-700 text-slate-400"}
        `}
      >
        {step.tag}
      </span>

      {/* Emoji icon */}
      <div className="text-3xl mb-3 leading-none">{step.icon}</div>

      {/* Step name */}
      <h3
        className={`
          font-display font-bold text-[15px] leading-snug
          ${isActive ? "text-brand-100" : "text-slate-200"}
        `}
      >
        {step.name}
      </h3>

      {/* Arrow indicator */}
      <span
        className={`
          mt-3 inline-block text-xs transition-opacity duration-200
          ${isActive ? "opacity-100 text-brand-200" : "opacity-0"}
        `}
      >
        View details ↓
      </span>
    </motion.button>
  );
};

export default StepCard;
