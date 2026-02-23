import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';

interface Product {
  id: number;
  series: string;
  name: string;
  storage: string;
  price: number;
  image: string;
  model: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
  isVisible: boolean;
}

export function ProductCard({ product, index, isVisible }: ProductCardProps) {
  const whatsappMessage = `Hi MTC Gadgets, I'm interested in the ${product.name} for R${product.price.toLocaleString()}`;
  const whatsappUrl = `https://wa.me/27716414688?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div
      className={`group relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden hover:bg-white/10 hover:border-blue-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${(index % 12) * 50}ms` }}
    >
      {/* Badge */}
      {product.series === '17' && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-violet-600 text-xs flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>Latest</span>
        </div>
      )}

      {/* Image */}
      <div className="aspect-square p-6 bg-gradient-to-br from-blue-500/10 to-violet-500/10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">{product.name}</h3>
          <p className="text-sm text-gray-400">{product.storage} Storage</p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              R{product.price.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500 line-through">R{Math.round(product.price / 0.8).toLocaleString()}</p>
          </div>
          <div className="px-3 py-1 rounded-full bg-red-500/20 border border-red-500/50">
            <p className="text-xs text-red-400 font-semibold">20% OFF</p>
          </div>
        </div>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] transition-all duration-300 flex items-center justify-center gap-2 group/btn animate-pulse-slow hover:animate-none hover:scale-105 shadow-lg shadow-green-500/30"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-semibold">Enquire on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
