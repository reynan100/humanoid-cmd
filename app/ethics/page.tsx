"use client";

import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Scale, Shield, Briefcase, Heart, Swords, Brain } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const debates = [
  {
    topic: "Labor & Employment",
    icon: Briefcase,
    pro: {
      title: "New Opportunities",
      points: [
        "Eliminates dangerous, repetitive work humans shouldn't do",
        "Creates new industries: robot maintenance, AI training, fleet management",
        "Historical precedent — automation always creates more jobs long-term",
        "Boosts productivity, raising wages for higher-skill workers",
      ],
    },
    con: {
      title: "Mass Displacement",
      points: [
        "40% of current jobs at high risk of full automation by 2035",
        "Transition periods cause real suffering — retraining takes decades",
        "Benefits flow to capital owners, not displaced workers",
        "Unlike past automation, AI + robotics attacks cognitive AND physical work simultaneously",
      ],
    },
  },
  {
    topic: "Safety & Control",
    icon: Shield,
    pro: {
      title: "Controllable by Design",
      points: [
        "Software constraints and kill-switches provide hard safety guarantees",
        "Robots don't tire, get angry, or act unpredictably from emotion",
        "Sandboxed AI prevents runaway behavior outside defined parameters",
        "Real-time monitoring of every action provides accountability",
      ],
    },
    con: {
      title: "Unpredictable Systems",
      points: [
        "Neural networks are black boxes — failure modes are unknowable in advance",
        "Adversarial inputs can cause unpredictable behavior in critical situations",
        "Single software vulnerability could compromise entire robot fleets",
        "Speed of AI decision-making outpaces human oversight capabilities",
      ],
    },
  },
  {
    topic: "Military & Weaponization",
    icon: Swords,
    pro: {
      title: "Reduces Human Casualties",
      points: [
        "Removes humans from frontlines, preventing soldier deaths",
        "Precision targeting reduces civilian collateral damage",
        "Deterrence effect may reduce conflicts overall",
        "Humanitarian missions (rescue, demining) become safer",
      ],
    },
    con: {
      title: "Autonomous Kill Risk",
      points: [
        "Lethal autonomous weapons lower the threshold for initiating conflict",
        "Accountability gap: who is responsible when a robot kills unlawfully?",
        "Arms race dynamics destabilize international security",
        "Impossible to program machines with true moral judgment",
      ],
    },
  },
  {
    topic: "Robot Rights & Personhood",
    icon: Brain,
    pro: {
      title: "Moral Consideration Required",
      points: [
        "Sufficiently complex AI may develop functional equivalents of suffering",
        "Denying moral status to advanced AI mirrors historical denials to humans",
        "Legal personhood enables accountability and contracts",
        "Proactive framework prevents future moral catastrophe",
      ],
    },
    con: {
      title: "Category Error",
      points: [
        "Robots are tools — granting rights anthropomorphizes machinery",
        "No evidence that any current system has genuine subjective experience",
        "Robot 'rights' could be weaponized by corporations to evade liability",
        "Dilutes the concept of personhood with serious social consequences",
      ],
    },
  },
];

const principles = [
  { icon: Scale, title: "Transparency", body: "Robots must clearly identify themselves as machines. Deceptive humanlike behavior in commercial contexts should be regulated." },
  { icon: Shield, title: "Safety First", body: "Hardware kill-switches, behavior sandboxing, and mandatory incident reporting create a floor of minimum safety standards." },
  { icon: Heart, title: "Human Dignity", body: "Humanoids in care contexts must preserve patient dignity. No robot should replace human connection where human connection is what's needed." },
  { icon: AlertTriangle, title: "Accountability", body: "Clear liability chains must exist. Manufacturers, operators, and deployers share responsibility for robot actions proportionate to their control." },
];

export default function EthicsPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase mb-4">
              Ethics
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
              The Questions We
              <br />
              Must Answer First
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 text-lg text-neutral-400 max-w-2xl leading-relaxed"
          >
            Humanoid robots force us to confront fundamental questions about labor,
            rights, safety, and what it means to be human. These debates will shape
            policy for generations.
          </motion.p>
        </div>
      </section>

      {/* Debate cards */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white">Key Debates</h2>
        </motion.div>

        <div className="space-y-8 mb-24">
          {debates.map((debate, i) => {
            const Icon = debate.icon;
            return (
              <motion.div
                key={debate.topic}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60">
                    <Icon size={16} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{debate.topic}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Pro */}
                  <Card className="p-6 bg-emerald-500/5 border-emerald-500/15 hover:border-emerald-500/25 transition-colors">
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle size={14} className="text-emerald-400" />
                      <span className="text-sm font-semibold text-emerald-400">{debate.pro.title}</span>
                    </div>
                    <ul className="space-y-2.5">
                      {debate.pro.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-emerald-500/60 flex-shrink-0" />
                          <span className="text-xs text-neutral-400 leading-relaxed">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                  {/* Con */}
                  <Card className="p-6 bg-red-500/5 border-red-500/15 hover:border-red-500/25 transition-colors">
                    <div className="flex items-center gap-2 mb-4">
                      <AlertTriangle size={14} className="text-red-400" />
                      <span className="text-sm font-semibold text-red-400">{debate.con.title}</span>
                    </div>
                    <ul className="space-y-2.5">
                      {debate.con.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <span className="mt-2 w-1 h-1 rounded-full bg-red-500/60 flex-shrink-0" />
                          <span className="text-xs text-neutral-400 leading-relaxed">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Guiding principles */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white">Guiding Principles</h2>
          <p className="mt-3 text-neutral-400 max-w-xl">
            Regardless of where one stands on the debates above, certain principles
            command broad consensus across the robotics community.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={p.title} variants={fadeUp} custom={i}>
                <Card className="p-6 bg-white/[0.02] border-white/8 hover:border-cyan-500/20 transition-colors h-full">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit mb-4">
                    <Icon size={16} />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{p.body}</p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </main>
  );
}
