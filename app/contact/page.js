"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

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

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission here
  }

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
              Get In Touch With Us
            </p>

            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight leading-[1.1]">
              CONTACT US
            </h1>

            <p className="text-white/90 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 max-w-xl sm:max-w-2xl mx-auto font-light leading-relaxed tracking-wide uppercase italic">
              Let's discuss your home furnishing and customization needs
            </p>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="bg-neutral-50 py-24 px-6 md:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-20">
              {/* Contact Form */}
              <div className="bg-white rounded-lg border-2 border-neutral-200 p-8 lg:p-10">
                <div className="mb-8">
                  <h2 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">Contact</h2>
                  <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
                    Transform Your Space with
                    <span className="text-neutral-700"> Custom Furnishing</span>
                  </h1>
                  <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide">
                    Let's discuss your home furnishing needs. Our team specializes in custom bed-covers, cushions, premium designer curtains, designer rugs, roller blinds, wall arts, and headboards with end-to-end customization.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-bold text-black mb-2 uppercase tracking-[0.15em]">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:outline-none focus:border-black transition-colors text-neutral-900 placeholder-neutral-500"
                        placeholder="John"
                      />
                    </div>

                    <div>
                      <label htmlFor="lastName" className="block text-sm font-bold text-black mb-2 uppercase tracking-[0.15em]">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:outline-none focus:border-black transition-colors text-neutral-900 placeholder-neutral-500"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-black mb-2 uppercase tracking-[0.15em]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:outline-none focus:border-black transition-colors text-neutral-900 placeholder-neutral-500"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-black mb-2 uppercase tracking-[0.15em]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:outline-none focus:border-black transition-colors text-neutral-900 placeholder-neutral-500"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-sm font-bold text-black mb-2 uppercase tracking-[0.15em]">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:outline-none focus:border-black transition-colors text-neutral-900 placeholder-neutral-500"
                      placeholder="Acme Corp"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-black mb-2 uppercase tracking-[0.15em]">
                      Ask your queries *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full border-2 border-neutral-200 rounded-lg px-4 py-3 focus:outline-none focus:border-black transition-colors text-neutral-900 placeholder-neutral-500 resize-none"
                      placeholder="Tell us about your development challenges and how we can help transform your business with AI-powered solutions..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handleSubmit}
                    className="w-full py-3 bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-lg hover:bg-neutral-800 transition-colors"
                  >
                    Start Your AI Transformation Journey
                  </button>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl uppercase tracking-[0.5em] text-black font-bold mb-4">
                    Why Choose Us
                  </h3>
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 uppercase leading-none mb-6">
                    For Your Home Furnishing?
                  </h2>
                  <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-neutral-700 tracking-wide mb-8">
                    We are your trusted partner for custom home furnishing solutions. Our end-to-end customization process transforms your vision into reality with expert craftsmanship and premium materials. Located in Mulund, we serve architects and homeowners across Mumbai and Thane.
                  </p>
                </div>

                {/* Contact Details */}
                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-200 border-2 border-neutral-300 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-black mb-2">Phone Number</h3>
                      <p className="text-lg text-neutral-700 mb-1">+91 88501 18315</p>
                      <p className="text-lg text-neutral-700 mb-1">+91 80971 48315</p>
                      <p className="text-[11px] text-neutral-600 uppercase tracking-[0.15em] font-light">Home furnishing consultation & customization support</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-200 border-2 border-neutral-300 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-black mb-2">Email Address</h3>
                      <p className="text-lg text-neutral-700 mb-1">homefurnishing06@gmail.com</p>
                      <p className="text-[11px] text-neutral-600 uppercase tracking-[0.15em] font-light">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-200 border-2 border-neutral-300 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-neutral-700" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-black mb-2">WhatsApp</h3>
                      <p className="text-lg text-neutral-700 mb-1">+91 88501 18315</p>
                      <p className="text-[11px] text-neutral-600 uppercase tracking-[0.15em] font-light">@the.home.furnishing - Instant home furnishing consultations</p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-neutral-200 border-2 border-neutral-300 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-black mb-2">Showroom Address</h3>
                      <p className="text-lg text-neutral-700 mb-1">
                        Gala No. 20, Vikas Paradise, Gr. Floor, Bhakti Marg, Mulund West, Mumbai - 400 080
                      </p>
                      <p className="text-[11px] text-neutral-600 uppercase tracking-[0.15em] font-light">Home furnishing showroom & customization center</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="mt-8">
                  <div className="w-full h-64 sm:h-80 md:h-96 bg-neutral-100 border-2 border-neutral-300 rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.567!2d72.855!3d19.1136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d90d4660b9%3A0x4c37d68c7a6c0b8!2sAndheri%20East%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Office Location"
                    ></iframe>
                  </div>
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