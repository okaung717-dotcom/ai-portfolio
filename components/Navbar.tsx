'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-cinematicCharcoal/80 backdrop-blur-md py-4' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div>
            <Link href="/" className="tracking-widest font-bold text-lg block">KAUNG SETT OO</Link>
            <span className="text-[10px] text-editorialIvory/50 tracking-widest uppercase block mt-0.5">AI Video Creator</span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm tracking-wide">
            <Link href="/work" className="hover:text-cinematicBlue transition-colors duration-300">Work</Link>
            <Link href="/services" className="hover:text-cinematicBlue transition-colors duration-300">Services</Link>
            <Link href="/contact" className="hover:text-cinematicBlue transition-colors duration-300">Contact</Link>
            <Link href="/contact" className="border border-editorialIvory/20 px-4 py-2 hover:bg-cinematicBlue hover:border-cinematicBlue transition-all duration-300">
              Start a Project ↗
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden flex flex-col space-y-1.5 z-50">
            <span className={`w-6 h-0.5 bg-editorialIvory transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-editorialIvory transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-editorialIvory transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Menu Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            exit={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-cinematicCharcoal z-40 flex flex-col justify-center px-12 space-y-8 text-3xl font-serif"
          >
            <Link href="/work" onClick={() => setIsOpen(false)} className="hover:text-cinematicBlue">Work</Link>
            <Link href="/services" onClick={() => setIsOpen(false)} className="hover:text-cinematicBlue">Services</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="hover:text-cinematicBlue">Contact</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}