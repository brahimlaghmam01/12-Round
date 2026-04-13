import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, ArrowRight, User, Phone, Mail, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateInscription } from "@workspace/api-client-react";
import { fadeUp, stagger } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";

const formSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email().optional().or(z.literal("")),
  goal: z.enum(["weight_loss", "muscle_gain", "endurance", "flexibility", "general_fitness"]),
  plan: z.enum(["contender", "champion", "elite"]),
});
type FormValues = z.infer<typeof formSchema>;

export default function InscriptionPage() {
  const { t } = useLanguage();
  const [isSuccess, setIsSuccess] = useState(false);
  const createInscription = useCreateInscription();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", phone: "", email: "", goal: "general_fitness", plan: "champion" },
  });

  function onSubmit(data: FormValues) {
      const planPrices: Record<string, number> = { contender: 59, champion: 99, elite: 149 };
      const price = planPrices[data.plan];
      
      createInscription.mutate(
        { data: { fullName: data.fullName, phone: data.phone, email: data.email || null, goal: data.goal } },
        { 
          onSuccess: () => {
            const url = `/payment?type=inscription&goal=${data.goal}&plan=${data.plan}&price=${price}`;
            window.location.href = url;
          }
        }
      );
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e] py-16 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,167,20,0.1) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(212,167,20,0.06) 0%, transparent 70%)" }} />
      <div className="max-w-2xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: "backOut" }} className="min-h-[60vh] flex items-center justify-center">
              <div className="text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: "spring", stiffness: 200 }} className="w-24 h-24 rounded-full bg-amber-400/10 border-2 border-amber-400/30 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12 text-amber-400" />
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="text-5xl mb-4">🥊</motion.div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl font-black text-white uppercase tracking-tight mb-3">{t.inscription.successTitle}</motion.h2>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-400 mb-8 max-w-sm mx-auto text-sm leading-relaxed">{t.inscription.successDesc}</motion.p>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  <Link href="/"><motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-7 py-3 bg-amber-500 text-gray-900 font-black rounded-lg hover:bg-amber-400 transition-colors text-sm uppercase tracking-wider cursor-pointer">{t.inscription.backHome} <ArrowRight className="h-4 w-4" /></motion.span></Link>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.div variants={stagger(0.1)} initial="hidden" animate="visible" className="mb-10 text-center">
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />{t.inscription.badge}
                </motion.div>
                <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-3">
                  {t.inscription.title} <span className="text-amber-400">{t.inscription.highlight}</span>
                </motion.h1>
                <motion.p variants={fadeUp} className="text-gray-400 text-sm">{t.inscription.desc}</motion.p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="bg-[#161616] border border-white/8 rounded-2xl p-8 shadow-2xl">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><User className="h-3.5 w-3.5 text-amber-400" />{t.inscription.name}</FormLabel>
                        <FormControl><Input placeholder="John Doe" className="h-12 bg-[#1e1e1e] border-white/8 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-amber-400 focus-visible:border-amber-400/50 transition-colors" {...field} /></FormControl>
                        <FormMessage className="text-amber-400 text-xs" />
                      </FormItem>
                    )} />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-amber-400" />{t.inscription.phone}</FormLabel>
                          <FormControl><Input placeholder="+44 20 0000 0000" className="h-12 bg-[#1e1e1e] border-white/8 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-amber-400 transition-colors" {...field} /></FormControl>
                          <FormMessage className="text-amber-400 text-xs" />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-amber-400" />{t.inscription.email} <span className="text-gray-600 normal-case font-normal">{t.inscription.emailOptional}</span></FormLabel>
                          <FormControl><Input type="email" placeholder="john@example.com" className="h-12 bg-[#1e1e1e] border-white/8 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-amber-400 transition-colors" {...field} /></FormControl>
                          <FormMessage className="text-amber-400 text-xs" />
                        </FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="goal" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><Target className="h-3.5 w-3.5 text-amber-400" />{t.inscription.goal}</FormLabel>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-1">
                          {t.inscription.goals.map((goal) => (
                            <motion.button key={goal.value} type="button" onClick={() => field.onChange(goal.value)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                              className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${field.value === goal.value ? "border-amber-400 bg-amber-400/10" : "border-white/8 bg-[#1e1e1e] hover:border-white/20"}`}
                            >
                              <span className="text-lg block mb-1">{goal.icon}</span>
                              <p className={`text-xs font-bold uppercase tracking-wide ${field.value === goal.value ? "text-amber-400" : "text-white"}`}>{goal.label}</p>
                              <p className="text-gray-500 text-[10px] mt-0.5">{goal.desc}</p>
                            </motion.button>
                          ))}
                        </div>
                        <FormMessage className="text-amber-400 text-xs" />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="plan" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">🏆 Membership Plan</FormLabel>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-1">
                          {[
                            { id: "contender", name: "Contender", price: 59, icon: "🥉" },
                            { id: "champion", name: "Champion", price: 99, icon: "🥈" },
                            { id: "elite", name: "Elite", price: 149, icon: "🥇" }
                          ].map((p) => (
                            <motion.button key={p.id} type="button" onClick={() => field.onChange(p.id)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                              className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${field.value === p.id ? "border-amber-400 bg-amber-400/10" : "border-white/8 bg-[#1e1e1e] hover:border-white/20"}`}
                            >
                              <span className="text-lg block mb-1">{p.icon}</span>
                              <p className={`text-xs font-bold uppercase tracking-wide ${field.value === p.id ? "text-amber-400" : "text-white"}`}>{p.name}</p>
                              <p className="text-amber-400/80 font-black text-sm mt-1">€{p.price}/mo</p>
                            </motion.button>
                          ))}
                        </div>
                        <FormMessage className="text-amber-400 text-xs" />
                      </FormItem>
                    )} />
                    <motion.button type="submit" disabled={createInscription.isPending} whileHover={!createInscription.isPending ? { scale: 1.02 } : {}} whileTap={!createInscription.isPending ? { scale: 0.98 } : {}} className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-gray-900 font-black uppercase tracking-wider rounded-xl transition-colors text-sm shadow-lg shadow-amber-500/20">
                      {createInscription.isPending ? (
                        <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>{t.inscription.submitting}</span>
                      ) : t.inscription.submit}
                    </motion.button>
                  </form>
                </Form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
