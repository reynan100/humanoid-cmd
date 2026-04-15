"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, Factory, Globe, Rocket } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

function AnimatedCounter({ target, suffix = "", prefix = "" }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  { icon: DollarSign, value: 38, suffix: "B", label: "Market size by 2035", color: "cyan" },
  { icon: Factory, value: 2, suffix: "M+", label: "Units deployed by 2030", color: "blue" },
  { icon: Users, value: 67, suffix: "%", label: "Of labor market addressable", color: "violet" },
  { icon: TrendingUp, value: 40, suffix: "%", label: "Annual growth rate (CAGR)", color: "cyan" },
  { icon: Globe, value: 120, suffix: "+", label: "Countries with active programs", color: "blue" },
  { icon: Rocket, value: 12, suffix: "B", prefix: "$", label: "Invested in 2024 alone", color: "violet" },
];

const milestones = [
  {
    year: "2025–2026",
    phase: "Scale-Up",
    title: "Production Ramp",
    items: [
      "Tesla targets 1,000 Optimus units in internal factories",
      "Sub-$100K humanoids reach general availability",
      "First autonomous robotic surgical assistants trialed",
    ],
    status: "current",
  },
  {
    year: "2027–2028",
    phase: "Inflection Point",
    title: "Economic Viability",
    items: [
      "Humanoid labor cheaper than minimum wage for select tasks",
      "Robotic workforce exceeds 100,000 deployed units globally",
      "First household subscription robot services launch",
    ],
    status: "near",
  },
  {
    year: "2029–2030",
    phase: "Mass Market",
    title: "The Tipping Point",
    items: [
      "More humanoids manufactured than passenger cars annually",
      "General-purpose home robots under $30,000",
      "Autonomous humanoid teams operate space installations",
    ],
    status: "near",
  },
  {
    year: "2030+",
    phase: "Ubiquity",
    title: "A New Labor Paradigm",
    items: [
      "Robots perform 25% of global physical labor",
      "AI-human teams outperform humans alone in every sector",
      "New ethical and legal frameworks govern robot personhood",
    ],
    status: "future",
  },
];

const colorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  violet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
};

export default function FuturePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <Spotlight className="-top-40 right-0 md:right-40 md:-top-20" fill="cyan" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase mb-4">
              Future
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="text-5xl sm:text-6xl font-bold tracking-tight max-w-3xl"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
              The Decade That
              <br />
              Changes Everything
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 text-lg text-neutral-400 max-w-2xl leading-relaxed"
          >
            We are at an inflection point. The next ten years will see humanoid robots
            transition from research curiosity to the world's most transformative technology.
          </motion.p>
        </div>
      </section>

      {/* Animated stats */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-24"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} variants={fadeUp} custom={i}>
                <Card className="p-7 bg-white/[0.02] border-white/8 hover:border-white/15 transition-colors">
                  <div className={`inline-flex p-2.5 rounded-xl border ${colorMap[stat.color]} mb-5`}>
                    <Icon size={18} />
                  </div>
                  <div className="text-3xl font-bold text-white font-mono mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  </div>
                  <div className="text-xs text-neutral-500">{stat.label}</div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Roadmap
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">What Comes Next</h2>
        </motion.div>

        <div className="space-y-5">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Card
                className={`p-7 border transition-colors ${
                  m.status === "current"
                    ? "bg-cyan-500/5 border-cyan-500/20"
                    : m.status === "future"
                    ? "bg-white/[0.01] border-white/5"
                    : "bg-white/[0.02] border-white/8"
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-mono text-sm font-bold text-cyan-400">{m.year}</span>
                  <span className="text-xs text-white/30 uppercase tracking-wider">{m.phase}</span>
                  {m.status === "current" && (
                    <span className="flex items-center gap-1.5 text-xs bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 rounded-full px-2.5 py-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      Now
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-white mb-4">{m.title}</h3>
                <ul className="space-y-2">
                  {m.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-500/60 flex-shrink-0" />
                      <span className="text-sm text-neutral-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
