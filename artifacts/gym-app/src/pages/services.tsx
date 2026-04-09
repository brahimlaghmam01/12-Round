import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, stagger, slideLeft, slideRight, viewportConfig } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";

export default function ServicesPage() {
  const { t } = useLanguage();
  const sp = t.services_page;

  return (
    <div className="min-h-screen bg-[#0e0e0e] py-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,167,20,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-7xl mx-auto">
        <motion.div className="text-center max-w-3xl mx-auto mb-20" variants={stagger(0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />{sp.badge}
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-5">
            {sp.title} <span className="text-amber-400">{sp.highlight}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400">{sp.desc}</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {sp.services.map((service, i) => (
            <motion.div key={i} variants={i === 0 ? slideLeft : slideRight} initial="hidden" animate="visible" whileHover={{ y: -4 }}
              className={`flex flex-col bg-[#161616] border-2 rounded-2xl overflow-hidden relative ${service.popular ? "border-amber-400 shadow-xl shadow-amber-400/8" : "border-white/6"}`}
            >
              {service.popular && <div className="absolute top-4 right-4 z-20 bg-amber-500 text-gray-900 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">Most Popular</div>}
              <div className="h-56 relative overflow-hidden">
                <motion.img src={i === 0 ? "/service-pt.png" : "/service-group.png"} alt={service.title} className="w-full h-full object-cover opacity-50" whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/60 to-transparent" />
                <div className="absolute bottom-4 left-6 z-10">
                  <p className="text-amber-400 font-bold uppercase tracking-widest text-xs mb-1">{service.subtitle}</p>
                  <h2 className="text-3xl font-black text-white uppercase tracking-tight">{service.title}</h2>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/6">
                  <span className="text-4xl font-black text-white">€{service.price}</span>
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">/ {service.period}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-7">{service.desc}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-amber-400/15 flex items-center justify-center flex-shrink-0"><Check className="h-3 w-3 text-amber-400" strokeWidth={3} /></span>
                      <span className="text-gray-300 text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href={i === 0 ? "/reservation" : "/inscription"}>
                  <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className={`flex items-center justify-center gap-2 w-full h-12 text-sm font-black uppercase tracking-wider rounded-xl transition-colors cursor-pointer ${service.popular ? "bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-lg shadow-amber-500/15" : "border-2 border-white/20 text-white hover:border-amber-400 hover:text-amber-400"}`}
                  >
                    {i === 0 ? sp.book : sp.join} <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportConfig} className="mt-16 p-10 bg-[#161616] border border-white/6 rounded-2xl text-center">
          <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">{sp.openGymTitle}</h3>
          <p className="text-gray-400 text-sm mx-auto mb-6 max-w-lg">{sp.openGymDesc}</p>
          <Link href="/contact">
            <motion.span whileHover={{ scale: 1.03 }} className="inline-flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-widest hover:text-amber-300 transition-colors cursor-pointer">
              {sp.openGymCta} <ArrowRight className="h-4 w-4" />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
