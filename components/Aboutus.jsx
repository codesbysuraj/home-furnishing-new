"use client";
import React, { useState, useEffect } from "react";

const Aboutus = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Background images for hero carousel
  const backgroundImages = [
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop",
  ];

  // Auto-change background images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length,
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  // Skills data
  const skills = [
    { name: "Interior Design", percentage: 95 },
    { name: "Custom Furnishing", percentage: 90 },
    { name: "Product Quality", percentage: 98 },
    { name: "Client Satisfaction", percentage: 92 },
  ];

  return (
    <div>
      {/* Hero Section - Like Contact/FAQ */}
      <section className="relative h-[55vh] sm:h-[65vh] md:h-[75vh] lg:h-[85vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((image) => (
            <div
              key={image}
              className={`absolute inset-0 bg-center bg-no-repeat transition-opacity duration-1000 ${
                image === backgroundImages[currentImageIndex]
                  ? "opacity-100"
                  : "opacity-0"
              }`}
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('${image}')`,
                backgroundSize: "cover",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto py-8 sm:py-12">
          <p className="text-white/80 text-[8px] sm:text-[10px] uppercase tracking-[0.5em] sm:tracking-[0.7em] mb-4 sm:mb-6 font-medium">
            Learn More About Us
          </p>

          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight leading-[1.1]">
            ABOUT US
          </h1>

          <p className="text-white/90 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 max-w-xl sm:max-w-2xl mx-auto font-light leading-relaxed tracking-wide uppercase italic">
            Crafting comfort and elegance for your home with expert
            customization and premium materials
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <section className="bg-neutral-50 py-16 md:py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {/* We Always Make The Best Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            {/* Left Side - Image */}
            <div className="relative overflow-hidden rounded-lg h-[400px] lg:h-[500px]">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058&auto=format&fit=crop"
                alt="Home Furnishing Workspace"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Right Side - Content */}
            <div className="flex flex-col">
              <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
                About Home Furnishing
              </h2>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
                We Always Make
                <span className="text-neutral-700">The Best</span>
              </h1>
              <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide mb-8">
                Home Furnishing is a one stop solution for all the furnishing
                and home décor needs. We specialize in bed-covers, cushions,
                cushion covers, premium designer curtains, designer rugs, roller
                blinds, curtains hangers, wall arts, and headboards.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                Our main focus is customization and we primarily serve
                architects who visit our showroom to decide designs based on
                which customization takes place and deliveries happen. Located
                in Mulund, Mumbai, we serve clients across the region.
              </p>

              <button className="bg-black text-white px-8 py-3 text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-neutral-800 transition-colors w-fit">
                Learn More
              </button>
            </div>
          </div>

          {/* Our Skills Section */}
          <div className="bg-white rounded-lg border-2 border-neutral-200 p-8 lg:p-12 mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Side - Skills Content */}
              <div className="flex flex-col">
                <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
                  Our Skills
                </h2>
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
                  What We Do Best
                </h3>
                <p className="text-lg text-neutral-600 leading-relaxed mb-8">
                  Our expertise spans across custom home furnishing, interior
                  design consultation, and premium material sourcing. We pride
                  ourselves on delivering exceptional quality and personalized
                  service.
                </p>

                {/* Skills Bars */}
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold uppercase tracking-[0.15em] text-black">
                          {skill.name}
                        </span>
                        <span className="text-sm font-bold text-black">
                          {skill.percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-lg h-2">
                        <div
                          className="bg-black h-2 rounded-lg transition-all duration-1000 ease-out"
                          style={{ width: `${skill.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side - Stats Grid */}
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center bg-neutral-50 rounded-lg p-6 border-2 border-neutral-200">
                  <h3 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight text-black">
                    15+
                  </h3>
                  <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                    Years Experience
                  </p>
                </div>
                <div className="text-center bg-neutral-50 rounded-lg p-6 border-2 border-neutral-200">
                  <h3 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight text-black">
                    1000+
                  </h3>
                  <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                    Happy Clients
                  </p>
                </div>
                <div className="text-center bg-neutral-50 rounded-lg p-6 border-2 border-neutral-200">
                  <h3 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight text-black">
                    2000+
                  </h3>
                  <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                    Projects Done
                  </p>
                </div>
                <div className="text-center bg-neutral-50 rounded-lg p-6 border-2 border-neutral-200">
                  <h3 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight text-black">
                    64
                  </h3>
                  <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                    Awards Won
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="relative rounded-lg overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000')",
              }}
            >
              <div className="absolute inset-0 bg-black/60"></div>
            </div>

            <div className="relative z-10 text-center py-16 px-8">
              <p className="text-white/80 text-[10px] uppercase tracking-[0.5em] mb-4 font-medium">
                Here's The How
              </p>
              <h2 className="text-white text-3xl md:text-4xl font-bold mb-6 tracking-tight leading-[1.1]">
                We Are Always Ready To <br />
                Take A Perfect Shot
              </h2>
              <p className="text-white/90 text-sm md:text-base mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                Ready to transform your space? Contact us today for a free
                consultation and let us bring your vision to life with our
                expert customization services.
              </p>
              <button className="bg-white text-black px-8 py-3 text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-neutral-200 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Aboutus;
