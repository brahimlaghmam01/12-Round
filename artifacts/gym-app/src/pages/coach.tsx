import { Link } from "wouter";
import { ArrowRight, Trophy, Target, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewportConfig } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";

export default function CoachPage() {
  const { t } = useLanguage();
  const cp = t.coach_page;

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero */}
      <section className="relative bg-[#0e0e0e] py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <motion.div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,167,20,0.15) 0%, transparent 70%)" }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={slideLeft} initial="hidden" animate="visible" className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />{cp.badge}
            </div>
            <h1 className="text-6xl sm:text-7xl font-black text-white uppercase tracking-tight leading-none mb-2">
              Marcus<br /><span className="text-amber-400">Thorne</span>
            </h1>
            <p className="text-gray-400 uppercase tracking-widest text-sm font-bold mb-8">{cp.role}</p>
            <blockquote className="border-l-2 border-amber-400 pl-6 mb-8">
              <p className="text-gray-300 text-base leading-relaxed italic">{cp.quote}</p>
            </blockquote>
            <div className="flex flex-wrap gap-4 mb-8">
              {cp.stats.map((s) => (
                <motion.div key={s.l} whileHover={{ scale: 1.05, borderColor: "rgba(212,167,20,0.4)" }} className="bg-white/4 border border-white/8 rounded-xl px-5 py-4 text-center min-w-[90px] transition-colors">
                  <p className="text-2xl font-black text-amber-400">{s.v}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mt-0.5">{s.l}</p>
                </motion.div>
              ))}
            </div>
            <Link href="/reservation">
              <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-500 text-gray-900 font-black rounded-lg hover:bg-amber-400 transition-colors text-sm uppercase tracking-wider cursor-pointer">
                {cp.cta} <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          </motion.div>
          <motion.div variants={slideRight} initial="hidden" animate="visible" className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-amber-400/6 blur-2xl" />
              <motion.img src="/coach.png" alt="Marcus Thorne" className="relative w-full object-cover object-top rounded-2xl shadow-2xl border border-white/5" style={{ maxHeight: 600 }} whileHover={{ scale: 1.01 }} transition={{ duration: 0.4 }} />
              {/* Boxing glove decoration */}
              <motion.div className="absolute top-4 right-4 text-5xl select-none" animate={{ y: [0, -6, 0], rotate: [10, 5, 10] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} style={{ filter: "drop-shadow(0 0 12px rgba(212,167,20,0.5))" }}>🥊</motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy & Credentials */}
      <section className="bg-[#131313] border-t border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center"><Target className="h-5 w-5 text-amber-400" /></div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tight">{cp.protocol}</h2>
            </motion.div>
            <div className="space-y-5 text-gray-400 text-sm leading-relaxed">
              {[cp.p1, cp.p2, cp.p3].map((p, i) => <motion.p key={i} variants={fadeUp}>{p}</motion.p>)}
            </div>
          </motion.div>
          <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center"><Trophy className="h-5 w-5 text-amber-400" /></div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tight">{cp.credentials}</h2>
            </motion.div>
            <div className="space-y-3">
              {cp.certs.map((cert, i) => (
                <motion.div key={i} variants={fadeUp} whileHover={{ x: 4, borderColor: "rgba(212,167,20,0.3)" }} className="flex items-center gap-4 bg-[#1a1a1a] border border-white/6 rounded-xl p-4 transition-all cursor-default">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center flex-shrink-0"><Shield className="h-4 w-4 text-amber-400" /></div>
                  <span className="text-sm font-medium text-gray-300">{cert}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-[#131313] border-t border-white/5 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-20" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3 mb-8 mx-auto max-w-md">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 flex items-center justify-center">
                <Target className="h-5 w-5 text-amber-400" />
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tight">{"My Expertise"}</h2>

            </motion.div>
            <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">Tailored programs for every goal. Professional methodology meets personal transformation.</motion.p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {cp.expertise.map((exp, i) => (
              <motion.div key={i} variants={slideLeft} initial="hidden" whileInView="visible" whileHover={{ y: -8 }} viewport={viewportConfig} className="group bg-[#1a1a1a] border border-white/6 rounded-2xl p-8 cursor-default hover:border-amber-400/40 transition-all">
                <div className="text-4xl mb-4 select-none">{exp.icon}</div>
                <h3 className="text-xl font-black text-white uppercase tracking-tight mb-3 group-hover:text-amber-400 transition-colors">{exp.title}</h3>
                <p className="text-gray-400 leading-relaxed">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0e0e0e] py-16 border-t border-white/5">
        <motion.div className="max-w-3xl mx-auto px-6 text-center" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
          <motion.div variants={fadeUp} className="text-5xl mb-4 select-none">🥊</motion.div>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-4">{cp.readyTitle}</motion.h2>
          <motion.p variants={fadeUp} className="text-gray-400 text-sm mb-8">{cp.readyDesc}</motion.p>
          <motion.div variants={fadeUp}>
            <Link href="/reservation">
              <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-500 text-gray-900 font-black rounded-lg hover:bg-amber-400 transition-colors text-sm uppercase tracking-wider cursor-pointer shadow-lg shadow-amber-500/20">
                {cp.cta} <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

