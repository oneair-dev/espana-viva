'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Barcelona',
    region: 'Cataluña',
    photo: 'photo-1539037116277-4db20889f2d4',
    description: 'Modernismo, Gaudí, playas y una gastronomía sin igual en la Ciudad Condal.',
    tag: 'Más popular',
    tagColor: 'bg-red-600',
  },
  {
    id: 2,
    name: 'Madrid',
    region: 'Comunidad de Madrid',
    photo: 'photo-1543783207-ec64e4d95325',
    description: 'Capital vibrante con museos de world-class, tapas y vida nocturna inigualable.',
    tag: 'Capital',
    tagColor: 'bg-amber-500',
  },
  {
    id: 3,
    name: 'Sevilla',
    region: 'Andalucía',
    photo: 'photo-1559060680-36abfac01944',
    description: 'Flamenco apasionado, la Giralda y el encanto del barrio de Santa Cruz.',
    tag: 'Romántica',
    tagColor: 'bg-rose-600',
  },
  {
    id: 4,
    name: 'Granada',
    region: 'Andalucía',
    photo: 'photo-1591181520189-abcb0735c65d',
    description: 'La majestuosa Alhambra, tapas gratis y la magia del Albaicín morisco.',
    tag: 'Histórica',
    tagColor: 'bg-emerald-600',
  },
  {
    id: 5,
    name: 'Valencia',
    region: 'Comunidad Valenciana',
    photo: 'photo-1558618666-fcd25c85cd64',
    description: 'Cuna de la paella, arquitectura futurista y playas mediterráneas perfectas.',
    tag: 'Gastronomía',
    tagColor: 'bg-orange-500',
  },
  {
    id: 6,
    name: 'Ibiza',
    region: 'Islas Baleares',
    photo: 'photo-1601979031925-424e53b6caaa',
    description: 'Playas de aguas cristalinas, atardeceres de leyenda y energía sin parar.',
    tag: 'Playa & fiesta',
    tagColor: 'bg-blue-600',
  },
  {
    id: 7,
    name: 'San Sebastián',
    region: 'País Vasco',
    photo: 'photo-1563694983011-6f4d90358083',
    description: 'Pintxos de alta cocina, playas espectaculares y cultura vasca auténtica.',
    tag: 'Gourmet',
    tagColor: 'bg-purple-600',
  },
  {
    id: 8,
    name: 'Toledo',
    region: 'Castilla-La Mancha',
    photo: 'photo-1543783207-ec64e4d95325',
    description: 'Ciudad de las tres culturas: cristiana, árabe y judía conviviendo en piedra.',
    tag: 'Patrimonio',
    tagColor: 'bg-stone-600',
  },
  {
    id: 9,
    name: 'Mallorca',
    region: 'Islas Baleares',
    photo: 'photo-1601979031925-424e53b6caaa',
    description: 'Cala Millor, Palma de Mallorca y calas secretas de ensueño mediterráneo.',
    tag: 'Isla',
    tagColor: 'bg-cyan-600',
  },
];


export default function Destinos() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50" id="destinos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-red-700 text-sm font-semibold tracking-widest uppercase">
            Nuestros Destinos
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Destinos{' '}
            <span className="text-gradient">Destacados</span>
          </h2>
          <div className="section-divider mx-auto mb-5" />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Desde las costas del Mediterráneo hasta las montañas del norte,
            España te espera con sus destinos más espectaculares.
          </p>
        </motion.div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="destination-card group relative rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
              style={{ height: '320px' }}
            >
              {/* Photo */}
              <div className="absolute inset-0">
                <img
                  src={`https://images.unsplash.com/${dest.photo}?w=600&q=80&fit=crop`}
                  alt={dest.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-all duration-500" />

              {/* Tag */}
              <div className="absolute top-4 left-4">
                <span
                  className={`${dest.tagColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                >
                  {dest.tag}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                <div className="flex items-center gap-1.5 mb-1">
                  <MapPin size={14} className="text-amber-400" />
                  <span className="text-amber-400 text-xs font-medium tracking-wide uppercase">
                    {dest.region}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{dest.name}</h3>

                {/* Description — visible on hover */}
                <p className="text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-4">
                  {dest.description}
                </p>

                <Link
                  href={`/destinos#${dest.name.toLowerCase()}`}
                  className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 hover:gap-3"
                >
                  Explorar destino
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/destinos" className="btn-primary inline-flex items-center gap-2">
            Ver todos los destinos
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
