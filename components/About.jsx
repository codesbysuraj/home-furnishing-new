import React from 'react';

const About = () => {
  return (
    <section className="bg-neutral-50 py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Content - Title, Text and Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-8 items-center">
          
          {/* Left Side - Title and Description */}
          <div className="flex flex-col">
            <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4 ml-2">
              About Us
            </h2>
            <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide">
              Home Furnishing is a one stop solution for all the furnishing and home décor needs. We specialize in bed-covers, cushions, cushion covers, premium designer curtains, designer rugs, roller blinds, curtains hangers, wall arts, and headboards. Our main focus is customization and we primarily serve architects who visit our showroom to decide designs based on which customization takes place and deliveries happen.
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
                Years of expertise in customization and end-to-end home furnishing solutions.
              </p>
            </div>

            {/* Stat 2 */}
            <div>
              <h3 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-black">1000+</h3>
              <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                Satisfied architects and homeowners who trust us for custom furnishing solutions.
              </p>
            </div>

            {/* Stat 3 */}
            <div>
              <h3 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight text-black">2000+</h3>
              <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                Custom pieces crafted with precision, care, and premium materials for lasting quality.
              </p>
            </div>

          </div>

      </div>
    </section>
  );
};

export default About;