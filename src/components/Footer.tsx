'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, Heart, Share, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: '#1a2340' }}>
      {/* Top accent */}
      <div className="h-1 bg-gradient-to-r from-red-700 via-amber-400 to-red-700" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="text-3xl font-bold text-white">España</span>
              <span className="text-3xl font-bold text-amber-400">Viva</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Tu agencia de turismo premium para descubrir la magia de España.
              Experiencias únicas, servicio excepcional, recuerdos eternos.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Globe, href: '#', label: 'Instagram' },
                { icon: Heart, href: '#', label: 'Facebook' },
                { icon: Share, href: '#', label: 'YouTube' },
                { icon: MessageCircle, href: '#', label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-700 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Destinos */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Destinos
            </h3>
            <ul className="space-y-3">
              {[
                'Barcelona',
                'Madrid',
                'Sevilla',
                'Granada',
                'Valencia',
                'Ibiza',
                'San Sebastián',
                'Mallorca',
              ].map((city) => (
                <li key={city}>
                  <Link
                    href="/destinos"
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-red-700 group-hover:bg-amber-400 transition-colors" />
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Servicios
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Paquete Básico', href: '/paquetes' },
                { label: 'Paquete Premium', href: '/paquetes' },
                { label: 'Paquete Exclusivo', href: '/paquetes' },
                { label: 'Experiencias Culturales', href: '/experiencias' },
                { label: 'Gastronomía', href: '/experiencias' },
                { label: 'Turismo de Aventura', href: '/experiencias' },
                { label: 'Grupos y Empresas', href: '/contacto' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-gray-400 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-red-700 group-hover:bg-amber-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-400 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Calle Gran Vía, 28
                  <br />
                  28013 Madrid, España
                </span>
              </li>
              <li>
                <a
                  href="tel:+34900123456"
                  className="flex items-center gap-3 text-gray-400 hover:text-amber-400 text-sm transition-colors"
                >
                  <Phone size={16} className="text-amber-400 shrink-0" />
                  +34 900 123 456
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@espanaviva.es"
                  className="flex items-center gap-3 text-gray-400 hover:text-amber-400 text-sm transition-colors"
                >
                  <Mail size={16} className="text-amber-400 shrink-0" />
                  hola@espanaviva.es
                </a>
              </li>
            </ul>

            {/* Hours */}
            <div className="mt-6 p-4 bg-white/5 rounded-xl">
              <p className="text-white text-xs font-semibold uppercase tracking-wider mb-2">
                Horario de atención
              </p>
              <p className="text-gray-400 text-xs">
                Lun – Vie: 9:00 – 20:00
                <br />
                Sáb: 10:00 – 15:00
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center">
            © 2025 España Viva. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {[
              { label: 'Política de Privacidad', href: '#' },
              { label: 'Términos de Uso', href: '#' },
              { label: 'Cookies', href: '#' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
