"use client";
import React, { useState } from 'react';

const ProductShowcase = () => {
  const [currentIndex1, setCurrentIndex1] = useState(0);
  const [currentIndex2, setCurrentIndex2] = useState(0);
  const [currentIndex3, setCurrentIndex3] = useState(0);

  // Furniture product data - Row 1 (Manual arrows)
  const featuredProducts = [
    {
      id: 7,
      category: "Curtains",
      title: "Designer Silk Drapes",
      price: "₹35,000",
      oldPrice: "₹42,000",
      save: "17%",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop",
      colors: ["#F3F4F6", "#D1D5DB", "#6B7280"]
    },
    {
      id: 8,
      category: "Bedding",
      title: "Luxury Egyptian Cotton Set",
      price: "₹28,000",
      oldPrice: "₹35,000",
      save: "20%",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop",
      colors: ["#FFFFFF", "#F9FAFB"]
    },
    {
      id: 9,
      category: "Blinds",
      title: "Premium Roman Blinds",
      price: "₹18,500",
      oldPrice: "₹22,000",
      save: "16%",
      image: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?q=80&w=600&auto=format&fit=crop",
      colors: ["#E5E7EB", "#9CA3AF"]
    },
    {
      id: 10,
      category: "Cushions",
      title: "Velvet Throw Set",
      price: "₹12,000",
      oldPrice: "₹15,000",
      save: "20%",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop",
      colors: ["#047857", "#DC2626", "#7C3AED"]
    },
    {
      id: 11,
      category: "Headboard",
      title: "Custom Upholstered Headboard",
      price: "₹42,000",
      oldPrice: "₹52,000",
      save: "19%",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop",
      colors: ["#1F2937", "#6B7280"]
    },
    {
      id: 12,
      category: "Rugs",
      title: "Handwoven Area Rug",
      price: "₹55,000",
      oldPrice: "₹68,000",
      save: "19%",
      image: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=600&auto=format&fit=crop",
      colors: ["#78350F", "#F59E0B"]
    }
  ];

  // Furniture product data - Row 3 (Manual arrows)
  const trendingProducts = [
    {
      id: 13,
      category: "Mattress",
      title: "Orthopedic Memory Foam",
      price: "₹48,000",
      oldPrice: "₹60,000",
      save: "20%",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=600&auto=format&fit=crop",
      colors: ["#FFFFFF", "#E5E7EB"]
    },
    {
      id: 14,
      category: "Upholstery",
      title: "Commercial Grade Fabric",
      price: "₹32,000",
      oldPrice: "₹38,000",
      save: "16%",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600&auto=format&fit=crop",
      colors: ["#374151", "#6B7280", "#9CA3AF"]
    },
    {
      id: 15,
      category: "Throws",
      title: "Artisan Woven Throws",
      price: "₹8,500",
      oldPrice: "₹11,000",
      save: "23%",
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=600&auto=format&fit=crop",
      colors: ["#DC2626", "#F59E0B", "#10B981"]
    },
    {
      id: 16,
      category: "Accessories",
      title: "Designer Home Decor Set",
      price: "₹15,000",
      oldPrice: "₹18,000",
      save: "17%",
      image: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=600&auto=format&fit=crop",
      colors: ["#111827", "#F3F4F6"]
    },
    {
      id: 17,
      category: "Curtains",
      title: "Motorized Blackout Drapes",
      price: "₹52,000",
      oldPrice: "₹65,000",
      save: "20%",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop",
      colors: ["#1F2937", "#4B5563"]
    },
    {
      id: 18,
      category: "Bedding",
      title: "Hotel Collection Comforter",
      price: "₹38,000",
      oldPrice: "₹45,000",
      save: "16%",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop",
      colors: ["#DBEAFE", "#EFF6FF"]
    }
  ];

  // Furniture product data - Row 3 (Manual arrows)
  const premiumProducts = [
    {
      id: 19,
      category: "Sofa",
      title: "Italian Leather Sectional",
      price: "₹125,000",
      oldPrice: "₹155,000",
      save: "19%",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop",
      colors: ["#1F2937", "#6B7280", "#D1D5DB"]
    },
    {
      id: 20,
      category: "Wardrobe",
      title: "Modular Walk-in Closet",
      price: "₹95,000",
      oldPrice: "₹115,000",
      save: "17%",
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=600&auto=format&fit=crop",
      colors: ["#FFFFFF", "#F3F4F6"]
    },
    {
      id: 21,
      category: "Dining Set",
      title: "8-Seater Oak Dining Table",
      price: "₹78,000",
      oldPrice: "₹95,000",
      save: "18%",
      image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=600&auto=format&fit=crop",
      colors: ["#92400E", "#78350F"]
    },
    {
      id: 22,
      category: "Lighting",
      title: "Crystal Chandelier",
      price: "₹65,000",
      oldPrice: "₹82,000",
      save: "21%",
      image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=600&auto=format&fit=crop",
      colors: ["#FCD34D", "#F59E0B"]
    },
    {
      id: 23,
      category: "Mirror",
      title: "Full-Length Brass Frame",
      price: "₹22,000",
      oldPrice: "₹28,000",
      save: "21%",
      image: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=600&auto=format&fit=crop",
      colors: ["#D97706", "#92400E"]
    },
    {
      id: 24,
      category: "Ottoman",
      title: "Tufted Storage Ottoman",
      price: "₹18,500",
      oldPrice: "₹23,000",
      save: "20%",
      image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?q=80&w=600&auto=format&fit=crop",
      colors: ["#374151", "#6B7280", "#9CA3AF"]
    }
  ];

  const itemsToShow = 4; // Show 4 products on laptop

  const nextSlide = (setter, maxIndex) => {
    setter((prev) => (prev + 1 > maxIndex ? 0 : prev + 1));
  };

  const prevSlide = (setter, maxIndex) => {
    setter((prev) => (prev - 1 < 0 ? maxIndex : prev - 1));
  };

  // Reusable Product Card Component
  const ProductCard = ({ product }) => (
    <div className="min-w-[280px] sm:min-w-[320px] lg:w-full flex-shrink-0 bg-white rounded-2xl p-4 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border-2 border-neutral-200 group cursor-pointer hover:-translate-y-1 hover:border-black transition-all duration-300">
      
      {/* Image Container */}
      <div className="relative h-48 bg-[#F8F9FA] rounded-xl overflow-hidden mb-5 flex items-center justify-center">
        {/* Save Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm z-10">
          <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wide">
            Save {product.save}
          </span>
        </div>
        
        {/* Shopping Bag Icon */}
        <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-black hover:text-white transition-colors duration-300 z-10">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
        </button>

        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Content */}
      <div className="px-1">
        <p className="text-gray-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
          {product.category}
        </p>
        <h3 className="text-gray-900 font-bold text-base mb-2 truncate">
          {product.title}
        </h3>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-900 font-bold text-lg">{product.price}</span>
            <span className="text-gray-400 text-sm line-through decoration-gray-300">{product.oldPrice}</span>
          </div>
          
          {/* Colors */}
          <div className="flex gap-1">
            {product.colors.map((color, idx) => (
              <div 
                key={idx} 
                className="w-3.5 h-3.5 rounded-full border border-gray-200 shadow-inner"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 mb-12 text-center">
        <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
          Our Products
        </h2>
        <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none">
          Exquisite Collections
        </p>
      </div>

      {/* Row 1 - Manual Carousel with Arrows */}
      <div className="max-w-7xl mx-auto px-6 mb-24 mt-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold ml-6">
              Featured Products
            </h3>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => prevSlide(setCurrentIndex1, featuredProducts.length - itemsToShow)}
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => nextSlide(setCurrentIndex1, featuredProducts.length - itemsToShow)}
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="overflow-hidden">
          <div 
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex1 * (100 / itemsToShow)}%)` }}
          >
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending Now Section - 2 Rows */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1 of Trending */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold ml-6">
                Trending Now
              </h3>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => prevSlide(setCurrentIndex2, trendingProducts.length - itemsToShow)}
                className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={() => nextSlide(setCurrentIndex2, trendingProducts.length - itemsToShow)}
                className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="overflow-hidden">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex2 * (100 / itemsToShow)}%)` }}
            >
              {trendingProducts.map((product) => (
                <div key={product.id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 of Trending */}
        <div>
          <div className="overflow-hidden">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex3 * (100 / itemsToShow)}%)` }}
            >
              {premiumProducts.map((product) => (
                <div key={product.id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end mt-8">
            <button 
              onClick={() => prevSlide(setCurrentIndex3, premiumProducts.length - itemsToShow)}
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => nextSlide(setCurrentIndex3, premiumProducts.length - itemsToShow)}
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;