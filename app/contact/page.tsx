"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { Send, Mail, MapPin, Clock, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const topics = [
  "General Inquiry",
  "Research Collaboration",
  "Press & Media",
  "Investment",
  "Speaking Engagement",
  "Other",
];

const info = [
  { icon: Mail, label: "Email", value: "hello@humanoid.ai" },
  { icon: MapPin, label: "Location", value: "San Francisco, CA" },
  { icon: Clock, label: "Response time", value: "Within 24 hours" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  }

  const inputClass =
    "w-full bg-white/[0.04] border border-white/10 text-white placeholder:text-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/10 transition-all duration-200";

  return (
    <main className="min-h-screen bg-[#0A0A0B] pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden py-28">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="cyan" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="show">
            <span className="inline-block text-xs font-mono font-semibold tracking-[0.2em] text-cyan-400 uppercase mb-4">
              Contact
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
              Let&apos;s Build the
              <br />
              Future Together
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 text-lg text-neutral-400 max-w-xl leading-relaxed"
          >
            Whether you&apos;re a researcher, investor, journalist, or just curious about
            humanoid robotics — we&apos;d love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Info */}
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {info.map(({ icon: Icon, label, value }) => (
              <Card key={label} className="p-6 bg-white/[0.02] border-white/8">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <Icon size={16} />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 mb-1">{label}</div>
                    <div className="text-sm text-white font-medium">{value}</div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Newsletter box */}
            <Card className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-600/5 border-cyan-500/20 mt-2">
              <h3 className="text-sm font-semibold text-white mb-2">Weekly Dispatch</h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Get the most important humanoid robotics news, research, and funding
                updates — every Thursday.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/10 text-white text-xs placeholder:text-white/25 rounded-lg px-3 py-2 outline-none focus:border-cyan-500/40 transition-colors"
                />
                <button className="bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-semibold px-3 py-2 rounded-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </Card>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="bg-white/[0.02] border-white/8 backdrop-blur-xl overflow-hidden">
              {/* Glass top bar */}
              <div className="h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500" />

              <div className="p-8">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs text-neutral-500 mb-2">Name *</label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Jane Smith"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-neutral-500 mb-2">Email *</label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="jane@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-neutral-500 mb-2">Topic</label>
                      <select
                        name="topic"
                        value={form.topic}
                        onChange={handleChange}
                        className={inputClass + " cursor-pointer"}
                      >
                        <option value="" className="bg-[#0A0A0B]">Select a topic</option>
                        {topics.map((t) => (
                          <option key={t} value={t} className="bg-[#0A0A0B]">{t}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-neutral-500 mb-2">Message *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us what's on your mind..."
                        className={inputClass + " resize-none"}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 disabled:cursor-not-allowed text-black font-semibold text-sm py-3 rounded-xl transition-colors duration-200"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Message <Send size={14} />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 flex flex-col items-center text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center">
                      <CheckCircle size={28} className="text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">Message Sent!</h3>
                    <p className="text-neutral-400 text-sm max-w-xs">
                      Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", topic: "", message: "" }); }}
                      className="mt-2 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
