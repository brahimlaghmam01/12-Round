import { Link, useLocation } from "wouter";
import { Dumbbell, Menu, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Coach", href: "/coach" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <Dumbbell className="h-8 w-8 text-primary" />
            <span className="font-display text-2xl font-black tracking-tight text-white uppercase">
              Iron<span className="text-primary">Forge</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === item.href ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Link href="/inscription" className="text-sm font-medium text-white hover:text-primary transition-colors">
                Join Now
              </Link>
              <Link href="/reservation">
                <Button className="font-bold uppercase tracking-wider rounded-none clip-diagonal">
                  Book Session <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden border-b border-border bg-background px-4 py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-lg font-medium ${
                  location === item.href ? "text-primary" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-border">
              <Link href="/inscription">
                <Button variant="outline" className="w-full justify-center rounded-none font-bold uppercase tracking-wider">
                  Join Now
                </Button>
              </Link>
              <Link href="/reservation">
                <Button className="w-full justify-center rounded-none clip-diagonal font-bold uppercase tracking-wider">
                  Book Session <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="container max-w-7xl px-4 sm:px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <Dumbbell className="h-6 w-6 text-primary" />
                <span className="font-display text-xl font-black tracking-tight text-white uppercase">
                  Iron<span className="text-primary">Forge</span>
                </span>
              </Link>
              <p className="text-muted-foreground max-w-xs mb-6">
                A high-performance training facility built for those who demand more. No excuses, just results.
              </p>
            </div>
            <div>
              <h3 className="font-display font-bold text-white uppercase tracking-wider mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
                <li><Link href="/coach" className="text-muted-foreground hover:text-primary transition-colors">The Coach</Link></li>
                <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
                <li><Link href="/admin" className="text-muted-foreground hover:text-primary transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-white uppercase tracking-wider mb-4">Connect</h3>
              <ul className="space-y-3">
                <li><Link href="/inscription" className="text-muted-foreground hover:text-primary transition-colors">Membership</Link></li>
                <li><Link href="/reservation" className="text-muted-foreground hover:text-primary transition-colors">Book Session</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm flex flex-col sm:flex-row items-center justify-between">
            <p>&copy; {new Date().getFullYear()} IronForge Gym. All rights reserved.</p>
            <p className="mt-2 sm:mt-0 uppercase tracking-widest text-xs font-bold text-primary/50">Transform Everything</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
