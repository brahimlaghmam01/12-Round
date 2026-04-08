import { Link } from "wouter";
import { ArrowRight, Trophy, Target, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewportConfig } from "@/lib/animations";

const CERTS = [
  "Certified Strength and Conditioning Specialist (CSCS)",
  "USA Weightlifting Level 2 Coach",
  "Precision Nutrition Level 1",
  "CrossFit Level 3 Trainer",
  "Former Professional Powerlifter (Total: 1,850 lbs)",
];

export default function CoachPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero */}
      <section className="relative bg-[#0c0c0c] py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <motion.div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(220,50,15,0.2) 0%, transparent 70%)" }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={slideLeft} initial="hidden" animate="visible" className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Head Coach
            </div>

            <h1 className="text-6xl sm:text-7xl font-black text-white uppercase tracking-tight leading-none mb-2">
              Marcus<br /><span className="text-red-500">Thorne</span>
            </h1>
            <p className="text-gray-400 uppercase tracking-widest text-sm font-bold mb-8">Head of Performance</p>

            <blockquote className="border-l-2 border-red-500 pl-6 mb-8">
              <p className="text-gray-300 text-lg leading-relaxed italic">
                "There are no shortcuts to strength. No hacks for endurance. The only currency the body respects is consistency and effort under load."
              </p>
            </blockquote>

            <div className="flex flex-wrap gap-4 mb-8">
              {[{ v: "12+", l: "Years Experience" }, { v: "500+", l: "Athletes Built" }, { v: "3x", l: "National Champion" }].map((s) => (
                <motion.div key={s.l} whileHover={{ scale: 1.05, borderColor: "rgba(239,68,68,0.4)" }} className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-center min-w-[90px] transition-colors">
                  <p className="text-2xl font-black text-white">{s.v}</p>
                  <p className="text-gray-400 text-xs uppercase tracking-wider mt-0.5">{s.l}</p>
                </motion.div>
              ))}
            </div>

            <Link href="/reservation">
              <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-7 py-3.5 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-sm uppercase tracking-wider shadow-lg shadow-red-500/20 cursor-pointer">
                Train with Marcus <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          </motion.div>

          <motion.div variants={slideRight} initial="hidden" animate="visible" className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-red-500/8 blur-2xl" />
              <motion.img
                src="/coach.png"
                alt="Marcus Thorne"
                className="relative w-full object-cover object-top rounded-2xl shadow-2xl border border-white/5"
                style={{ maxHeight: 600 }}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & Credentials */}
      <section className="bg-[#111] border-t border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Target className="h-5 w-5 text-red-500" />
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tight">The Protocol</h2>
            </motion.div>
            <div className="space-y-5 text-gray-400 text-sm leading-relaxed">
              {[
                "My methodology is rooted in biomechanics and progressive overload. I don't care about fads, trends, or what looks good on social media. I care about what makes you stronger, faster, and harder to break.",
                "Every program is treated as a clinical prescription. We assess your baseline, identify the weak links in your kinetic chain, and systematically destroy those weaknesses through targeted stress and recovery.",
                "Expect to work harder than you ever have. Expect brutal honesty. And expect absolute, undeniable results.",
              ].map((p, i) => (
                <motion.p key={i} variants={fadeUp}>{p}</motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-red-500" />
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tight">Credentials</h2>
            </motion.div>
            <div className="space-y-3">
              {CERTS.map((cert, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ x: 4, borderColor: "rgba(239,68,68,0.3)" }}
                  className="flex items-center gap-4 bg-[#1a1a1a] border border-white/8 rounded-xl p-4 transition-all cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-4 w-4 text-red-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-300">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0c0c0c] py-16 border-t border-white/5">
        <motion.div
          className="max-w-3xl mx-auto px-6 text-center"
          variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}
        >
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-4">
            Ready to Train with Marcus?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 text-sm mb-8">
            Limited personal training slots available. Secure yours before they're gone.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link href="/reservation">
              <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-8 py-3.5 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-sm uppercase tracking-wider shadow-lg shadow-red-500/25 cursor-pointer">
                Book a Session <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
