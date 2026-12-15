import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ShoppingBag, Utensils, Star, MapPin, Sparkles, ChevronDown, Clock, Flame, ArrowRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const HERO_SPOTLIGHTS = [
  {
    id: 'pav-bhaji',
    title: 'Special Butter Pav Bhaji',
    badge: 'Bestseller Dish',
    price: '₹80',
    description: 'Fresh spiced veggies mashed with melt-in-mouth Amul butter & toasted pav',
    image: '/src/assets/images/pav_bhaji_banner_1785842860282.jpg'
  },
  {
    id: 'chinese-noodles',
    title: 'Chilli Paneer & Hakka Noodles',
    badge: 'Chef Special',
    price: '₹120',
    description: 'Crispy paneer in soya garlic sauce paired with high-flame street noodles',
    image: '/src/assets/images/chilli_paneer_noodles_1785842906195.jpg'
  },
  {
    id: 'fried-rice',
    title: 'Schezwan Rice & Manchurian',
    badge: 'Top Rated Combo',
    price: '₹100',
    description: 'Spicy Schezwan long-grain rice served with crispy veggie Manchurian balls',
    image: '/src/assets/images/chinese_fried_rice_1785842883908.jpg'
  }
];

export const Hero: React.FC = () => {
  const [activeSpotlight, setActiveSpotlight] = useState(0);

  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentDish = HERO_SPOTLIGHTS[activeSpotlight];

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gray-950">
      {/* High-Opacity Animated Background Photo with Ken Burns Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentDish.image}
            src={currentDish.image}
            alt={currentDish.title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: 1, 
              scale: [1, 1.06, 1],
              x: [0, -8, 0],
              y: [0, -4, 0]
            }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ 
              opacity: { duration: 0.8 },
              scale: { duration: 18, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 22, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 20, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-full h-full object-cover object-center filter brightness-[0.95] contrast-[1.05] opacity-100"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Soft, Transparent Gradient Vignettes to ensure high photo opacity while keeping text readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20" />
      </div>

      {/* Floating Sparkle Ambient Particles */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/6 w-3 h-3 rounded-full bg-amber-400 blur-sm"
        />
        <motion.div
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.4, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-orange-500 blur-sm"
        />
        <motion.div
          animate={{
            y: [0, -25, 0],
            opacity: [0.1, 0.6, 0.1]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 rounded-full bg-emerald-400 blur-sm"
        />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Animated Text Card */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl space-y-6 backdrop-blur-md bg-black/45 p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl"
        >
          
          {/* Top Pill Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-md border border-[#D4AF37]/60 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#D4AF37] shadow-xl"
          >
            <Sparkles className="w-4 h-4 text-[#F47C20] animate-spin" style={{ animationDuration: '6s' }} />
            <span>NAGPUR'S FAVORITE PAV BHAJI & CHINESE HUB</span>
          </motion.div>

          {/* Restaurant Main Name */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-none font-heading drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]"
          >
            VAISHALI <span className="text-[#F47C20]">FOODS</span>
          </motion.h1>

          {/* Tagline */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center md:justify-start gap-2 text-xl sm:text-2xl font-bold text-emerald-300 drop-shadow-md"
          >
            <Utensils className="w-5 h-5 text-[#F47C20]" />
            <span>{RESTAURANT_INFO.tagline}</span>
          </motion.div>

          {/* Signature Slogan Banner */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="relative p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0B5E3B]/90 via-emerald-950/80 to-black/80 backdrop-blur-md border-l-4 border-[#F47C20] shadow-2xl"
          >
            <p className="text-lg sm:text-2xl font-serif italic text-amber-200 font-medium tracking-wide">
              "{RESTAURANT_INFO.slogan}"
            </p>
          </motion.div>

          {/* Key Address / Timings Quick Pills */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs sm:text-sm text-gray-200 pt-1"
          >
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/20 shadow-sm">
              <MapPin className="w-4 h-4 text-[#F47C20]" />
              Tiranga Chowk, Nagpur
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/20 shadow-sm">
              <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
              4.9★ Rated (1,200+ Reviews)
            </span>
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/20 shadow-sm">
              <Clock className="w-4 h-4 text-emerald-400" />
              11:00 AM – 11:00 PM
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-3"
          >
            <button
              onClick={() => handleScrollTo('#menu')}
              className="bg-[#F47C20] hover:bg-[#D8630C] text-white font-extrabold text-base px-6 py-3.5 rounded-xl shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2.5 group cursor-pointer relative overflow-hidden"
            >
              <Utensils className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Explore Menu</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('#online-order')}
              className="bg-[#0B5E3B] hover:bg-[#07432A] text-white font-extrabold text-base px-6 py-3.5 rounded-xl shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2.5 group cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Order Online</span>
            </button>

            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="bg-white/15 hover:bg-white/25 text-white border border-white/35 font-bold text-base px-6 py-3.5 rounded-xl backdrop-blur-md hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <Phone className="w-5 h-5 text-[#F47C20]" />
              <span>Call Now</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Floating Spotlight Card with Image Thumbnails & Motion Animation */}
        <motion.div
          initial={{ opacity: 0, x: 30, y: 10 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{ 
            opacity: { duration: 0.8 },
            x: { duration: 0.8 },
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-full md:w-80 p-6 rounded-3xl bg-black/70 backdrop-blur-xl border border-white/25 shadow-[0_10px_40px_rgba(0,0,0,0.6)] text-white space-y-4 relative"
        >
          {/* Animated Glow Border Line */}
          <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#F47C20] to-transparent animate-pulse" />

          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#F47C20] animate-bounce" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">Popular Spotlight</span>
            </div>
            <span className="text-xs font-bold bg-[#F47C20] text-white px-2.5 py-0.5 rounded-full shadow-md animate-pulse">
              {currentDish.badge}
            </span>
          </div>

          {/* Active Dish Preview Box */}
          <div className="space-y-3">
            <div className="relative h-36 rounded-2xl overflow-hidden border border-white/20 shadow-inner group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentDish.image}
                  src={currentDish.image}
                  alt={currentDish.title}
                  initial={{ opacity: 0, scale: 1.15 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover filter brightness-100 group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
                <span className="text-xs font-extrabold bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-sm text-amber-300 border border-amber-300/30">
                  {currentDish.price}
                </span>
                <span className="text-[10px] bg-[#0B5E3B]/90 text-white px-2 py-0.5 rounded font-bold">
                  100% Veg
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="font-extrabold text-lg text-white font-heading leading-snug">
                {currentDish.title}
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentDish.description}
              </p>
            </div>
          </div>

          {/* Spotlight Dish Selector Tabs with Micro-Thumbnails */}
          <div className="pt-3 border-t border-white/15 space-y-2">
            <p className="text-[11px] font-bold text-gray-300 uppercase tracking-wider flex items-center justify-between">
              <span>Switch Photo Showcase:</span>
              <span className="text-[#F47C20] text-[10px]">Click to change</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              {HERO_SPOTLIGHTS.map((dish, idx) => (
                <button
                  key={dish.id}
                  onClick={() => setActiveSpotlight(idx)}
                  className={`p-1.5 rounded-xl transition-all text-center cursor-pointer border flex flex-col items-center gap-1 group ${
                    activeSpotlight === idx
                      ? 'bg-[#0B5E3B] text-white border-emerald-400 shadow-lg ring-2 ring-emerald-400/50 scale-105'
                      : 'bg-white/10 text-gray-300 border-white/15 hover:bg-white/20'
                  }`}
                >
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-10 object-cover rounded-lg group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[10px] font-extrabold truncate w-full">
                    {dish.id === 'pav-bhaji' ? 'Pav Bhaji' : dish.id === 'chinese-noodles' ? 'Noodles' : 'Fried Rice'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => handleScrollTo('#menu')}
            className="w-full py-2.5 rounded-xl bg-[#F47C20] hover:bg-[#D8630C] text-white font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg mt-2 flex items-center justify-center gap-1.5 cursor-pointer hover:shadow-orange-500/30"
          >
            <Utensils className="w-4 h-4" />
            <span>Order Dish Now</span>
          </button>
        </motion.div>

      </div>

      {/* Down Arrow Indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-white/80"
      >
        <button
          onClick={() => handleScrollTo('#about')}
          className="p-2.5 rounded-full bg-black/50 hover:bg-black/70 border border-white/30 backdrop-blur-md transition-colors cursor-pointer shadow-lg hover:border-[#F47C20]"
          aria-label="Scroll down to About section"
        >
          <ChevronDown className="w-5 h-5 text-amber-300" />
        </button>
      </motion.div>
    </section>
  );
};

