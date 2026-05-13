'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Music, Utensils, Waves, Mountain } from 'lucide-react';

const categories = [
  {
    id: 'cultura',
    icon: Music,
    title: 'Cultura & Arte',
    subtitle: 'Sumérgete en la historia viva',
    photo: 'photo-1516450360452-9312f5e86fc7',
    color: 'from-purple-900/80 to-purple-700/60',
    description:
      'Flamenco en tablaos auténticos de Sevilla y Granada, museos de fama mundial en Madrid, arquitectura modernista en Barcelona. La cultura española es una explosión de pasión, color y belleza que no te dejará indiferente.',
    experiences: [
      'Show de flamenco en tablao privado',
      'Visita guiada a la Sagrada Familia',
      'Tour nocturno del Barrio Gótico',
      'Visita al Museo del Prado con experto',
      'Festival de Las Fallas en Valencia',
      'Semana Santa en Sevilla',
    ],
    price: 'Desde 45€/persona',
  },
  {
    id: 'gastronomia',
    icon: Utensils,
    title: 'Gastronomía',
    subtitle: 'Sabores que enamoran',
    photo: 'photo-1515443961218-a51367888e4b',
    color: 'from-orange-900/80 to-orange-700/60',
    description:
      'España es la nación con más restaurantes con estrella Michelin per cápita del mundo. De los pintxos de San Sebastián a la paella original de Valencia, del jamón ibérico de bellota a la tortilla perfecta de Madrid.',
    experiences: [
      'Clase de paella auténtica en Valencia',
      'Ruta de pintxos en San Sebastián',
      'Cata de vinos en La Rioja',
      'Mercado de La Boqueria con chef',
      'Maridaje de tapas en Sevilla',
      'Taller de jamón ibérico',
    ],
    price: 'Desde 65€/persona',
  },
  {
    id: 'playa',
    icon: Waves,
    title: 'Sol & Playa',
    subtitle: 'El Mediterráneo te espera',
    photo: 'photo-1601979031925-424e53b6caaa',
    color: 'from-blue-900/80 to-cyan-700/60',
    description:
      'Más de 8.000 km de costa con playas de bandera azul, calas escondidas de aguas turquesa, chiringuitos con paella fresca y amaneceres de postal. Costa Brava, Costa del Sol, Baleares y Canarias.',
    experiences: [
      'Excursión en barco por Ibiza',
      'Snorkel en la Costa Brava',
      'Yoga en la playa de Mallorca',
      'Surf en las olas del norte',
      'Kayak por las calas de Menorca',
      'Yate privado por las Baleares',
    ],
    price: 'Desde 89€/persona',
  },
  {
    id: 'aventura',
    icon: Mountain,
    title: 'Aventura & Naturaleza',
    subtitle: 'España más allá de las ciudades',
    photo: 'photo-1563694983011-6f4d90358083',
    color: 'from-emerald-900/80 to-green-700/60',
    description:
      'Pirineos para el senderismo, Sierra Nevada para el esquí, el Camino de Santiago como experiencia vital, los Picos de Europa para el trekking extremo. España guarda una naturaleza salvaje e impresionante.',
    experiences: [
      'Camino de Santiago (etapas seleccionadas)',
      'Trekking en los Picos de Europa',
      'Esquí en Sierra Nevada',
      'Ruta en bicicleta por La Rioja',
      'Senderismo en el Parque de Aigüestortes',
      'Rappel y escalada en el Prepirineo',
    ],
    price: 'Desde 75€/persona',
  },
];

export default function ExperienciasPage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-72 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1920&q=80&fit=crop"
          alt="Experiencias en España"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">
              Vive España
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
              Nuestras{' '}
              <span className="text-gradient">Experiencias</span>
            </h1>
            <p className="text-white/80 mt-3 text-lg max-w-xl">
              Más que turismo: momentos que marcarán tu vida para siempre.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Category sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.section
              key={cat.id}
              id={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Photo */}
              <div
                className={`relative h-80 lg:h-[420px] rounded-2xl overflow-hidden shadow-xl ${
                  i % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={`https://images.unsplash.com/${cat.photo}?w=800&q=80&fit=crop`}
                  alt={cat.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color}`} />
                <div className="absolute top-6 left-6">
                  <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Icon size={28} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white/70 text-sm font-medium">{cat.price}</p>
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <span className="text-red-700 text-sm font-semibold tracking-widest uppercase">
                  {cat.subtitle}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
                  {cat.title}
                </h2>
                <div className="section-divider mb-5" />
                <p className="text-gray-600 leading-relaxed mb-8">{cat.description}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {cat.experiences.map((exp) => (
                    <div key={exp} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-red-600" />
                      </div>
                      <span className="text-gray-700 text-sm">{exp}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contacto"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Reservar experiencia
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* CTA Banner */}
      <div
        className="py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #1a2340 0%, #c0392b 100%)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto px-4"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Diseñamos experiencias completamente a medida. Cuéntanos tu sueño y lo haremos realidad.
          </p>
          <Link href="/contacto" className="btn-gold inline-flex items-center gap-2">
            Contactar con un experto
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
