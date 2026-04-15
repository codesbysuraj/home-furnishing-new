"use client";
import React, { useState } from "react";

const Transformation = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setSliderPos(x);
  };

  return (
    <section className="bg-white py-16 md:py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Content matching About structure */}
          <div className="flex flex-col">
            <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
              Our Transform
            </h2>
            <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide">
              We don't just redecorate spaces — we completely reimagine them.
              From outdated interiors to stunning modern sanctuaries, our
              transformation process combines creative vision with expert
              execution, bringing dreams to life beautifully. Careful attention
              to your style ensures exceptional results.
            </p>

            {/* Additional Info */}
            <div className="mt-6 pt-4 border-t border-neutral-300">
              <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                Drag the slider to see the dramatic transformation of our
                Lokhandwala project — witness how we turned a conventional space
                into a contemporary masterpiece.
              </p>
            </div>
          </div>

          {/* BEFORE/AFTER SLIDER - Keep exactly the same */}
          <div className="w-full">
            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-sm cursor-col-resize select-none shadow-2xl"
              onMouseMove={handleMouseMove}
              aria-label="Before and after image comparison slider"
              tabIndex={0}
            >
              {/* After Image */}
              <img
                src="https://res.cloudinary.com/dmlo81dcw/image/upload/v1775577361/image-Picsart-AiImageEnhancer_22_j5en23.png"
                alt="After"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Before Image (Clipped) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="https://res.cloudinary.com/dmlo81dcw/image/upload/v1775577248/image-Picsart-AiImageEnhancer_21_cd3fe1.png"
                  alt="Before"
                  className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
                />
              </div>

              {/* Slider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-col-resize"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl">
                  <span className="text-black text-xs font-bold">↔</span>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute bottom-6 left-6 bg-black/50 text-white text-[10px] px-3 py-1 uppercase tracking-widest">
                Before
              </div>
              <div className="absolute bottom-6 right-6 bg-white/50 text-black text-[10px] px-3 py-1 uppercase tracking-widest">
                After
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transformation;
