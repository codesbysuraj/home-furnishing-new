import React from 'react';

const Testimonial = () => {
  // Column 1 (Left)
  const col1 = [
    {
      id: 1,
      text: "Excellent customization service for our home furnishing needs. The team understood our requirements perfectly and delivered quality work.",
      name: "Dharmesh Patel",
      role: "Architect",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 2,
      text: "Best curtain and headboard customization service in Mumbai. Professional team with attention to detail.",
      name: "Aditya Agte",
      role: "Aditya Agte Architects",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      id: 3,
      text: "Outstanding custom bed-covers and cushions! The quality and craftsmanship exceeded our expectations.",
      name: "Jiness Sangvi",
      role: "Homeowner",
      avatar: "https://i.pravatar.cc/150?img=32"
    }
  ];

  // Column 2 (Middle)
  const col2 = [
    {
      id: 4,
      text: "Their roller blinds and wall arts are of excellent quality. Premium materials and perfect installation by their team.",
      name: "Dr. Vimal Gala",
      role: "Doctor",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 5,
      text: "Singularity Furniture works with them for all our home furnishing projects. Reliable team with quality craftsmanship.",
      name: "Singularity Furniture",
      role: "Furniture Company",
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: 6,
      text: "Great experience with custom curtains and cushion covers. Professional service from design to delivery.",
      name: "Himanshu Desai",
      role: "Homeowner",
      avatar: "https://i.pravatar.cc/150?img=41"
    }
  ];

  // Column 3 (Right)
  const col3 = [
    {
      id: 7,
      text: "Wadhwa Group recommends them for all home furnishing needs. Their customization service is excellent and they understand architect requirements perfectly.",
      name: "Wadhwa Group",
      role: "Real Estate Developer",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 8,
      text: "As an interior designer, I trust them for all my client projects. Quality materials and professional installation every time.",
      name: "Asfsar Shaikh",
      role: "Interior Designer",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      id: 9,
      text: "Perfect custom headboards and designer rugs for our home. The team is professional and delivers on time.",
      name: "Sonali Parab",
      role: "Homeowner",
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
    <section className="bg-neutral-50 py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - Matching website style */}
        <div className="flex flex-col items-center justify-center mb-10 text-center">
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