'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, ArrowRight, Clock, Users, Star } from 'lucide-react';
import Link from 'next/link';

const destinations = [
  {
    id: 1,
    name: 'Barcelona',
    region: 'Cataluña',
    photo: 'photo-1539037116277-4db20889f2d4',
    description:
      'La Ciudad Condal deslumbra con su arquitectura modernista, playas urbanas y una escena gastronómica vibrante. Gaudí, la Barceloneta, el Barrio Gótico y el Paseo de Gracia te esperan.',
    highlights: ['Sagrada Familia', 'Park Güell', 'Las Ramblas', 'Barceloneta'],
    duration: '3-5 días',
    bestTime: 'Abril – Octubre',
    rating: 4.9,
    reviews: 1240,
    tag: 'Más popular',
    tagColor: 'bg-red-600',
  },
  {
    id: 2,
    name: 'Madrid',
    region: 'Comunidad de Madrid',
    photo: 'photo-1543783207-ec64e4d95325',
    description:
      'La capital española vibra con energía las 24 horas. Museos de categoría mundial como el Prado, el Reina Sofía y el Thyssen, junto a barrios bohemios como Malasaña y Chueca.',
    highlights: ['Museo del Prado', 'Retiro', 'Plaza Mayor', 'Gran Vía'],
    duration: '3-4 días',
    bestTime: 'Todo el año',
    rating: 4.8,
    reviews: 980,
    tag: 'Capital',
    tagColor: 'bg-amber-500',
  },
  {
    id: 3,
    name: 'Sevilla',
    region: 'Andalucía',
    photo: 'photo-1559060680-36abfac01944',
    description:
      'Capital del flamenco y la pasión andaluza. La Giralda, la Torre del Oro y el barrio de Santa Cruz te transportarán a tiempos pasados llenos de historia y romanticismo.',
    highlights: ['La Giralda', 'Alcázar', 'Barrio Santa Cruz', 'Flamenco'],
    duration: '2-3 días',
    bestTime: 'Marzo – Mayo',
    rating: 4.9,
    reviews: 870,
    tag: 'Romántica',
    tagColor: 'bg-rose-600',
  },
  {
    id: 4,
    name: 'Granada',
    region: 'Andalucía',
    photo: 'photo-1591181520189-abcb0735c65d',
    description:
      'La joya de Andalucía. La Alhambra, declarada Patrimonio de la Humanidad, el Generalife y el Albaicín moro te ofrecen una experiencia histórica y cultural sin igual.',
    highlights: ['La Alhambra', 'El Generalife', 'Albaicín', 'Tapas gratis'],
    duration: '2-3 días',
    bestTime: 'Abril – Junio, Sep – Nov',
    rating: 4.9,
    reviews: 760,
    tag: 'Histórica',
    tagColor: 'bg-emerald-600',
  },
  {
    id: 5,
    name: 'Valencia',
    region: 'Comunidad Valenciana',
    photo: 'photo-1558618666-fcd25c85cd64',
    description:
      'Cuna de la paella original, la Ciudad de las Artes y las Ciencias te sorprenderá con su arquitectura futurista. Playas perfectas y un clima mediterráneo envidiable durante todo el año.',
    highlights: ['Ciudad Artes y Ciencias', 'Playas', 'Paella original', 'Las Fallas'],
    duration: '2-3 días',
    bestTime: 'Todo el año',
    rating: 4.7,
    reviews: 650,
    tag: 'Gastronomía',
    tagColor: 'bg-orange-500',
  },
  {
    id: 6,
    name: 'Ibiza',
    region: 'Islas Baleares',
    photo: 'photo-1601979031925-424e53b6caaa',
    description:
      'Más que fiesta: playas de aguas cristalinas turquesa, calas escondidas, el atardecer de Café del Mar y una gastronomía insular excepcional. Ibiza es mágica más allá de los clubs.',
    highlights: ['Es Vedrà', 'Calas escondidas', 'Dalt Vila', 'Atardecer'],
    duration: '4-7 días',
    bestTime: 'Mayo – Septiembre',
    rating: 4.8,
    reviews: 590,
    tag: 'Playa & fiesta',
    tagColor: 'bg-blue-600',
  },
  {
    id: 7,
    name: 'San Sebastián',
    region: 'País Vasco',
    photo: 'photo-1563694983011-6f4d90358083',
    description:
      'La capital gastronómica del mundo. Pintxos en el Parte Vieja, playa de La Concha, Monte Igueldo y una concentración de estrellas Michelin que no tiene parangón en ningún lugar.',
    highlights: ['Playa La Concha', 'Pintxos', 'Parte Vieja', 'Monte Igueldo'],
    duration: '2-3 días',
    bestTime: 'Jun – Sep',
    rating: 4.9,
    reviews: 520,
    tag: 'Gourmet',
    tagColor: 'bg-purple-600',
  },
  {
    id: 8,
    name: 'Toledo',
    region: 'Castilla-La Mancha',
    photo: 'photo-1543783207-ec64e4d95325',
    description:
      'La Ciudad Imperial, donde convivieron durante siglos cristiana, árabe y judía. Sus murallas medievales, la catedral gótica y el casco antiguo son Patrimonio de la Humanidad UNESCO.',
    highlights: ['Catedral Gótica', 'Alcázar', 'Mezquita Cristo de la Luz', 'Murallas'],
    duration: '1-2 días',
    bestTime: 'Primavera y Otoño',
    rating: 4.7,
    reviews: 430,
    tag: 'Patrimonio',
    tagColor: 'bg-stone-600',
  },
  {
    id: 9,
    name: 'Mallorca',
    region: 'Islas Baleares',
    photo: 'photo-1601979031925-424e53b6caaa',
    description:
      'La mayor isla balear ofrece un abanico incomparable: la belleza de Palma, la Serra de Tramuntana (Patrimonio UNESCO), calas de aguas turquesa y una gastronomía que ha conquistado el mundo.',
    highlights: ['Palma de Mallorca', 'Serra de Tramuntana', 'Cala Millor', 'Cap de Formentor'],
    duration: '5-7 días',
    bestTime: 'Mayo – Octubre',
    rating: 4.8,
    reviews: 710,
    tag: 'Isla',
    tagColor: 'bg-cyan-600',
  },
];

export default function DestinosPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true });

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative h-72 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1568877162-22f25c15e69d?w=1920&q=80&fit=crop"
          alt="Destinos España"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">
              Explora España
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
              Todos los{' '}
              <span className="text-gradient">Destinos</span>
            </h1>
            <p className="text-white/80 mt-3 text-lg max-w-xl">
              Desde el Mediterráneo hasta el Cantábrico, descubre la diversidad de España.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Destinations grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {destinations.map((dest, i) => (
            <motion.article
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-400 group"
              id={dest.name.toLowerCase()}
            >
              {/* Photo */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${dest.photo}?w=700&q=80&fit=crop`}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span
                  className={`absolute top-3 left-3 ${dest.tagColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                >
                  {dest.tag}
                </span>
                {/* Rating */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 rounded-full px-2.5 py-1">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  <span className="text-white text-xs font-semibold">{dest.rating}</span>
                  <span className="text-white/60 text-xs">({dest.reviews})</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-1.5 mb-1">
                  <MapPin size={14} className="text-red-600" />
                  <span className="text-red-600 text-xs font-medium uppercase tracking-wide">
                    {dest.region}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{dest.name}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{dest.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {dest.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs bg-red-50 text-red-700 px-2.5 py-1 rounded-full font-medium"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-gray-500 text-xs mb-5 border-t pt-4">
                  <div className="flex items-center gap-1">
                    <Clock size={13} />
                    <span>{dest.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={13} />
                    <span>Todos los grupos</span>
                  </div>
                </div>

                <Link
                  href="/contacto"
                  className="block w-full text-center btn-primary text-sm py-2.5 flex items-center justify-center gap-2"
                >
                  Reservar en {dest.name}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
