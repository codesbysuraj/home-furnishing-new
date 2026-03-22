"use client";
import React from "react";

const HeroSection = ({ title, subtitle, imageUrl }) => (
  <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden mb-12">
    {/* Background Image */}
    <div
      className="absolute inset-0 z-0 bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('${imageUrl}')`,
      }}
    ></div>
    {/* Content */}
    <div className="relative z-10 text-center px-6 max-w-3xl">
      <h1 className="text-white text-4xl md:text-6xl font-bold mb-6 tracking-tight uppercase leading-tight drop-shadow-lg">
        {title}
      </h1>
      {subtitle && (
        <p className="text-white/90 text-lg md:text-xl font-light leading-relaxed tracking-wide drop-shadow">
          {subtitle}
        </p>
      )}
    </div>
  </section>
);

export default HeroSection;
