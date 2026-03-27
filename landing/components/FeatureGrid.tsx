"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";

const features = [
  {
    id: "ai-engine",
    icon: <BrainIcon />,
    title: "Autonomous AI Engine",
    tagline: "Beyond static analysis",
    description:
      "Our multi-model AI ensemble runs symbolic execution, fuzzing, and formal verification simultaneously — finding what pattern-matching tools miss.",
    detail:
      "200+ vulnerability vectors • Solidity & Vyper • EVM & non-EVM • Bytecode analysis",
    gradient: "from-purple-500/15 via-violet-500/10 to-transparent",
    border: "hover:border-purple-500/40",
    glow: "rgba(124,58,237,0.3)",
    accent: "#a78bfa",
    badge: "CORE",
  },
  {
    id: "realtime",
    icon: <RadarIcon />,
    title: "Real-Time Threat Radar",
    tagline: "Post-deployment sentinel",
    description:
      "Continuous on-chain monitoring detects anomalous call patterns, unusual value flows, and exploit signatures with sub-second alerting.",
    detail:
      "WebSocket alerts • Discord / Slack • Custom thresholds • Incident playbooks",
    gradient: "from-red-500/15 via-pink-500/10 to-transparent",
    border: "hover:border-red-500/40",
    glow: "rgba(239,68,68,0.25)",
    accent: "#f87171",
    badge: "LIVE",
  },
  {
    id: "multichain",
    icon: <ChainIcon />,
    title: "Omnichain Coverage",
    tagline: "One platform, every chain",
    description:
      "From Ethereum mainnet to emerging L2s, AEGIS natively understands each chain's execution model, opcodes, and cross-chain bridge risks.",
    detail:
      "Ethereum • Arbitrum • Base • Polygon • Avalanche • Solana • Cosmos IBC",
    gradient: "from-blue-500/15 via-sky-500/10 to-transparent",
    border: "hover:border-blue-500/40",
    glow: "rgba(14,165,233,0.25)",
    accent: "#38bdf8",
    badge: "20+",
  },
  {
    id: "zeroday",
    icon: <ZeroIcon />,
    title: "Zero-Day Simulation",
    tagline: "Attack before attackers do",
    description:
      "Our agent spawns adversarial bots that attempt to drain, brick, or manipulate your contracts using novel attack vectors, not just known exploits.",
    detail:
      "Flash loan sim • Price oracle attacks • MEV exposure • Governance attacks",
    gradient: "from-amber-500/15 via-orange-500/10 to-transparent",
    border: "hover:border-amber-500/40",
    glow: "rgba(245,158,11,0.25)",
    accent: "#fbbf24",
    badge: "ADV",
  },
  {
    id: "compliance",
    icon: <ComplianceIcon />,
    title: "Regulatory Compliance",
    tagline: "Audit-ready from day one",
    description:
      "Auto-generated reports mapped to industry standards — from SCSVS to MiCA — giving legal and institutional teams exactly what they need.",
    detail:
      "SCSVS • OWASP SC Top 10 • ISO/IEC 27001 • MiCA-ready • Custom templates",
    gradient: "from-emerald-500/15 via-green-500/10 to-transparent",
    border: "hover:border-emerald-500/40",
    glow: "rgba(16,185,129,0.25)",
    accent: "#34d399",
    badge: "CERT",
  },
  {
    id: "quantum",
    icon: <QuantumIcon />,
    title: "Quantum-Resilient Analysis",
    tagline: "Securing the next decade",
    description:
      "Proactively identify cryptographic primitives vulnerable to quantum attacks, with migration pathways to post-quantum alternatives.",
    detail:
      "ECDSA exposure • Lattice-based alternatives • NIST PQC standards • Migration reports",
    gradient: "from-cyan-500/15 via-teal-500/10 to-transparent",
    border: "hover:border-cyan-500/40",
    glow: "rgba(34,211,238,0.25)",
    accent: "#22d3ee",
    badge: "Q3",
  },
];

function TiltCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);
  const glowX = useSpring(useTransform(x, [-0.5, 0.5], [0, 100]), springConfig);
  const glowY = useSpring(useTransform(y, [-0.5, 0.5], [0, 100]), springConfig);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  const inViewRef = useRef(null);
  const inView = useInView(inViewRef, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={inViewRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setHovered(true)}
        className={`relative h-full rounded-3xl p-px overflow-hidden cursor-default transition-all duration-300 ${feature.border}`}
      >
        {/* Gradient border */}
        <div className="absolute inset-0 rounded-3xl border border-white/7" />
        <motion.div
          className="absolute inset-0 rounded-3xl border border-transparent"
          style={{
            background: hovered
              ? `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, ${feature.glow} 0%, transparent 60%) border-box`
              : "none",
          }}
        />

        {/* Card body */}
        <div
          className={`relative h-full rounded-[23px] p-7 bg-gradient-to-br ${feature.gradient} bg-[#04040f] overflow-hidden`}
          style={{ background: `linear-gradient(135deg, ${feature.gradient.replace('from-', '').replace(' via-', ',')} ), #06060f` }}
        >
          {/* Mouse-follow glow */}
          <motion.div
            className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
            style={{
              opacity: hovered ? 0.4 : 0,
              background: `radial-gradient(circle 200px at ${glowX}% ${glowY}%, ${feature.glow}, transparent)`,
            }}
          />

          {/* Background pattern */}
          <div
            className="absolute inset-0 hex-bg opacity-30"
            style={{ maskImage: "linear-gradient(to bottom right, black, transparent 70%)" }}
          />

          {/* Badge */}
          <div className="flex items-start justify-between mb-5">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: `${feature.glow.replace('0.3', '0.15').replace('0.25', '0.15')}`, border: `1px solid ${feature.glow.replace('0.3', '0.3').replace('0.25', '0.3')}` }}
            >
              <span style={{ color: feature.accent }}>{feature.icon}</span>
            </motion.div>
            <span
              className="text-[10px] font-black tracking-widest px-2.5 py-1 rounded-lg"
              style={{ background: `${feature.glow.replace('0.3', '0.12').replace('0.25', '0.12')}`, color: feature.accent, border: `1px solid ${feature.glow.replace('0.3', '0.25').replace('0.25', '0.2')}` }}
            >
              {feature.badge}
            </span>
          </div>

          {/* Content */}
          <p className="text-[11px] font-semibold tracking-widest uppercase mb-1.5" style={{ color: feature.accent }}>
            {feature.tagline}
          </p>
          <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-5">
            {feature.description}
          </p>

          {/* Detail chips */}
          <motion.div
            initial={false}
            animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 4 }}
            transition={{ duration: 0.25 }}
            className="flex flex-wrap gap-1.5"
          >
            {feature.detail.split(" • ").map((chip) => (
              <span
                key={chip}
                className="text-[10px] px-2 py-0.5 rounded-md font-mono font-medium"
                style={{
                  background: `${feature.glow.replace('0.3', '0.08').replace('0.25', '0.08')}`,
                  color: `${feature.accent}bb`,
                  border: `1px solid ${feature.glow.replace('0.3', '0.15').replace('0.25', '0.15')}`,
                }}
              >
                {chip}
              </span>
            ))}
          </motion.div>

          {/* Hover arrow */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-6 right-6 text-sm font-medium"
            style={{ color: feature.accent }}
          >
            Explore →
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FeatureGrid() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative py-28 overflow-hidden section-gradient-purple">
      <div className="absolute inset-0 grid-overlay opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-4"
          >
            <span className="section-label">Capabilities</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black text-white mb-4"
          >
            Security at the{" "}
            <span className="gradient-text-purple">speed of AI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            Six defense dimensions working in concert — so you never have to
            choose between speed, depth, and coverage.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <TiltCard key={feature.id} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Icons ── */
function BrainIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  );
}

function RadarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  );
}

function ChainIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
  );
}

function ZeroIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
    </svg>
  );
}

function ComplianceIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}

function QuantumIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.348 14.651a3.75 3.75 0 010-5.303m5.304-.001a3.75 3.75 0 010 5.304m-7.425 2.122a6.75 6.75 0 010-9.546m9.546.001a6.75 6.75 0 010 9.546M5.106 18.894c-3.808-3.808-3.808-9.98 0-13.789m13.788 0c3.808 3.809 3.808 9.981 0 13.79M12 12h.008v.007H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  );
}
