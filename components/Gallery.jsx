"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  // Static home furnishing products
  const products = [
    {
      id: 1,
      name: "Luxury Silk Curtains",
      category: "Curtains",
      description:
        "Premium silk curtains with blackout lining, perfect for bedrooms and living rooms. Custom sizes available.",
      price: 15000,
      originalPrice: 18000,
      discount: 17,
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776264080/b75ab7f1-159f-411b-93fc-e902ccf4b160.png",
    },
    {
      id: 2,
      name: "Egyptian Cotton Bedding Set",
      category: "Bedding",
      description:
        "400 thread count Egyptian cotton bedding set with pillowcases and fitted sheet.",
      price: 8500,
      originalPrice: 10000,
      discount: 15,
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Upholstered Headboard",
      category: "Headboards",
      description:
        "Custom upholstered headboard in premium fabric with button tufting detail.",
      price: 12000,
      originalPrice: 14000,
      discount: 14,
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776264456/626aa556-f68e-4fda-a865-ca194e530c32.png",
    },
    {
      id: 4,
      name: "Handwoven Persian Rug",
      category: "Rugs",
      description:
        "Authentic handwoven Persian rug with intricate patterns, perfect for living spaces.",
      price: 25000,
      originalPrice: 30000,
      discount: 17,
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776264523/4acb11f7-a0b6-464e-950b-f739293c91df.png",
    },
    {
      id: 5,
      name: "Velvet Cushion Collection",
      category: "Cushions",
      description:
        "Set of 4 premium velvet cushions in coordinated colors with feather filling.",
      price: 4500,
      originalPrice: 5500,
      discount: 18,
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475897/IMG_2113_edited_sfzlaj.jpg",
    },
    {
      id: 6,
      name: "Cashmere Throw Blanket",
      category: "Throws",
      description:
        "Luxurious cashmere throw blanket, perfect for adding warmth and elegance.",
      price: 7500,
      originalPrice: 9000,
      discount: 17,
      image:
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 7,
      name: "Modern Table Lamps",
      category: "Lighting",
      description:
        "Contemporary table lamps with fabric shades and brass base.",
      price: 6000,
      originalPrice: 7200,
      discount: 17,
      image:
        "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 8,
      name: "Decorative Wall Art",
      category: "Accessories",
      description:
        "Curated collection of framed artwork to complement your interior design.",
      price: 3500,
      originalPrice: 4000,
      discount: 13,
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775475895/IMG_2146_biobpt.jpg",
    },
    {
      id: 9,
      name: "Sheer Window Panels",
      category: "Curtains",
      description:
        "Elegant sheer panels that filter light while maintaining privacy.",
      price: 5500,
      originalPrice: 6500,
      discount: 15,
      image:
        "https://res.cloudinary.com/dmlo81dcw/image/upload/v1776264768/1106dc11-4318-42aa-b7bc-2f9de5e12a51.png",
    },
    {
      id: 10,
      name: "Memory Foam Pillows",
      category: "Bedding",
      description:
        "Premium memory foam pillows with bamboo covers for ultimate comfort.",
      price: 3000,
      originalPrice: 3500,
      discount: 14,
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 11,
      name: "Ottoman Storage Bench",
      category: "Furniture",
      description:
        "Upholstered storage ottoman that doubles as seating and storage solution.",
      price: 9500,
      originalPrice: 11000,
      discount: 14,
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop",
    },
    {
      id: 12,
      name: "Bamboo Floor Rugs",
      category: "Rugs",
      description:
        "Eco-friendly bamboo rugs perfect for modern minimalist interiors.",
      price: 4000,
      originalPrice: 4800,
      discount: 17,
      image:
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?q=80&w=2070&auto=format&fit=crop",
    },
  ];

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && activeImage) {
        setActiveImage(null);
      }
    };

    if (activeImage) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [activeImage]);

  const handleImageClick = (product) => {
    setActiveImage(product);
  };

  const handleClose = (e) => {
    e?.stopPropagation();
    setActiveImage(null);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    if (!activeImage) return;
    const currentIndex = products.findIndex(
      (item) => item.id === activeImage.id,
    );
    const nextIndex = (currentIndex + 1) % products.length;
    setActiveImage(products[nextIndex]);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    if (!activeImage) return;
    const currentIndex = products.findIndex(
      (item) => item.id === activeImage.id,
    );
    const prevIndex = (currentIndex - 1 + products.length) % products.length;
    setActiveImage(products[prevIndex]);
  };

  const handleModalClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose(e);
    }
  };

  return (
    <section className="bg-neutral-50 py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Gallery Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
            Gallery
          </h2>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
            Our Product
            <span className="text-neutral-700"> Showcase</span>
          </h1>
          <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide max-w-3xl mx-auto">
            Explore our comprehensive range of premium home furnishing products,
            from luxurious curtains to elegant accessories.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative aspect-square overflow-hidden rounded-lg border-2 border-neutral-200 hover:border-black transition-all duration-300 cursor-pointer bg-white"
              onClick={() => handleImageClick(product)}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-xs font-bold uppercase tracking-[0.15em] truncate">
                    {product.name}
                  </p>
                  <p className="text-white/80 text-[10px] uppercase tracking-[0.15em] font-light">
                    {product.category}
                  </p>
                </div>
                <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeImage && (
          <div
            className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
            onClick={handleModalClick}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-white p-2 rounded-lg bg-black/50 hover:bg-black/70 transition-colors z-[10000]"
              onClick={handleClose}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Previous Button */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-lg bg-black/50 hover:bg-black/70 transition-colors z-[10000]"
              onClick={handlePrev}
            >
              <svg
                className="w-6 h-6"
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

            {/* Next Button */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-lg bg-black/50 hover:bg-black/70 transition-colors z-[10000]"
              onClick={handleNext}
            >
              <svg
                className="w-6 h-6"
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

            {/* Modal Content */}
            <div className="relative max-w-5xl max-h-[90vh] w-full bg-white rounded-lg overflow-hidden border-2 border-neutral-200">
              {/* Image Container */}
              <div className="relative w-full h-[60vh] bg-neutral-100">
                <Image
                  src={activeImage.image}
                  alt={activeImage.name}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Product Details */}
              <div className="p-8 bg-white">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-2">
                      {activeImage.category}
                    </h3>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-4">
                      {activeImage.name}
                    </h2>

                    {activeImage.description && (
                      <p className="text-lg text-neutral-700 mb-6 font-light leading-relaxed">
                        {activeImage.description}
                      </p>
                    )}

                    <div className="flex items-center space-x-6">
                      <div className="flex items-center">
                        <span className="text-3xl font-bold text-black">
                          ₹{activeImage.price?.toLocaleString()}
                        </span>
                        {activeImage.originalPrice &&
                          activeImage.originalPrice > activeImage.price && (
                            <span className="text-lg text-neutral-500 line-through ml-4">
                              ₹{activeImage.originalPrice?.toLocaleString()}
                            </span>
                          )}
                      </div>

                      {activeImage.discount && activeImage.discount > 0 && (
                        <span className="bg-black text-white text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-lg">
                          -{activeImage.discount}% OFF
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="bg-black text-white px-8 py-3 text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-neutral-800 transition-colors"
                  >
                    Inquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
