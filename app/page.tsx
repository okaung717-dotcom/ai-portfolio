'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [frame, setFrame] = useState(1);

  // Frame Counter Animation Loader
  useEffect(() => {
    if (frame < 24) {
      const timeout = setTimeout(() => setFrame(frame + 1), 40);
      return () => clearTimeout(timeout);
    } else {
      setLoading(false);
    }
  }, [frame]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-cinematicCharcoal flex flex-col justify-center items-center z-50">
        <span className="text-xs tracking-widest text-editorialIvory/40 uppercase mb-2">Preparing Frames</span>
        <div className="font-serif text-3xl font-bold text-cinematicBlue">
          00{frame < 10 ? `0${frame}` : frame}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* SECTION 01: HERO */}
      <section className="relative h-screen flex items-end pb-24 px-6 md:px-12 bg-black">
        <div className="absolute inset-0 bg-gradient-to-t from-cinematicCharcoal via-transparent to-transparent z-10" />
       {/* Placeholder for Showreel Video */}
    <div className="absolute inset-0 opacity-40 bg-[url('/hero-image.png')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 md:grid-cols-3 gap-12 items-end">
          <div className="md:col-span-2">
            <span className="text-xs text-cinematicBlue font-mono tracking-widest block mb-4 uppercase">AI VIDEO CREATOR &middot; MYANMAR</span>
            <h1 className="text-5xl md:text-8xl font-serif tracking-tight leading-none mb-6">
              Ideas, directed <br />into motion.
            </h1>
            <p className="max-w-lg text-editorialIvory/70 text-sm md:text-base leading-relaxed mb-8">
              I’m Kaung Sett Oo, an AI video creator and cinematic prompt director producing realistic commercials, character-driven stories, and short-form content.
            </p>
            <div className="flex space-x-4">
              <Link href="/work" className="bg-cinematicBlue text-white px-6 py-3 text-sm tracking-wide hover:bg-blue-700 transition-colors">
                View Selected Work
              </Link>
              <Link href="/contact" className="border border-editorialIvory/20 px-6 py-3 text-sm tracking-wide hover:bg-editorialIvory hover:text-cinematicCharcoal transition-all">
                Start a Project ↗
              </Link>
            </div>
          </div>
          <div className="border-l border-editorialIvory/10 pl-6 hidden md:block space-y-2 text-xs uppercase tracking-widest text-editorialIvory/40">
            <p className="text-editorialIvory">AI Video Direction</p>
            <p>Prompt Engineering</p>
            <p>Visual Storytelling</p>
            <p>Character Performance</p>
          </div>
        </div>
      </section>

      {/* SECTION 02: EDITORIAL STATEMENT */}
      <section className="bg-editorialIvory text-cinematicCharcoal py-32 px-6 md:px-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <h2 className="text-3xl md:text-5xl font-serif col-span-2 leading-tight">
            I combine cinematic thinking, detailed prompt engineering, and visual consistency to create AI videos that feel intentionally produced—not randomly generated.
          </h2>
          <p className="text-sm font-sans text-cinematicCharcoal/70 leading-relaxed pt-2">
            From a single idea to the final shot, every visual choice is directed with purpose.
          </p>
        </div>
      </section>

      {/* SECTION 03: ASYMMETRICAL SELECTED WORK PREVIEW */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs text-cinematicBlue font-mono block mb-2">01 / SELECTED WORK</span>
          <h2 className="text-3xl md:text-5xl font-serif">Stories, commercials and experiments.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Project 1: Full Width Landscape */}
          <div className="md:col-span-12 group cursor-pointer">
            <div className="bg-zinc-900 aspect-video mb-4 overflow-hidden relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-serif text-xl">Burmese Cinematic Presenter Campaigns</h3>
                <p className="text-xs text-editorialIvory/50 mt-1">AI Commercial &middot; Character Performance</p>
              </div>
              <span className="font-mono text-xs text-cinematicBlue">2026</span>
            </div>
          </div>

          {/* Project 2: Vertical Social Style */}
          <div className="md:col-span-5 group cursor-pointer pt-12">
            <div className="bg-zinc-900 aspect-[9/16] mb-4 overflow-hidden" />
            <h3 className="font-serif text-xl">Football News Influencer Series</h3>
            <p className="text-xs text-editorialIvory/50 mt-1">Digital Presenter &middot; Social Content</p>
          </div>

          {/* Project 3: Architectural/Process */}
          <div className="md:col-span-7 group cursor-pointer">
            <div className="bg-zinc-900 aspect-[4/3] mb-4 overflow-hidden" />
            <h3 className="font-serif text-xl">Water Treatment Process Animation</h3>
            <p className="text-xs text-editorialIvory/50 mt-1">Architectural Visualization &middot; Process Animation</p>
          </div>
        </div>
      </section>
    </div>
  );
}