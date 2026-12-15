import React from 'react';
import { Utensils, Phone, MapPin, ExternalLink, Heart, ChevronRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const Footer: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F47C20] flex items-center justify-center text-white font-bold shadow-md">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-extrabold text-xl tracking-tight text-white font-heading">
                  VAISHALI <span className="text-[#F47C20]">FOODS</span>
                </span>
                <span className="block text-xs font-bold text-emerald-400 uppercase tracking-widest">
                  {RESTAURANT_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              "{RESTAURANT_INFO.slogan}"
            </p>

            <p className="text-xs text-gray-400 leading-relaxed">
              Serving Nagpur's favorite Special Butter Pav Bhaji, Chinese noodles, rice, and beverages with 100% hygiene and authentic taste.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-amber-200 uppercase tracking-wider font-heading">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handleScrollTo('#hero')}
                  className="text-gray-400 hover:text-[#F47C20] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-[#F47C20]" />
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('#about')}
                  className="text-gray-400 hover:text-[#F47C20] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-[#F47C20]" />
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('#menu')}
                  className="text-gray-400 hover:text-[#F47C20] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-[#F47C20]" />
                  Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('#online-order')}
                  className="text-gray-400 hover:text-[#F47C20] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-[#F47C20]" />
                  Order Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('#gallery')}
                  className="text-gray-400 hover:text-[#F47C20] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-[#F47C20]" />
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('#faq')}
                  className="text-gray-400 hover:text-[#F47C20] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3 text-[#F47C20]" />
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Online Order Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-amber-200 uppercase tracking-wider font-heading">
              Delivery Partners
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href={RESTAURANT_INFO.zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-red-500" />
                  Order on Zomato
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-orange-500" />
                  Order on Swiggy
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  Google Maps Location
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-amber-200 uppercase tracking-wider font-heading">
              Contact Details
            </h4>
            <div className="space-y-2 text-xs text-gray-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F47C20] shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0B5E3B] shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="hover:text-white font-bold">
                  {RESTAURANT_INFO.phone}
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2026 Vaishali Foods. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Fresh & Delicious Food in Nagpur</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
