import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

export function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us via WhatsApp or email
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <div className="space-y-6">
            {/* WhatsApp Card 1 */}
            <a
              href="https://wa.me/27716414688?text=Hi%20MTC%20Gadgets%2C%20I%27m%20interested%20in%20your%20products"
              target="_blank"
              rel="noopener noreferrer"
              className={`group block p-6 rounded-2xl bg-[#25D366]/10 backdrop-blur-sm border border-[#25D366]/30 hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 animate-pulse-slow hover:animate-none ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '0ms' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">WhatsApp</h3>
                  <p className="text-[#25D366]">+27 71 641 4688</p>
                </div>
              </div>
            </a>

            {/* WhatsApp Card 2 */}
            <a
              href="https://wa.me/27792752397?text=Hi%20MTC%20Gadgets%2C%20I%27m%20interested%20in%20your%20products"
              target="_blank"
              rel="noopener noreferrer"
              className={`group block p-6 rounded-2xl bg-[#25D366]/10 backdrop-blur-sm border border-[#25D366]/30 hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 animate-pulse-slow hover:animate-none ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '100ms' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">WhatsApp</h3>
                  <p className="text-[#25D366]">+27 79 275 2397</p>
                </div>
              </div>
            </a>

            {/* Email Card 1 */}
            <a
              href="mailto:matjale@mtcgadgets.co.za"
              className={`group block p-6 rounded-2xl bg-blue-500/10 backdrop-blur-sm border border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '200ms' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                  <p className="text-blue-400 break-all">matjale@mtcgadgets.co.za</p>
                </div>
              </div>
            </a>

            {/* Email Card 2 */}
            <a
              href="mailto:kutlwano@mtcgadgets.co.za"
              className={`group block p-6 rounded-2xl bg-violet-500/10 backdrop-blur-sm border border-violet-500/30 hover:bg-violet-500/20 hover:border-violet-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/20 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '300ms' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-violet-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                  <p className="text-violet-400 break-all">kutlwano@mtcgadgets.co.za</p>
                </div>
              </div>
            </a>
          </div>

          {/* CTA Section */}
          <div
            className={`relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10 flex flex-col justify-center ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '400ms' }}
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 blur-2xl" />
            
            <div className="relative text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/50">
                <Phone className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Ready to Upgrade?
              </h3>
              
              <p className="text-gray-300 mb-8 leading-relaxed">
                Contact us now and let's find the perfect iPhone for you. Our team is standing by to assist with your purchase.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/27716414688?text=Hi%20MTC%20Gadgets%2C%20I%27m%20ready%20to%20upgrade%20my%20phone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20BD5A] transition-all duration-300 hover:scale-105 shadow-xl shadow-green-500/50 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-semibold">Chat on WhatsApp</span>
                </a>
                
                <a
                  href="mailto:matjale@mtcgadgets.co.za"
                  className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-semibold">Send Email</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
