import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";

export function Layout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => { setIsOpen(false); }, [location]);

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.coach, href: "/coach" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#111111] text-white">
      <header className="sticky top-0 z-50 w-full bg-[#111111]/95 backdrop-blur border-b border-white/5">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="text-xl font-black tracking-tight">
              <span className="text-amber-400">12</span>
              <span className="text-white"> Round</span>
            </span>
            <span className="text-[10px] text-gray-500 tracking-widest uppercase font-medium group-hover:text-amber-400/60 transition-colors">{t.brand.tagline}</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium pb-1 transition-colors relative ${
                  location === item.href
                    ? "text-amber-400 border-b-2 border-amber-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className={`text-sm font-medium pb-1 transition-colors ${
                location === "/admin" ? "text-amber-400 border-b-2 border-amber-400" : "text-gray-400 hover:text-white"
              }`}
            >
              {t.nav.admin}
            </Link>
          </nav>

          {/* Right: Lang switcher + CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language switcher */}
            <div className="flex items-center gap-0.5 bg-white/5 border border-white/10 rounded-lg p-0.5">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1.5 ${
                  lang === "en" ? "bg-amber-400 text-gray-900" : "text-gray-400 hover:text-white"
                }`}
              >
                <span className="text-base leading-none">🇬🇧</span> EN
              </button>
              <button
                onClick={() => setLang("fr")}
                className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-all flex items-center gap-1.5 ${
                  lang === "fr" ? "bg-amber-400 text-gray-900" : "text-gray-400 hover:text-white"
                }`}
              >
                <span className="text-base leading-none">🇫🇷</span> FR
              </button>
            </div>
            <Link href="/inscription" className="px-4 py-2 text-sm font-semibold border border-white/20 text-white rounded-lg hover:border-amber-400/60 hover:text-amber-400 transition-colors">
              {t.nav.joinNow}
            </Link>
            <Link href="/reservation" className="px-4 py-2 text-sm font-semibold bg-amber-500 text-gray-900 rounded-lg hover:bg-amber-400 transition-colors font-bold">
              {t.nav.bookSession}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 text-gray-400 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#111111] px-6 py-5 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={`text-base font-medium ${location === item.href ? "text-amber-400" : "text-gray-300"}`}>
                {item.label}
              </Link>
            ))}
            <Link href="/admin" className="text-base font-medium text-gray-300">{t.nav.admin}</Link>
            {/* Mobile lang switcher */}
            <div className="flex items-center gap-2 pt-2">
              <button onClick={() => setLang("en")} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold border transition-all ${lang === "en" ? "border-amber-400 text-amber-400 bg-amber-400/10" : "border-white/10 text-gray-400"}`}>
                🇬🇧 EN
              </button>
              <button onClick={() => setLang("fr")} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold border transition-all ${lang === "fr" ? "border-amber-400 text-amber-400 bg-amber-400/10" : "border-white/10 text-gray-400"}`}>
                🇫🇷 FR
              </button>
            </div>
            <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
              <Link href="/inscription" className="text-center py-2 border border-white/20 rounded-lg text-sm font-semibold hover:border-amber-400 hover:text-amber-400 transition-colors">{t.nav.joinNow}</Link>
              <Link href="/reservation" className="text-center py-2 bg-amber-500 text-gray-900 rounded-lg text-sm font-bold hover:bg-amber-400">{t.nav.bookSession}</Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex flex-col mb-4">
                <span className="text-xl font-black"><span className="text-amber-400">12</span> Round</span>
                <span className="text-[10px] text-gray-500 tracking-widest uppercase">{t.brand.tagline}</span>
              </div>
              <p className="text-gray-500 text-sm max-w-xs">{t.footer.desc}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">{t.footer.quickLinks}</h3>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><Link href="/services" className="hover:text-amber-400 transition-colors">{t.nav.services}</Link></li>
                <li><Link href="/coach" className="hover:text-amber-400 transition-colors">{t.nav.coach}</Link></li>
                <li><Link href="/contact" className="hover:text-amber-400 transition-colors">{t.nav.contact}</Link></li>
                <li><Link href="/admin" className="hover:text-amber-400 transition-colors">{t.nav.admin}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">{t.footer.joinUs}</h3>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><Link href="/inscription" className="hover:text-amber-400 transition-colors">{t.footer.membership}</Link></li>
                <li><Link href="/reservation" className="hover:text-amber-400 transition-colors">{t.footer.bookSession}</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600">
            <p>&copy; {new Date().getFullYear()} 12 Round Boxing. {t.footer.rights}</p>
            <p className="mt-2 sm:mt-0 text-amber-400/50 uppercase tracking-widest font-bold">{t.footer.tagline}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
