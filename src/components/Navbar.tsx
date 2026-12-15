import React, { useState, useEffect } from 'react';
import { Phone, ShoppingBag, Menu as MenuIcon, X, MapPin, ChevronRight, Utensils } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { CartItem } from '../types';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartItems, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Menu', href: '#menu' },
    { name: 'Order Online', href: '#online-order' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Bar - Contact & Location */}
      <div className="bg-[#0B5E3B] text-white text-xs sm:text-sm py-2 px-4 border-b border-emerald-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-emerald-100 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              {RESTAURANT_INFO.addressShort}
            </span>
            <span className="hidden md:inline text-emerald-400">•</span>
            <span className="hidden md:inline text-emerald-100">
              Timings: {RESTAURANT_INFO.timings}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 bg-[#F47C20] hover:bg-[#D8630C] text-white px-2.5 py-0.5 rounded-full font-semibold transition-colors text-xs"
            >
              <Phone className="w-3 h-3" />
              <span>Call: {RESTAURANT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-orange-100'
            : 'bg-white py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#F47C20] to-[#0B5E3B] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="block font-extrabold text-xl sm:text-2xl tracking-tight text-gray-900 leading-none font-heading">
                VAISHALI <span className="text-[#F47C20]">FOODS</span>
              </span>
              <span className="block text-[10px] sm:text-xs font-semibold text-[#0B5E3B] tracking-wider uppercase mt-1">
                {RESTAURANT_INFO.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-semibold text-gray-700 hover:text-[#F47C20] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#F47C20] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons & Cart Counter */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-orange-50 hover:bg-orange-100 text-[#F47C20] transition-colors border border-orange-200"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0B5E3B] text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {totalCartCount}
                </span>
              )}
            </button>

            <a
              href="#online-order"
              onClick={(e) => handleNavClick(e, '#online-order')}
              className="bg-[#0B5E3B] hover:bg-[#07432A] text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-1.5"
            >
              Order Online
            </a>

            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="bg-[#F47C20] hover:bg-[#D8630C] text-white font-bold text-sm px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 animate-soft-pulse"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-lg bg-orange-50 text-[#F47C20] border border-orange-200"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0B5E3B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-[#F47C20] hover:bg-orange-50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
            <div className="grid grid-cols-1 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-gray-800 hover:bg-orange-50 hover:text-[#F47C20] transition-colors"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
              <a
                href="#online-order"
                onClick={(e) => handleNavClick(e, '#online-order')}
                className="w-full bg-[#0B5E3B] text-white font-bold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Order Online
              </a>

              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="w-full bg-[#F47C20] text-white font-bold py-2.5 rounded-xl text-center shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4" />
                Call Now (+91 7066622112)
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
