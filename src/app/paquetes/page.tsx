import Paquetes from '@/components/Paquetes';
import Newsletter from '@/components/Newsletter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Paquetes de Viaje — España Viva',
  description: 'Descubre nuestros paquetes turísticos a España: Básico desde 299€, Premium desde 799€ y Exclusivo desde 1.599€. Todo incluido.',
};

export default function PaquetesPage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Banner */}
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=1920&q=80&fit=crop"
          alt="Paquetes España Viva"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">
            Todo Incluido
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mt-2">
            Nuestros{' '}
            <span className="text-gradient">Paquetes</span>
          </h1>
          <p className="text-white/80 mt-3 text-base max-w-lg">
            Sin sorpresas. Sin letra pequeña. Solo España en su máximo esplendor.
          </p>
        </div>
      </div>

      <Paquetes />
      <Newsletter />
    </div>
  );
}
