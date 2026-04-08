import { Link } from "wouter";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Dark high performance gym" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        </div>
        
        <div className="container relative z-10 px-4 sm:px-6 max-w-7xl pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-8 uppercase tracking-widest text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Elite Training Facility
            </div>
            
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-6">
              Weakness <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Leaves Here</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Step into a high-performance environment designed to transform bodies and mindsets. No generic workouts, no compromises. Just raw effort and elite coaching.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/inscription">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-bold uppercase tracking-wider rounded-none clip-diagonal shadow-[0_0_30px_-5px_rgba(229,62,62,0.5)]">
                  Join Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/reservation">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-bold uppercase tracking-wider rounded-none border-2 hover:bg-white hover:text-black transition-colors">
                  Book a Session
                </Button>
              </Link>
            </div>
            
            <div className="mt-16 flex items-center gap-6 text-sm font-medium text-muted-foreground uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Premium Equipment
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Elite Coaches
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-card">
        <div className="container px-4 sm:px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-black uppercase text-white mb-4">
                Our <span className="text-primary">Arsenal</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl text-lg">
                Comprehensive training systems engineered for maximum adaptation.
              </p>
            </div>
            <Link href="/services">
              <Button variant="link" className="text-white hover:text-primary uppercase tracking-widest font-bold">
                View All Services <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link href="/services" className="group relative overflow-hidden bg-background border border-border flex flex-col h-[400px]">
              <img src="/service-pt.png" alt="Personal Training" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3 className="font-display text-3xl font-black uppercase text-white mb-2">Personal Training</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">1-on-1 intensive coaching tailored to your exact physiology and goals. The fastest route to physical supremacy.</p>
                <div className="inline-flex items-center text-primary font-bold uppercase tracking-widest text-sm">
                  Explore <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
            
            <Link href="/services" className="group relative overflow-hidden bg-background border border-border flex flex-col h-[400px]">
              <img src="/service-group.png" alt="Group Classes" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3 className="font-display text-3xl font-black uppercase text-white mb-2">High-Intensity Groups</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">Suffer together. Thrive together. Dynamic, intense, and heavily programmed group conditioning.</p>
                <div className="inline-flex items-center text-primary font-bold uppercase tracking-widest text-sm">
                  Explore <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Coach Teaser */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container px-4 sm:px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 border border-primary/20 transform -skew-y-3 z-0"></div>
              <img src="/coach.png" alt="Head Coach" className="relative z-10 w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute bottom-0 left-0 z-20 bg-background border-t border-r border-border p-6 transform translate-y-6 translate-x-6 hidden md:block">
                <p className="font-display font-black text-2xl uppercase">Marcus Thorne</p>
                <p className="text-primary font-bold uppercase tracking-widest text-sm">Head of Performance</p>
              </div>
            </div>
            
            <div>
              <h2 className="font-display text-4xl sm:text-6xl font-black uppercase text-white mb-6">
                Master Your <br/><span className="text-primary">Machine</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                "I don't build gym routines. I build athletes. Whether you're fighting for a world title or fighting for your life, the methodology is the same: unyielding discipline and precise execution."
              </p>
              <p className="text-lg text-muted-foreground mb-10">
                With over a decade of elite strength and conditioning experience, Marcus brings professional athletic protocols to anyone willing to put in the work.
              </p>
              
              <Link href="/coach">
                <Button size="lg" className="h-14 px-8 text-lg font-bold uppercase tracking-wider rounded-none clip-diagonal">
                  Meet The Coach <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-card border-t border-b border-border">
        <div className="container px-4 sm:px-6 max-w-7xl">
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-center text-white mb-16">
            Blood, Sweat & <span className="text-primary">Results</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", role: "Amateur Boxer", text: "Marcus broke me down and rebuilt me. In 6 months, my conditioning doubled. This isn't a gym, it's a proving ground." },
              { name: "David M.", role: "Executive", text: "I was out of shape and intimidated. The coaching here is ruthless but entirely tailored. Lost 30lbs and found my confidence." },
              { name: "Elena R.", role: "Powerlifter", text: "The equipment is top tier. The environment is strictly business. If you want to train hard without distractions, this is the only place." }
            ].map((t, i) => (
              <div key={i} className="bg-background border border-border p-8 relative">
                <div className="flex gap-1 text-primary mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-muted-foreground mb-8 text-lg italic">"{t.text}"</p>
                <div className="mt-auto">
                  <p className="font-display font-bold uppercase text-white">{t.name}</p>
                  <p className="text-sm text-primary uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero.png')] opacity-10 mix-blend-multiply object-cover grayscale" />
        <div className="container px-4 sm:px-6 max-w-4xl text-center relative z-10">
          <h2 className="font-display text-4xl sm:text-6xl font-black uppercase text-white mb-6">
            Ready to Forge Your Legacy?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 font-medium">
            Stop making excuses. Start making progress. Join the ranks today or book a consultation session.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/inscription">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto h-16 px-10 text-lg font-black uppercase tracking-wider rounded-none">
                Start Inscription
              </Button>
            </Link>
            <Link href="/reservation">
              <Button size="lg" className="w-full sm:w-auto h-16 px-10 text-lg font-black uppercase tracking-wider rounded-none bg-black text-white hover:bg-black/80 border border-black">
                Book Coach
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
