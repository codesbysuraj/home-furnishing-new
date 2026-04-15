"use client";
import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: "What is your customization process?",
      answer: "Our end-to-end customization process begins with understanding your vision. We collaborate closely with you to select fabrics, designs, and specifications, ensuring every detail reflects your unique style and needs."
    },
    {
      id: 2,
      question: "How long does custom furniture take?",
      answer: "Custom furniture typically takes 4-6 weeks from design approval to delivery. Timeline varies based on complexity, materials, and current workload. We keep you updated throughout the entire process."
    },
    {
      id: 3,
      question: "Do you offer installation services?",
      answer: "Yes, we provide professional installation services for all our products including curtains, blinds, and upholstery. Our skilled team ensures perfect fitting and finishing at your location."
    },
    {
      id: 4,
      question: "What areas do you serve?",
      answer: "We primarily serve Mulund, Thane, and the greater Mumbai region. For projects outside these primary service areas, please contact us to discuss special arrangements."
    },
    {
      id: 5,
      question: "Can I see fabric samples before ordering?",
      answer: "Absolutely! We offer complimentary fabric sample books and swatches. Visit our showroom in Mulund to experience our premium materials first-hand."
    },
    {
      id: 6,
      question: "What is your warranty policy?",
      answer: "We stand behind our craftsmanship with comprehensive warranties. Upholstery and custom furniture come with a 2-year warranty on workmanship, ensuring peace of mind for your investment."
    },
    {
      id: 7,
      question: "Do you provide design consultations?",
      answer: "Yes, our experienced design team offers complimentary consultations to help you choose the perfect fabrics, colors, and styles that complement your interior decor and personal preferences."
    },
    {
      id: 8,
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods including cash, bank transfers, UPI, and credit/debit cards. Flexible payment plans are available for larger custom projects to suit your convenience."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading - Matching Collection style */}
        <div className="flex flex-col items-center justify-center mb-10 text-center">
          <div className="flex flex-col items-center">
            <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
              Our Products
            </h2>
            <p className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none">
              Frequently Asked Questions
            </p>
          </div>
        </div>

        {/* FAQ ACCORDION - Two Columns: 4 questions on each side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 max-w-6xl mx-auto">
          {/* Left Column - First 4 questions */}
          <div className="space-y-0">
            {faqs.slice(0, 4).map((faq, index) => (
              <div
                key={faq.id}
                className="border-b border-neutral-300 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-8 flex items-center justify-between text-left group hover:bg-neutral-50/50 transition-colors duration-300"
                >
                  <div className="flex items-center flex-1">
                    <span className="text-[11px] font-light text-neutral-600 mr-6 tracking-[0.15em] uppercase min-w-[35px]">
                      0{index + 1}
                    </span>
                    <h4 className="text-lg md:text-xl font-light italic leading-[1.4] text-neutral-700 tracking-wide transition-all duration-300 group-hover:text-black">
                      {faq.question}
                    </h4>
                  </div>
                  <div className={`transition-transform duration-300 text-2xl font-light text-neutral-600 ml-4 ${openIndex === index ? 'rotate-45' : 'rotate-0'}`}>
                    +
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pl-14 pr-8">
                    <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Last 4 questions */}
          <div className="space-y-0">
            {faqs.slice(4, 8).map((faq, index) => (
              <div
                key={faq.id}
                className="border-b border-neutral-300 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index + 4)}
                  className="w-full py-8 flex items-center justify-between text-left group hover:bg-neutral-50/50 transition-colors duration-300"
                >
                  <div className="flex items-center flex-1">
                    <span className="text-[11px] font-light text-neutral-600 mr-6 tracking-[0.15em] uppercase min-w-[35px]">
                      0{index + 5}
                    </span>
                    <h4 className="text-lg md:text-xl font-light italic leading-[1.4] text-neutral-700 tracking-wide transition-all duration-300 group-hover:text-black">
                      {faq.question}
                    </h4>
                  </div>
                  <div className={`transition-transform duration-300 text-2xl font-light text-neutral-600 ml-4 ${openIndex === index + 4 ? 'rotate-45' : 'rotate-0'}`}>
                    +
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index + 4 ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="pl-14 pr-8">
                    <p className="text-[11px] text-neutral-600 leading-relaxed uppercase tracking-[0.15em] font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQ;