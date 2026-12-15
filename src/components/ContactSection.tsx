import React from 'react';
import { Phone, MapPin, Clock, Navigation, ExternalLink, Send } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-[#FFFDF7] via-orange-50/20 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0B5E3B] font-bold uppercase text-xs tracking-widest block mb-2">
            Visit Us or Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Contact & <span className="text-[#F47C20]">Location</span>
          </h2>
          <div className="w-16 h-1 bg-[#F47C20] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            We are conveniently located at Tiranga Chowk, Nagpur. Drop in for hot Pav Bhaji or call us for takeaway & inquiry!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Business Details Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-orange-100 shadow-xl space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="border-b border-gray-100 pb-6">
                <h3 className="text-2xl font-extrabold text-gray-900 font-heading mb-1">
                  {RESTAURANT_INFO.name}
                </h3>
                <p className="text-sm font-semibold text-[#0B5E3B]">
                  {RESTAURANT_INFO.tagline}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#F47C20] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-900 text-sm font-heading">
                    Restaurant Address
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mt-1">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#0B5E3B] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-900 text-sm font-heading">
                    Phone & WhatsApp
                  </h4>
                  <a
                    href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                    className="text-base font-extrabold text-[#F47C20] hover:underline mt-1 block"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                  <p className="text-xs text-gray-500 mt-0.5">Call for orders, takeaway, or table reservations</p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-900 text-sm font-heading">
                    Opening Hours
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    {RESTAURANT_INFO.timings}
                  </p>
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="bg-[#F47C20] hover:bg-[#D8630C] text-white font-extrabold py-3 px-4 rounded-xl shadow transition-all flex items-center justify-center gap-2 text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>

              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0B5E3B] hover:bg-[#07432A] text-white font-extrabold py-3 px-4 rounded-xl shadow transition-all flex items-center justify-center gap-2 text-sm"
              >
                <Navigation className="w-4 h-4 text-[#D4AF37]" />
                <span>Get Directions</span>
              </a>
            </div>

          </div>

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-3 border border-orange-100 shadow-xl overflow-hidden h-[450px] lg:h-auto">
            <iframe
              title="Vaishali Foods Google Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.439063715102!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a5a5a5a5%3A0x1234567890abcdef!2sTiranga%20Chowk%2C%20Nagpur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '1.25rem' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </section>
  );
};
