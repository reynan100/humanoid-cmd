"use client";

import { motion } from "framer-motion";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { ArrowRight, ChevronDown, Bot, Cpu, Zap } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const stats = [
  { value: "38+", label: "Active Projects" },
  { value: "$12B", label: "2024 Investment" },
  { value: "2M+", label: "Units by 2030" },
];

const quickLinks = [
  { icon: Bot, label: "Meet the Robots", href: "/models" },
  { icon: Cpu, label: "Core Technologies", href: "/technology" },
  { icon: Zap, label: "The Future", href: "/future" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B]">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <Card className="relative flex-1 bg-[#0A0A0B]/80 border-white/5 rounded-none overflow-hidden flex flex-col">
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="cyan" />

          <div className="flex-1 max-w-7xl mx-auto w-full px-6 flex flex-col lg:flex-row items-center justify-between pt-28 pb-16 gap-8">
            {/* Left */}
            <div className="flex-1 max-w-xl z-10">
              <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-3 py-1 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  2025 — The Humanoid Era Begins
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                custom={1}
                initial="hidden"
                animate="show"
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                  The Future
                  <br />
                  Is Humanoid
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                custom={2}
                initial="hidden"
                animate="show"
                className="mt-6 text-lg text-neutral-400 leading-relaxed max-w-lg"
              >
                Machines built in our image, designed to live in our world.
                Explore the robots, technologies, and ideas reshaping civilization.
              </motion.p>

              <motion.div
                variants={fadeUp}
                custom={3}
                initial="hidden"
                animate="show"
                className="mt-10 flex flex-wrap gap-4"
              >
                <Link
                  href="/about"
                  className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-sm px-6 py-3 rounded-full transition-colors"
                >
                  Explore the World <ArrowRight size={16} />
                </Link>
                <Link
                  href="/models"
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-white border border-white/10 hover:border-white/30 px-6 py-3 rounded-full transition-all"
                >
                  Meet the Robots
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeUp}
                custom={4}
                initial="hidden"
                animate="show"
                className="mt-12 flex gap-8"
              >
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-white font-mono">{s.value}</div>
                    <div className="text-xs text-white/35 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — Spline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex-1 w-full max-w-2xl h-[480px] lg:h-[620px] relative"
            >
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0A0A0B] to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="pb-8 flex justify-center"
          >
            <a href="#explore" className="flex flex-col items-center gap-1 text-white/20 hover:text-white/50 transition-colors">
              <span className="text-[10px] font-mono tracking-widest">SCROLL</span>
              <ChevronDown size={14} className="animate-bounce" />
            </a>
          </motion.div>
        </Card>
      </section>

      {/* ── Quick Nav Cards ── */}
      <section id="explore" className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {quickLinks.map(({ icon: Icon, label, href }) => (
            <motion.div key={label} variants={fadeUp}>
              <Link href={href}>
                <Card className="group p-8 bg-white/[0.02] border-white/8 hover:border-cyan-500/30 hover:bg-white/[0.04] transition-all duration-300 cursor-pointer">
                  <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit mb-5 group-hover:bg-cyan-500/20 transition-colors">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{label}</h3>
                  <div className="flex items-center gap-1 text-sm text-cyan-400/60 group-hover:text-cyan-400 transition-colors">
                    Explore <ArrowRight size={14} />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}
