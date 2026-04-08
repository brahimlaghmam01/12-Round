import { Link } from "wouter";
import { ArrowRight, Trophy, Target, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CoachPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-background">
        <div className="absolute top-0 right-0 w-1/2 h-[80vh] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="container px-4 sm:px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-5 order-2 lg:order-1">
              <h1 className="font-display text-6xl sm:text-8xl font-black uppercase text-white mb-2 leading-[0.85] tracking-tighter">
                Marcus <br/>
                <span className="text-primary">Thorne</span>
              </h1>
              <p className="text-xl text-muted-foreground uppercase tracking-widest font-bold mb-8 ml-2">Head of Performance</p>
              
              <div className="space-y-6 text-lg text-muted-foreground mb-10 border-l-2 border-primary pl-6">
                <p>
                  "There are no shortcuts to strength. No hacks for endurance. The only currency the body respects is consistency and effort under load."
                </p>
              </div>

              <div className="flex flex-wrap gap-4 mb-10">
                <div className="bg-card border border-border px-6 py-4 flex-1 min-w-[150px]">
                  <p className="text-4xl font-display font-black text-white">12+</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Years Experience</p>
                </div>
                <div className="bg-card border border-border px-6 py-4 flex-1 min-w-[150px]">
                  <p className="text-4xl font-display font-black text-white">500+</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Athletes Built</p>
                </div>
              </div>

              <Link href="/reservation">
                <Button size="lg" className="w-full sm:w-auto h-16 px-10 text-lg font-black uppercase tracking-wider rounded-none clip-diagonal shadow-[0_0_20px_-5px_rgba(229,62,62,0.4)]">
                  Train with Marcus <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 transform translate-x-4 translate-y-4 mix-blend-color-dodge z-0"></div>
                <img 
                  src="/coach.png" 
                  alt="Marcus Thorne - Head Coach" 
                  className="relative z-10 w-full object-cover aspect-[4/5] sm:aspect-auto sm:h-[700px] border border-border grayscale contrast-125" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Philosophy & Certifications */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            
            <div>
              <div className="flex items-center gap-4 mb-8">
                <Target className="h-10 w-10 text-primary" />
                <h2 className="font-display text-4xl font-black uppercase text-white">The Protocol</h2>
              </div>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  My methodology is rooted in biomechanics and progressive overload. I don't care about fads, trends, or what looks good on social media. I care about what makes you stronger, faster, and harder to kill.
                </p>
                <p>
                  Every program is treated as a clinical prescription. We assess your baseline, identify the weak links in your kinetic chain, and systematically destroy those weaknesses through targeted stress and recovery.
                </p>
                <p>
                  Expect to work harder than you ever have. Expect brutal honesty. And expect absolute, undeniable results.
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-4 mb-8">
                <Trophy className="h-10 w-10 text-primary" />
                <h2 className="font-display text-4xl font-black uppercase text-white">Credentials</h2>
              </div>
              
              <div className="space-y-4">
                {[
                  "Certified Strength and Conditioning Specialist (CSCS)",
                  "USA Weightlifting Level 2 Coach",
                  "Precision Nutrition Level 1",
                  "CrossFit Level 3 Trainer",
                  "Former Professional Powerlifter (Total: 1,850 lbs)"
                ].map((cert, i) => (
                  <div key={i} className="flex items-center gap-4 bg-background border border-border p-4">
                    <ShieldAlert className="h-5 w-5 text-primary shrink-0" />
                    <span className="font-bold text-white uppercase tracking-wider text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
