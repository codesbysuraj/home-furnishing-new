import React from 'react';

const Testimonial = () => {
  // Column 1 (Left)
  const col1 = [
    {
      id: 1,
      text: "The transformation of our living space was beyond expectations. The attention to detail and quality of craftsmanship is unmatched. Every piece they created perfectly reflects our style and needs.",
      name: "Priya Sharma",
      role: "Homeowner, Lokhandwala",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 2,
      text: "Best curtain customization service in Mumbai. The team was professional and delivered exactly what we wanted.",
      name: "Rajesh Mehta",
      role: "Interior Designer",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      id: 3,
      text: "Absolutely love the custom bedding! The Egyptian cotton quality and attention to detail are exceptional.",
      name: "Anita Desai",
      role: "Homeowner, Thane",
      avatar: "https://i.pravatar.cc/150?img=32"
    }
  ];

  // Column 2 (Middle)
  const col2 = [
    {
      id: 4,
      text: "Outstanding upholstery work! They completely restored our vintage sofa and it looks brand new.",
      name: "Vikram Patel",
      role: "Antique Collector",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 5,
      text: "The Roman blinds they installed are perfect. Sleek design, premium materials, and flawless installation. The precision and care taken throughout the entire process was impressive. Highly recommend their services!",
      name: "Sanjay Kumar",
      role: "Business Owner",
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: 6,
      text: "Exceptional service and beautiful custom furniture. They truly bring your vision to life.",
      name: "Meera Iyer",
      role: "Homeowner, Mulund",
      avatar: "https://i.pravatar.cc/150?img=41"
    }
  ];

  // Column 3 (Right)
  const col3 = [
    {
      id: 7,
      text: "The custom headboard and bedding set exceeded all expectations. The fabric quality is luxurious and the craftsmanship is impeccable. Every detail was perfect, from initial consultation to final installation. A truly five-star experience!",
      name: "Arjun Kapoor",
      role: "Property Developer",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 8,
      text: "Professional team with excellent workmanship. Our office furnishing looks stunning and sophisticated.",
      name: "Neha Gupta",
      role: "Office Manager",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      id: 9,
      text: "The mattress and cushions are incredibly comfortable. Premium quality that rivals five-star hotels.",
      name: "Kavita Reddy",
      role: "Homeowner, Mumbai",
      avatar: "https://i.pravatar.cc/150?img=32"
    }
  ];

  // Star icon
  const StarIcon = () => (
    <svg className="w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );

  // Reusable Card Component - Matching website theme
  const ReviewCard = ({ review }) => (
    <div className="bg-white rounded-sm p-8 border-2 border-neutral-200 shadow-sm flex flex-col gap-5 hover:border-black transition-all duration-300">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
      
      <p className="text-neutral-700 text-base leading-relaxed font-light italic">
        {review.text}
      </p>

      <div className="flex items-center gap-3 mt-1 pt-4 border-t border-neutral-200">
        <img 
          src={review.avatar} 
          alt={review.name} 
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="text-black font-bold text-sm uppercase tracking-tight">
            {review.name}
          </span>
          <span className="text-neutral-600 text-[11px] uppercase tracking-[0.15em] font-light">
            {review.role}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <section className="bg-neutral-50 pt-3 pb-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - Matching website style */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
            Testimonials
          </h2>
          
          <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-4">
            What Our Customers Say
          </p>
          
          <p className="text-neutral-600 text-[11px] uppercase tracking-[0.2em] font-light mt-6 max-w-2xl">
            Hear from our incredible customers who trust us with their home furnishing needs
          </p>
        </div>

        {/* 3-Column Grid - Exact same structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            {col1.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            {col2.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-6">
            {col3.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonial;