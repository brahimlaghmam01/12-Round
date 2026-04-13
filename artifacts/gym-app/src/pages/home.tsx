import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { Check, ArrowRight, Star, ChevronDown } from "lucide-react";
import { motion, useInView, animate, useScroll, useTransform } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewportConfig } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";
import CoachVideos from "@/pages/VideoDisplay";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.8, ease: "easeOut",
      onUpdate(value) { if (ref.current) ref.current.textContent = Math.round(value) + suffix; },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Home() {
  const { t } = useLanguage();
  const [billing, setBilling] = useState<"monthly" | "annually">("monthly");
  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  // Parallax effects for gloves
  const gloveY1 = useTransform(scrollY, [0, 500], [0, -100]);
  const gloveY2 = useTransform(scrollY, [0, 500], [0, -150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.4]);

  const scrollToStats = () => {
    const statsSection = document.getElementById("stats-section");
    if (statsSection) {
      statsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col w-full overflow-x-hidden">

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative bg-[#0e0e0e] min-h-[calc(100vh-64px)] flex items-center overflow-hidden">
        {/* Gold radial glow */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{ right: "5%", top: "50%", width: 580, height: 580, translateY: "-50%", background: "radial-gradient(circle, rgba(212,167,20,0.35) 0%, rgba(180,130,10,0.15) 45%, transparent 70%)" }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <motion.div variants={stagger(0.12)} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {t.hero.badge}
            </motion.div>

            <motion.h1 variants={fadeUp} className="mb-6 leading-tight">
              <span className="block text-gray-400 font-normal text-2xl sm:text-3xl mb-1" style={{ fontFamily: "Inter, sans-serif", textTransform: "none", letterSpacing: "0" }}>
                {t.hero.line1}
              </span>
              <span className="block text-amber-400 font-black italic text-6xl sm:text-8xl" style={{ fontFamily: "Georgia, serif", lineHeight: 1 }}>
                {t.hero.line2}
              </span>
              <span className="block text-white font-bold text-2xl sm:text-3xl mt-2" style={{ fontFamily: "Inter, sans-serif", textTransform: "none" }}>
                {t.hero.line3}
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-gray-400 text-sm sm:text-base mb-8 max-w-md leading-relaxed">{t.hero.desc}</motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <Link href="/inscription">
                <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-amber-500 text-gray-900 font-black rounded-lg hover:bg-amber-400 transition-colors text-sm uppercase tracking-wider shadow-lg shadow-amber-500/20 cursor-pointer">
                  {t.hero.cta1} <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
              <Link href="/services">
                <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center justify-center px-7 py-3.5 border border-white/20 text-white font-bold rounded-lg hover:border-amber-400/60 hover:text-amber-400 transition-all text-sm uppercase tracking-wider cursor-pointer">
                  {t.hero.cta2}
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right — coach + gloves + badges */}
          <div className="relative flex justify-center items-end h-[460px] lg:h-[520px]">
            {/* Boxing gloves decoration */}
            <motion.div
              className="absolute left-[-20%] top-4 z-20 w-48 h-48 select-none pointer-events-none"
              style={{ y: gloveY1, filter: "drop-shadow(0 0 30px rgba(212,167,20,0.4))" }}
              animate={{ rotate: [-8, -4, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src="/realistic_boxing_glove.png" className="w-full h-full object-contain" alt="" />
            </motion.div>

            <motion.div
              className="absolute right-[-10%] bottom-32 z-20 w-40 h-40 select-none pointer-events-none"
              style={{ y: gloveY2, filter: "drop-shadow(0 0 25px rgba(212,167,20,0.3))" }}
              animate={{ rotate: [10, 5, 10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <img src="/realistic_boxing_glove.png" className="w-full h-full object-contain transform -scale-x-100" alt="" />
            </motion.div>

            <motion.img
              src="/coach.png"
              alt="Head Boxing Coach"
              className="relative z-10 h-full object-cover object-top drop-shadow-2xl"
              style={{ maxWidth: 360 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Stat badges */}
            {t.hero.badges.map((badge, i) => {
              const positions = ["top-6 right-2", "top-36 left-0", "bottom-32 left-0", "bottom-8 right-2"];
              return (
                <motion.div
                  key={badge.label}
                  className={`absolute z-20 ${positions[i]} bg-black/75 backdrop-blur-md border border-amber-400/20 rounded-xl px-4 py-3 text-center shadow-2xl`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.4, ease: "backOut" }}
                  whileHover={{ scale: 1.07, borderColor: "rgba(212,167,20,0.5)" }}
                >
                  <p className="text-amber-400 font-black text-xl leading-none">{badge.value}</p>
                  <p className="text-gray-400 text-[10px] uppercase tracking-wider mt-0.5">{badge.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer flex flex-col items-center gap-2"
          onClick={scrollToStats}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <span className="text-gray-500 text-[10px] uppercase tracking-[0.3em] font-bold">Explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border border-white/20 flex justify-center p-1.5"
          >
            <motion.div className="w-1 h-2 bg-amber-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <section id="stats-section" className="bg-[#141414] border-t border-b border-white/5 py-12">
        <motion.div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
          {t.stats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="flex flex-col items-center gap-1">
              <p className="text-3xl sm:text-4xl font-black text-amber-400">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-white font-semibold text-sm">{stat.label}</p>
              <p className="text-gray-500 text-xs max-w-[160px] leading-relaxed">{stat.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

     {/* ── SERVICES ── */}
<section className="bg-[#181818] py-24 relative overflow-hidden">

  {/* background glow */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-400/5 blur-3xl pointer-events-none" />

  <div className="max-w-7xl mx-auto px-6 relative z-10">

    {/* HEADER */}
    <motion.div
      className="text-center mb-14"
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
    >
      <motion.h2
        variants={fadeUp}
        className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight"
      >
        {t.services.title}{" "}
        <span className="text-amber-400">{t.services.highlight}</span>
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="text-gray-400 text-sm max-w-xl mx-auto mt-3"
      >
        {t.services.desc}
      </motion.p>
    </motion.div>

    {/* GRID */}
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
    >

      {t.services.items.map((service, i) => (
        <motion.div key={i} variants={fadeUp}>
          <Link href="/services">

            <motion.div
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="group bg-[#1a1a1a] border border-white/10 overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-all"
            >

              {/* IMAGE */}
              <div className="relative h-48 overflow-hidden bg-black">

                <motion.img
                  src={i % 2 === 0 ? "/service-pt.png" : "/service-group.png"}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-black/40 to-transparent" />

                {/* title */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-black text-sm uppercase tracking-wide">
                    {service.title}
                  </h3>

                  <p className="text-amber-400 text-xs mt-1">
                    {service.sub}
                  </p>
                </div>

              </div>

              {/* CONTENT */}
              <div className="p-5 flex flex-col justify-between min-h-[140px]">

                <p className="text-gray-400 text-xs leading-relaxed">
                  {service.desc}
                </p>

                <div className="mt-4 inline-flex items-center text-amber-400 font-bold text-xs uppercase tracking-wider group-hover:gap-2 gap-1 transition-all">
                  {t.services.learnMore}
                  <ArrowRight className="h-3 w-3" />
                </div>

              </div>

            </motion.div>

          </Link>
        </motion.div>
      ))}

    </motion.div>
  </div>
</section>

      {/* - videos - */}
      
      <CoachVideos/>

      {/* ── COACH TEASER ── */}
      
      <section className="bg-[#0e0e0e] py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-amber-400/8 blur-2xl" />
              <motion.img src="/coach.png" alt="Head Coach" className="relative w-full object-cover rounded-2xl shadow-2xl border border-white/5" style={{ maxHeight: 500, objectPosition: "top" }} whileHover={{ scale: 1.01 }} transition={{ duration: 0.4 }} />
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur border border-amber-400/20 rounded-xl px-5 py-3">
                <p className="text-white font-black text-lg">Marcus Thorne</p>
                <p className="text-amber-400 text-xs uppercase tracking-widest font-bold">{t.coachTeaser.badge}</p>
              </div>
            </div>
          </motion.div>
          <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-3">{t.coachTeaser.badge}</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-6">
              {t.coachTeaser.title} <span className="text-amber-400">{t.coachTeaser.highlight}</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4 italic border-l-2 border-amber-400 pl-4">{t.coachTeaser.p1}</p>
            <p className="text-gray-400 leading-relaxed mb-8">{t.coachTeaser.p2}</p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {t.coach_page.expertise.slice(0, 4).map((exp) => (
                <div key={exp.title} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-3 hover:border-amber-400/30 transition-colors">
                  <span className="text-2xl">{exp.icon}</span>
                  <div>
                    <p className="text-white font-bold text-xs uppercase tracking-tight">{exp.title}</p>
                    <p className="text-gray-500 text-[10px] uppercase tracking-widest">Specialist</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-5 mb-8">
              {t.coachTeaser.stats.map((s) => (
                <div key={s.l} className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-center hover:border-amber-400/30 transition-colors flex-1">
                  <p className="text-2xl font-black text-amber-400">{s.v}</p>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">{s.l}</p>
                </div>
              ))}
            </div>
            <Link href="/coach">
              <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-7 py-3.5 bg-amber-500 text-gray-900 font-black rounded-lg hover:bg-amber-400 transition-colors text-sm uppercase tracking-wider cursor-pointer">
                {t.coachTeaser.cta} <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-[#141414] py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-12" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-3">
              {t.testimonials.title} <span className="text-amber-400">{t.testimonials.highlight}</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 text-sm">{t.testimonials.sub}</motion.p>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            {t.testimonials.items.map((item, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -4, borderColor: "rgba(212,167,20,0.2)" }} className="bg-[#1a1a1a] border border-white/6 rounded-2xl p-7 flex flex-col transition-all">
                <div className="flex gap-1 mb-4">
                  {Array(item.rating).fill(0).map((_, j) => <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic mb-6 flex-1">"{item.text}"</p>
                <div className="border-t border-white/6 pt-4">
                  <p className="font-bold text-white text-sm">{item.name}</p>
                  <p className="text-amber-400 text-xs uppercase tracking-widest font-medium mt-0.5">{item.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PLANS ── */}
      <section className="bg-[#181818] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {t.plans.badge}
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-3">
              {t.plans.title} <span className="text-amber-400">{t.plans.highlight}</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 text-sm max-w-lg mx-auto mb-6">{t.plans.desc}</motion.p>
            <motion.div variants={fadeUp} className="inline-flex rounded-full overflow-hidden border border-amber-400/30 p-0.5 bg-amber-400/5">
              {(["monthly", "annually"] as const).map((b) => (
                <button key={b} onClick={() => setBilling(b)} className={`px-6 py-2 text-sm font-bold uppercase tracking-wider rounded-full transition-all duration-300 ${billing === b ? "bg-amber-500 text-gray-900 shadow" : "text-amber-400 hover:bg-amber-400/10"}`}>
                  {b === "monthly" ? t.plans.monthly : t.plans.annually}
                  {b === "annually" && <span className="ml-1.5 text-[10px] bg-green-500 text-white px-1.5 py-0.5 rounded-full font-black">{t.plans.savings}</span>}
                </button>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            {t.plans.items[billing].map((plan) => (
              <motion.div key={plan.name} variants={fadeUp} whileHover={!plan.highlight ? { y: -4 } : {}}
                className={`border-2 rounded-2xl p-8 flex flex-col relative overflow-hidden transition-shadow ${plan.highlight ? "border-amber-400 shadow-xl shadow-amber-400/10 bg-[#1e1a10]" : "border-white/8 bg-[#1a1a1a] hover:border-white/15 hover:shadow-lg"}`}
              >
                {plan.highlight && <div className="absolute top-4 right-4 bg-amber-500 text-gray-900 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">{t.plans.mostPopular}</div>}
                <p className={`text-xs uppercase tracking-widest mb-2 font-medium ${plan.highlight ? "text-amber-400" : "text-gray-500"}`}>{t.plans.packageLabel}</p>
                <h3 className={`text-xl font-black uppercase tracking-tight mb-4 ${plan.highlight ? "text-amber-400" : "text-white"}`}>{plan.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className={`text-4xl font-black ${plan.highlight ? "text-white" : "text-white"}`}>{t.plans.currency}{plan.price}</span>
                  <span className="text-sm mb-1 text-gray-500">/{t.plans.period_mo}</span>
                </div>
                <p className={`text-sm mb-6 leading-relaxed ${plan.highlight ? "text-gray-300" : "text-gray-500"}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <span className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${plan.highlight ? "bg-amber-500" : "bg-amber-500/15"}`}>
                        <Check className={`h-2.5 w-2.5 ${plan.highlight ? "text-gray-900" : "text-amber-400"}`} strokeWidth={3} />
                      </span>
                      <span className={plan.highlight ? "text-gray-300" : "text-gray-500"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/inscription">
                  <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className={`block w-full py-3 text-center text-sm font-black uppercase tracking-wider rounded-xl transition-colors cursor-pointer ${plan.highlight ? "bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-lg shadow-amber-500/20" : "border-2 border-white/20 text-white hover:border-amber-400 hover:text-amber-400"}`}
                  >
                    {t.plans.getStarted}
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="relative py-28 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/cta-bg.png" className="w-full h-full object-cover" alt="Boxing Team" />
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e0e] via-transparent to-[#0e0e0e]" />
        </div>
        
        <motion.div className="max-w-3xl mx-auto px-6 relative z-10" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
          <motion.div variants={fadeUp} className="text-6xl mb-6 select-none" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>🥊</motion.div>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight mb-6">
            {t.cta.title} <span className="text-amber-400">{t.cta.titleHighlight}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-gray-300 text-lg mb-10 max-w-xl mx-auto leading-relaxed">{t.cta.desc}</motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-5">
            <Link href="/inscription">
              <motion.span whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }} whileTap={{ scale: 0.95 }} className="inline-flex items-center justify-center px-10 py-4 bg-amber-500 text-gray-900 font-black rounded-xl hover:bg-amber-400 transition-all text-sm uppercase tracking-widest cursor-pointer shadow-lg shadow-amber-500/20">
                {t.cta.btn1}
              </motion.span>
            </Link>
            <Link href="/reservation">
              <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center justify-center px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-black rounded-xl hover:bg-white/20 transition-all text-sm uppercase tracking-widest cursor-pointer">
                {t.cta.btn2}
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
