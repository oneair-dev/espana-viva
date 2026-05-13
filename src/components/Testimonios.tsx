'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Marie Dubois',
    country: 'Francia',
    flag: '🇫🇷',
    avatar: 'photo-1494790108377-be9c29b29330',
    rating: 5,
    text: 'España Viva transformó nuestro viaje de aniversario en algo absolutamente mágico. La Alhambra al atardecer, el flamenco en Sevilla... momentos que nunca olvidaremos. El servicio fue impecable de principio a fin.',
    destination: 'Andalucía — 7 días',
    date: 'Octubre 2024',
  },
  {
    id: 2,
    name: 'Thomas Wagner',
    country: 'Alemania',
    flag: '🇩🇪',
    avatar: 'photo-1507003211169-0a1dd7228f2d',
    rating: 5,
    text: 'El paquete Premium superó todas mis expectativas. Los pintxos de San Sebastián, la arquitectura de Gaudí en Barcelona... España es un país que te enamora. ¡Ya estoy planeando volver!',
    destination: 'España del Norte — 7 días',
    date: 'Septiembre 2024',
  },
  {
    id: 3,
    name: 'Sofia Rossi',
    country: 'Italia',
    flag: '🇮🇹',
    avatar: 'photo-1438761681033-6461ffad8d80',
    rating: 5,
    text: 'Una experiencia de 10/10. El equipo de España Viva se adelantó a todos nuestros deseos. La paella auténtica en Valencia, las playas de Ibiza cristalinas... Volveré sin duda con toda la familia.',
    destination: 'Levante y Baleares — 10 días',
    date: 'Agosto 2024',
  },
  {
    id: 4,
    name: 'James Mitchell',
    country: 'Reino Unido',
    flag: '🇬🇧',
    avatar: 'photo-1472099645785-5658abf4ff4e',
    rating: 5,
    text: 'El paquete Exclusivo fue una experiencia de otro nivel. El yate privado, el chef personal, el tablao de flamenco... España tiene una magia especial y España Viva sabe cómo mostrarla.',
    destination: 'España Exclusiva — 14 días',
    date: 'Julio 2024',
  },
  {
    id: 5,
    name: 'Anna Kowalski',
    country: 'Polonia',
    flag: '🇵🇱',
    avatar: 'photo-1544005313-94ddf0286df2',
    rating: 5,
    text: 'Mi primer viaje a España y fue perfecto gracias a España Viva. Toledo me dejó sin palabras, Madrid me enamoró y Segovia con su acueducto es simplemente increíble. ¡Mil gracias!',
    destination: 'Castilla y Madrid — 5 días',
    date: 'Mayo 2024',
  },
];

export default function Testimonios() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50" id="testimonios">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-red-700 text-sm font-semibold tracking-widest uppercase">
            Testimonios
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Lo que dicen{' '}
            <span className="text-gradient">nuestros viajeros</span>
          </h2>
          <div className="section-divider mx-auto mb-5" />
          <p className="text-gray-600 text-lg max-w-xl mx-auto">
            Miles de viajeros han confiado en nosotros para vivir la experiencia española perfecta.
          </p>
        </motion.div>

        {/* Rating summary */}
        <motion.div
          className="flex justify-center gap-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900">4.9</div>
            <div className="flex justify-center mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <div className="text-gray-500 text-sm mt-1">Valoración media</div>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900">2.400+</div>
            <div className="text-gray-500 text-sm mt-2">Reseñas verificadas</div>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900">98%</div>
            <div className="text-gray-500 text-sm mt-2">Recomendarían</div>
          </div>
        </motion.div>

        {/* Testimonial carousel */}
        <motion.div
          className="relative"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {/* Featured testimonial */}
          <div className="max-w-3xl mx-auto">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="testimonial-card rounded-2xl shadow-xl p-8 sm:p-10 relative"
            >
              {/* Quote icon */}
              <Quote
                size={48}
                className="text-red-100 fill-red-100 absolute top-6 right-6"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-lg leading-relaxed mb-8 italic relative z-10">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={`https://images.unsplash.com/${testimonials[current].avatar}?w=100&q=80&fit=crop&crop=faces`}
                  alt={testimonials[current].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <div className="font-bold text-gray-900">
                    {testimonials[current].name}{' '}
                    <span>{testimonials[current].flag}</span>
                  </div>
                  <div className="text-gray-500 text-sm">
                    {testimonials[current].country}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-red-50 text-red-700 text-xs font-medium px-2 py-0.5 rounded-full">
                      {testimonials[current].destination}
                    </span>
                    <span className="text-gray-400 text-xs">
                      {testimonials[current].date}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-red-700 hover:bg-red-700 hover:text-white text-gray-600 flex items-center justify-center transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-200 rounded-full ${
                  i === current
                    ? 'w-6 h-2.5 bg-red-700'
                    : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-red-700 hover:bg-red-700 hover:text-white text-gray-600 flex items-center justify-center transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
