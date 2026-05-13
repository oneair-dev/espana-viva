'use client';

import { useEffect, useRef, useState } from 'react';
import { Search, Calendar, Users, ChevronDown, MapPin } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // GSAP parallax on scroll
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const imgEl = heroRef.current.querySelector('.hero-bg') as HTMLElement;
      if (imgEl) {
        imgEl.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${scrollY * 0.15}px)`;
        textRef.current.style.opacity = `${1 - scrollY / 600}`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen min-h-[700px] overflow-hidden"
    >
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1920&q=85&fit=crop"
          alt="Barcelona España"
          className="hero-bg absolute inset-0 w-full h-full object-cover ken-burns"
          style={{ transformOrigin: 'center center' }}
        />
      </div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

      {/* Spanish flag accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-700 via-amber-400 to-red-700" />

      {/* Main Content */}
      <div
        ref={textRef}
        className={`relative z-10 flex flex-col items-center justify-center h-full text-center px-4 transition-all duration-700 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Badge */}
        <div className="flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
          <MapPin size={14} className="text-amber-400" />
          <span className="text-white/90 text-sm font-light tracking-widest uppercase">
            Agencia de Turismo Premium
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-tight mb-4 tracking-tight">
          Descubre la{' '}
          <span className="text-gradient">Magia</span>
          <br />
          de España
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-white/80 font-light mb-10 max-w-2xl leading-relaxed">
          Experiencias únicas en el corazón de Europa
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-4xl glass rounded-2xl p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Destination */}
            <div className="flex-1 flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-colors rounded-xl px-4 py-3 cursor-pointer">
              <MapPin size={20} className="text-amber-400 shrink-0" />
              <div className="text-left">
                <div className="text-white/60 text-xs font-medium uppercase tracking-wider mb-0.5">
                  Destino
                </div>
                <div className="text-white text-sm font-medium">
                  ¿A dónde vas?
                </div>
              </div>
            </div>

            <div className="w-px bg-white/20 hidden sm:block" />

            {/* Date */}
            <div className="flex-1 flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-colors rounded-xl px-4 py-3 cursor-pointer">
              <Calendar size={20} className="text-amber-400 shrink-0" />
              <div className="text-left">
                <div className="text-white/60 text-xs font-medium uppercase tracking-wider mb-0.5">
                  Fecha
                </div>
                <div className="text-white text-sm font-medium">
                  Elige tus fechas
                </div>
              </div>
            </div>

            <div className="w-px bg-white/20 hidden sm:block" />

            {/* Persons */}
            <div className="flex-1 flex items-center gap-3 bg-white/10 hover:bg-white/15 transition-colors rounded-xl px-4 py-3 cursor-pointer">
              <Users size={20} className="text-amber-400 shrink-0" />
              <div className="text-left">
                <div className="text-white/60 text-xs font-medium uppercase tracking-wider mb-0.5">
                  Personas
                </div>
                <div className="text-white text-sm font-medium">
                  2 adultos
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button className="flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-700/50 hover:-translate-y-0.5 whitespace-nowrap">
              <Search size={18} />
              <span>Buscar</span>
            </button>
          </div>
        </div>

        {/* Quick filters */}
        <div className="flex flex-wrap gap-2 mt-5 justify-center">
          {['Barcelona', 'Madrid', 'Sevilla', 'Granada', 'Mallorca'].map(
            (city) => (
              <button
                key={city}
                className="text-xs text-white/70 hover:text-white border border-white/25 hover:border-white/60 rounded-full px-4 py-1.5 transition-all duration-200 hover:bg-white/10"
              >
                {city}
              </button>
            )
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10">
        <div className="scroll-bounce flex flex-col items-center gap-1.5">
          <span className="text-white/60 text-xs tracking-widest uppercase">
            Explorar
          </span>
          <ChevronDown size={20} className="text-amber-400" />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="glass border-t border-white/10">
          <div className="max-w-5xl mx-auto px-4 py-4 grid grid-cols-3 divide-x divide-white/20">
            {[
              { num: '50.000+', label: 'Viajeros felices' },
              { num: '200+', label: 'Destinos únicos' },
              { num: '15+', label: 'Años de experiencia' },
            ].map((stat) => (
              <div key={stat.label} className="text-center px-4">
                <div className="text-amber-400 font-bold text-lg sm:text-xl">
                  {stat.num}
                </div>
                <div className="text-white/70 text-xs sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
