import React from 'react';
import { motion } from 'motion/react';
import { Leaf, ShieldCheck, Zap, HeartHandshake, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const About: React.FC = () => {
  const highlightPoints = [
    { title: "Fresh Ingredients", desc: "Sourced daily from local markets to ensure top nutrition and taste.", icon: Leaf },
    { title: "Hygienic Kitchen", desc: "100% sanitized stainless steel kitchen operating with strict protocols.", icon: ShieldCheck },
    { title: "Quick Service", desc: "Rapid turnarounds so you enjoy piping hot meals without delay.", icon: Zap },
    { title: "Family Friendly", desc: "Comfortable, welcoming dining atmosphere for all age groups.", icon: HeartHandshake },
    { title: "Authentic Taste", desc: "Traditional Mumbai & Indo-Chinese street style recipes crafted with love.", icon: Sparkles },
    { title: "Premium Quality Food", desc: "Cooked in genuine Amul butter, rich spices, and zero compromise.", icon: Award },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-[#FFFDF7] via-orange-50/30 to-[#FFFDF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-[#0B5E3B] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome To Vaishali Foods</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Nagpur's Culinary Destination For <span className="text-[#F47C20]">Fresh & Delicious Food</span>
          </h2>
          <div className="w-20 h-1 bg-[#F47C20] mx-auto my-4 rounded-full" />
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
            At <strong className="text-gray-900 font-semibold">{RESTAURANT_INFO.name}</strong>, we bring you the ultimate street-food experience with our legendary Special Butter Pav Bhaji, sizzling Chinese noodles, fragrant pulao, and signature cold coffee. Located opposite Adishakti Hospital at Tiranga Chowk, Nagpur, we take pride in serving authentic, mouth-watering street food crafted with pure quality and hygienic preparation.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Animated Image Composite */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
              <img
                src="/src/assets/images/pav_bhaji_banner_1785842860282.jpg"
                alt="Special Amul Butter Pav Bhaji at Vaishali Foods"
                className="w-full h-[420px] object-cover filter brightness-100 contrast-[1.03] group-hover:scale-110 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-300 border border-white/20">
                ⭐ Signature Butter Pav Bhaji
              </div>
            </div>

            {/* Overlapping Floating Badge */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-4 sm:right-6 z-20 bg-[#0B5E3B] text-white p-5 rounded-2xl shadow-2xl border-2 border-[#D4AF37] max-w-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F47C20] flex items-center justify-center font-bold text-lg text-white shadow-md">
                  ✓
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-amber-200">100% Quality Guaranteed</h4>
                  <p className="text-xs text-emerald-100">Freshly prepared on order</p>
                </div>
              </div>
            </motion.div>

            {/* Background Decorative Element */}
            <div className="absolute -top-6 -left-6 w-full h-full rounded-3xl bg-orange-200/50 -z-10 transform -rotate-2" />
          </motion.div>

          {/* Right Highlights Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlightPoints.map((point, index) => {
                const IconComponent = point.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-5 rounded-2xl bg-white border border-orange-100 shadow-sm hover:shadow-md hover:border-orange-300 transition-all group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-orange-100/80 text-[#F47C20] flex items-center justify-center mb-3 group-hover:bg-[#F47C20] group-hover:text-white transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-1.5 font-heading">
                      <CheckCircle2 className="w-4 h-4 text-[#0B5E3B]" />
                      <span>{point.title}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {point.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

