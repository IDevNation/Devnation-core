"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const engineLayers = [
  {
    id: "input",
    label: "Input Layer",
    items: ["Source Code", "Bytecode", "ABI", "Deployment Config"],
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.3)",
  },
  {
    id: "analysis",
    label: "Analysis Engines",
    items: ["Static Analyzer", "Symbolic Exec", "Fuzzer", "Formal Verifier"],
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.3)",
  },
  {
    id: "simulation",
    label: "Adversarial Layer",
    items: ["Flash Loan Sim", "Oracle Manip", "MEV Bot Sim", "Governance Attack"],
    color: "#f87171",
    glow: "rgba(248,113,113,0.25)",
  },
  {
    id: "output",
    label: "Intelligence Output",
    items: ["Severity Report", "PoC Exploits", "Fix Patches", "Compliance Map"],
    color: "#34d399",
    glow: "rgba(52,211,153,0.3)",
  },
];

const codeLines = [
  { line: "01", code: "// AEGIS AI Engine v4.2 — Vulnerability Trace", type: "comment" },
  { line: "02", code: "", type: "empty" },
  { line: "03", code: "function withdraw(uint256 amount) external {", type: "keyword" },
  { line: "04", code: "  require(balances[msg.sender] >= amount);", type: "normal" },
  { line: "05", code: "  ❌ (bool ok,) = msg.sender.call{value: amount}('');", type: "error" },
  { line: "06", code: "  // ^ CRITICAL: Reentrancy — state not updated before call", type: "alert" },
  { line: "07", code: "  balances[msg.sender] -= amount;  // Update after external call", type: "error" },
  { line: "08", code: "", type: "empty" },
  { line: "09", code: "  // ✅ AEGIS FIX: Apply CEI pattern", type: "fix" },
  { line: "10", code: "  balances[msg.sender] -= amount;  // State first", type: "fix" },
  { line: "11", code: "  (bool ok,) = msg.sender.call{value: amount}('');", type: "fix" },
  { line: "12", code: "  require(ok, 'Transfer failed');", type: "fix" },
  { line: "13", code: "}", type: "keyword" },
];

const vulnerabilityTypes = [
  { name: "Reentrancy", count: 847, severity: "critical", percent: 85 },
  { name: "Access Control", count: 1204, severity: "high", percent: 72 },
  { name: "Integer Overflow", count: 392, severity: "high", percent: 45 },
  { name: "Oracle Manipulation", count: 218, severity: "critical", percent: 33 },
  { name: "Flash Loan Attacks", count: 156, severity: "critical", percent: 28 },
];

export default function DeepDive() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeLayer, setActiveLayer] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setVisibleLines((v) => {
        if (v >= codeLines.length) {
          clearInterval(interval);
          return v;
        }
        return v + 1;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [inView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLayer((l) => (l + 1) % engineLayers.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="deep-dive" ref={ref} className="relative py-28 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(14,165,233,0.06) 0%, transparent 60%), #04040f",
        }}
      />
      <div className="absolute inset-0 grid-overlay opacity-20" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex justify-center mb-4"
          >
            <span className="section-label">Under the Hood</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black text-white mb-4"
          >
            The{" "}
            <span className="gradient-text-cyan">Intelligence Engine</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            Four analysis layers. One unified threat model. No blind spots.
          </motion.p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

          {/* Left: Engine Architecture */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-5">
              Architecture
            </h3>
            {engineLayers.map((layer, i) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.1 }}
                onClick={() => setActiveLayer(i)}
                className="cursor-pointer rounded-2xl p-5 border transition-all duration-300"
                style={{
                  borderColor: activeLayer === i ? layer.glow.replace('0.3', '0.5').replace('0.25', '0.4') : 'rgba(255,255,255,0.06)',
                  background: activeLayer === i ? `${layer.glow.replace('0.3', '0.08').replace('0.25', '0.06')}` : 'rgba(255,255,255,0.02)',
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: layer.color,
                        boxShadow: activeLayer === i ? `0 0 8px ${layer.glow}` : "none",
                      }}
                    />
                    <span className="text-sm font-semibold text-white">{layer.label}</span>
                  </div>
                  {activeLayer === i && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[10px] font-bold px-2 py-0.5 rounded-md"
                      style={{
                        color: layer.color,
                        background: `${layer.glow.replace('0.3', '0.15').replace('0.25', '0.12')}`,
                      }}
                    >
                      ACTIVE
                    </motion.span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-lg font-mono transition-colors duration-300"
                      style={{
                        background: activeLayer === i
                          ? `${layer.glow.replace('0.3', '0.12').replace('0.25', '0.1')}`
                          : "rgba(255,255,255,0.04)",
                        color: activeLayer === i ? layer.color : "#64748b",
                        border: `1px solid ${activeLayer === i ? layer.glow.replace('0.3', '0.25').replace('0.25', '0.2') : 'rgba(255,255,255,0.05)'}`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Active layer animated progress bar */}
                {activeLayer === i && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2.5, ease: "linear" }}
                    className="mt-3 h-0.5 rounded-full origin-left"
                    style={{ background: `linear-gradient(90deg, ${layer.color}, transparent)` }}
                  />
                )}
              </motion.div>
            ))}

            {/* Vulnerability breakdown */}
            <div className="mt-6 rounded-2xl border border-white/6 p-5 bg-white/[0.015]">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
                Top Detected Vulnerabilities
              </h4>
              <div className="space-y-3">
                {vulnerabilityTypes.map((vuln, i) => (
                  <motion.div
                    key={vuln.name}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.08 }}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            background: vuln.severity === "critical" ? "#ef4444" : "#f59e0b",
                          }}
                        />
                        <span className="text-slate-300 font-medium">{vuln.name}</span>
                      </div>
                      <span className="text-slate-500 font-mono">{vuln.count.toLocaleString()}</span>
                    </div>
                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${vuln.percent}%` } : {}}
                        transition={{ duration: 1.2, delay: 0.6 + i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{
                          background: vuln.severity === "critical"
                            ? "linear-gradient(90deg, #ef4444, #f87171)"
                            : "linear-gradient(90deg, #f59e0b, #fbbf24)",
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Code viewer */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="rounded-3xl overflow-hidden border border-white/8"
            style={{ background: "#080818" }}
          >
            {/* Terminal header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/6"
              style={{ background: "#0a0a1a" }}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs text-slate-500 font-mono">VaultProtocol.sol — AEGIS Analysis</span>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-400" />
                </span>
                <span className="text-[10px] text-red-400 font-semibold">2 CRITICAL</span>
              </div>
            </div>

            {/* Code area */}
            <div className="p-5 code-block overflow-auto" style={{ maxHeight: "460px" }}>
              <AnimatePresence>
                {codeLines.slice(0, visibleLines).map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4 leading-6 group"
                  >
                    <span className="select-none text-slate-700 w-6 flex-shrink-0 text-right">
                      {line.line}
                    </span>
                    <span
                      className={
                        line.type === "comment" ? "text-slate-500 italic" :
                        line.type === "keyword" ? "text-blue-400" :
                        line.type === "error" ? "text-red-400 bg-red-500/8 w-full px-1 rounded" :
                        line.type === "alert" ? "text-amber-400 italic" :
                        line.type === "fix" ? "text-green-400 bg-green-500/8 w-full px-1 rounded" :
                        "text-slate-300"
                      }
                    >
                      {line.code}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
              {visibleLines < codeLines.length && (
                <div className="flex gap-4 mt-1">
                  <span className="text-slate-700 w-6" />
                  <span className="text-cyan-400 terminal-cursor" />
                </div>
              )}
            </div>

            {/* Status bar */}
            <div
              className="flex items-center justify-between px-5 py-2.5 border-t border-white/6 text-[11px] font-mono"
              style={{ background: "#070715" }}
            >
              <div className="flex items-center gap-4 text-slate-500">
                <span>Solidity ^0.8.19</span>
                <span>EVM: Paris</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-red-400">● 2 Critical</span>
                <span className="text-amber-400">● 3 High</span>
                <span className="text-green-400">✓ 147 Clean</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Avg Analysis Time", value: "4.2 min", icon: "⏱" },
            { label: "Vulnerability Patterns", value: "200+", icon: "🔍" },
            { label: "Formal Verification", value: "Full SMT", icon: "∑" },
            { label: "False Positive Rate", value: "< 0.1%", icon: "🎯" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.55 + i * 0.06 }}
              className="glass-card rounded-2xl p-4 border border-white/5 text-center"
            >
              <div className="text-xl mb-1">{stat.icon}</div>
              <div className="text-lg font-black gradient-text-cyan mb-0.5">{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
