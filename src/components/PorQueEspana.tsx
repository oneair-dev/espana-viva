'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sun, Utensils, Music, Shield, Headphones, Globe } from 'lucide-react';

const reasons = [
  {
    icon: Sun,
    title: 'Clima Excepcional',
    description:
      'Más de 300 días de sol al año en el sur. Playas mediterráneas, costas atlánticas y paisajes de montaña únicos en Europa.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Utensils,
    title: 'Gastronomía Mundial',
    description:
      'De la paella valenciana a los pintxos vascos. España tiene más restaurantes con estrellas Michelin que ningún otro país.',
    color: 'bg-red-50 text-red-600',
  },
  {
    icon: Music,
    title: 'Cultura Vibrante',
    description:
      'Flamenco, Gaudí, Picasso, Velázquez... Una herencia cultural incomparable que fascina a todo el mundo.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Shield,
    title: 'Destino Seguro',
    description:
      'España es uno de los destinos turísticos más seguros de Europa, con infraestructuras modernas y excepcionales.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Headphones,
    title: 'Atención 24/7',
    description:
      'Nuestro equipo está disponible las 24 horas para garantizar que tu viaje sea perfecto en cada momento.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Globe,
    title: 'Experiencias Únicas',
    description:
      'Cada viaje es personalizado: desde el Camino de Santiago a los festivales de La Tomatina. España siempre sorprende.',
    color: 'bg-orange-50 text-orange-600',
  },
];

function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString('es-ES')}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 50000, suffix: '+', label: 'Viajeros Felices', sublabel: 'En todo el mundo' },
  { value: 200, suffix: '+', label: 'Destinos Únicos', sublabel: 'Por toda España' },
  { value: 15, suffix: '+', label: 'Años de Experiencia', sublabel: 'A tu servicio' },
  { value: 99, suffix: '%', label: 'Satisfacción', sublabel: 'Lo avalan nuestros clientes' },
];

export default function PorQueEspana() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <>
      {/* Why Spain section */}
      <section ref={sectionRef} className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-red-700 text-sm font-semibold tracking-widest uppercase">
              ¿Por qué elegir España?
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-3 mb-4">
              Una experiencia{' '}
              <span className="text-gradient">sin igual</span>
            </h2>
            <div className="section-divider mx-auto mb-5" />
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              España es mucho más que un destino: es una forma de vivir. Descubre
              por qué millones de viajeros eligen volver cada año.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group p-6 rounded-2xl border border-gray-100 hover:border-red-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${reason.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Counter section */}
      <section className="counter-section py-20">
        <div ref={statsRef} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-white"
              >
                <div className="text-4xl sm:text-5xl font-bold text-amber-400 mb-1">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white font-semibold text-sm sm:text-base mb-1">
                  {stat.label}
                </div>
                <div className="text-white/60 text-xs">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
