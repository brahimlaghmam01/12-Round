import { Link } from "wouter";
import { ArrowRight, Check, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewportConfig } from "@/lib/animations";

const services = [
  {
    id: "personal",
    title: "Personal Training",
    subtitle: "The Elite Standard",
    image: "/service-pt.png",
    price: "85",
    period: "per session",
    description: "One-on-one coaching for maximum results. A program entirely dictated by your specific physiology, goals, and limitations.",
    icon: Zap,
    features: [
      "Comprehensive biomechanical assessment",
      "Custom periodized programming",
      "Nutritional blueprint & macro tracking",
      "Direct line to your coach 24/7",
      "Priority equipment access",
    ],
  },
  {
    id: "group",
    title: "Group Conditioning",
    subtitle: "Suffer Together",
    image: "/service-group.png",
    price: "150",
    period: "per month",
    description: "High-intensity, high-volume conditioning in a brutally competitive but supportive group environment. Scalable to all levels.",
    icon: Users,
    popular: true,
    features: [
      "Access to all scheduled sessions",
      "Constantly varied functional movements",
      "Olympic lifting & gymnastics integration",
      "Monthly performance benchmarks",
      "Community accountability",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#0c0c0c] py-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(220,50,15,0.1) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center max-w-3xl mx-auto mb-20" variants={stagger(0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Training Programs
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-5">
            Pick Your <span className="text-red-500">Protocol</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400">
            Whether you need the singular focus of a private coach or the raw energy of group conditioning — we have the protocol for you.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              variants={i === 0 ? slideLeft : slideRight}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -4 }}
              className={`flex flex-col bg-[#141414] border-2 rounded-2xl overflow-hidden relative ${service.popular ? "border-red-500 shadow-xl shadow-red-500/10" : "border-white/8"}`}
            >
              {service.popular && (
                <div className="absolute top-4 right-4 z-20 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="h-56 relative overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  style={{ opacity: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/60 to-transparent" />
                <div className="absolute bottom-4 left-6 z-10">
                  <p className="text-red-400 font-bold uppercase tracking-widest text-xs mb-1">{service.subtitle}</p>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight">{service.title}</h2>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/8">
                  <span className="text-4xl font-black text-white">{service.price}</span>
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">MAD / {service.period}</span>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-7">{service.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-red-500/15 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3 w-3 text-red-400" strokeWidth={3} />
                      </span>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href={service.id === "personal" ? "/reservation" : "/inscription"}>
                  <motion.span
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center justify-center gap-2 w-full h-12 text-sm font-black uppercase tracking-wider rounded-xl transition-colors cursor-pointer ${
                      service.popular
                        ? "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20"
                        : "border-2 border-white text-white hover:bg-white hover:text-black"
                    }`}
                  >
                    {service.id === "personal" ? "Book a Session" : "Join Now"}
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-16 p-10 bg-[#141414] border border-white/8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">Open Gym Access</h3>
          <p className="text-gray-400 text-sm mx-auto mb-6 max-w-lg">
            Just want to use the equipment and be left alone? Open gym memberships are available after passing a mandatory movement competency test.
          </p>
          <Link href="/contact">
            <motion.span whileHover={{ scale: 1.03 }} className="inline-flex items-center gap-2 text-red-400 font-bold text-sm uppercase tracking-widest hover:text-red-300 transition-colors cursor-pointer">
              Contact us for details <ArrowRight className="h-4 w-4" />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
