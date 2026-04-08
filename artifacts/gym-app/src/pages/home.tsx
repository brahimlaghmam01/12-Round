import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { Check, ArrowRight, Star } from "lucide-react";
import { motion, useInView, animate } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewportConfig } from "@/lib/animations";

// Animated number counter
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate(value) {
        if (ref.current) ref.current.textContent = Math.round(value) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

const PLANS = {
  monthly: [
    {
      name: "Starter Plan",
      price: 299,
      desc: "Begin your transformation with foundational training and gym access.",
      features: ["Full gym equipment access", "2 group sessions/week", "Personalized workout plan", "Progress tracking", "Nutrition guidance"],
    },
    {
      name: "Pro Plan",
      price: 599,
      desc: "Accelerate results with dedicated coaching and advanced programming.",
      features: ["Everything in Starter", "4 personal training sessions", "Advanced nutrition coaching", "Weekly check-ins", "Priority booking", "Body composition analysis"],
      highlight: true,
    },
    {
      name: "Elite Plan",
      price: 999,
      desc: "The full performance experience — unlimited access and 1-on-1 coaching.",
      features: ["Everything in Pro", "Unlimited personal training", "Custom meal plan", "24/7 coach access", "Exclusive gear & supplements", "VIP event access"],
    },
  ],
  annually: [
    {
      name: "Starter Plan",
      price: 249,
      desc: "Begin your transformation with foundational training and gym access.",
      features: ["Full gym equipment access", "2 group sessions/week", "Personalized workout plan", "Progress tracking", "Nutrition guidance"],
    },
    {
      name: "Pro Plan",
      price: 499,
      desc: "Accelerate results with dedicated coaching and advanced programming.",
      features: ["Everything in Starter", "4 personal training sessions", "Advanced nutrition coaching", "Weekly check-ins", "Priority booking", "Body composition analysis"],
      highlight: true,
    },
    {
      name: "Elite Plan",
      price: 849,
      desc: "The full performance experience — unlimited access and 1-on-1 coaching.",
      features: ["Everything in Pro", "Unlimited personal training", "Custom meal plan", "24/7 coach access", "Exclusive gear & supplements", "VIP event access"],
    },
  ],
};

const TESTIMONIALS = [
  { name: "Sarah J.", role: "Amateur Boxer", text: "IronForge rebuilt me from scratch. In 6 months my conditioning doubled. This isn't a gym — it's a proving ground.", rating: 5 },
  { name: "David M.", role: "Executive", text: "I was out of shape and intimidated. The coaching here is ruthless but entirely tailored. Lost 30kg and found my confidence.", rating: 5 },
  { name: "Elena R.", role: "Powerlifter", text: "Elite equipment, zero distractions, pure business. If you want to train hard without noise, this is the only place.", rating: 5 },
];

export default function Home() {
  const [billing, setBilling] = useState<"monthly" | "annually">("monthly");

  return (
    <div className="flex flex-col w-full overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative bg-[#0c0c0c] min-h-[calc(100vh-64px)] flex items-center overflow-hidden">
        {/* Animated orange-red blob */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            right: "8%",
            top: "50%",
            width: 560,
            height: 560,
            translateY: "-50%",
            background: "radial-gradient(circle, rgba(220,50,15,0.5) 0%, rgba(180,35,5,0.25) 40%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.04, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left */}
          <motion.div variants={stagger(0.12)} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Elite Training Facility
            </motion.div>

            <motion.h1 variants={fadeUp} className="mb-6 leading-tight">
              <span className="block text-white/80 font-normal text-3xl sm:text-4xl tracking-normal mb-1" style={{ fontFamily: "Inter, sans-serif", textTransform: "none", letterSpacing: "0" }}>
                Achieve Your
              </span>
              <span className="block text-red-500 font-black italic text-5xl sm:text-7xl" style={{ fontFamily: "Georgia, serif", lineHeight: 1 }}>
                FITNESS GOALS
              </span>
              <span className="block text-white font-bold text-2xl sm:text-3xl mt-1" style={{ fontFamily: "Inter, sans-serif", textTransform: "none" }}>
                With IronForge
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-gray-400 text-sm sm:text-base mb-8 max-w-md leading-relaxed">
              Join the IronForge community and transform your fitness journey. Our expert coaches and personalized programs are designed to help you achieve your goals and exceed your expectations.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <Link href="/inscription">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-sm uppercase tracking-wider shadow-lg shadow-red-500/25 cursor-pointer"
                >
                  Start Your Journey <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
              <Link href="/services">
                <motion.span
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.05)" }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center px-7 py-3.5 border border-white/20 text-white font-bold rounded-lg transition-all text-sm uppercase tracking-wider cursor-pointer"
                >
                  Explore Programs
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right — coach + badges */}
          <div className="relative flex justify-center items-end h-[460px] lg:h-[520px]">
            <motion.img
              src="/coach.png"
              alt="Elite Coach"
              className="relative z-10 h-full object-cover object-top drop-shadow-2xl"
              style={{ maxWidth: 360 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Floating badges */}
            {[
              { value: "+1300", label: "Positive Reviews", pos: "top-6 right-2" },
              { value: "+80", label: "Coaches", pos: "top-28 left-0" },
              { value: "+1000", label: "Workout Videos", pos: "bottom-28 left-0" },
              { value: "+1500", label: "Trainers", pos: "bottom-8 right-2" },
            ].map((badge, i) => (
              <motion.div
                key={badge.label}
                className={`absolute z-20 ${badge.pos} bg-black/70 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 text-center shadow-2xl`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.4, ease: "backOut" }}
                whileHover={{ scale: 1.07, borderColor: "rgba(239,68,68,0.4)" }}
              >
                <p className="text-red-400 font-black text-xl leading-none">{badge.value}</p>
                <p className="text-gray-400 text-[10px] uppercase tracking-wider mt-0.5">{badge.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#111] border-t border-b border-white/5 py-12">
        <motion.div
          className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {[
            { value: 96, suffix: "%", label: "Client Satisfaction", sub: "Members love their results" },
            { value: 5, suffix: "+", label: "Years of Experience", sub: "Proven track record" },
            { value: 800, suffix: "+", label: "Active Members", sub: "Thriving community" },
            { value: 7, suffix: "/7", label: "Days Open", sub: "Always available for you" },
          ].map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="flex flex-col items-center gap-1">
              <p className="text-3xl sm:text-4xl font-black text-red-500">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-white font-semibold text-sm">{stat.label}</p>
              <p className="text-gray-500 text-xs max-w-[160px] leading-relaxed">{stat.sub}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── SERVICES ── */}
      <section className="bg-[#f4f4f4] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-12" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl font-black text-gray-900 uppercase tracking-tight mb-3">
              Our <span className="text-red-500">Services</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 text-sm max-w-lg mx-auto">
              Access all of our services and choose the path that matches your goals.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {[
              { title: "LOSING WEIGHT", sub: "Customized fat-loss programs", img: "/service-pt.png", desc: "Sustainable weight loss with personalized programs designed to burn fat and build a leaner physique." },
              { title: "BUILDING MUSCLE", sub: "Strength & hypertrophy plans", img: "/service-group.png", desc: "Develop serious strength and muscle mass with expertly structured progressive overload programs." },
              { title: "HOME TRAINING", sub: "Train anywhere, anytime", img: "/service-pt.png", desc: "Effective workout plans requiring minimal equipment so you stay consistent wherever you are." },
              { title: "GYM PLAN", sub: "Your complete gym roadmap", img: "/service-group.png", desc: "Maximize every session with structured in-gym plans that guide you precisely towards your goals." },
            ].map((service) => (
              <motion.div key={service.title} variants={fadeUp}>
                <Link href="/services">
                  <motion.div
                    className="group bg-[#1a1a1a] overflow-hidden flex flex-col cursor-pointer rounded-lg"
                    whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <motion.img
                        src={service.img}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        style={{ opacity: 0.65 }}
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-black text-sm uppercase tracking-tight leading-tight">{service.title}</h3>
                        <p className="text-red-400 text-xs mt-0.5">{service.sub}</p>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">{service.desc}</p>
                      <div className="inline-flex items-center text-red-400 font-bold text-xs uppercase tracking-wider gap-1 group-hover:gap-2 transition-all duration-200">
                        Learn More <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── COACH TEASER ── */}
      <section className="bg-[#0c0c0c] py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={slideLeft} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <div className="relative">
              <div className="absolute -inset-3 rounded-xl bg-red-500/10 blur-xl" />
              <motion.img
                src="/coach.png"
                alt="Head Coach"
                className="relative w-full object-cover rounded-xl shadow-2xl"
                style={{ maxHeight: 500, objectPosition: "top" }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur border border-white/10 rounded-lg px-5 py-3">
                <p className="text-white font-black text-lg">Marcus Thorne</p>
                <p className="text-red-400 text-xs uppercase tracking-widest font-bold">Head of Performance</p>
              </div>
            </div>
          </motion.div>
          <motion.div variants={slideRight} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <p className="text-red-500 font-bold uppercase tracking-widest text-sm mb-3">Meet the Coach</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tight mb-6">
              Master Your <span className="text-red-500">Machine</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              "I don't build gym routines. I build athletes. Whether you're fighting for a world title or fighting for your life, the methodology is the same: unyielding discipline and precise execution."
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              With over a decade of elite strength and conditioning experience, Marcus brings professional athletic protocols to anyone willing to put in the work.
            </p>
            <div className="flex gap-6 mb-8">
              {[{ v: "12+", l: "Years Exp." }, { v: "500+", l: "Athletes" }].map((s) => (
                <div key={s.l} className="bg-white/5 border border-white/10 rounded-lg px-5 py-4 text-center">
                  <p className="text-2xl font-black text-white">{s.v}</p>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">{s.l}</p>
                </div>
              ))}
            </div>
            <Link href="/coach">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-sm uppercase tracking-wider shadow-lg shadow-red-500/20 cursor-pointer"
              >
                Meet the Coach <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-[#111] py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-12" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight mb-3">
              Real <span className="text-red-500">Results</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 text-sm">What our members say after putting in the work.</motion.p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.4)" }}
                className="bg-[#161616] border border-white/8 rounded-xl p-7 flex flex-col transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-red-500 text-red-500" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic mb-6 flex-1">"{t.text}"</p>
                <div className="border-t border-white/8 pt-4">
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-red-400 text-xs uppercase tracking-widest font-medium mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PLANS ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-10" variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl font-black text-gray-900 uppercase tracking-tight mb-3">
              Our <span className="text-red-500">Plans</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 text-sm max-w-lg mx-auto mb-6">
              Select the plan that fits your fitness goals. Our coaches guide you every step of the way.
            </motion.p>
            <motion.div variants={fadeUp} className="inline-flex rounded-full overflow-hidden border border-red-500 p-0.5 bg-red-500/5">
              {(["monthly", "annually"] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setBilling(b)}
                  className={`px-6 py-2 text-sm font-bold uppercase tracking-wider rounded-full transition-all duration-300 ${
                    billing === b ? "bg-red-500 text-white shadow" : "text-red-500 hover:bg-red-50"
                  }`}
                >
                  {b === "monthly" ? "Monthly" : "Annually"}
                  {b === "annually" && <span className="ml-1.5 text-[10px] bg-green-500 text-white px-1.5 py-0.5 rounded-full font-black">-17%</span>}
                </button>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {PLANS[billing].map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                whileHover={plan.highlight ? {} : { y: -4 }}
                className={`border-2 rounded-2xl p-8 flex flex-col relative overflow-hidden transition-shadow ${
                  plan.highlight
                    ? "border-red-500 shadow-xl shadow-red-500/10 bg-gray-900 text-white"
                    : "border-gray-200 hover:border-gray-300 hover:shadow-lg"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <p className={`text-xs uppercase tracking-widest mb-2 font-medium ${plan.highlight ? "text-red-400" : "text-gray-400"}`}>Package</p>
                <h3 className={`text-xl font-black uppercase tracking-tight mb-4 ${plan.highlight ? "text-white" : "text-gray-900"}`}>{plan.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className={`text-4xl font-black ${plan.highlight ? "text-white" : "text-gray-900"}`}>{plan.price}</span>
                  <span className={`text-sm mb-1 ${plan.highlight ? "text-gray-400" : "text-gray-400"}`}>MAD/{billing === "monthly" ? "mo" : "mo"}</span>
                </div>
                <p className={`text-sm mb-6 leading-relaxed ${plan.highlight ? "text-gray-400" : "text-gray-500"}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm">
                      <span className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${plan.highlight ? "bg-red-500" : "bg-red-100"}`}>
                        <Check className={`h-2.5 w-2.5 ${plan.highlight ? "text-white" : "text-red-500"}`} strokeWidth={3} />
                      </span>
                      <span className={plan.highlight ? "text-gray-300" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/inscription">
                  <motion.span
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`block w-full py-3 text-center text-sm font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer ${
                      plan.highlight
                        ? "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/25"
                        : "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                    }`}
                  >
                    Get Started
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="relative bg-gradient-to-br from-red-600 to-red-800 py-20 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <motion.div
          className="max-w-3xl mx-auto px-6 relative z-10"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Ready to Forge Your Legacy?
          </motion.h2>
          <motion.p variants={fadeUp} className="text-red-100 text-base mb-8 max-w-lg mx-auto">
            Stop making excuses. Start making progress. Join today or book a session with our coach.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/inscription">
              <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-red-600 font-black rounded-lg hover:bg-gray-100 transition-colors text-sm uppercase tracking-wider cursor-pointer shadow-xl">
                Start Inscription
              </motion.span>
            </Link>
            <Link href="/reservation">
              <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-flex items-center justify-center px-8 py-3.5 bg-black/30 border border-white/30 text-white font-black rounded-lg hover:bg-black/50 transition-colors text-sm uppercase tracking-wider cursor-pointer backdrop-blur">
                Book Coach
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
