import Hero from '@/components/Hero';
import Destinos from '@/components/Destinos';
import PorQueEspana from '@/components/PorQueEspana';
import Paquetes from '@/components/Paquetes';
import Testimonios from '@/components/Testimonios';
import Newsletter from '@/components/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <Destinos />
      <PorQueEspana />
      <Paquetes />
      <Testimonios />
      <Newsletter />
    </>
  );
}
