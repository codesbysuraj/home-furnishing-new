import React from "react";
import Link from "next/link";

const USP = () => {
  const uspPoints = [
    {
      title: "CUSTOMIZATION",
      description: "End-to-end customization process",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475863/IMG_2099_c5h80w.jpg",
    },
    {
      title: "MATERIALIZE",
      description: "Transforming customer's vision into reality",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775584443/a5b4eb89-21ee-434e-a766-54d0b750d8e9.png",
    },
    {
      title: "TAILORED",
      description:
        "Inhouse craftsmanship to curate designs exclusively for you",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475877/IMG_2067_nl7agv.jpg",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
            Our USP
          </h2>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
            Why Choose
            <span className="text-neutral-700">Home Furnishing</span>
          </h1>
          <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide max-w-3xl mx-auto">
            Our unique selling propositions that make us the preferred choice
            for architects, interior designers, and homeowners.
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {uspPoints.map((usp) => (
            <div
              key={usp.title}
              className="group bg-neutral-50 rounded-lg border-2 border-neutral-200 hover:border-black p-8 text-center transition-all duration-300 hover:shadow-lg"
            >
              {/* Image covering half the box */}
              <div className="w-full h-48 bg-white border-2 border-neutral-200 group-hover:border-black rounded-lg overflow-hidden mx-auto mb-6 transition-all duration-300">
                <img
                  src={usp.image}
                  alt={usp.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
                {usp.title}
              </h3>

              {/* Description */}
              <p className="text-lg text-neutral-700 font-light leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center bg-neutral-50 rounded-lg border-2 border-neutral-200 py-10 px-8">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
              Experience Our USP
            </h3>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
              Let's Create Your Dream Space
            </h2>
            <p className="text-lg md:text-xl font-light italic leading-[1.4] text-neutral-700 tracking-wide mb-8">
              From architects to interior designers to contractors and
              corporates - we serve all with our unique approach to home
              furnishing.
            </p>
            <Link
              href="/contact"
              className="bg-black text-white px-8 py-3 text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-neutral-800 transition-colors"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default USP;
