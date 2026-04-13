import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, ArrowRight, User, Phone, Mail, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateInscription } from "@workspace/api-client-react";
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
  const [isSuccess] = useState(false);
  const createInscription = useCreateInscription();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      goal: "general_fitness",
      plan: "champion",
    },
  });

  function onSubmit(data: FormValues) {
    const planPrices: Record<string, number> = {
      contender: 59,
      champion: 99,
      elite: 149,
    };

    const price = planPrices[data.plan];

    createInscription.mutate(
      {
        data: {
          fullName: data.fullName,
          phone: data.phone,
          email: data.email || null,
          goal: data.goal,
        },
      },
      {
        onSuccess: () => {
          window.location.href = `/payment?type=inscription&goal=${data.goal}&plan=${data.plan}&price=${price}`;
        },
      }
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] py-16 px-4 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-amber-400/5 blur-3xl" />

      <div className="max-w-3xl mx-auto relative z-10">

        <AnimatePresence mode="wait">

          {isSuccess ? (
            <motion.div className="text-center mt-20">
              <CheckCircle2 className="w-16 h-16 text-amber-400 mx-auto mb-4" />
              <h2 className="text-3xl font-black text-white">Success!</h2>
              <p className="text-gray-400 mt-2">We received your request</p>
            </motion.div>
          ) : (

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

              {/* HEADER */}
              <div className="text-center mb-10">
                <div className="inline-block px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-400 border border-amber-400/20 bg-amber-400/10 rounded-full mb-4">
                  Join the Program
                </div>

                <h1 className="text-4xl md:text-5xl font-black text-white uppercase">
                  Start Your <span className="text-amber-400">Transformation</span>
                </h1>

                <p className="text-gray-400 text-sm mt-3">
                  Fill in your details and choose your training plan
                </p>
              </div>

              {/* CARD */}
              <div className="bg-[#141414] border border-white/10 rounded-3xl p-10 shadow-2xl">

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                    {/* STEP 1 */}
                    <h3 className="text-amber-400 text-xs font-bold uppercase tracking-widest">
                      Step 1 — Personal Info
                    </h3>

                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 text-xs flex items-center gap-2">
                          <User className="w-3 h-3 text-amber-400" />
                          Full Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            className="h-12 bg-[#1a1a1a] border-white/10 text-white rounded-xl"
                            placeholder="John Doe"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <div className="grid md:grid-cols-2 gap-5">
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-400 text-xs flex items-center gap-2">
                            <Phone className="w-3 h-3 text-amber-400" />
                            Phone
                          </FormLabel>
                          <FormControl>
                            <Input {...field} className="h-12 bg-[#1a1a1a] border-white/10 text-white rounded-xl" 
                             placeholder="phone number"/>
                          </FormControl>
                        </FormItem>
                      )} />

                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-400 text-xs flex items-center gap-2">
                            <Mail className="w-3 h-3 text-amber-400" />
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input {...field} className="h-12 bg-[#1a1a1a] border-white/10 text-white rounded-xl" 
                             placeholder="mail@gmail.com"
                            />
                          </FormControl>
                        </FormItem>
                      )} />
                    </div>

                    {/* STEP 2 */}
                    <h3 className="text-amber-400 text-xs font-bold uppercase tracking-widest mt-6">
                      Step 2 — Your Goal
                    </h3>

                    <FormField control={form.control} name="goal" render={({ field }) => (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 ">
                        {t.inscription.goals.map((goal) => (
                          <motion.button
                            key={goal.value}
                            type="button"
                            onClick={() => field.onChange(goal.value)}
                            whileHover={{ scale: 1.03 }}
                            className={` rounded-2xl p-6 border transition ${
                              field.value === goal.value
                                ? "border-amber-400 bg-amber-400/10"
                                : "border-white/10 bg-[#1a1a1a]"
                            }`}
                          >
                            <div className="text-lg">{goal.icon}</div>
                            <div className="text-xs font-bold text-white mt-1">
                              {goal.label}
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    )} />

                    {/* STEP 3 */}
                    <h3 className="text-amber-400 text-xs font-bold uppercase tracking-widest mt-6">
                      Step 3 — Choose Plan
                    </h3>

                    <FormField control={form.control} name="plan" render={({ field }) => (
                      <div className="grid md:grid-cols-3 gap-3">
                        {[
                          { id: "contender", name: "Contender", price: 59, icon: "🥉" },
                          { id: "champion", name: "Champion", price: 99, icon: "🥈" },
                          { id: "elite", name: "Elite", price: 149, icon: "🥇" },
                        ].map((p) => (
                          <motion.button
                            key={p.id}
                            type="button"
                            onClick={() => field.onChange(p.id)}
                            whileHover={{ scale: 1.03 }}
                            className={`p-4 rounded-2xl border relative overflow-hidden transition ${
                              field.value === p.id
                                ? "border-amber-400 bg-amber-400/10"
                                : "border-white/10 bg-[#1a1a1a]"
                            }`}
                          >
                            <div className="text-lg">{p.icon}</div>
                            <div className="text-sm font-bold text-white">{p.name}</div>
                            <div className="text-amber-400 font-black mt-1">€{p.price}</div>
                          </motion.button>
                        ))}
                      </div>
                    )} />

                    {/* SUBMIT */}
                    <button
                      type="submit"
                      className="w-full py-4 mt-4 bg-gradient-to-r from-amber-500 to-amber-400 text-black font-black uppercase rounded-2xl shadow-lg hover:scale-[1.02] transition"
                    >
                      Start Transformation <ArrowRight className="inline w-4 h-4 ml-2" />
                    </button>

                  </form>
                </Form>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </div>
  );
}