import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarIcon, ArrowRight, AlertCircle, CheckCircle2, User, Phone, Target } from "lucide-react";


import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { useCreateReservation, checkAvailability } from "@workspace/api-client-react";
import { fadeUp, stagger } from "@/lib/animations";
import { useLanguage } from "@/lib/i18n";

const formSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  sessionType: z.enum(["personal", "group"]),
  goal: z.enum(["weight_loss", "boxing", "muscle_building", "addiction_recovery", "other"]),
  customGoal: z.string().optional(),
  date: z.date({ required_error: "A date is required." }),
  time: z.string().min(1),
});
type FormValues = z.infer<typeof formSchema>;

const TIME_SLOTS = ["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];

export default function ReservationPage() {
  const { t } = useLanguage();
  const [isSuccess, setIsSuccess] = useState(false);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const createReservation = useCreateReservation();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", sessionType: "personal", goal: "weight_loss", customGoal: "", time: "" },
  });

  const selectedDate = useWatch({ control: form.control, name: "date" });
  const selectedSessionType = useWatch({ control: form.control, name: "sessionType" });
  const [bookedSlots, setBookedSlots] = useState<{time: string, session_type: string}[]>([]);

  useEffect(() => {
    if (selectedDate) {
      const dateStr = format(selectedDate, "yyyy-MM-dd");
      // Use the internal API endpoint through the proxy or direct fetch
      fetch(`/api/reservations/booked?date=${dateStr}`)
        .then(res => res.json())
        .then(data => setBookedSlots(data.booked || []))
        .catch(() => setBookedSlots([]));
    }
  }, [selectedDate]);


  async function onSubmit(data: FormValues) {
    setAvailabilityError(null);
    setIsChecking(true);
    try {
      const dateStr = format(data.date, "yyyy-MM-dd");
      const avail = await checkAvailability({ date: dateStr, time: data.time, sessionType: data.sessionType });
      if (!avail.available) { setAvailabilityError(avail.message || "Slot unavailable."); setIsChecking(false); return; }
      const finalGoal = data.goal === "other" ? data.customGoal : data.goal;
      createReservation.mutate(
        { data: { name: data.name, phone: data.phone, sessionType: data.sessionType, date: dateStr, time: data.time, goal: finalGoal } },
        { 
          onSuccess: () => {
            const price = data.sessionType === "personal" ? 85 : 99;
            const finalGoal = data.goal === "other" ? data.customGoal : data.goal;
            const url = `/payment?type=reservation&sessionType=${data.sessionType}&goal=${finalGoal}&price=${price}`;
            window.location.href = url;
          },
          onError: () => setAvailabilityError("An error occurred. Please try again.") 
        }
      );
    } catch { setAvailabilityError("Could not verify availability."); }
    finally { setIsChecking(false); }
  }


  return (
    <div className="min-h-screen bg-[#0e0e0e] py-16 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(212,167,20,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-2xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: "backOut" }} className="min-h-[60vh] flex items-center justify-center">
              <div className="text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: "spring", stiffness: 200 }} className="w-24 h-24 rounded-full bg-amber-400/10 border-2 border-amber-400/30 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12 text-amber-400" />
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="text-5xl mb-4">🥊</motion.div>
                <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl font-black text-white uppercase tracking-tight mb-3">{t.reservation.successTitle}</motion.h2>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-400 mb-8 max-w-sm mx-auto text-sm">{t.reservation.successDesc}</motion.p>
                <Link href="/"><motion.span whileHover={{ scale: 1.03 }} className="inline-flex items-center gap-2 px-7 py-3 bg-amber-500 text-gray-900 font-black rounded-lg hover:bg-amber-400 text-sm uppercase tracking-wider cursor-pointer">{t.reservation.backHome} <ArrowRight className="h-4 w-4" /></motion.span></Link>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.div variants={stagger(0.1)} initial="hidden" animate="visible" className="mb-10 text-center">
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />{t.reservation.badge}
                </motion.div>
                <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-3">
                  {t.reservation.title} <span className="text-amber-400">{t.reservation.highlight}</span>
                </motion.h1>
                <motion.p variants={fadeUp} className="text-gray-400 text-sm">{t.reservation.desc}</motion.p>
              </motion.div>
              <AnimatePresence>
                {availabilityError && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div><p className="text-amber-400 font-bold text-sm uppercase tracking-wider">{t.reservation.errorTitle}</p><p className="text-gray-400 text-sm mt-0.5">{availabilityError}</p></div>
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-[#161616] border border-white/8 rounded-2xl p-8 shadow-2xl">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><User className="h-3.5 w-3.5 text-amber-400" />{t.reservation.name}</FormLabel><FormControl><Input placeholder="John Doe" className="h-12 bg-[#1e1e1e] border-white/8 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-amber-400 transition-colors" {...field} /></FormControl><FormMessage className="text-amber-400 text-xs" /></FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-amber-400" />{t.reservation.phone}</FormLabel><FormControl><Input placeholder="+44 20 0000 0000" className="h-12 bg-[#1e1e1e] border-white/8 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-amber-400 transition-colors" {...field} /></FormControl><FormMessage className="text-amber-400 text-xs" /></FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="sessionType" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t.reservation.sessionType}</FormLabel>
                        <div className="grid grid-cols-2 gap-3 mt-1">
                          {t.reservation.types.map((opt) => (
                            <motion.button key={opt.value} type="button" onClick={() => field.onChange(opt.value)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                              className={`p-4 rounded-xl border-2 text-left transition-all ${field.value === opt.value ? "border-amber-400 bg-amber-400/10" : "border-white/8 bg-[#1e1e1e] hover:border-white/20"}`}
                            >
                              <span className="text-xl block mb-1">{opt.icon}</span>
                              <p className={`text-sm font-bold ${field.value === opt.value ? "text-amber-400" : "text-white"}`}>{opt.label}</p>
                              <p className="text-gray-500 text-xs mt-0.5">{opt.desc}</p>
                            </motion.button>
                          ))}
                        </div>
                        <FormMessage className="text-amber-400 text-xs" />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="goal" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                          <Target className="h-3.5 w-3.5 text-amber-400" />{t.reservation.goal}
                        </FormLabel>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-1">
                          {t.reservation.goals.map((goal) => (
                            <motion.button
                              key={goal.value}
                              type="button"
                              onClick={() => field.onChange(goal.value)}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              className={`p-3 rounded-xl border-2 text-left transition-all duration-200 ${
                                field.value === goal.value
                                  ? "border-amber-400 bg-amber-400/10"
                                  : "border-white/8 bg-[#1e1e1e] hover:border-white/20"
                              }`}
                            >
                              <span className="text-lg block mb-1">{goal.icon}</span>
                              <p className={`text-xs font-bold uppercase tracking-wide ${
                                field.value === goal.value ? "text-amber-400" : "text-white"
                              }`}>
                                {goal.label}
                              </p>
                              <p className="text-gray-500 text-[10px] mt-0.5">{goal.desc}</p>
                            </motion.button>
                          ))}
                        </div>
                        <FormMessage className="text-amber-400 text-xs" />
                      </FormItem>
                    )} />
                    <AnimatePresence>
                      {form.watch("goal") === "other" && (
                        <FormField
                          control={form.control}
                          name="customGoal"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                <Target className="h-3.5 w-3.5 text-amber-400" />{t.reservation.customGoal}
                              </FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Tell us your specific goal or details about your situation..."
                                  className="min-h-[100px] bg-[#1e1e1e] border-white/8 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-amber-400 transition-colors resize-none"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-amber-400 text-xs" />
                            </FormItem>
                          )}
                        />
                      )}
                    </AnimatePresence>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                      <FormField control={form.control} name="date" render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{t.reservation.date}</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <button className={cn("w-full h-12 pl-4 pr-3 text-left bg-[#1e1e1e] border border-white/8 rounded-xl text-sm flex items-center justify-between hover:border-amber-400/40 transition-colors", !field.value && "text-gray-600")}>
                                  {field.value ? format(field.value, "MMM dd, yyyy") : t.reservation.pickDate}
                                  <CalendarIcon className="h-4 w-4 text-gray-500" />
                                </button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 border-white/10 bg-[#1e1e1e] rounded-xl" align="start">
                              <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date()} initialFocus className="text-white" />
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="text-amber-400 text-xs" />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="time" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{t.reservation.time}</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-[#1e1e1e] border-white/8 rounded-xl text-white focus:ring-amber-400 hover:border-amber-400/40 transition-colors">
                                <SelectValue placeholder={t.reservation.selectTime} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-[#1e1e1e] border-white/10 rounded-xl max-h-64">
                              {TIME_SLOTS.map((s) => {
                                const isPersonalBooked = bookedSlots.some(b => b.time === s && b.session_type === 'personal');
                                const isAnyBooked = bookedSlots.some(b => b.time === s);
                                const isDisabled = isPersonalBooked || (selectedSessionType === 'personal' && isAnyBooked);
                                
                                return (
                                  <SelectItem 
                                    key={s} 
                                    value={s} 
                                    disabled={isDisabled}
                                    className={cn(
                                      "text-white focus:bg-amber-500/20 focus:text-white",
                                      isDisabled && "opacity-40 cursor-not-allowed bg-red-500/5"
                                    )}
                                  >
                                    <div className="flex justify-between items-center w-full gap-4">
                                      <span>{s}</span>
                                      {isDisabled && <span className="text-[10px] uppercase font-black text-red-400/60">Occupied</span>}
                                    </div>
                                  </SelectItem>
                                );
                              })}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-amber-400 text-xs" />
                        </FormItem>
                      )} />
                    </div>
                    <motion.button type="submit" disabled={createReservation.isPending || isChecking} whileHover={!(createReservation.isPending || isChecking) ? { scale: 1.02 } : {}} whileTap={!(createReservation.isPending || isChecking) ? { scale: 0.98 } : {}} className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-gray-900 font-black uppercase tracking-wider rounded-xl transition-colors text-sm shadow-lg shadow-amber-500/20">
                      {isChecking || createReservation.isPending ? (
                        <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>{t.reservation.checking}</span>
                      ) : t.reservation.submit}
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
