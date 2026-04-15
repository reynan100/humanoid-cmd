"use client";

import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Brain, Eye, Zap, Hand, Radio, Cpu, Activity, Network } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const technologies = [
  {
    icon: Brain,
    title: "Foundation AI Models",
    description: "Large vision-language models enable semantic understanding of environments. Robots reason, plan, and follow natural language instructions in real time.",
    detail: "GPT-4V, Gemini, RT-2",
    color: "cyan",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Stereo cameras, LiDAR, and depth sensors produce live 3D maps. Semantic segmentation identifies objects, surfaces, and human poses at 60 fps.",
    detail: "SLAM, NeRF, 3DGS",
    color: "blue",
  },
  {
    icon: Zap,
    title: "Electric Actuators",
    description: "High-torque servo motors and linear actuators replace hydraulics. Brushless DC motors with planetary gearboxes deliver precise, quiet joint control.",
    detail: "< 5ms latency",
    color: "violet",
  },
  {
    icon: Hand,
    title: "Dexterous Manipulation",
    description: "Multi-fingered hands with tactile pressure sensors grasp fragile objects, use tools, and perform surgical-precision tasks previously impossible for robots.",
    detail: "11–16 DoF per hand",
    color: "cyan",
  },
  {
    icon: Activity,
    title: "Whole-Body Control",
    description: "Real-time trajectory optimization across 30–50 joints keeps balance during manipulation on uneven terrain — even after unexpected pushes.",
    detail: "1kHz control loop",
    color: "blue",
  },
  {
    icon: Radio,
    title: "Sensor Fusion",
    description: "IMUs, joint encoders, skin tactile arrays, and visual data merge via Kalman filters to give robots a rich proprioceptive sense of their own bodies.",
    detail: "Multi-modal fusion",
    color: "violet",
  },
  {
    icon: Cpu,
    title: "Edge Inference",
    description: "Onboard GPUs and custom NPUs run neural networks without cloud dependency. Nvidia Jetson Thor and custom chips achieve sub-50ms inference.",
    detail: "1000 TOPS onboard",
    color: "cyan",
  },
  {
    icon: Network,
    title: "Sim-to-Real Transfer",
    description: "Robots train billions of hours in physics-accurate simulation using domain randomization. Behaviors transfer to real hardware with minimal fine-tuning.",
    detail: "Isaac Sim, MuJoCo",
    color: "blue",
  },
];

const colorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  violet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
};

const glowMap: Record<string, string> = {
  cyan: "group-hover:border-cyan-500/30",
  blue: "group-hover:border-blue-500/30",
  violet: "group-hover:border-violet-500/30",
};

export default function TechnologyPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <Spotlight className="-top-40 right-0 md:right-60 md:-top-20" fill="blue" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase mb-4">
              Technology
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
              Eight Pillars of the
              <br />
              Humanoid Stack
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 text-lg text-neutral-400 max-w-2xl leading-relaxed"
          >
            No single breakthrough made humanoids possible. It took simultaneous
            convergence across AI, hardware, materials science, and control theory.
          </motion.p>
        </div>
      </section>

      {/* Tech grid */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {technologies.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <motion.div key={tech.title} variants={fadeUp} custom={i} className="h-full">
                <Card
                  className={`group h-full bg-white/[0.02] border-white/8 hover:bg-white/[0.04] transition-all duration-300 ${glowMap[tech.color]}`}
                >
                  <CardHeader>
                    <div className={`inline-flex p-2.5 rounded-xl border ${colorMap[tech.color]} mb-3 w-fit`}>
                      <Icon size={18} />
                    </div>
                    <CardTitle className="text-sm font-semibold text-white leading-snug">
                      {tech.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-xs text-neutral-400 leading-relaxed mb-4">
                      {tech.description}
                    </CardDescription>
                    <span className="text-[10px] font-mono text-cyan-400/60 bg-cyan-500/5 border border-cyan-500/15 rounded-full px-2.5 py-1">
                      {tech.detail}
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Convergence callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20"
        >
          <Card className="bg-gradient-to-br from-cyan-500/5 to-blue-600/5 border-cyan-500/15 p-10">
            <blockquote className="border-l-2 border-cyan-500 pl-8 max-w-3xl">
              <p className="text-xl text-white/70 italic leading-relaxed">
                "We are witnessing the convergence of AI, robotics, and advanced
                manufacturing into a single product category that could be larger
                than the smartphone industry."
              </p>
              <footer className="mt-4 text-sm text-white/35">
                — Jensen Huang, CEO of NVIDIA
              </footer>
            </blockquote>
          </Card>
        </motion.div>
      </section>
    </main>
  );
}
