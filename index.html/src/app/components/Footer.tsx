import React from 'react';
import { Smartphone, Mail, MessageCircle, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                MTC Gadgets
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted source for premium iPhones in South Africa. Quality guaranteed, prices unmatched.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('products')}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('why-us')}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/27716414688"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-[#25D366] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>+27 71 641 4688</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/27792752397"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-[#25D366] transition-colors text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>+27 79 275 2397</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:matjale@mtcgadgets.co.za"
                  className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>matjale@mtcgadgets.co.za</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:kutlwano@mtcgadgets.co.za"
                  className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>kutlwano@mtcgadgets.co.za</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3 mb-6">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500 hover:border-blue-500 transition-all duration-300 group"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-500 hover:border-pink-500 transition-all duration-300 group"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-400 hover:border-blue-400 transition-all duration-300 group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Stay updated with our latest deals and new arrivals
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} MTC Gadgets. All rights reserved. Premium iPhone Retailer in South Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
