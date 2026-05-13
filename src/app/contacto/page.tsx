'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Oficina Central',
    lines: ['Calle Gran Vía, 28', '28013 Madrid, España'],
    color: 'text-red-600 bg-red-50',
  },
  {
    icon: Phone,
    title: 'Teléfono',
    lines: ['+34 900 123 456', '+34 91 234 56 78'],
    color: 'text-amber-600 bg-amber-50',
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['hola@espanaviva.es', 'reservas@espanaviva.es'],
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: Clock,
    title: 'Horario',
    lines: ['Lun – Vie: 9:00 – 20:00', 'Sábado: 10:00 – 15:00'],
    color: 'text-emerald-600 bg-emerald-50',
  },
];

const packages = ['Paquete Básico (3 días)', 'Paquete Premium (7 días)', 'Paquete Exclusivo (14 días)', 'Experiencia Cultural', 'Gastronomía', 'Sol & Playa', 'Aventura & Naturaleza', 'Viaje a medida'];

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    package: '',
    persons: '',
    date: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="relative h-56 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=1920&q=80&fit=crop"
          alt="Contacto España Viva"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">
            Estamos aquí para ti
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            <span className="text-gradient">Contacto</span>
          </h1>
          <p className="text-white/80 mt-2 text-base">
            Tu experto en turismo español a un mensaje de distancia.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Hablemos de tu viaje
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Nuestros asesores de viaje están disponibles para ayudarte a
                planificar la experiencia española perfecta, personalizada para ti.
              </p>
            </div>

            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm"
                >
                  <div
                    className={`w-10 h-10 rounded-lg ${item.color} flex items-center justify-center shrink-0`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">
                      {item.title}
                    </h3>
                    {item.lines.map((line) => (
                      <p key={line} className="text-gray-500 text-sm">
                        {line}
                      </p>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            {/* Trust badges */}
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <p className="text-sm font-semibold text-gray-900 mb-3">
                ¿Por qué elegirnos?
              </p>
              {[
                '✓ Respuesta en menos de 2 horas',
                '✓ Sin coste de asesoramiento',
                '✓ Cancelación gratuita flexible',
                '✓ Precios garantizados',
              ].map((item) => (
                <p key={item} className="text-gray-600 text-sm py-1">
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle size={60} className="text-emerald-500 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    ¡Mensaje recibido!
                  </h3>
                  <p className="text-gray-600 max-w-md">
                    Gracias por contactar con España Viva. Un asesor de viaje se
                    pondrá en contacto contigo en menos de 2 horas hábiles.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', package: '', persons: '', date: '', message: '' }); }}
                    className="mt-6 btn-primary text-sm py-2.5 px-6"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Solicita información gratuita
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Tu nombre"
                          className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200"
                        />
                      </div>
                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="tu@email.com"
                          className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Teléfono
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+34 600 000 000"
                          className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200"
                        />
                      </div>
                      {/* Persons */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Número de personas *
                        </label>
                        <input
                          type="number"
                          name="persons"
                          value={form.persons}
                          onChange={handleChange}
                          required
                          min="1"
                          placeholder="2"
                          className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Package */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Paquete de interés
                        </label>
                        <select
                          name="package"
                          value={form.package}
                          onChange={handleChange}
                          className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200"
                        >
                          <option value="">Selecciona un paquete</option>
                          {packages.map((p) => (
                            <option key={p} value={p}>
                              {p}
                            </option>
                          ))}
                        </select>
                      </div>
                      {/* Date */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Fecha aproximada de viaje
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Cuéntanos más sobre tu viaje ideal
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Destinos que te interesan, preferencias especiales, ocasión especial..."
                        className="form-input w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-all duration-200 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={18} />
                          Enviar solicitud gratuita
                        </>
                      )}
                    </button>
                    <p className="text-xs text-gray-400 text-center">
                      Al enviar, aceptas nuestra política de privacidad. Responderemos en menos de 2 horas.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
