import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp, ShoppingBag } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { CartItem } from '../types';

interface FloatingWidgetsProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({ cartItems, onOpenCart }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-3 rounded-full bg-gray-900/80 hover:bg-gray-900 text-white shadow-xl backdrop-blur-md hover:scale-110 transition-all cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Cart Button */}
      {totalCartCount > 0 && (
        <button
          onClick={onOpenCart}
          className="pointer-events-auto relative bg-[#0B5E3B] hover:bg-[#07432A] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center cursor-pointer border-2 border-[#D4AF37]"
          aria-label="Open Order Cart"
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-[#F47C20] text-white font-black text-xs w-5 h-5 rounded-full flex items-center justify-center shadow">
            {totalCartCount}
          </span>
        </button>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=Hi%20Vaishali%20Foods,%20I%20would%20like%20to%20order%20food!`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center animate-bounce"
        style={{ animationDuration: '3s' }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
      </a>

      {/* Floating Call Button */}
      <a
        href={`tel:${RESTAURANT_INFO.phoneRaw}`}
        className="pointer-events-auto bg-[#F47C20] hover:bg-[#D8630C] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center"
        aria-label="Call Vaishali Foods"
      >
        <Phone className="w-6 h-6" />
      </a>

    </div>
  );
};
