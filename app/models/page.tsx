"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { ExternalLink, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const robots = [
  {
    name: "Atlas",
    maker: "Boston Dynamics",
    year: "2013–2024",
    status: "Research",
    statusColor: "cyan",
    gradient: "from-cyan-500/20 via-blue-600/10 to-transparent",
    accentColor: "#00d4ff",
    description:
      "The most agile humanoid ever built. The all-electric Atlas demonstrates dynamic manipulation and whole-body locomotion that redefines the limits of bipedal robotics. It can parkour, do backflips, and manipulate objects with both hands simultaneously.",
    specs: [
      { label: "Height", value: "1.5 m" },
      { label: "Weight", value: "89 kg" },
      { label: "DoF", value: "28" },
      { label: "Runtime", value: "1 hr" },
    ],
    tags: ["Hydraulic → Electric", "Fully Autonomous", "Research Platform"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
  },
  {
    name: "Optimus Gen 2",
    maker: "Tesla",
    year: "2022–Present",
    status: "Production",
    statusColor: "emerald",
    gradient: "from-emerald-500/15 via-cyan-600/10 to-transparent",
    accentColor: "#10b981",
    description:
      "Tesla's bet on the $25 trillion labor market. Optimus Gen 2 features 11-DoF hands, walks at 1 m/s, and is trained on neural networks via human demonstrations. Designed for mass production from day one, Tesla targets 1,000 units in internal factories by 2025.",
    specs: [
      { label: "Height", value: "1.73 m" },
      { label: "Weight", value: "57 kg" },
      { label: "Speed", value: "1 m/s" },
      { label: "Payload", value: "20 kg" },
    ],
    tags: ["AI Vision", "11 DoF Hands", "Mass Production"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
  },
  {
    name: "Ameca",
    maker: "Engineered Arts",
    year: "2021–Present",
    status: "Commercial",
    statusColor: "violet",
    gradient: "from-violet-500/15 via-purple-600/10 to-transparent",
    accentColor: "#a78bfa",
    description:
      "The world's most expressive humanoid. Ameca features 27 facial actuators that produce human-like micro-expressions. Integrated with GPT-4 for conversation, it's deployed at museums, exhibitions, and enterprise demonstrations globally.",
    specs: [
      { label: "Expressions", value: "27 DoF" },
      { label: "AI", value: "GPT-4" },
      { label: "Vision", value: "4K cameras" },
      { label: "Voice", value: "Real-time" },
    ],
    tags: ["27 Facial DoF", "GPT-4 Integrated", "Commercial Ready"],
    image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=600&q=80",
  },
  {
    name: "Digit",
    maker: "Agility Robotics",
    year: "2020–Present",
    status: "Deployed",
    statusColor: "orange",
    gradient: "from-orange-500/15 via-amber-600/10 to-transparent",
    accentColor: "#f97316",
    description:
      "The first humanoid robot commercially deployed at scale. Over 500 Digit units operate in Amazon warehouses handling tote transport. With 4-hour battery life and hot-swap capability, Digit represents the first profitable humanoid labor deployment in history.",
    specs: [
      { label: "Height", value: "1.75 m" },
      { label: "Payload", value: "16 kg" },
      { label: "Runtime", value: "4 hrs" },
      { label: "Fleet", value: "500+" },
    ],
    tags: ["Amazon Deployed", "4hr Battery", "Hot-Swap Capable"],
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80",
  },
  {
    name: "Figure 02",
    maker: "Figure AI",
    year: "2024–Present",
    status: "Production",
    statusColor: "emerald",
    gradient: "from-blue-500/15 via-violet-600/10 to-transparent",
    accentColor: "#3b82f6",
    description:
      "Powered by OpenAI's models, Figure 02 can reason through tasks in natural language and explain its actions in real time. BMW selected it for factory trials in 2024. Figure AI raised $675M at a $2.6B valuation — the fastest fundraise in robotics history.",
    specs: [
      { label: "AI", value: "OpenAI" },
      { label: "Height", value: "1.70 m" },
      { label: "Weight", value: "60 kg" },
      { label: "Hands", value: "13 DoF" },
    ],
    tags: ["OpenAI Powered", "BMW Partner", "$675M Raised"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
  },
  {
    name: "Unitree H1",
    maker: "Unitree Robotics",
    year: "2023–Present",
    status: "Consumer",
    statusColor: "blue",
    gradient: "from-sky-500/15 via-blue-600/10 to-transparent",
    accentColor: "#0ea5e9",
    description:
      "The most affordable full-sized humanoid at $90K MSRP. H1 reaches 3.3 m/s, has an open SDK, and has spawned a global research community. Unitree's approach — ship first, iterate fast — mirrors the early consumer drone market and is disrupting larger incumbents.",
    specs: [
      { label: "Price", value: "$90K" },
      { label: "Speed", value: "3.3 m/s" },
      { label: "Height", value: "1.8 m" },
      { label: "Weight", value: "47 kg" },
    ],
    tags: ["Open SDK", "Fastest Humanoid", "Developer Friendly"],
    image: "https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80",
  },
];

const statusColors: Record<string, string> = {
  cyan: "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
  emerald: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  violet: "bg-violet-500/15 text-violet-400 border-violet-500/25",
  orange: "bg-orange-500/15 text-orange-400 border-orange-500/25",
  blue: "bg-blue-500/15 text-blue-400 border-blue-500/25",
};

export default function ModelsPage() {
  const [active, setActive] = useState(0);
  const robot = robots[active];

  return (
    <main className="min-h-screen bg-[#0A0A0B] pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <Spotlight className="-top-40 left-0 md:left-40 md:-top-20" fill="white" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase mb-4">
              Models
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
              Leaders of the
              <br />
              New Machine Age
            </span>
          </motion.h1>
        </div>
      </section>

      {/* Interactive selector */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Robot list */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {robots.map((r, i) => (
              <motion.button
                key={r.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setActive(i)}
                className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 ${
                  active === i
                    ? "bg-white/[0.06] border-white/15 text-white"
                    : "bg-transparent border-transparent text-white/40 hover:text-white/70 hover:border-white/8"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-sm">{r.name}</div>
                    <div className="text-xs text-white/35 mt-0.5">{r.maker}</div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusColors[r.statusColor]}`}>
                    {r.status}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`border-white/10 bg-gradient-to-br ${robot.gradient} bg-[#0A0A0B]/60 overflow-hidden`}>
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={robot.image}
                      alt={robot.name}
                      className="w-full h-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-white">{robot.name}</h2>
                        <p className="text-white/50 text-sm mt-1">{robot.maker} · {robot.year}</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full border font-medium ${statusColors[robot.statusColor]}`}>
                        {robot.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-7">
                    <p className="text-neutral-400 leading-relaxed text-sm">{robot.description}</p>

                    {/* Specs */}
                    <div className="mt-6 grid grid-cols-4 gap-3">
                      {robot.specs.map((s) => (
                        <div key={s.label} className="bg-white/[0.04] border border-white/8 rounded-xl p-3 text-center">
                          <div className="text-base font-bold text-white font-mono">{s.value}</div>
                          <div className="text-[10px] text-white/35 mt-0.5">{s.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {robot.tags.map((tag) => (
                        <span key={tag} className="text-xs text-white/50 bg-white/[0.05] border border-white/8 rounded-full px-3 py-1">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="mt-6 flex items-center gap-2 text-xs text-white/35 hover:text-white/70 transition-colors">
                      <ChevronRight size={13} /> Learn more
                      <ExternalLink size={11} />
                    </button>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}
