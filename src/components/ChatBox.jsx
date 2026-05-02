/**
 * ChatBox.jsx
 * AI assistant chat interface with:
 * - Predefined responses matched by keyword
 * - Typing indicator animation
 * - Quick-question shortcut buttons
 * - Structured response format (intro + bullet points + example)
 * - Auto-scroll to latest message
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AI_RESPONSES, DEFAULT_RESPONSE, QUICK_QUESTIONS } from "../data/aiResponses";

/* ── Helper: match user input to a response ───────────── */
const getResponse = (query) => {
  const lower = query.toLowerCase();
  const match = AI_RESPONSES.find((item) =>
    item.keywords.some((kw) => lower.includes(kw))
  );
  return match ? match.response : DEFAULT_RESPONSE;
};

/* ── Sub-component: Typing indicator ─────────────────── */
const TypingIndicator = () => (
  <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/60 border border-slate-700/40 rounded-2xl rounded-tl-sm w-fit">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"
        style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.9s" }}
      />
    ))}
  </div>
);

/* ── Sub-component: AI message bubble ────────────────── */
const AiMessage = ({ response }) => (
  <div className="space-y-2 chat-prose">
    {/* Intro */}
    <p
      className="text-sm text-slate-300 leading-relaxed"
      dangerouslySetInnerHTML={{
        __html: response.intro.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
      }}
    />

    {/* Key points */}
    {response.keyPoints && (
      <ul className="space-y-1.5 mt-2">
        {response.keyPoints.map((point, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
            <span className="text-brand-300 mt-0.5 flex-shrink-0 text-xs">◆</span>
            <span
              dangerouslySetInnerHTML={{
                __html: point.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
              }}
            />
          </li>
        ))}
      </ul>
    )}
// NOTE: Safe because content is controlled static data (not user input)
    {/* Example box */}
    {response.example && (
      <div className="mt-3 p-3 rounded-lg bg-slate-900/60 border border-slate-700/30 text-xs text-slate-400 leading-relaxed">
        <span
          dangerouslySetInnerHTML={{
            __html: response.example.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
          }}
        />
      </div>
    )}
  </div>
);

/* ── Sub-component: User message bubble ──────────────── */
const UserMessage = ({ text }) => (
  <p className="text-sm text-slate-200 leading-relaxed">{text}</p>
);

/* ── Main ChatBox component ───────────────────────────── */
const ChatBox = () => {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: "ai",
      content: {
        intro: "👋 Hi! I'm your **ElectionFlow AI** tutor.",
        keyPoints: [
          "Ask me how **voter registration** works",
          "Learn what happens during **campaigning**",
          "Understand the **voting** process step by step",
          "Find out how **votes are counted** and results declared",
        ],
        example:
          "💡 Try a quick question below, or type your own. I explain everything in simple, friendly language — like a teacher for a 15-year-old!",
      },
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const query = text.trim();
    if (!query || isTyping) return;

    const userMsgId = Date.now();
    const aiMsgId = userMsgId + 1;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: "user", content: query },
    ]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking delay (600ms–1100ms for realism)
    const delay = 600 + Math.random() * 500;
    setTimeout(() => {
      const response = getResponse(query);
      setMessages((prev) => [
        ...prev,
        { id: aiMsgId, role: "ai", content: response },
      ]);
      setIsTyping(false);
    }, delay);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full">

      {/* ── Message list ────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto space-y-4 max-h-[420px] pr-1">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Avatar */}
              <div
                className={`
                  flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-display font-bold
                  ${msg.role === "ai"
                    ? "bg-brand-400/30 text-brand-200 border border-brand-300/30"
                    : "bg-blue-500/20 text-blue-300 border border-blue-400/30"}
                `}
              >
                {msg.role === "ai" ? "AI" : "You"}
              </div>

              {/* Bubble */}
              <div
                className={`
                  max-w-[82%] px-4 py-3 rounded-2xl border text-sm
                  ${msg.role === "ai"
                    ? "bg-slate-800/60 border-slate-700/40 rounded-tl-sm"
                    : "bg-brand-400/15 border-brand-300/30 rounded-tr-sm"}
                `}
              >
                {msg.role === "ai" ? (
                  <AiMessage response={msg.content} />
                ) : (
                  <UserMessage text={msg.content} />
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-brand-400/30 border border-brand-300/30 flex items-center justify-center text-xs font-display font-bold text-brand-200">
                AI
              </div>
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* ── Quick questions ───────────────────────────── */}
      <div className="flex flex-wrap gap-2">
        {QUICK_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            disabled={isTyping}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700/60 text-slate-400 hover:bg-brand-400/15 hover:border-brand-300/50 hover:text-brand-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-brand-300"
          >
            {q}
          </button>
        ))}
      </div>

      {/* ── Text input row ────────────────────────────── */}
      <div className="flex gap-3">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isTyping}
          placeholder="Ask anything about elections..."
          className="flex-1 bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-300/50 focus:border-brand-300/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        />
        <motion.button
          onClick={() => sendMessage(inputValue)}
          disabled={!inputValue.trim() || isTyping}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="px-4 py-2.5 rounded-xl bg-brand-400 hover:bg-brand-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-sm font-display font-bold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-300 focus:ring-offset-2 focus:ring-offset-slate-900"
        >
          Send ↗
        </motion.button>
      </div>
    </div>
  );
};

export default ChatBox;
