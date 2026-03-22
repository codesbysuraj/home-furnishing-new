import React from 'react';
import Link from 'next/link';

const Collection = () => {
  const products = [
    {
      id: 1,
      name: "Curtains",
      price: "Custom",
      desc: "Premium curtains with custom designs tailored to your space with expert installation.",
      features: ["Custom Design", "Premium Fabric", "Expert Installation"],
      img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200"
    },
    {
      id: 2,
      name: "Bed covers",
      price: "Custom",
      desc: "Luxurious bed covers crafted with premium materials for ultimate comfort and style.",
      features: ["Premium Cotton", "Custom Patterns", "Perfect Fit"],
      img: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1200"
    },
    {
      id: 3,
      name: "Headboards",
      price: "Bespoke",
      desc: "Elegant headboards designed and crafted to complement your bedroom aesthetics.",
      features: ["Custom Design", "Premium Upholstery", "Expert Craftsmanship"],
      img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200"
    },
    {
      id: 4,
      name: "Rugs",
      price: "Custom",
      desc: "Beautiful rugs to enhance your living space with comfort and style.",
      features: ["Quality Materials", "Custom Designs", "Durable Finish"],
      img: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=1200"
    },
    {
      id: 5,
      name: "Cushions",
      price: "Custom",
      desc: "Premium cushions designed to add comfort and style to your furniture.",
      features: ["Premium Filling", "Designer Covers", "Custom Sizes"],
      img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200"
    },
    {
      id: 6,
      name: "Pillows",
      price: "Custom",
      desc: "Comfortable pillows with premium materials for the perfect night's sleep.",
      features: ["Premium Filling", "Custom Sizes", "Soft Fabric"],
      img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200"
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-8 text-center">
          <div className="flex flex-col items-center">
            <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
              Our Products
            </h2>
            <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none">
              Exquisite Collections
            </p>
          </div>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group cursor-pointer overflow-hidden relative aspect-[4/5] bg-neutral-200 border-2 border-neutral-200 hover:border-black transition-all duration-300"
            >
              {/* Product Image */}
              <img 
                src={product.img} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Overlay: Always visible shadow at bottom, turns dark on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:bg-black/80 transition-all duration-500"></div>
              
              {/* Content Container */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                
                {/* Always Visible Title */}
                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                    <h3 className="text-2xl font-bold uppercase tracking-widest mb-2">
                    {product.name}
                    </h3>
                    <div className="w-12 h-[2px] bg-white mb-4 transition-all duration-500 group-hover:w-full"></div>
                </div>

                {/* Visible on Hover */}
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 ease-in-out overflow-hidden">
                    <p className="text-sm font-bold text-white mb-2 tracking-widest">
                        {product.price}
                    </p>
                    <p className="text-sm text-white/70 mb-6 font-light leading-relaxed">
                        {product.desc}
                    </p>
                    
                    {/* Feature Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {product.features.map((feature, i) => (
                            <span key={i} className="text-[9px] uppercase tracking-widest border border-white/20 px-3 py-1 bg-white/10">
                                {feature}
                            </span>
                        ))}
                    </div>

                    <Link href="/contact" className="w-full py-4 border border-white text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all duration-300 text-center block">
                        Inquire Now
                    </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;