'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Check, Star, ArrowRight, Zap } from 'lucide-react';

const packages = [
  {
    id: 'basico',
    name: 'Básico',
    subtitle: 'Escapada Perfecta',
    duration: '3 días',
    price: 299,
    priceNote: 'por persona',
    color: 'border-gray-200',
    headerBg: 'bg-gray-50',
    popular: false,
    features: [
      'Alojamiento 3★ en ciudad',
      'Desayuno incluido',
      'Tour guiado de 3 horas',
      'Mapa y guía de viaje',
      'Asistencia telefónica',
      'Seguro de viaje básico',
    ],
    notIncluded: ['Vuelos', 'Cenas', 'Transporte privado'],
    cta: 'Reservar Básico',
    ctaClass: 'border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white',
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'La Experiencia Completa',
    duration: '7 días',
    price: 799,
    priceNote: 'por persona',
    color: 'border-red-600',
    headerBg: 'bg-gradient-to-br from-red-700 to-red-800',
    popular: true,
    features: [
      'Alojamiento 4★ boutique',
      'Desayuno y cena incluidos',
      'Tours guiados todos los días',
      'Transporte privado',
      'Experiencia gastronómica',
      'Entrada a monumentos',
      'Seguro premium',
      'Guía personal 24/7',
    ],
    notIncluded: ['Vuelos'],
    cta: 'Reservar Premium',
    ctaClass: 'bg-red-700 text-white hover:bg-red-800',
  },
  {
    id: 'exclusivo',
    name: 'Exclusivo',
    subtitle: 'Lujo Sin Límites',
    duration: '14 días',
    price: 1599,
    priceNote: 'por persona',
    color: 'border-amber-400',
    headerBg: 'bg-gradient-to-br from-amber-500 to-amber-600',
    popular: false,
    features: [
      'Alojamiento 5★ de lujo',
      'Pensión completa gourmet',
      'Experiencias exclusivas VIP',
      'Limusina privada',
      'Cata de vinos premium',
      'Flamenco en tablao privado',
      'Yate por la costa',
      'Chef personal un día',
      'Seguro total premium',
      'Concierge personal 24/7',
    ],
    notIncluded: [],
    cta: 'Reservar Exclusivo',
    ctaClass: 'bg-amber-500 text-white hover:bg-amber-600',
  },
];

export default function Paquetes() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} className="py-24 bg-white" id="paquetes">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-red-700 text-sm font-semibold tracking-widest uppercase">
            Nuestros Paquetes
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Elige tu{' '}
            <span className="text-gradient">Aventura</span>
          </h2>
          <div className="section-divider mx-auto mb-5" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Paquetes diseñados para cada tipo de viajero. Precio con todo
            incluido, sin sorpresas.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative rounded-2xl border-2 ${pkg.color} overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                pkg.popular ? 'md:-mt-6 md:mb-6' : ''
              }`}
            >
              {/* Popular badge */}
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 z-10">
                  <div className="popular-badge text-white text-xs font-bold text-center py-2 tracking-widest uppercase flex items-center justify-center gap-1.5">
                    <Zap size={12} />
                    Más Popular — Mejor Valor
                    <Zap size={12} />
                  </div>
                </div>
              )}

              {/* Header */}
              <div
                className={`${pkg.headerBg} px-6 py-8 ${pkg.popular ? 'pt-12' : ''}`}
              >
                {pkg.popular ? (
                  <>
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          size={14}
                          className="text-amber-300 fill-amber-300"
                        />
                      ))}
                    </div>
                    <h3 className="text-2xl font-bold text-white">{pkg.name}</h3>
                    <p className="text-white/80 text-sm">{pkg.subtitle}</p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-white">
                        {pkg.price}€
                      </span>
                      <span className="text-white/70 text-sm ml-1">
                        /{pkg.priceNote}
                      </span>
                    </div>
                    <div className="mt-2">
                      <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        {pkg.duration}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {pkg.name}
                    </h3>
                    <p className="text-gray-600 text-sm">{pkg.subtitle}</p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900">
                        {pkg.price}€
                      </span>
                      <span className="text-gray-500 text-sm ml-1">
                        /{pkg.priceNote}
                      </span>
                    </div>
                    <div className="mt-2">
                      <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">
                        {pkg.duration}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Features */}
              <div className="px-6 py-6">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
                  Incluye:
                </p>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className="text-emerald-500 shrink-0 mt-0.5"
                      />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {pkg.notIncluded.length > 0 && (
                  <>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      No incluye:
                    </p>
                    <ul className="space-y-2 mb-6">
                      {pkg.notIncluded.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="text-gray-400 text-sm">— {item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {/* CTA */}
                <Link
                  href="/contacto"
                  className={`block w-full text-center py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${pkg.ctaClass} flex items-center justify-center gap-2`}
                >
                  {pkg.cta}
                  <ArrowRight size={16} />
                </Link>

                <p className="text-center text-gray-400 text-xs mt-3">
                  Cancelación gratuita hasta 7 días antes
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust line */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <p className="text-gray-500 text-sm">
            Todos los precios incluyen IVA · Pago seguro ·
            <span className="text-red-700 font-medium"> Garantía de satisfacción</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
