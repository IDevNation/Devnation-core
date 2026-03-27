"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useRef, useEffect } from "react";

const metrics = [
  {
    value: 4800,
    suffix: "+",
    label: "Audits Completed",
    sub: "across 20+ chains",
    color: "from-purple-500 to-violet-400",
    glow: "rgba(124,58,237,0.4)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    value: 127000,
    suffix: "+",
    label: "Threats Neutralized",
    sub: "critical & high severity",
    color: "from-red-500 to-pink-400",
    glow: "rgba(239,68,68,0.35)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
  },
  {
    value: 38,
    prefix: "$",
    suffix: "B+",
    label: "Assets Protected",
    sub: "total value secured",
    color: "from-blue-500 to-cyan-400",
    glow: "rgba(14,165,233,0.4)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 2.5c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
  {
    value: 99.9,
    suffix: "%",
    label: "Detection Accuracy",
    sub: "zero false negatives",
    color: "from-emerald-500 to-green-400",
    glow: "rgba(16,185,129,0.4)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
      </svg>
    ),
  },
];

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  inView,
  isDecimal = false,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
  isDecimal?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) {
          const formatted = isDecimal
            ? latest.toFixed(1)
            : Math.floor(latest).toLocaleString();
          ref.current.textContent = `${prefix}${formatted}${suffix}`;
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, motionValue, isDecimal]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
}

export default function MetricsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Live pulse top right */}
      <div className="absolute top-6 right-8 hidden lg:flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
        </span>
        <span className="text-xs text-slate-500 font-mono tracking-wide">LIVE METRICS</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-3xl overflow-hidden border border-white/5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
              className="relative bg-[#04040f] p-8 lg:p-10 group hover:bg-white/[0.02] transition-colors duration-300"
            >
              {/* Top accent line */}
              <motion.div
                className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${m.color} opacity-0 group-hover:opacity-100`}
                transition={{ duration: 0.3 }}
              />

              {/* Icon */}
              <div
                className={`inline-flex p-2.5 rounded-xl mb-5 bg-gradient-to-br ${m.color} bg-opacity-10`}
                style={{ background: `${m.glow.replace('0.4', '0.12')}` }}
              >
                <span
                  className={`bg-gradient-to-r ${m.color} bg-clip-text`}
                  style={{ WebkitTextFillColor: "transparent" }}
                >
                  {m.icon}
                </span>
              </div>

              {/* Value */}
              <div
                className={`text-4xl lg:text-5xl font-black tracking-tight mb-1.5 bg-gradient-to-r ${m.color} bg-clip-text`}
                style={{ WebkitTextFillColor: "transparent" }}
              >
                <AnimatedNumber
                  value={m.value}
                  prefix={m.prefix}
                  suffix={m.suffix}
                  inView={inView}
                  isDecimal={m.value % 1 !== 0}
                />
              </div>

              {/* Label */}
              <p className="text-sm font-semibold text-white mb-0.5">{m.label}</p>
              <p className="text-xs text-slate-500">{m.sub}</p>

              {/* Bottom glow on hover */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl rounded-full"
                style={{ background: m.glow }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
