import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'España Viva — Descubre la Magia de España',
  description:
    'Agencia de turismo premium en España. Descubre Barcelona, Madrid, Sevilla, Granada y más destinos únicos con experiencias auténticas e inolvidables.',
  keywords: 'turismo España, viajes España, Barcelona, Madrid, Sevilla, Granada, vacaciones España',
  openGraph: {
    title: 'España Viva — Descubre la Magia de España',
    description: 'Experiencias únicas en el corazón de Europa',
    type: 'website',
    locale: 'es_ES',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
