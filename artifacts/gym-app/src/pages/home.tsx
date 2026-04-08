import { Link } from "wouter";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";

const PLANS = {
  monthly: [
    {
      name: "Starter Plan",
      price: "299",
      description: "Begin your transformation with foundational training and gym access.",
      features: [
        "Access to all gym equipment",
        "2 group sessions per week",
        "Personalized workout plan",
        "Progress tracking",
        "Nutrition guidance",
      ],
    },
    {
      name: "Pro Plan",
      price: "599",
      description: "Accelerate results with dedicated coaching and advanced programming.",
      features: [
        "Everything in Starter",
        "4 personal training sessions",
        "Advanced nutrition coaching",
        "Weekly progress check-ins",
        "Priority booking",
        "Body composition analysis",
      ],
      highlight: true,
    },
    {
      name: "Elite Plan",
      price: "999",
      description: "The full performance experience with unlimited access and 1-on-1 coaching.",
      features: [
        "Everything in Pro",
        "Unlimited personal training",
        "Custom meal plan",
        "24/7 coach availability",
        "Exclusive gear & supplements",
        "VIP access to all events",
      ],
    },
  ],
  annually: [
    {
      name: "Starter Plan",
      price: "249",
      description: "Begin your transformation with foundational training and gym access.",
      features: [
        "Access to all gym equipment",
        "2 group sessions per week",
        "Personalized workout plan",
        "Progress tracking",
        "Nutrition guidance",
      ],
    },
    {
      name: "Pro Plan",
      price: "499",
      description: "Accelerate results with dedicated coaching and advanced programming.",
      features: [
        "Everything in Starter",
        "4 personal training sessions",
        "Advanced nutrition coaching",
        "Weekly progress check-ins",
        "Priority booking",
        "Body composition analysis",
      ],
      highlight: true,
    },
    {
      name: "Elite Plan",
      price: "849",
      description: "The full performance experience with unlimited access and 1-on-1 coaching.",
      features: [
        "Everything in Pro",
        "Unlimited personal training",
        "Custom meal plan",
        "24/7 coach availability",
        "Exclusive gear & supplements",
        "VIP access to all events",
      ],
    },
  ],
};

export default function Home() {
  const [billing, setBilling] = useState<"monthly" | "annually">("monthly");

  return (
    <div className="flex flex-col w-full">

      {/* ── HERO ── */}
      <section className="relative bg-[#0f0f0f] min-h-[calc(100vh-64px)] flex items-center overflow-hidden">
        {/* Orange radial blob */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(220,60,20,0.45) 0%, rgba(180,40,10,0.2) 40%, transparent 70%)",
            right: "5%",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left — text */}
          <div>
            <h1 className="text-5xl sm:text-6xl font-black leading-tight mb-6 uppercase tracking-tight">
              <span className="block text-white font-light text-4xl sm:text-5xl normal-case tracking-normal mb-1" style={{ fontStyle: "normal", textTransform: "none", letterSpacing: "0" }}>
                Achieve Your
              </span>
              <span className="block text-red-500 italic text-6xl sm:text-7xl" style={{ fontFamily: "'Georgia', serif" }}>
                FITNESS GOALS
              </span>
              <span className="block text-white text-3xl sm:text-4xl normal-case font-bold tracking-tight" style={{ textTransform: "none" }}>
                With IronForge
              </span>
            </h1>

            <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-md leading-relaxed">
              Join the IronForge community and transform your fitness journey. Our expert coaches and personalized programs are designed to help you achieve your goals and exceed your expectations. Ready to make a change?
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/inscription"
                className="inline-flex items-center justify-center px-8 py-3 bg-red-500 text-white font-bold rounded hover:bg-red-600 transition-colors text-sm uppercase tracking-wider"
              >
                Start Your Journey
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-3 border border-white/30 text-white font-bold rounded hover:border-white/60 transition-colors text-sm uppercase tracking-wider"
              >
                Explore Programs
              </Link>
            </div>
          </div>

          {/* Right — coach photo + floating badges */}
          <div className="relative flex justify-center items-end h-[480px] lg:h-[520px]">
            {/* Coach image */}
            <img
              src="/coach.png"
              alt="Elite Coach"
              className="relative z-10 h-full object-cover object-top drop-shadow-2xl"
              style={{ maxWidth: "380px" }}
            />

            {/* Floating badges */}
            <div className="absolute top-6 right-4 z-20 bg-[#1a1a1a]/90 backdrop-blur border border-white/10 rounded-lg px-4 py-3 text-center shadow-xl">
              <p className="text-red-400 font-black text-2xl">+1300</p>
              <p className="text-gray-400 text-xs uppercase tracking-wider">Positive Reviews</p>
            </div>

            <div className="absolute top-32 left-0 z-20 bg-[#1a1a1a]/90 backdrop-blur border border-white/10 rounded-lg px-4 py-3 text-center shadow-xl">
              <p className="text-red-400 font-black text-2xl">+80</p>
              <p className="text-gray-400 text-xs uppercase tracking-wider">Coaches</p>
            </div>

            <div className="absolute bottom-28 left-0 z-20 bg-[#1a1a1a]/90 backdrop-blur border border-white/10 rounded-lg px-4 py-3 text-center shadow-xl">
              <p className="text-red-400 font-black text-2xl">+1000</p>
              <p className="text-gray-400 text-xs uppercase tracking-wider">Workout Videos</p>
            </div>

            <div className="absolute bottom-8 right-4 z-20 bg-[#1a1a1a]/90 backdrop-blur border border-white/10 rounded-lg px-4 py-3 text-center shadow-xl">
              <p className="text-red-400 font-black text-2xl">+1500</p>
              <p className="text-gray-400 text-xs uppercase tracking-wider">Trainers</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#141414] border-t border-b border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "96%", label: "Client Satisfaction", sub: "Our Members Love Their Results And Experience" },
            { value: "+5", label: "Years of Experience", sub: "Trust In Our Proven Track Record Of Transforming" },
            { value: "+800", label: "Active Members", sub: "Join Our Thriving Fitness Community" },
            { value: "24/7", label: "Support Available", sub: "Expert Assistance Whenever You Need It" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <p className="text-3xl sm:text-4xl font-black text-red-500">{stat.value}</p>
              <p className="text-white font-semibold text-sm">{stat.label}</p>
              <p className="text-gray-500 text-xs max-w-[180px] leading-relaxed">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="bg-[#f5f5f5] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-4">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 uppercase tracking-tight">
              Our <span className="text-red-500">Services</span>
            </h2>
          </div>
          <p className="text-center text-gray-500 text-sm mb-12 max-w-xl mx-auto">
            At this part you can easily access all of our services. Take a look at them and choose whichever you want.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "LOSING WEIGHT",
                sub: "Click To Join Our Losing Weight Plans",
                img: "/service-pt.png",
                desc: "Achieve sustainable weight loss with our customized programs designed to help you burn fat and build a healthier, leaner physique.",
              },
              {
                title: "BUILDING MUSCLE",
                sub: "Click To Join Our Building Muscle Plans",
                img: "/service-group.png",
                desc: "Develop strength and define your muscles with tailored programs designed to help you gain mass efficiently.",
              },
              {
                title: "TRAINING IN HOME",
                sub: "Click To Join Our Ultimate Home Plans",
                img: "/service-pt.png",
                desc: "Stay fit and strong with our effective home workout plans, requiring minimal equipment so you can train anywhere.",
              },
              {
                title: "GYM PLAN",
                sub: "Click, Enter Your Details, Get Your Plan",
                img: "/service-group.png",
                desc: "Maximize your gym sessions with structured plans that guide you towards your fitness goals efficiently.",
              },
            ].map((service) => (
              <Link
                href="/services"
                key={service.title}
                className="group relative bg-[#1a1a1a] overflow-hidden flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-black text-base uppercase tracking-tight leading-tight">{service.title}</h3>
                    <p className="text-red-400 text-xs mt-0.5">{service.sub}</p>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-gray-400 text-xs leading-relaxed mb-4">{service.desc}</p>
                  <div className="inline-flex items-center text-red-400 font-bold text-xs uppercase tracking-wider group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="ml-1 h-3 w-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLANS ── */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-4">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 uppercase tracking-tight">
              Our <span className="text-red-500">Plans</span>
            </h2>
          </div>
          <p className="text-center text-gray-500 text-sm mb-8 max-w-xl mx-auto">
            Select the plan that suits your fitness goals and let our expert coaches guide you every step of the way.
          </p>

          {/* Toggle */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex rounded overflow-hidden border border-red-500">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-6 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                  billing === "monthly" ? "bg-red-500 text-white" : "bg-transparent text-red-500 hover:bg-red-50"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling("annually")}
                className={`px-6 py-2 text-sm font-bold uppercase tracking-wider transition-colors ${
                  billing === "annually" ? "bg-red-500 text-white" : "bg-transparent text-red-500 hover:bg-red-50"
                }`}
              >
                Annually
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS[billing].map((plan) => (
              <div
                key={plan.name}
                className={`border-2 rounded p-8 flex flex-col ${
                  plan.highlight ? "border-red-500" : "border-gray-200"
                }`}
              >
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Package</p>
                <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-4">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-4">
                  <span className="text-4xl font-black text-gray-900">{plan.price}</span>
                  <span className="text-gray-400 text-sm mb-1">MAD / {billing === "monthly" ? "mo" : "mo (annual)"}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{plan.description}</p>
                <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Features</p>
                <ul className="space-y-2 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                      <Check className="h-4 w-4 text-red-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/inscription"
                  className={`w-full py-3 text-center text-sm font-bold uppercase tracking-wider rounded transition-colors ${
                    plan.highlight
                      ? "bg-red-500 text-white hover:bg-red-600"
                      : "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="bg-red-600 py-16 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Ready to Forge Your Legacy?
          </h2>
          <p className="text-red-100 text-base mb-8 max-w-lg mx-auto">
            Stop making excuses. Start making progress. Join the ranks today or book a consultation session with our coach.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/inscription"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-red-600 font-black rounded hover:bg-gray-100 transition-colors text-sm uppercase tracking-wider"
            >
              Start Inscription
            </Link>
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center px-8 py-3 bg-black text-white font-black rounded hover:bg-gray-900 transition-colors text-sm uppercase tracking-wider"
            >
              Book Coach
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
