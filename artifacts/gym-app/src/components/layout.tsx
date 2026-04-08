import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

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
    <div className="min-h-screen flex flex-col bg-[#0f0f0f] text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full bg-[#0f0f0f]/95 backdrop-blur border-b border-white/5">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight">
              Iron<span className="text-red-500">Forge</span>
            </span>
            <span className="text-[10px] text-gray-400 tracking-widest uppercase font-medium">Transform Your Body</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium pb-1 transition-colors relative ${
                  location === item.href
                    ? "text-white border-b-2 border-red-500"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className={`text-sm font-medium pb-1 transition-colors relative ${
                location === "/admin"
                  ? "text-white border-b-2 border-red-500"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Admin
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/inscription"
              className="px-4 py-2 text-sm font-semibold border border-white/20 text-white rounded hover:border-white/50 transition-colors"
            >
              Join Now
            </Link>
            <Link
              href="/reservation"
              className="px-4 py-2 text-sm font-semibold bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              Book Session
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-gray-400 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0f0f0f] px-6 py-5 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-base font-medium ${
                  location === item.href ? "text-red-500" : "text-gray-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/admin" className="text-base font-medium text-gray-300">Admin</Link>
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <Link href="/inscription" className="text-center py-2 border border-white/20 rounded text-sm font-semibold">
                Join Now
              </Link>
              <Link href="/reservation" className="text-center py-2 bg-red-500 rounded text-sm font-semibold">
                Book Session
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex flex-col mb-4">
                <span className="text-xl font-black">Iron<span className="text-red-500">Forge</span></span>
                <span className="text-[10px] text-gray-500 tracking-widest uppercase">Transform Your Body</span>
              </div>
              <p className="text-gray-400 text-sm max-w-xs">
                A high-performance training facility built for those who demand results. Elite coaching, premium equipment.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Quick Links</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/services" className="hover:text-red-400 transition-colors">Services</Link></li>
                <li><Link href="/coach" className="hover:text-red-400 transition-colors">The Coach</Link></li>
                <li><Link href="/contact" className="hover:text-red-400 transition-colors">Contact</Link></li>
                <li><Link href="/admin" className="hover:text-red-400 transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Join Us</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/inscription" className="hover:text-red-400 transition-colors">Membership</Link></li>
                <li><Link href="/reservation" className="hover:text-red-400 transition-colors">Book a Session</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
            <p>&copy; {new Date().getFullYear()} IronForge Gym. All rights reserved.</p>
            <p className="mt-2 sm:mt-0 text-red-500/60 uppercase tracking-widest font-bold">Transform Everything</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
