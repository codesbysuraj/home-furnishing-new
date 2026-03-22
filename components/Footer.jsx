import React from 'react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">

      {/* Main Footer Content */}
      <div className="px-6 md:px-16 py-16">
        <div className="max-w-7xl mx-auto">

          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-xl uppercase tracking-[0.5em] text-white font-bold mb-8">
                Home Furnishing
              </h3>
              <p className="text-white/70 text-[11px] uppercase tracking-[0.15em] font-light leading-relaxed mb-8 max-w-md">
                Specializing in curtains, bedding, headboards, rugs, cushions, throws, and home accessories. Creating pieces that combine modern comfort with timeless beauty for over 15 years.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/the.home.furnishing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em] font-bold"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em] font-bold"
                >
                  Facebook
                </a>
                <a
                  href="https://wa.me/918850118315"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em] font-bold"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-6 tracking-tight">Services</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Custom Curtains
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Bedding Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Headboards
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Area Rugs
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Cushions & Throws
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Home Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-white/70 hover:text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-light">
                    Interior Consultation
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-bold mb-6 tracking-tight">Contact</h4>
              <div className="space-y-4">

                {/* Address */}
                <div>
                  <p className="text-white text-sm font-medium mb-1">Showroom</p>
                  <p className="text-white/70 text-[11px] uppercase tracking-[0.15em] font-light">
                    Mulund, Mumbai<br />
                    Maharashtra, India
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <p className="text-white text-sm font-medium mb-1">Phone</p>
                  <p className="text-white/70 text-[11px] uppercase tracking-[0.15em] font-light">
                    +91 98765 43210
                  </p>
                </div>

                {/* Email */}
                <div>
                  <p className="text-white text-sm font-medium mb-1">Email</p>
                  <p className="text-white/70 text-[11px] uppercase tracking-[0.15em] font-light">
                    info@homefurnishing.com
                  </p>
                </div>

                {/* Hours */}
                <div>
                  <p className="text-white text-sm font-medium mb-1">Hours</p>
                  <p className="text-white/70 text-[11px] uppercase tracking-[0.15em] font-light">
                    Mon - Sat: 10am - 7pm<br />
                    Sunday: Closed
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* Divider */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">

              {/* Copyright */}
              <p className="text-white/60 text-[10px] uppercase tracking-[0.3em] font-light">
                © {currentYear} Home Furnishing. All rights reserved.
              </p>

              {/* Legal Links */}
              <div className="flex gap-6">
                <Link
                  href="/faq"
                  className="text-white/60 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em] font-light"
                >
                  FAQ
                </Link>
                <Link
                  href="/contact"
                  className="text-white/60 hover:text-white transition-colors text-[10px] uppercase tracking-[0.3em] font-light"
                >
                  Contact Us
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;