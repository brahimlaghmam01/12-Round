import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";

export default function ContactPage() {
  const { t } = useLanguage();
  const cp = t.contact_page;

  const info = [
    { icon: Phone, label: cp.phone, value: cp.phoneVal, href: `tel:${cp.phoneVal.replace(/\s/g, "")}` },
    { icon: Mail, label: cp.email, value: cp.emailVal, href: `mailto:${cp.emailVal}` },
    { icon: MapPin, label: cp.location, value: cp.locationVal, href: "https://maps.google.com" },
    { icon: Clock, label: cp.hours, value: cp.hoursVal, href: null },
  ];

  return (
    <div className="min-h-screen bg-[#0e0e0e] pt-16 pb-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(212,167,20,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div className="text-center mb-16" variants={stagger(0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />{cp.badge}
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
            {cp.title} <span className="text-amber-400">{cp.highlight}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400 text-sm max-w-md mx-auto">{cp.desc}</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={viewportConfig} className="space-y-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <motion.div key={label} variants={fadeUp} whileHover={{ x: 4, borderColor: "rgba(212,167,20,0.3)" }} className="bg-[#161616] border border-white/6 rounded-2xl p-6 flex items-start gap-4 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-amber-400/10 flex items-center justify-center flex-shrink-0"><Icon className="h-5 w-5 text-amber-400" /></div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-white text-sm leading-relaxed hover:text-amber-400 transition-colors whitespace-pre-line">{value}</a>
                    ) : (
                      <p className="text-white text-sm leading-relaxed whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportConfig} whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(37,211,102,0.2)" }} whileTap={{ scale: 0.98 }} className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] hover:bg-[#1da851] text-white font-black uppercase tracking-wider rounded-2xl transition-colors text-sm shadow-lg shadow-green-500/15">
              <SiWhatsapp className="h-5 w-5" />{cp.whatsapp}
            </motion.a>
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportConfig} className="bg-[#161616] border border-white/6 rounded-2xl overflow-hidden min-h-[400px] relative flex items-center justify-center">
            <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "linear-gradient(rgba(212,167,20,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,167,20,0.3) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#161616]/80" />
            <svg className="absolute inset-0 w-full h-full opacity-8" viewBox="0 0 400 400"><line x1="0" y1="200" x2="400" y2="200" stroke="#D4A714" strokeWidth="8" /><line x1="200" y1="0" x2="200" y2="400" stroke="#D4A714" strokeWidth="8" /><line x1="0" y1="120" x2="400" y2="280" stroke="#D4A714" strokeWidth="4" /><line x1="0" y1="300" x2="280" y2="100" stroke="#D4A714" strokeWidth="4" /></svg>
            <div className="relative z-10 text-center px-8">
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="w-14 h-14 rounded-full bg-amber-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/30">
                <MapPin className="h-7 w-7 text-gray-900" />
              </motion.div>
              <h3 className="text-xl font-black text-white uppercase mb-1">{cp.mapTitle}</h3>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-5">{cp.mapSub}</p>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-amber-400/20 transition-colors">{cp.mapCta}</a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
