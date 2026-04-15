import React from 'react';
import Link from 'next/link';

const Blog = () => {
  const posts = [
    {
      id: 1,
      date: "March 2026",
      category: "Trends",
      title: "The Art of Selecting Perfect Curtain Fabric",
      desc: "Discover how textures and light filtration can completely change the mood of your living space.",
      fullDesc: "From sheer elegance to blackout functionality, choosing the right curtain fabric transforms your interior. Learn about premium silk, linen blends, and modern motorized options that combine style with practicality.",
      img: "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775584867/79499a5a-8864-45b3-a752-b145945ee1d4.png"
    },
    {
      id: 2,
      date: "Feb 2026",
      category: "Craftsmanship",
      title: "Why In-house Upholstery Beats Ready-made",
      desc: "Explore the benefits of tailored cushioning and hand-stitched details for long-lasting comfort.",
      fullDesc: "Our skilled artisans bring decades of experience to every piece. Custom upholstery ensures perfect fit, superior materials, and personalized design that reflects your unique style and needs.",
      img: "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775586728/image-Picsart-AiImageEnhancer_25_movtfx.png"
    },
    {
      id: 3,
      date: "Jan 2026",
      category: "Design",
      title: "Transforming Small Spaces with Roman Blinds",
      desc: "A guide to using sleek window treatments to create an illusion of space in modern apartments.",
      fullDesc: "Maximize your compact living areas with precision-engineered Roman blinds. Minimalist aesthetics meet functional design, offering light control and privacy without overwhelming your space.",
      img: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?q=80&w=800"
    },
    {
      id: 4,
      date: "Dec 2025",
      category: "Luxury",
      title: "Creating Hotel-Style Bedding at Home",
      desc: "Premium Egyptian cotton and custom sets that rival five-star accommodations.",
      fullDesc: "Experience ultimate comfort with our exclusive bedding collections. High thread counts, breathable fabrics, and meticulous craftsmanship ensure every night feels like a luxury hotel stay.",
      img: "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775586268/image-Picsart-AiImageEnhancer_24_jzqevq.png"
    },
    {
      id: 5,
      date: "Nov 2025",
      category: "Wellness",
      title: "The Science Behind Orthopedic Mattresses",
      desc: "Memory foam technology and spine support for superior sleep quality.",
      fullDesc: "Discover how advanced mattress engineering can improve your health. From pressure relief to temperature regulation, our orthopedic solutions are designed for restorative sleep.",
      img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800"
    },
    {
      id: 6,
      date: "Oct 2025",
      category: "Commercial",
      title: "Office Furnishing for Modern Workspaces",
      desc: "Professional window treatments and durable upholstery for corporate environments.",
      fullDesc: "Elevate your office aesthetic with fire-retardant fabrics and sleek designs. Our commercial solutions balance functionality, safety, and contemporary style for productive work environments.",
      img: "https://res.cloudinary.com/dmlo81dcw/image/upload/v1775585600/image-Picsart-AiImageEnhancer_23_ktzlwo.png"
    }
  ];

  return (
    <section className="bg-neutral-50 py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Area - Matching website style */}
        <div className="flex flex-col items-center justify-center mb-10 text-center">
          <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
            Our Blogs
          </h2>
          <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none">
            Latest From Our Studio
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="group cursor-pointer relative overflow-hidden bg-white border-2 border-neutral-200 hover:border-black transition-all duration-300">
              {/* Image Container */}
              <div className="relative h-[280px] overflow-hidden">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-black px-4 py-2">
                  <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-white">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Text Content - Expandable on Hover */}
              <div className="p-6 space-y-3 transition-all duration-500 group-hover:pb-8">
                <p className="text-[10px] text-neutral-500 uppercase tracking-[0.3em] font-semibold">
                  {post.date}
                </p>
                <h3 className="text-xl font-bold leading-tight text-neutral-900 tracking-tight transition-colors group-hover:text-black">
                  {post.title}
                </h3>
                
                {/* Short description - always visible */}
                <p className="text-neutral-600 text-sm leading-relaxed font-light">
                  {post.desc}
                </p>

                {/* Extended content - visible on hover */}
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                  <p className="text-neutral-500 text-sm leading-relaxed font-light italic mt-3">
                    {post.fullDesc}
                  </p>
                </div>

                {/* See More Button */}
                <div className="pt-4">
                  <Link href="/about" className="text-[10px] uppercase font-bold tracking-[0.3em] text-black border-b-2 border-black pb-1 group-hover:pl-2 transition-all duration-300">
                    See More →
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

export default Blog;