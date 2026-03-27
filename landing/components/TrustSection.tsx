"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const protocols = [
  { name: "UniSwap", abbr: "UNI" },
  { name: "Aave", abbr: "AAVE" },
  { name: "Compound", abbr: "COMP" },
  { name: "Curve", abbr: "CRV" },
  { name: "MakerDAO", abbr: "MKR" },
  { name: "Lido", abbr: "LDO" },
  { name: "Synthetix", abbr: "SNX" },
  { name: "Balancer", abbr: "BAL" },
];

const stats = [
  { value: "$38B+", label: "TVL Protected", icon: "💎" },
  { value: "4,800+", label: "Audits Delivered", icon: "📋" },
  { value: "0", label: "Post-Audit Exploits", icon: "🛡" },
  { value: "24h", label: "Avg Turnaround", icon: "⚡" },
];

const testimonials = [
  {
    quote:
      "AEGIS found a critical reentrancy vector in our AMM pool contract that three other auditing firms missed. The formal verification engine is genuinely next-level.",
    author: "Head of Protocol Security",
    org: "Tier-1 DeFi Protocol",
    avatar: "HS",
    rating: 5,
  },
  {
    quote:
      "We shifted from manual audit cycles to AEGIS continuous monitoring. Our security posture improved 10x and our team spends zero time on routine vulnerability triage.",
    author: "CTO",
    org: "Layer-2 Infrastructure",
    avatar: "CT",
    rating: 5,
  },
  {
    quote:
      "The adversarial simulation module exposed an oracle manipulation path worth $12M. We patched it before mainnet. That single report paid for 10 years of usage.",
    author: "Smart Contract Lead",
    org: "Cross-Chain Bridge",
    avatar: "SC",
    rating: 5,
  },
];

export default function TrustSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="trust" ref={ref} className="relative py-28 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 section-gradient-purple" />
      <div className="absolute inset-0 grid-overlay opacity-25" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex justify-center mb-4"
          >
            <span className="section-label">Trust & Credibility</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-black text-white mb-4"
          >
            Trusted by protocols{" "}
            <span className="gradient-text-purple">securing billions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            The most critical DeFi infrastructure runs on AEGIS-audited contracts.
          </motion.p>
        </div>

        {/* Logo marquee */}
        <div className="relative mb-20 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#04040f] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#04040f] to-transparent pointer-events-none" />
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 whitespace-nowrap"
          >
            {[...protocols, ...protocols].map((p, i) => (
              <div
                key={`${p.abbr}-${i}`}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl border border-white/7 bg-white/[0.025] flex-shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600/30 to-blue-600/30 flex items-center justify-center">
                  <span className="text-[10px] font-black text-white/80">{p.abbr.slice(0, 2)}</span>
                </div>
                <span className="text-sm font-semibold text-slate-400">{p.name}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="glass-card rounded-3xl p-6 text-center group hover:border-purple-500/30 transition-colors duration-300 border border-white/5"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl lg:text-4xl font-black gradient-text-purple mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.2 + i * 0.12 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-3xl p-7 border border-white/6 group hover:border-purple-500/25 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top quote mark */}
              <div className="absolute top-5 right-6 text-6xl leading-none text-purple-500/10 font-serif select-none">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <span key={si} className="text-amber-400 text-xs">★</span>
                ))}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-6 relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.org}</p>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 100%, rgba(124,58,237,0.08), transparent 70%)" }}
              />
            </motion.div>
          ))}
        </div>

        {/* Security certifications strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { label: "SOC 2 Type II", icon: "🔒" },
            { label: "ISO 27001", icon: "📜" },
            { label: "GDPR Compliant", icon: "🇪🇺" },
            { label: "SCSVS v1.2", icon: "📋" },
            { label: "OWASP SC Top 10", icon: "🕵️" },
          ].map((cert) => (
            <div
              key={cert.label}
              className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors duration-200"
            >
              <span>{cert.icon}</span>
              <span>{cert.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
