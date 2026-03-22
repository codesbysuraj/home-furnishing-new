"use client"

import { useState, useEffect } from 'react'
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';

export default function FAQPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  // Background images for carousel - Home Furnishing themed
  const backgroundImages = [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop'
  ]

  // Auto-change background images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      )
    }, 5000)
    return () => clearInterval(interval)
  }, [backgroundImages.length])

  const faqs = [
    {
      id: 1,
      question: "What services do you provide for home furnishing?",
      answer:
        "We specialize in curtains, bedding, headboards, rugs, cushions, throws, and home accessories. We offer end-to-end customization from design consultation to installation with premium materials and expert craftsmanship.",
    },
    {
      id: 2,
      question: "Do you offer custom design services?",
      answer:
        "Absolutely! We provide personalized design consultations and create bespoke furnishing solutions tailored to your style, space, and budget. Our in-house team works closely with you from concept to completion.",
    },
    {
      id: 3,
      question: "What is your delivery and installation process?",
      answer:
        "We handle everything from measurement to installation. After design approval, we manufacture your custom pieces and provide professional installation services across Mumbai and surrounding areas.",
    },
    {
      id: 4,
      question: "Do you work with architects and interior designers?",
      answer:
        "Yes! We frequently collaborate with architects and interior designers. We offer trade pricing and can work directly with your design team to bring their vision to life with our expert craftsmanship.",
    },
    {
      id: 5,
      question: "What materials do you use for your products?",
      answer:
        "We use only premium quality materials including Egyptian cotton for bedding, high-grade fabrics for curtains, and durable materials for headboards. All materials are carefully selected for quality and longevity.",
    },
    {
      id: 6,
      question: "How long does it take to complete a project?",
      answer:
        "Project timelines vary based on complexity and customization requirements. Typically, custom curtains take 2-3 weeks, bedding sets 1-2 weeks, and larger projects like complete room furnishing 3-4 weeks.",
    },
    {
      id: 7,
      question: "Do you provide home consultation services?",
      answer:
        "Yes! We offer free home consultations in Mumbai and Thane areas. Our design experts will visit your space, take measurements, and provide personalized recommendations based on your style and requirements.",
    },
    {
      id: 8,
      question: "What areas do you serve?",
      answer:
        "We primarily serve Mumbai, Thane, and surrounding areas. Our showroom is located in Mulund, and we provide home consultations and installation services throughout the region.",
    },
    {
      id: 9,
      question: "Do you offer warranty on your products?",
      answer:
        "Yes, we provide warranty on all our custom-made products. The warranty period varies by product type - typically 1 year for fabrics and 2-3 years for hardware components like curtain rods and headboard frames.",
    },
    {
      id: 10,
      question: "Can you match existing décor and color schemes?",
      answer:
        "Absolutely! We can match existing color schemes, patterns, and décor styles. Our design team is experienced in coordinating with existing furniture and creating cohesive looks throughout your space.",
    },
    {
      id: 11,
      question: "Do you offer maintenance and cleaning services?",
      answer:
        "We provide guidance on proper care and maintenance for all our products. We also offer professional cleaning services for curtains and upholstery to ensure your furnishings maintain their beauty over time.",
    },
    {
      id: 12,
      question: "What is your pricing structure?",
      answer:
        "Our pricing is customized based on materials, size, and design complexity. We provide detailed quotes after consultation and offer competitive pricing for quality custom furnishing solutions. Payment plans are available for larger projects.",
    },
  ]

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id)
  }

  // Split FAQs into two columns
  const leftColumnFAQs = faqs.filter((_, index) => index % 2 === 0)
  const rightColumnFAQs = faqs.filter((_, index) => index % 2 === 1)

  const FAQItem = ({ faq }) => (
    <div className="mb-6">
      <div className="bg-white rounded-lg border-2 border-neutral-200 overflow-hidden hover:border-black transition-all duration-300">
        <button
          onClick={() => toggleFaq(faq.id)}
          className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-black focus:ring-inset"
        >
          <div className="flex items-start gap-4 flex-1">
            <div className="flex-shrink-0 w-10 h-10 bg-neutral-200 border-2 border-neutral-300 rounded-lg flex items-center justify-center mt-1">
              <svg className="w-5 h-5 text-neutral-700" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-black leading-6 pr-4">{faq.question}</h3>
          </div>
          <div className="flex-shrink-0 ml-4">
            {openFaq === faq.id ? (
              <svg className="w-5 h-5 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </div>
        </button>

        <div className={`transition-all duration-300 ease-in-out ${
          openFaq === faq.id
            ? 'max-h-96 opacity-100'
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="px-6 pb-5 pl-20">
            <p className="text-lg text-neutral-700 leading-relaxed font-light">{faq.answer}</p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <Navbar />
      <div className="min-h-screen relative overflow-hidden bg-white">
        {/* Hero Section */}
        <section className="relative h-[55vh] sm:h-[65vh] md:h-[75vh] lg:h-[85vh] w-full flex items-center justify-center overflow-hidden">
          {/* Background Image Carousel */}
          <div className="absolute inset-0 z-0">
            {backgroundImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 bg-center bg-no-repeat transition-opacity duration-1000 ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.35)), url('${image}')`,
                  backgroundSize: "cover"
                }}
              />
            ))}
          </div>

          <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto py-8 sm:py-12">
            <p className="text-white/80 text-[8px] sm:text-[10px] uppercase tracking-[0.5em] sm:tracking-[0.7em] mb-4 sm:mb-6 font-medium">
              Frequently Asked Questions
            </p>

            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight leading-[1.1]">
              FAQ & SUPPORT
            </h1>

            <p className="text-white/90 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 max-w-xl sm:max-w-2xl mx-auto font-light leading-relaxed tracking-wide uppercase italic">
              Get answers to common questions about our home furnishing services
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-neutral-50 py-24 px-6 md:px-16">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-10">
              <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
                Support
              </h2>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
                Frequently Asked
                <span className="text-neutral-700"> Questions</span>
              </h1>
              <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide max-w-3xl mx-auto">
                Get answers to common questions about our home furnishing services, custom design process, and premium materials.
              </p>
            </div>

            {/* FAQ Grid */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Left Column */}
              <div>
                {leftColumnFAQs.map((faq) => (
                  <FAQItem key={faq.id} faq={faq} />
                ))}
              </div>

              {/* Right Column */}
              <div>
                {rightColumnFAQs.map((faq) => (
                  <FAQItem key={faq.id} faq={faq} />
                ))}
              </div>
            </div>

            {/* Bottom CTA Section */}
            <div className="mt-20 text-center bg-white rounded-lg border-2 border-neutral-200 py-16 px-8">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
                  Still Have Questions?
                </h3>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
                  Let's Discuss Your Project
                </h2>
                <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide mb-8">
                  Can't find the answer you're looking for? Our home furnishing experts are here to help you create the perfect space.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" className="bg-black text-white px-8 py-3 text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-neutral-800 transition-colors text-center">
                    Start Your Project
                  </Link>
                  <Link href="/contact" className="border-2 border-neutral-200 text-black px-8 py-3 text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:border-black transition-colors text-center">
                    Free Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}