'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe, Phone } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/destinos', label: 'Destinos' },
  { href: '/experiencias', label: 'Experiencias' },
  { href: '/paquetes', label: 'Paquetes' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<'es' | 'en'>('es');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'navbar-scrolled py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center gap-1">
              <span className="text-2xl font-bold text-white tracking-tight">
                España
              </span>
              <span className="text-2xl font-bold text-amber-400 tracking-tight">
                Viva
              </span>
            </div>
            <div className="w-px h-6 bg-white/30 mx-1" />
            <span className="text-xs text-white/70 font-light tracking-widest uppercase hidden sm:block">
              Turismo Premium
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-all duration-200 relative group ${
                    pathname === link.href
                      ? 'text-amber-400'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-amber-400 transition-all duration-300 ${
                      pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language switcher (UI only) */}
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm transition-colors"
            >
              <Globe size={16} />
              <span className="font-medium">{lang.toUpperCase()}</span>
            </button>

            {/* Phone */}
            <a
              href="tel:+34900123456"
              className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm transition-colors"
            >
              <Phone size={16} />
              <span>+34 900 123 456</span>
            </a>

            <Link href="/paquetes" className="btn-gold text-sm py-2 px-6">
              Ver Paquetes
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Menú"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(26, 35, 64, 0.98)' }}
      >
        <div className="px-6 pt-4 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? 'bg-red-700/30 text-amber-400'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/10 flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="flex items-center gap-1.5 text-white/70 text-sm"
            >
              <Globe size={16} />
              {lang.toUpperCase()}
            </button>
            <a
              href="tel:+34900123456"
              className="flex items-center gap-1.5 text-white/70 text-sm"
            >
              <Phone size={16} />
              +34 900 123 456
            </a>
          </div>
          <Link
            href="/paquetes"
            className="block mt-3 btn-gold text-center text-sm py-2.5"
          >
            Ver Paquetes
          </Link>
        </div>
      </div>
    </header>
  );
}
