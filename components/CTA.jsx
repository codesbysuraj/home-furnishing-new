import React from "react";
import Link from "next/link";

const CTA = () => {
  return (
    <section className="relative py-16 md:py-24 px-6 md:px-16 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dmlo81dcw/image/upload/v1776257970/image-Picsart-AiImageEnhancer_26_jilnuz.png')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Main CTA Content */}
        <div className="max-w-4xl mx-auto mb-8">
          <h2 className="text-white text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-[1.1]">
            Let's create something <br className="hidden md:block" />
            extraordinary together
          </h2>

          <p className="text-white/80 text-[11px] uppercase tracking-[0.15em] font-light leading-relaxed max-w-2xl mx-auto mb-8">
            From concept to completion, we'll work closely with you to bring
            your vision to life with our premium materials and expert
            craftsmanship.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Link
            href="/contact"
            className="bg-white text-black px-12 py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-neutral-200 transition-colors w-full sm:w-auto text-center"
          >
            Get Free Consultation
          </Link>
          <Link
            href="/about"
            className="border border-white/40 text-white px-12 py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white hover:text-black transition-all w-full sm:w-auto text-center"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
