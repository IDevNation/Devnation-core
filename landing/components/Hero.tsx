"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.5,
  duration: Math.random() * 12 + 8,
  delay: Math.random() * 6,
  opacity: Math.random() * 0.4 + 0.1,
}));

const TYPING_PHRASES = [
  "Smart Contract Exploits",
  "Reentrancy Attacks",
  "Flash Loan Vulnerabilities",
  "Oracle Manipulation",
  "Access Control Flaws",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_PHRASES[phraseIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText.length < current.length) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 60);
    } else if (!isDeleting && displayText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(current.slice(0, displayText.length - 1)), 35);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % TYPING_PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-60" />

      {/* Ambient orbs */}
      <motion.div
        className="orb w-[600px] h-[600px] top-[-10%] left-[-15%]"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.22) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb w-[500px] h-[500px] bottom-[-10%] right-[-10%]"
        style={{ background: "radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], x: [0, -25, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      <motion.div
        className="orb w-[300px] h-[300px] top-[40%] left-[60%]"
        style={{ background: "radial-gradient(circle, rgba(34,211,238,0.1) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.3, 1], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 5 }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: p.id % 3 === 0
                ? "rgba(167,139,250,0.7)"
                : p.id % 3 === 1
                ? "rgba(56,189,248,0.6)"
                : "rgba(34,211,238,0.5)",
              opacity: p.opacity,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [p.opacity, p.opacity * 2.5, p.opacity],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Central content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 mb-8"
        >
          <div className="section-label">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            AI-Powered Web3 Security Platform
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-none mb-6"
        >
          <span className="block text-white mb-2">Zero Exploits.</span>
          <span className="block gradient-text-main text-glow-purple">
            Absolute Certainty.
          </span>
        </motion.h1>

        {/* Dynamic subline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg sm:text-xl text-slate-400 mb-4 max-w-2xl mx-auto"
        >
          AEGIS eliminates{" "}
          <span className="text-cyan-400 font-semibold font-mono">
            {displayText}
            <span className="terminal-cursor" />
          </span>
          <br className="sm:hidden" />
          <span className="block mt-2 text-slate-500">
            before they can threaten your protocol.
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-base text-slate-500 max-w-xl mx-auto mb-10"
        >
          Autonomous AI agents scan, simulate, and report across 200+ vulnerability
          vectors — delivering institutional-grade security in hours, not weeks.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          {/* Primary CTA */}
          <motion.a
            href="#cta"
            className="relative group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-base font-semibold text-white overflow-hidden"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-500 transition-all duration-300" />
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15),transparent_70%)]" />
            {/* Glow */}
            <span className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600/50 to-blue-500/50 blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-300 -z-10" />
            {/* Pulse rings */}
            <span className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="absolute inset-0 rounded-2xl border border-purple-400/50 animate-ping" />
            </span>
            <ShieldCheckIcon />
            <span className="relative">Launch Security Audit</span>
            <span className="relative">→</span>
          </motion.a>

          {/* Secondary CTA */}
          <motion.a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl text-base font-medium text-slate-300 border border-white/10 hover:border-white/20 hover:text-white hover:bg-white/5 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <PlayIcon />
            See How It Works
          </motion.a>
        </motion.div>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500"
        >
          {[
            { icon: "🛡", label: "SOC 2 Compliant" },
            { icon: "⚡", label: "Results in 24hrs" },
            { icon: "🔗", label: "20+ Chains Supported" },
            { icon: "🤖", label: "AI-Native Engine" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-1.5">
              <span>{badge.icon}</span>
              <span className="font-medium">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Floating security indicators */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <FloatingCard
          className="left-[5%] top-[25%] hidden xl:block"
          delay={1.2}
          content={
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 text-sm">✓</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Reentrancy Guard</p>
                <p className="text-[10px] text-green-400 font-medium">SECURED</p>
              </div>
            </div>
          }
        />
        <FloatingCard
          className="right-[5%] top-[30%] hidden xl:block"
          delay={1.5}
          content={
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[10px] text-slate-400 font-mono">Threat Score</span>
                <span className="text-xs font-bold text-green-400">2/100</span>
              </div>
              <div className="w-28 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "2%" }}
                  transition={{ duration: 1.5, delay: 2.5, ease: "easeOut" }}
                />
              </div>
            </div>
          }
        />
        <FloatingCard
          className="left-[8%] bottom-[20%] hidden xl:block"
          delay={1.8}
          content={
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
              </span>
              <span className="text-xs font-medium text-slate-300 font-mono">
                AI scanning active...
              </span>
            </div>
          }
        />
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-purple-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function FloatingCard({
  className,
  delay,
  content,
}: {
  className?: string;
  delay: number;
  content: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, type: "spring", stiffness: 200 }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card rounded-2xl px-4 py-3 border border-white/10 shadow-card"
      >
        {content}
      </motion.div>
    </motion.div>
  );
}

function ShieldCheckIcon() {
  return (
    <svg className="relative w-4 h-4" fill="none" viewBox="0 0 20 20">
      <path
        d="M10 2L3 5V10C3 14.42 6.03 17.55 10 18.93C13.97 17.55 17 14.42 17 10V5L10 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M7 10L9 12L13 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
    </svg>
  );
}
