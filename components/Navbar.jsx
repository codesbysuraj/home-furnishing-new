"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand: Adorn Furnishing Studio [cite: 171, 172] */}
        <Link href="/" className="group">
          <div className={`flex flex-col transition-colors ${isScrolled ? 'text-black' : 'text-white'}`}>
            <span className="text-2xl font-bold tracking-tighter leading-none uppercase">Adorn</span>
            <span className="text-[10px] uppercase tracking-[0.4em] font-light opacity-80">
              Furnishing Studio
            </span>
          </div>
        </Link>

        {/* Links: Home, About, FAQ, Contact */}
        <div className="hidden md:flex space-x-10 items-center">
          {['Home', 'About', 'FAQ', 'Contact'].map((item) => (
            <Link 
              key={item} 
              href={`/${item.toLowerCase()}`}
              className={`text-[11px] uppercase tracking-[0.25em] font-semibold hover:opacity-50 transition-opacity ${
                isScrolled ? 'text-black' : 'text-white'
              }`}
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Mobile Menu */}
        <button className={`md:hidden ${isScrolled ? 'text-black' : 'text-white'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-current">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;