import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, UserCheck } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/restaurantData';

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length);
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-[#FFFDF7] via-emerald-50/20 to-[#FFFDF7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0B5E3B] font-bold uppercase text-xs tracking-widest block mb-2">
            Loved By Nagpur Foodies
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Customer <span className="text-[#F47C20]">Reviews</span>
          </h2>
          <div className="w-16 h-1 bg-[#F47C20] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            See what our guests say about our authentic Pav Bhaji, delicious Chinese noodles, and quick service!
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Main Review Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-orange-100/80 relative">
            <Quote className="w-16 h-16 text-orange-200/60 absolute top-6 right-6 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(CUSTOMER_REVIEWS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 text-xs font-bold text-gray-500 bg-amber-50 px-2 py-0.5 rounded-md">
                  5.0 Rating
                </span>
              </div>

              {/* Review Comment */}
              <p className="text-lg sm:text-2xl text-gray-800 italic font-serif leading-relaxed">
                "{CUSTOMER_REVIEWS[currentIndex].comment}"
              </p>

              {/* Customer Info */}
              <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F47C20] to-[#0B5E3B] flex items-center justify-center text-white font-bold text-lg shadow-md">
                    {CUSTOMER_REVIEWS[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-base font-heading flex items-center gap-1.5">
                      <span>{CUSTOMER_REVIEWS[currentIndex].name}</span>
                      <UserCheck className="w-4 h-4 text-[#0B5E3B]" />
                    </h4>
                    <p className="text-xs text-gray-500">
                      {CUSTOMER_REVIEWS[currentIndex].location} • {CUSTOMER_REVIEWS[currentIndex].date}
                    </p>
                  </div>
                </div>

                <span className="self-start sm:self-auto text-xs font-bold bg-orange-50 text-[#F47C20] px-3 py-1 rounded-full border border-orange-200">
                  Dish: {CUSTOMER_REVIEWS[currentIndex].dishTried}
                </span>
              </div>

            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {CUSTOMER_REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-[#F47C20]' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-[#F47C20] hover:text-white hover:border-[#F47C20] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-[#F47C20] hover:text-white hover:border-[#F47C20] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
