"use client";

import { useState } from "react"
import Link from "next/link"

export default function OurClients() {
  const [currentPage, setCurrentPage] = useState(0)

  // Client names from your document
  const clientNames = [
    "Lupa Mudra",
    "Sonu Kakkar",
    "Singularity Furniture Pvt. Ltd.",
    "Dr. Manisha",
    "Aditya Agte Architects",
    "Asfsar Shaikh Interior Designer",
    "Wadhwa Group",
    "Dr. Vimal Gala",
    "Imran Alpesh",
    "Rituraj",
    "Himanshu Desai",
    "Hussain Ali",
    "Hitesh Chauhan",
    "Bachu Patil",
    "Dharmesh Patel",
    "Renuka Kalpatru",
    "Jiness Sangvi",
    "Sudip",
    "Amit Deokar",
    "Manjusha",
    "Sonali Parab",
    "Ganesh Patil"
  ]

  const itemsPerPage = 12 // 3x4 grid
  const totalPages = Math.ceil(clientNames.length / itemsPerPage)

  const getCurrentPageClients = () => {
    const startIndex = currentPage * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return clientNames.slice(startIndex, endIndex)
  }

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages)
  }

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
  }

  return (
    <section className="relative py-16 md:py-24 px-6 md:px-16 overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058&auto=format&fit=crop')"
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-xl uppercase tracking-[0.5em] text-white font-bold mb-4">
                Our Clients
              </h2>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase leading-none">
                Our Happy
                <br />
                <span className="text-white/80">Clients</span>
              </h1>
              <p className="text-xl md:text-2xl font-light italic leading-[1.4] text-white/90 tracking-wide max-w-md">
                They trust us and we keep giving them reasons to.
              </p>
            </div>

            <Link href="/contact">
              <button className="group flex items-center gap-3 border-2 border-white/40 hover:border-white hover:bg-white px-8 py-3 rounded-lg transition-all duration-300">
                <span className="text-white group-hover:text-black font-bold text-[10px] uppercase tracking-[0.3em]">View all Clients</span>
                <svg className="w-4 h-4 text-white group-hover:text-black transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </Link>
          </div>

          {/* Right Content - Clients Grid with Carousel */}
          <div className="relative">
            {/* Navigation Arrows - Centered on second row */}
            <button
              onClick={prevPage}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 bg-white border-2 border-neutral-200 hover:border-black hover:bg-black rounded-lg flex items-center justify-center transition-all duration-300 group"
              disabled={totalPages <= 1}
            >
              <svg className="w-5 h-5 text-neutral-700 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextPage}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 bg-white border-2 border-neutral-200 hover:border-black hover:bg-black rounded-lg flex items-center justify-center transition-all duration-300 group"
              disabled={totalPages <= 1}
            >
              <svg className="w-5 h-5 text-neutral-700 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Clients Grid */}
            <div className="grid grid-cols-4 grid-rows-3 gap-3">
              {getCurrentPageClients().map((client, index) => (
                <div
                  key={`${currentPage}-${index}`}
                  className="bg-white rounded-lg border-2 border-neutral-200 hover:border-black p-3 flex items-center justify-center h-20 transition-all duration-300 hover:shadow-lg group cursor-pointer"
                >
                  <div className="text-center">
                    {/* Client Initial */}
                    <div className="w-8 h-8 bg-neutral-100 group-hover:bg-black rounded-full flex items-center justify-center mx-auto mb-1">
                      <span className="text-xs font-bold uppercase text-neutral-700 group-hover:text-white transition-colors">
                        {client.split(' ').map(word => word[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    {/* Client Name */}
                    <h3 className="text-[8px] font-bold uppercase tracking-[0.1em] text-black leading-tight">
                      {client}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Page Indicators */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-6 gap-2">
                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentPage === index ? "bg-black" : "bg-neutral-300 hover:bg-neutral-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}