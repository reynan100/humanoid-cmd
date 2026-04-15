"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { Calendar, ChevronRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const timeline = [
  {
    year: "1927",
    title: "Maria — Fritz Lang's Metropolis",
    body: "Science fiction first captured the world's imagination with a humanoid robot. Maria becomes the blueprint for all mechanical humans that follow.",
    color: "border-violet-500/40",
    dot: "bg-violet-500",
  },
  {
    year: "1973",
    title: "WABOT-1, Waseda University",
    body: "The first full-scale humanoid robot. WABOT-1 could walk, communicate in Japanese, and measure distances with artificial eyes. A genuine engineering milestone.",
    color: "border-blue-500/40",
    dot: "bg-blue-500",
  },
  {
    year: "2000",
    title: "Honda ASIMO",
    body: "Honda's ASIMO could walk at 1.6 km/h, climb stairs, and recognize faces. The world finally believed humanoids were possible outside a lab.",
    color: "border-cyan-500/40",
    dot: "bg-cyan-500",
  },
  {
    year: "2013",
    title: "Boston Dynamics Atlas",
    body: "DARPA's Atlas project redefined what bipedal locomotion could be. Hydraulically powered, it handled rough terrain and tool use with eerie fluidity.",
    color: "border-cyan-500/40",
    dot: "bg-cyan-400",
  },
  {
    year: "2016",
    title: "Sophia by Hanson Robotics",
    body: "Sophia became the first robot citizen (Saudi Arabia, 2017) and sparked a global conversation about robot rights, AI ethics, and the uncanny valley.",
    color: "border-emerald-500/40",
    dot: "bg-emerald-500",
  },
  {
    year: "2021",
    title: "Tesla AI Day — Optimus Announced",
    body: "Elon Musk announces Tesla Bot (Optimus), claiming it will be the most important product in Tesla's history. The humanoid race enters the consumer era.",
    color: "border-orange-500/40",
    dot: "bg-orange-500",
  },
  {
    year: "2023",
    title: "Commercial Deployment Begins",
    body: "Agility Robotics deploys Digit in Amazon warehouses. Figure AI raises $675M. The humanoid robot transitions from research project to commercial product.",
    color: "border-cyan-500/40",
    dot: "bg-cyan-400",
  },
  {
    year: "2025",
    title: "The Humanoid Era",
    body: "Over 38 companies compete in humanoid robotics. Tesla, Boston Dynamics, Figure, Unitree, and Apptronik race to define the next trillion-dollar industry.",
    color: "border-white/20",
    dot: "bg-white",
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="relative pl-10 pb-10"
    >
      {/* Vertical line */}
      <div className="absolute left-3 top-6 bottom-0 w-px bg-white/8" />
      {/* Dot */}
      <div className={`absolute left-[7px] top-1.5 w-3 h-3 rounded-full ${item.dot} shadow-[0_0_8px_2px] opacity-80`} />

      <Card className={`bg-white/[0.02] border ${item.color} p-6 hover:bg-white/[0.04] transition-colors`}>
        <div className="flex items-center gap-2 mb-3">
          <Calendar size={13} className="text-white/30" />
          <span className="text-xs font-mono text-cyan-400 font-bold">{item.year}</span>
        </div>
        <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
        <p className="text-sm text-neutral-400 leading-relaxed">{item.body}</p>
      </Card>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <div className="absolute inset-0 bg-[#0A0A0B]/80" />
        <Spotlight className="-top-40 left-0 md:left-80 md:-top-20" fill="cyan" />

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase mb-4">
              About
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
              Machines Built
              <br />
              in Our Image
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 text-lg text-neutral-400 max-w-2xl leading-relaxed"
          >
            Humanoid robots are bipedal machines engineered to operate in spaces designed
            for humans — using our doors, stairs, tools, and vehicles. From science fiction
            to factory floors, here's how we got here.
          </motion.p>
        </div>
      </section>

      {/* What are humanoid robots */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24"
        >
          {[
            {
              title: "General Purpose",
              body: "Unlike task-specific robots, humanoids handle diverse environments without hardware redesigns — from warehouses to operating rooms.",
            },
            {
              title: "Human-Compatible",
              body: "They use the same infrastructure we already built: doors, stairs, vehicles, tools. No changes needed to the world around us.",
            },
            {
              title: "AI-Native",
              body: "Large vision-language models give humanoids contextual understanding and the ability to follow natural language instructions in real time.",
            },
          ].map((card, i) => (
            <motion.div key={card.title} variants={fadeUp} custom={i}>
              <Card className="p-8 bg-white/[0.02] border-white/8 h-full hover:border-cyan-500/20 transition-colors">
                <ChevronRight size={18} className="text-cyan-400 mb-4" />
                <h3 className="text-base font-semibold text-white mb-3">{card.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{card.body}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase">
            Timeline
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            A Century of Progress
          </h2>
        </motion.div>

        <div className="max-w-3xl">
          {timeline.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
