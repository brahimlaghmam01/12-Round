import { useState } from "react";
import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarIcon, Clock, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";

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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

import { useCreateReservation, checkAvailability } from "@workspace/api-client-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(8, "Phone number is required"),
  sessionType: z.enum(["personal", "group"]),
  date: z.date({
    required_error: "A date is required.",
  }),
  time: z.string().min(1, "Time is required"),
});

type FormValues = z.infer<typeof formSchema>;

const TIME_SLOTS = [
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", 
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", 
  "18:00", "19:00", "20:00", "21:00"
];

export default function ReservationPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  
  const createReservation = useCreateReservation();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      sessionType: "personal",
      time: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setAvailabilityError(null);
    setIsChecking(true);
    
    try {
      const dateStr = format(data.date, "yyyy-MM-dd");
      const avail = await checkAvailability({
        date: dateStr,
        time: data.time,
        sessionType: data.sessionType
      });

      if (!avail.available) {
        setAvailabilityError(avail.message || "This slot is fully booked. Please choose another time.");
        setIsChecking(false);
        return;
      }

      createReservation.mutate({
        data: {
          name: data.name,
          phone: data.phone,
          sessionType: data.sessionType,
          date: dateStr,
          time: data.time,
        }
      }, {
        onSuccess: () => {
          setIsSuccess(true);
        },
        onError: () => {
          setAvailabilityError("An error occurred while booking. Please try again.");
        }
      });
    } catch (err) {
      setAvailabilityError("Could not verify availability. Please try again.");
    } finally {
      setIsChecking(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-20 px-4 bg-background">
        <div className="max-w-md w-full bg-card border border-border p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-primary" />
          <CheckCircle2 className="w-20 h-20 text-primary mx-auto mb-6" />
          <h2 className="font-display text-4xl font-black uppercase text-white mb-4">
            Session Locked
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Your slot has been reserved. Show up 10 minutes early. Bring water. Bring effort.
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
    <div className="min-h-screen py-20 px-4 bg-background relative">
      <div className="container max-w-3xl relative z-10">
        <div className="mb-12">
          <h1 className="font-display text-5xl md:text-6xl font-black uppercase text-white mb-4">
            Book <span className="text-primary">Session</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Secure your time on the floor. Personal coaching or group conditioning.
          </p>
        </div>

        {availabilityError && (
          <Alert variant="destructive" className="mb-8 rounded-none border-2">
            <AlertCircle className="h-5 w-5" />
            <AlertTitle className="font-bold uppercase tracking-wider">Slot Unavailable</AlertTitle>
            <AlertDescription>{availabilityError}</AlertDescription>
          </Alert>
        )}

        <div className="bg-card border border-border p-8 md:p-10 shadow-2xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="name"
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-border">
                <FormField
                  control={form.control}
                  name="sessionType"
                  render={({ field }) => (
                    <FormItem className="md:col-span-3">
                      <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground">Protocol</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-14 bg-background border-border rounded-none text-lg focus:ring-primary">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-border rounded-none">
                          <SelectItem value="personal" className="focus:bg-primary/20 font-bold uppercase tracking-wider">Personal Training (1-on-1)</SelectItem>
                          <SelectItem value="group" className="focus:bg-primary/20 font-bold uppercase tracking-wider">Group Conditioning</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem className="flex flex-col md:col-span-2">
                      <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground mb-1">Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full h-14 pl-3 text-left font-normal bg-background border-border rounded-none hover:bg-background/80 hover:text-white",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                              <CalendarIcon className="ml-auto h-5 w-5 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 rounded-none border-border" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                            initialFocus
                            className="bg-card"
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="time"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel className="uppercase text-xs tracking-widest font-bold text-muted-foreground mb-1">Time</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-14 bg-background border-border rounded-none text-lg focus:ring-primary w-full">
                            <SelectValue placeholder="Time" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-border rounded-none h-[300px]">
                          {TIME_SLOTS.map((time) => (
                            <SelectItem key={time} value={time} className="focus:bg-primary/20 font-medium">
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-16 mt-8 text-xl font-black uppercase tracking-wider rounded-none clip-diagonal shadow-[0_0_20px_-5px_rgba(229,62,62,0.4)]"
                disabled={createReservation.isPending || isChecking}
              >
                {isChecking || createReservation.isPending ? "Locking..." : "Lock Session"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
