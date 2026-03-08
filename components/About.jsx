import React from 'react';

const About = () => {
  return (
    <section className="bg-neutral-50 pt-12 pb-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Content - Title, Text and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-12 items-center">
          
          {/* Left Side - Title and Description */}
          <div className="flex flex-col">
            <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-8 ml-2">
              About Us
            </h2>
            <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide">
              Specializing in curtains, bedding, headboards, rugs, cushions, throws, and home accessories. Great furniture doesn't just fill a room — it transforms it. With dedication to craftsmanship and detail, we create pieces that combine modern comfort with timeless beauty, bringing your vision to life with excellence and unmatched attention to detail every single time.
            </p>
          </div>

          {/* Right Side - Image */}
          <div className="relative overflow-hidden rounded-lg h-[280px] lg:h-[350px]">
            <img 
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058&auto=format&fit=crop" 
              alt="Luxury modern interior design" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

        </div>

        {/* Stats Section - matching Hero/Navbar uppercase style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-neutral-300 pt-12">
            
            {/* Stat 1 */}
            <div>
              <h3 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-black">15+</h3>
              <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                Years of expertise in designing furniture that blends artistry and practicality.
              </p>
            </div>

            {/* Stat 2 */}
            <div>
              <h3 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-black">1000+</h3>
              <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                Satisfied clients who trust us to bring their vision of a perfect home to life.
              </p>
            </div>

            {/* Stat 3 */}
            <div>
              <h3 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-black">2000+</h3>
              <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                Unique pieces crafted, each with precision, care, and enduring quality.
              </p>
            </div>

          </div>

      </div>
    </section>
  );
};

export default About;