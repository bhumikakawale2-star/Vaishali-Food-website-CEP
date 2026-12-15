import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/restaurantData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#F47C20] font-bold uppercase text-xs tracking-widest block mb-2">
            Got Questions? We Have Answers!
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Frequently Asked <span className="text-[#0B5E3B]">Questions</span>
          </h2>
          <div className="w-16 h-1 bg-[#0B5E3B] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            Everything you need to know about dining, ordering, delivery, and timings at Vaishali Foods Nagpur.
          </p>
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#FFFDF7] border-[#F47C20] shadow-md'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isOpen ? 'bg-[#F47C20] text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="font-extrabold text-gray-900 text-base sm:text-lg font-heading">
                      {faq.question}
                    </span>
                  </div>

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-orange-100 text-[#F47C20]' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm text-gray-600 leading-relaxed border-t border-orange-100/60 mt-1">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
