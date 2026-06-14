import './globals.css';
import { Source_Serif_4, Manrope, Noto_Sans_Myanmar } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sourceSerif = Source_Serif_4({ 
  subsets: ['latin'], 
  variable: '--font-source-serif',
  display: 'swap' 
});

const manrope = Manrope({ 
  subsets: ['latin'], 
  variable: '--font-manrope',
  display: 'swap' 
});

const notoMyanmar = Noto_Sans_Myanmar({
  weight: ['400', '700'],
  subsets: ['myanmar'],
  variable: '--font-noto-myanmar',
  display: 'swap'
});

export const metadata = {
  title: 'Kaung Sett Oo — AI Video Creator & Cinematic Prompt Director',
  description: 'Portfolio of Kaung Sett Oo, a Myanmar-based AI video creator producing cinematic commercials, Burmese presenter videos, and visual storytelling.',
  keywords: 'AI Video Creator Myanmar, Cinematic Prompt Engineer, Burma AI Studio, Kaung Sett Oo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${manrope.variable} ${notoMyanmar.variable} scroll-smooth`}>
      <body className="bg-cinematicCharcoal text-editorialIvory font-sans antialiased selection:bg-cinematicBlue selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}