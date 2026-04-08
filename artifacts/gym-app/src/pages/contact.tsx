import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background pt-20 pb-24">
      <div className="container px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="font-display text-5xl md:text-7xl font-black uppercase text-white mb-6">
            Make Contact
          </h1>
          <p className="text-xl text-muted-foreground">
            No excuses. Reach out and secure your place.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-card border border-border p-8">
              <h2 className="font-display text-3xl font-black uppercase text-white mb-8">Direct Lines</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white uppercase tracking-wider text-sm mb-1">Phone</p>
                    <p className="text-muted-foreground text-lg">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white uppercase tracking-wider text-sm mb-1">Email</p>
                    <p className="text-muted-foreground text-lg">forge@ironforgegym.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white uppercase tracking-wider text-sm mb-1">Location</p>
                    <p className="text-muted-foreground text-lg">
                      100 Iron Street, Industrial District<br />
                      Metro City, 90210
                    </p>
                    <a href="#" className="text-primary text-sm font-bold uppercase tracking-widest mt-2 inline-block hover:underline">
                      Open in Google Maps
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-white uppercase tracking-wider text-sm mb-1">Hours of Operation</p>
                    <p className="text-muted-foreground text-lg">
                      Mon-Fri: 05:00 - 22:00<br />
                      Sat-Sun: 07:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <a 
                  href="https://wa.me/212600000000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1da851] text-white h-16 font-black uppercase tracking-wider transition-colors clip-diagonal"
                >
                  <SiWhatsapp className="h-6 w-6" />
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-card border border-border h-full min-h-[400px] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale"></div>
            <div className="absolute inset-0 bg-background/80 mix-blend-multiply"></div>
            
            <div className="relative z-10 text-center p-8 border border-primary/30 bg-background/50 backdrop-blur-sm">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-display text-2xl font-black uppercase text-white mb-2">IronForge HQ</h3>
              <p className="text-muted-foreground uppercase tracking-widest text-sm">Industrial District</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
