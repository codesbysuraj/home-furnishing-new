"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image: Adorn Showroom Style [cite: 111, 141] */}
      <div 
        className={`absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[5000ms] ${mounted ? 'scale-105' : 'scale-100'}`}
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000')` 
        }}
      ></div>

      {/* Content Area */}
      <div className={`relative z-10 text-center px-4 sm:px-6 max-w-5xl mt-20 sm:mt-24 md:mt-0 transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        
        {/* USP: Exclusive Curation [cite: 97, 98] */}
        <p className="text-white/80 text-[8px] sm:text-[10px] uppercase tracking-[0.5em] sm:tracking-[0.7em] mb-4 sm:mb-8 font-medium">
          HOME FURNISHING - MULUND | THANE
        </p>

        {/* Headline [cite: 89, 162] */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-6 sm:mb-8 tracking-tight leading-[1.1]">
          One stop solution for all <br className="hidden sm:block" /> furnishing and home décor needs
        </h1>

        {/* Specialization List [cite: 90, 112] */}
        <p className="text-white/90 text-xs sm:text-sm md:text-base mb-8 sm:mb-12 max-w-xl sm:max-w-2xl mx-auto font-light leading-relaxed tracking-wide uppercase italic">
          We specialize in bed-covers, cushions, premium designer curtains, designer rugs, roller blinds, curtains hangers, wall arts, and headboards.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center items-center">
          <Link href="/contact" className="bg-white text-black px-8 sm:px-12 py-3 sm:py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-neutral-200 transition-colors w-full sm:w-auto text-center">
            View Collections
          </Link>
          <Link href="/about" className="border border-white/40 text-white px-8 sm:px-12 py-3 sm:py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white hover:text-black transition-all w-full sm:w-auto text-center">
            Client Projects
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;