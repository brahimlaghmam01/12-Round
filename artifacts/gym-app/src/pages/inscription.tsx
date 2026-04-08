import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, Dumbbell, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateInscription } from "@workspace/api-client-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  goal: z.enum(["weight_loss", "muscle_gain", "endurance", "flexibility", "general_fitness"]),
});

type FormValues = z.infer<typeof formSchema>;

export default function InscriptionPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const createInscription = useCreateInscription();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      goal: "general_fitness",
    },
  });

  function onSubmit(data: FormValues) {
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
          setIsSuccess(true);
        },
      }
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-card border border-border p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
          <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
          <h2 className="font-display text-4xl font-black uppercase text-white mb-4">
            Welcome to the Forge
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Your inscription has been received. Our team will contact you shortly to finalize your membership and schedule your induction.
          </p>
          <Link href="/">
            <Button className="w-full font-bold uppercase tracking-widest rounded-none clip-diagonal h-14">
              Return to Base <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('/hero.png')] opacity-5 mix-blend-luminosity pointer-events-none" />
      
      <div className="container max-w-2xl relative z-10">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-4 bg-card border border-border rounded-full mb-6">
            <Dumbbell className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-black uppercase text-white mb-4">
            Join the <span className="text-primary">Ranks</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Complete the form below to begin your transformation. No commitments until you step inside.
          </p>
        </div>

        <div className="bg-card border border-border p-8 md:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="h-14 bg-background border-border rounded-none text-lg focus-visible:ring-primary" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 234 567 890" className="h-14 bg-background border-border rounded-none text-lg focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground">Email (Optional)</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="john@example.com" className="h-14 bg-background border-border rounded-none text-lg focus-visible:ring-primary" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="goal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground">Primary Goal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-14 bg-background border-border rounded-none text-lg focus:ring-primary">
                            <SelectValue placeholder="Select your goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-border rounded-none">
                          <SelectItem value="weight_loss" className="focus:bg-primary/20">Weight Loss & Shredding</SelectItem>
                          <SelectItem value="muscle_gain" className="focus:bg-primary/20">Muscle Mass & Hypertrophy</SelectItem>
                          <SelectItem value="endurance" className="focus:bg-primary/20">Stamina & Endurance</SelectItem>
                          <SelectItem value="flexibility" className="focus:bg-primary/20">Mobility & Flexibility</SelectItem>
                          <SelectItem value="general_fitness" className="focus:bg-primary/20">Overall Performance</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-16 text-xl font-black uppercase tracking-wider rounded-none clip-diagonal"
                disabled={createInscription.isPending}
              >
                {createInscription.isPending ? "Processing..." : "Submit Inscription"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
