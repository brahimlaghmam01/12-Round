import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";

const INFO = [
  { icon: Phone, label: "Phone", value: "+212 600 000 000", href: "tel:+212600000000" },
  { icon: Mail, label: "Email", value: "forge@ironforgegym.com", href: "mailto:forge@ironforgegym.com" },
  { icon: MapPin, label: "Location", value: "100 Iron Street, Industrial District\nMetro City, 90210", href: "https://maps.google.com" },
  { icon: Clock, label: "Hours", value: "Mon–Fri: 05:00 – 22:00\nSat–Sun: 07:00 – 18:00", href: null },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0c0c0c] pt-16 pb-24 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(220,50,15,0.1) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div className="text-center mb-16" variants={stagger(0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Get in Touch
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-4">
            Make <span className="text-red-500">Contact</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="text-gray-400 text-sm max-w-md mx-auto">
            No excuses. Reach out and secure your place in the most intense training facility in the city.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact cards */}
          <div className="space-y-4">
            <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={viewportConfig} className="space-y-4">
              {INFO.map(({ icon: Icon, label, value, href }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  whileHover={{ x: 4, borderColor: "rgba(239,68,68,0.3)" }}
                  className="bg-[#141414] border border-white/8 rounded-2xl p-6 flex items-start gap-4 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-red-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-white text-sm leading-relaxed hover:text-red-400 transition-colors whitespace-pre-line">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-sm leading-relaxed whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(37,211,102,0.2)" }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] hover:bg-[#1da851] text-white font-black uppercase tracking-wider rounded-2xl transition-colors text-sm shadow-lg shadow-green-500/20"
            >
              <SiWhatsapp className="h-5 w-5" />
              Message on WhatsApp
            </motion.a>
          </div>

          {/* Map placeholder */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="bg-[#141414] border border-white/8 rounded-2xl overflow-hidden min-h-[400px] relative flex items-center justify-center"
          >
            {/* Decorative map-like grid */}
            <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#141414]/80" />

            {/* Faux roads */}
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 400">
              <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="8" />
              <line x1="200" y1="0" x2="200" y2="400" stroke="white" strokeWidth="8" />
              <line x1="0" y1="120" x2="400" y2="280" stroke="white" strokeWidth="4" />
              <line x1="0" y1="300" x2="280" y2="100" stroke="white" strokeWidth="4" />
            </svg>

            <div className="relative z-10 text-center px-8">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/40"
              >
                <MapPin className="h-7 w-7 text-white" />
              </motion.div>
              <h3 className="text-xl font-black text-white uppercase mb-1">IronForge HQ</h3>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-5">100 Iron Street, Industrial District</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white/10 border border-white/15 text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-white/15 transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
