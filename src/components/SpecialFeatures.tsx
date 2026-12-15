import React from 'react';
import { Leaf, Zap, Tag, ShieldCheck, Flame, Award } from 'lucide-react';
import { SPECIAL_FEATURES } from '../data/restaurantData';

export const SpecialFeatures: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf': return <Leaf className="w-8 h-8 text-[#0B5E3B]" />;
      case 'Zap': return <Zap className="w-8 h-8 text-[#F47C20]" />;
      case 'Tag': return <Tag className="w-8 h-8 text-[#D4AF37]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-8 h-8 text-[#0B5E3B]" />;
      case 'Flame': return <Flame className="w-8 h-8 text-[#F47C20]" />;
      case 'Award': return <Award className="w-8 h-8 text-[#D4AF37]" />;
      default: return <Award className="w-8 h-8 text-[#F47C20]" />;
    }
  };

  return (
    <section id="features" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F47C20] font-bold uppercase text-xs tracking-widest block mb-2">
            Why Food Lovers Choose Us
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Our <span className="text-[#0B5E3B]">Special Features</span>
          </h2>
          <div className="w-16 h-1 bg-[#0B5E3B] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            We combine high quality ingredients, speedy cooking, and unbeatable taste to make every meal memorable.
          </p>
        </div>

        {/* 6 Feature Display Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIAL_FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-[#FFFDF7] border border-orange-100 shadow-sm hover:shadow-xl hover:border-[#F47C20]/40 transition-all duration-300 transform hover:-translate-y-1 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-100/50 to-transparent rounded-bl-full -z-0" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-gray-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(feature.icon)}
                </div>

                <h3 className="text-xl font-extrabold text-gray-900 font-heading mb-2 group-hover:text-[#F47C20] transition-colors">
                  {feature.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed font-normal">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
