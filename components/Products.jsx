"use client";
import React, { useState, useEffect } from "react";

const ProductShowcase = () => {
  const [currentIndex1, setCurrentIndex1] = useState(0);
  const [currentIndex2, setCurrentIndex2] = useState(0);
  const [currentIndex3, setCurrentIndex3] = useState(0);

  // Furniture product data - Row 1 (Manual arrows)
  const featuredProducts = [
    {
      id: 7,
      category: "Bed-covers",
      title: "Premium Designer Bed-covers",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=600&auto=format&fit=crop",
      colors: ["#F3F4F6", "#D1D5DB", "#6B7280"],
    },
    {
      id: 8,
      category: "Cushions",
      title: "Custom Cushions",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776257465/Gemini_Generated_Image_neqab7neqab7neqa_bgwmur.png",
      colors: ["#FFFFFF", "#F9FAFB"],
    },
    {
      id: 9,
      category: "Cushion covers",
      title: "Designer Cushion Covers",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776257110/Gemini_Generated_Image_tkjzshtkjzshtkjz_uh2mvp.png",
      colors: ["#E5E7EB", "#9CA3AF"],
    },
    {
      id: 10,
      category: "Curtains",
      title: "Premium Designer Curtains",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776256843/3d8da619-1221-41aa-b9f4-874b54010c71.png",
      colors: ["#047857", "#DC2626", "#7C3AED"],
    },
    {
      id: 11,
      category: "Headboard",
      title: "Custom Headboards",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776256985/7b216314-4089-4f29-8f0f-1d48092a5f83.png",
      colors: ["#1F2937", "#6B7280"],
    },
    {
      id: 12,
      category: "Rugs",
      title: "Designer Rugs",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776263858/f7453b0b-e6e3-46dc-b545-1c4a12a4783c.png",
      colors: ["#78350F", "#F59E0B"],
    },
  ];

  // Furniture product data - Row 3 (Manual arrows)
  const trendingProducts = [
    {
      id: 13,
      category: "Roller blinds",
      title: "Premium Roller Blinds",
      image:
        "https://images.unsplash.com/photo-1556912173-46c336c7fd55?q=80&w=600&auto=format&fit=crop",
      colors: ["#FFFFFF", "#E5E7EB"],
    },
    {
      id: 14,
      category: "Curtain hangers",
      title: "Designer Curtain Hangers",
      image:
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=600&auto=format&fit=crop",
      colors: ["#374151", "#6B7280", "#9CA3AF"],
    },
    {
      id: 15,
      category: "Wall arts",
      title: "Custom Wall Arts",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475894/IMG_2145_xirax1.jpg",
      colors: ["#DC2626", "#F59E0B", "#10B981"],
    },
    {
      id: 16,
      category: "Headboard",
      title: "Luxury Headboards",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776263003/image-Picsart-AiImageEnhancer_27_soeejl.png",
      colors: ["#111827", "#F3F4F6"],
    },
    {
      id: 17,
      category: "Bed-covers",
      title: "Custom Bed-covers",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776263493/025b1f37-f9a5-437f-bbf0-afce80a8b684.png",
      colors: ["#1F2937", "#4B5563"],
    },
    {
      id: 18,
      category: "Cushions",
      title: "Premium Cushions",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475890/IMG_2130_jsnzvg.jpg",
      colors: ["#DBEAFE", "#EFF6FF"],
    },
  ];

  // Furniture product data - Row 3 (Manual arrows)
  const premiumProducts = [
    {
      id: 19,
      category: "Curtains",
      title: "Premium Designer Curtains",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776263103/467f97e1-081b-496f-9083-61da103e0fcb.png",
      colors: ["#1F2937", "#6B7280", "#D1D5DB"],
    },
    {
      id: 20,
      category: "Rugs",
      title: "Luxury Designer Rugs",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776263677/48b5e045-ceda-4266-b492-457e5d39e65f.png",
      colors: ["#FFFFFF", "#F3F4F6"],
    },
    {
      id: 21,
      category: "Roller blinds",
      title: "Custom Roller Blinds",
      image:
        "https://images.unsplash.com/photo-1556912173-46c336c7fd55?q=80&w=600&auto=format&fit=crop",
      colors: ["#92400E", "#78350F"],
    },
    {
      id: 22,
      category: "Wall arts",
      title: "Premium Wall Arts",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475894/IMG_2151_cjg83a.jpg",
      colors: ["#FCD34D", "#F59E0B"],
    },
    {
      id: 23,
      category: "Headboard",
      title: "Designer Headboards",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=600&auto=format&fit=crop",
      colors: ["#D97706", "#92400E"],
    },
    {
      id: 24,
      category: "Cushion covers",
      title: "Premium Cushion Covers",
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475888/IMG_2124_fd8qt2.jpg",
      colors: ["#374151", "#6B7280", "#9CA3AF"],
    },
  ];

  // Responsive items to show based on screen size
  const getItemsToShow = () => {
    if (globalThis.window !== undefined) {
      if (window.innerWidth < 768) return 1; // Mobile: 1 product
      if (window.innerWidth < 1024) return 2; // Tablet: 2 products
      return 4; // Desktop: 4 products
    }
    return 4;
  };

  const [itemsToShow, setItemsToShow] = useState(4);

  // Update itemsToShow on mount and resize
  useEffect(() => {
    const updateItemsToShow = () => {
      setItemsToShow(getItemsToShow());
    };

    updateItemsToShow();
    window.addEventListener("resize", updateItemsToShow);

    return () => window.removeEventListener("resize", updateItemsToShow);
  }, []);

  const nextSlide = (setter, maxIndex) => {
    setter((prev) => (prev + 1 > maxIndex ? 0 : prev + 1));
  };

  const prevSlide = (setter, maxIndex) => {
    setter((prev) => (prev - 1 < 0 ? maxIndex : prev - 1));
  };

  // Reusable Product Card Component
  const ProductCard = ({ product: { image, title, category, colors } }) => (
    <div className="w-full flex-shrink-0 bg-white rounded-xl p-2 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border-2 border-neutral-200 group cursor-pointer hover:-translate-y-1 hover:border-black transition-all duration-300">
      {/* Image Container */}
      <div className="relative h-52 bg-[#F8F9FA] rounded-lg overflow-hidden mb-3 flex items-center justify-center">
        {/* Custom Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm z-10">
          <span className="text-[11px] font-bold text-gray-800 uppercase tracking-wide">
            Custom
          </span>
        </div>

        {/* Shopping Bag Icon */}
        <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-black hover:text-white transition-colors duration-300 z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
        </button>

        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Content */}
      <div className="px-1">
        <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">
          {category}
        </p>
        <h3 className="text-gray-900 font-bold text-sm mb-2 truncate">
          {title}
        </h3>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1">
            <span className="text-gray-900 font-bold text-base">
              Custom Quote
            </span>
          </div>

          {/* Colors */}
          <div className="flex gap-1">
            {colors.map((color) => (
              <div
                key={color}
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
    <section className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 mb-8 text-center">
        <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
          Our Products
        </h2>
        <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none">
          Exquisite Collections
        </p>
      </div>

      {/* Row 1 - Manual Carousel with Arrows */}
      <div className="max-w-7xl mx-auto px-6 my-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold ml-6">
              Featured Products
            </h3>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() =>
                prevSlide(
                  setCurrentIndex1,
                  featuredProducts.length - itemsToShow,
                )
              }
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() =>
                nextSlide(
                  setCurrentIndex1,
                  featuredProducts.length - itemsToShow,
                )
              }
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="overflow-hidden py-2 ml-2">
          <div
            className="flex gap-3 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex1 * (100 / itemsToShow)}%)`,
            }}
          >
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 md:max-w-[292px]"
              >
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
                onClick={() =>
                  prevSlide(
                    setCurrentIndex2,
                    trendingProducts.length - itemsToShow,
                  )
                }
                className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={() =>
                  nextSlide(
                    setCurrentIndex2,
                    trendingProducts.length - itemsToShow,
                  )
                }
                className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="overflow-hidden py-2 ml-2">
            <div
              className="flex gap-3 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex2 * (100 / itemsToShow)}%)`,
              }}
            >
              {trendingProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 md:max-w-[292px]"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2 of Trending */}
        <div>
          <div className="overflow-hidden py-2 ml-2">
            <div
              className="flex gap-3 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex3 * (100 / itemsToShow)}%)`,
              }}
            >
              {premiumProducts.map((product) => (
                <div
                  key={product.id}
                  className="w-full md:w-1/2 lg:w-1/4 flex-shrink-0 md:max-w-[292px]"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 justify-end mt-8">
            <button
              onClick={() =>
                prevSlide(
                  setCurrentIndex3,
                  premiumProducts.length - itemsToShow,
                )
              }
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() =>
                nextSlide(
                  setCurrentIndex3,
                  premiumProducts.length - itemsToShow,
                )
              }
              className="p-3 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
