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
import { fadeUp, stagger, viewportConfig } from "@/lib/animations";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  goal: z.enum(["weight_loss", "muscle_gain", "endurance", "flexibility", "general_fitness"]),
});

type FormValues = z.infer<typeof formSchema>;

const GOALS = [
  { value: "weight_loss", label: "Weight Loss", desc: "Burn fat, get lean", icon: "🔥" },
  { value: "muscle_gain", label: "Muscle Gain", desc: "Build size & strength", icon: "💪" },
  { value: "endurance", label: "Endurance", desc: "Stamina & cardio", icon: "🏃" },
  { value: "flexibility", label: "Flexibility", desc: "Mobility & stretch", icon: "🧘" },
  { value: "general_fitness", label: "General Fitness", desc: "Overall performance", icon: "⚡" },
] as const;

export default function InscriptionPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const createInscription = useCreateInscription();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { fullName: "", phone: "", email: "", goal: "general_fitness" },
  });

  function onSubmit(data: FormValues) {
    createInscription.mutate(
      { data: { fullName: data.fullName, phone: data.phone, email: data.email || null, goal: data.goal } },
      { onSuccess: () => setIsSuccess(true) }
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0c0c] py-16 px-4 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(220,50,15,0.12) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(220,50,15,0.08) 0%, transparent 70%)" }} />

      <div className="max-w-2xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "backOut" }}
              className="min-h-[60vh] flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  className="w-24 h-24 rounded-full bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 className="w-12 h-12 text-red-500" />
                </motion.div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl font-black text-white uppercase tracking-tight mb-3">
                  Welcome to IronForge
                </motion.h2>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-400 mb-8 max-w-sm mx-auto text-sm leading-relaxed">
                  Your inscription has been received. Our team will contact you shortly to finalize your membership and schedule your induction.
                </motion.p>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  <Link href="/">
                    <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-7 py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-sm uppercase tracking-wider cursor-pointer">
                      Back to Home <ArrowRight className="h-4 w-4" />
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Header */}
              <motion.div variants={stagger(0.1)} initial="hidden" animate="visible" className="mb-10 text-center">
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  New Member Registration
                </motion.div>
                <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-3">
                  Join the <span className="text-red-500">Ranks</span>
                </motion.h1>
                <motion.p variants={fadeUp} className="text-gray-400 text-sm">
                  Complete the form below to begin your transformation journey.
                </motion.p>
              </motion.div>

              {/* Form card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#141414] border border-white/8 rounded-2xl p-8 shadow-2xl"
              >
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-7">
                    {/* Full Name */}
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <User className="h-3.5 w-3.5" /> Full Name
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-red-500 focus-visible:border-red-500/50 transition-colors" {...field} />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )} />

                    {/* Phone + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5" /> Phone
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="+212 600 000 000" className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-red-500 focus-visible:border-red-500/50 transition-colors" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5" /> Email <span className="text-gray-600 normal-case font-normal">(optional)</span>
                          </FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-red-500 focus-visible:border-red-500/50 transition-colors" {...field} />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )} />
                    </div>

                    {/* Goal — visual cards */}
                    <FormField control={form.control} name="goal" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <Target className="h-3.5 w-3.5" /> Primary Goal
                        </FormLabel>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-1">
                          {GOALS.map((goal) => (
                            <motion.button
                              key={goal.value}
                              type="button"
                              onClick={() => field.onChange(goal.value)}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                                field.value === goal.value
                                  ? "border-red-500 bg-red-500/10"
                                  : "border-white/8 bg-[#1a1a1a] hover:border-white/20"
                              }`}
                            >
                              <span className="text-lg block mb-1">{goal.icon}</span>
                              <p className={`text-xs font-bold uppercase tracking-wide ${field.value === goal.value ? "text-red-400" : "text-white"}`}>{goal.label}</p>
                              <p className="text-gray-500 text-[10px] mt-0.5">{goal.desc}</p>
                            </motion.button>
                          ))}
                        </div>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )} />

                    <motion.button
                      type="submit"
                      disabled={createInscription.isPending}
                      whileHover={!createInscription.isPending ? { scale: 1.02 } : {}}
                      whileTap={!createInscription.isPending ? { scale: 0.98 } : {}}
                      className="w-full h-13 py-3.5 bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white font-black uppercase tracking-wider rounded-xl transition-colors text-sm shadow-lg shadow-red-500/25"
                    >
                      {createInscription.isPending ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Processing...
                        </span>
                      ) : "Submit Inscription"}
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
