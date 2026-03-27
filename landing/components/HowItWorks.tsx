"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const phases = [
  {
    number: "01",
    title: "Connect & Configure",
    subtitle: "Instant integration",
    description:
      "Submit your contract address, GitHub repo, or raw bytecode. AEGIS automatically identifies the framework, compiler version, and deployment context.",
    capabilities: ["GitHub / GitLab sync", "Etherscan auto-import", "Proxy detection", "Dependency mapping"],
    color: "purple",
    gradient: "from-purple-600 to-violet-500",
    glow: "rgba(124,58,237,0.5)",
    dotColor: "#a78bfa",
    icon: <ConnectIcon />,
  },
  {
    number: "02",
    title: "AI Multi-Pass Analysis",
    subtitle: "The deep scan",
    description:
      "Five concurrent analysis engines run in parallel: static analysis, symbolic execution, fuzzing, formal verification, and adversarial simulation.",
    capabilities: ["200+ vuln detectors", "Adversarial simulation", "Formal verification", "Cross-contract flow"],
    color: "blue",
    gradient: "from-blue-600 to-cyan-500",
    glow: "rgba(14,165,233,0.5)",
    dotColor: "#38bdf8",
    icon: <AnalyzeIcon />,
  },
  {
    number: "03",
    title: "Report & Remediate",
    subtitle: "Actionable intelligence",
    description:
      "Receive a structured report with severity-ranked findings, root-cause explanations, exploit PoCs, and line-level remediation recommendations.",
    capabilities: ["Severity matrix", "PoC exploits", "Fix suggestions", "Compliance mapping"],
    color: "emerald",
    gradient: "from-emerald-600 to-green-500",
    glow: "rgba(16,185,129,0.5)",
    dotColor: "#34d399",
    icon: <ReportIcon />,
  },
  {
    number: "04",
    title: "Continuous Sentinel",
    subtitle: "Never stop watching",
    description:
      "After deployment, AEGIS monitors your live contracts 24/7 — detecting suspicious transactions, anomalous MEV, and attack signatures in real time.",
    capabilities: ["Real-time alerts", "MEV detection", "Anomaly scoring", "Incident response"],
    color: "amber",
    gradient: "from-amber-500 to-orange-500",
    glow: "rgba(245,158,11,0.5)",
    dotColor: "#fbbf24",
    icon: <SentinelIcon />,
  },
];

export default function HowItWorks() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="relative py-28 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 section-gradient-blue" />
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            className="flex justify-center mb-4"
          >
            <span className="section-label">Process</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black text-white mb-4"
          >
            From zero to{" "}
            <span className="gradient-text-cyan">battle-hardened</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            A living security lifecycle — not a one-time report.
          </motion.p>
        </div>

        {/* Phase grid — alternating layout */}
        <div className="space-y-8">
          {phases.map((phase, i) => (
            <PhaseRow key={phase.number} phase={phase} index={i} />
          ))}
        </div>

        {/* Bottom connector to CTA */}
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 flex justify-center"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-px h-16 bg-gradient-to-b from-green-500/50 to-transparent" />
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-full text-sm font-semibold text-white border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all duration-300"
            >
              Begin your audit →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PhaseRow({
  phase,
  index,
}: {
  phase: (typeof phases)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-8`}
    >
      {/* Visual block */}
      <div className="flex-shrink-0 w-full lg:w-80 xl:w-96">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative rounded-3xl overflow-hidden"
          style={{ border: `1px solid ${phase.glow.replace('0.5', '0.2')}` }}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${phase.gradient} opacity-8`} />
          <div
            className="absolute inset-0"
            style={{ background: `radial-gradient(circle at ${isEven ? "30%" : "70%"} 30%, ${phase.glow.replace('0.5', '0.12')}, transparent 60%)` }}
          />

          <div className="relative p-8 lg:p-10">
            {/* Phase number */}
            <div className="text-7xl font-black tracking-tight leading-none mb-6 select-none"
              style={{
                background: `linear-gradient(135deg, ${phase.dotColor}22 0%, transparent 80%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                // Fallback color via outline
                textShadow: "none",
              }}
            >
              <span style={{ color: `${phase.dotColor}33` }}>{phase.number}</span>
            </div>

            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
              style={{ background: `${phase.glow.replace('0.5', '0.15')}`, border: `1px solid ${phase.glow.replace('0.5', '0.3')}` }}
            >
              <span style={{ color: phase.dotColor }}>{phase.icon}</span>
            </div>

            {/* Capability chips */}
            <div className="space-y-2">
              {phase.capabilities.map((cap, ci) => (
                <motion.div
                  key={cap}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + ci * 0.07 }}
                  className="flex items-center gap-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: phase.dotColor }} />
                  <span className="text-sm text-slate-400 font-mono">{cap}</span>
                </motion.div>
              ))}
            </div>

            {/* Animated scan line */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl opacity-30">
              <motion.div
                className="absolute left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${phase.dotColor}, transparent)` }}
                animate={{ top: ["-2px", "102%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: index * 0.8 }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Connector line (desktop) */}
      <div className="hidden lg:flex items-center justify-center flex-shrink-0">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-16 h-px"
          style={{ background: `linear-gradient(${isEven ? "90deg" : "270deg"}, ${phase.glow.replace('0.5', '0.8')}, transparent)` }}
        />
        <div
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: phase.dotColor, boxShadow: `0 0 12px ${phase.glow}` }}
        />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="w-16 h-px"
          style={{ background: `linear-gradient(${isEven ? "90deg" : "270deg"}, transparent, ${phase.glow.replace('0.5', '0.8')})` }}
        />
      </div>

      {/* Text block */}
      <div className="flex-1 lg:max-w-lg">
        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: phase.dotColor }}>
          Phase {phase.number} — {phase.subtitle}
        </p>
        <h3 className="text-2xl lg:text-3xl font-black text-white mb-4">{phase.title}</h3>
        <p className="text-slate-400 text-base leading-relaxed">{phase.description}</p>
      </div>
    </motion.div>
  );
}

/* ── Phase Icons ── */
function ConnectIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 7.5h-.75A2.25 2.25 0 004.5 9.75v7.5a2.25 2.25 0 002.25 2.25h7.5a2.25 2.25 0 002.25-2.25v-7.5a2.25 2.25 0 00-2.25-2.25h-.75m0-3l-3-3m0 0l-3 3m3-3v11.25m6-2.25h.75a2.25 2.25 0 012.25 2.25v7.5a2.25 2.25 0 01-2.25 2.25h-7.5a2.25 2.25 0 01-2.25-2.25v-.75" />
    </svg>
  );
}

function AnalyzeIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
  );
}

function SentinelIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
