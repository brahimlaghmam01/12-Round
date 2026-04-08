import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "personal",
    title: "Personal Training",
    subtitle: "The Elite Standard",
    image: "/service-pt.png",
    price: "$85",
    period: "per session",
    description: "One-on-one coaching for maximum results. A program entirely dictated by your specific physiology, goals, and limitations.",
    features: [
      "Comprehensive biomechanical assessment",
      "Custom periodized programming",
      "Nutritional blueprint and macro tracking",
      "Direct line to your coach 24/7",
      "Priority equipment access"
    ]
  },
  {
    id: "group",
    title: "Group Conditioning",
    subtitle: "Suffer Together",
    image: "/service-group.png",
    price: "$150",
    period: "per month",
    description: "High-intensity, high-volume conditioning in a brutally competitive but supportive group environment. Scalable to all levels.",
    features: [
      "Access to all scheduled group sessions",
      "Constantly varied functional movements",
      "Olympic lifting and gymnastics integration",
      "Monthly performance benchmarks",
      "Community accountability"
    ],
    popular: true
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="font-display text-5xl md:text-7xl font-black uppercase text-white mb-6">
            Pick Your <span className="text-primary">Poison</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Whether you need the singular focus of a private coach or the raw energy of a group, we have the protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service) => (
            <div 
              key={service.id} 
              className={`flex flex-col bg-card border ${service.popular ? 'border-primary shadow-[0_0_30px_-10px_rgba(229,62,62,0.3)]' : 'border-border'} relative overflow-hidden`}
            >
              {service.popular && (
                <div className="absolute top-6 -right-12 rotate-45 bg-primary text-white font-bold uppercase tracking-widest text-xs py-1 px-12 z-20">
                  Most Popular
                </div>
              )}
              
              <div className="h-64 relative overflow-hidden">
                <div className="absolute inset-0 bg-background/50 mix-blend-multiply z-10" />
                <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                <div className="absolute bottom-4 left-6 z-20">
                  <p className="text-primary font-bold uppercase tracking-widest text-sm mb-1">{service.subtitle}</p>
                  <h2 className="font-display text-4xl font-black uppercase text-white">{service.title}</h2>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-border">
                  <span className="text-5xl font-display font-black text-white">{service.price}</span>
                  <span className="text-muted-foreground uppercase tracking-widest text-sm font-bold">{service.period}</span>
                </div>

                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-4 mb-10 flex-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href={service.id === "personal" ? "/reservation" : "/inscription"}>
                  <Button 
                    className={`w-full h-14 text-lg font-black uppercase tracking-wider rounded-none clip-diagonal ${
                      service.popular ? '' : 'bg-white text-black hover:bg-white/90'
                    }`}
                  >
                    {service.id === "personal" ? "Book a Session" : "Join Now"} <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-24 p-10 border border-border bg-card text-center max-w-4xl mx-auto">
          <h3 className="font-display text-3xl font-black uppercase text-white mb-4">Open Gym Access</h3>
          <p className="text-muted-foreground text-lg mx-auto mb-6">
            Just want to use the equipment and be left alone? Open gym memberships are available after passing a mandatory movement competency test.
          </p>
          <Link href="/contact">
            <Button variant="link" className="text-primary font-bold uppercase tracking-widest text-lg">
              Contact us for details <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
