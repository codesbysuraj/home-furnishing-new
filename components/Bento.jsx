import React from "react";

const BentoCategories = () => {
  return (
    <section className="bg-white py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
            Our Collections
          </h2>
          <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
            Transform Your Space
          </p>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            Enjoy exclusive, tailored designs for your home so you'll never
            compromise on comfort and aesthetics this season.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:h-[500px]">
          {/* LEFT LARGE CARD (Spans full height) */}
          <div className="bg-neutral-50 rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col h-[400px] lg:h-full group cursor-pointer transition-all hover:shadow-lg border-2 border-neutral-200">
            {/* Full Background Image */}
            <img
              src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop"
              alt="Luxury Sofa"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-white/30 to-transparent"></div>

            <div className="relative z-10 text-center lg:text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-3 block">
                Living Spaces
              </span>
              <h3 className="text-3xl md:text-4xl font-bold text-black leading-tight mb-4">
                Signature comfort. <br className="hidden lg:block" /> At your
                command.
              </h3>
              <span className="text-black text-sm font-bold uppercase tracking-wider hover:underline flex items-center justify-center lg:justify-start gap-1">
                Explore sofas
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN (Stack of 1 wide + 2 squares) */}
          <div className="flex flex-col gap-6 h-full">
            {/* TOP WIDE CARD */}
            <div className="bg-neutral-50 rounded-3xl p-8 md:p-10 relative overflow-hidden flex-1 group cursor-pointer transition-all hover:shadow-lg min-h-[240px] border-2 border-neutral-200">
              <div className="relative z-10 w-full lg:w-1/2">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-3 block">
                  Window Styling
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-black leading-tight mb-4">
                  Bring elegant lighting inside your home.
                </h3>
                <span className="text-black text-sm font-bold uppercase tracking-wider hover:underline flex items-center gap-1">
                  View curtains
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
              <img
                src="https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475859/IMG_2071_k77vnq.jpg"
                alt="Curtains"
                className="absolute top-0 right-0 h-full w-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* BOTTOM ROW (2 Squares) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 min-h-[240px]">
              {/* Bottom Left Square - Text Focus */}
              <div className="bg-white rounded-3xl p-8 flex flex-col justify-center items-center text-center group cursor-pointer hover:shadow-lg transition-shadow border-2 border-neutral-200">
                <h3 className="text-2xl font-bold text-black leading-snug mb-4">
                  Book a free <br /> home consultation <br /> today
                </h3>
                <span className="bg-black text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-neutral-800 transition-colors">
                  Contact Us
                </span>
              </div>

              {/* Bottom Right Square - Image Focus */}
              <div className="bg-neutral-900 rounded-3xl relative overflow-hidden group cursor-pointer border-2 border-neutral-200">
                <img
                  src="https://images.unsplash.com/photo-1556912173-46c336c7fd55?q=80&w=500&auto=format&fit=crop"
                  alt="Premium Roman Blinds"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700"
                />
                <div className="absolute inset-0 p-8 flex flex-col justify-center items-center text-center">
                  <h3 className="text-2xl font-bold text-white leading-tight mb-2">
                    Premium <br /> Roman Blinds
                  </h3>
                  <span className="text-white text-sm font-bold uppercase tracking-wider hover:underline flex items-center gap-1 transition-colors">
                    Explore{" "}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoCategories;
