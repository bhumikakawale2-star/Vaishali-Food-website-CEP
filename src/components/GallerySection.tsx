import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/restaurantData';
import { Image as ImageIcon, X, ZoomIn, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Pav Bhaji', 'Butter Pav Bhaji', 'Chinese Noodles', 'Veg Fried Rice', 'Cold Coffee', 'Restaurant Interior'];

  const filteredImages = GALLERY_IMAGES.filter((img) => {
    if (selectedCategory === 'All') return true;
    return img.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <section id="gallery" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#F47C20] font-bold uppercase text-xs tracking-widest block mb-2">
            Visual Culinary Experience
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Food & Restaurant <span className="text-[#0B5E3B]">Gallery</span>
          </h2>
          <div className="w-16 h-1 bg-[#0B5E3B] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            A glimpse into our appetizing dishes, buttery Pav Bhaji, fresh Chinese preparations, and hygienic dining space.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar justify-start md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0B5E3B] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-[#F47C20]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((imgItem, index) => (
            <div
              key={imgItem.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group relative rounded-3xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer h-72 border border-gray-100"
            >
              <img
                src={imgItem.src}
                alt={imgItem.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform group-hover:-translate-y-1 transition-transform">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#F47C20] text-white px-2.5 py-0.5 rounded-full inline-block mb-2 shadow-sm">
                  {imgItem.category}
                </span>
                <h3 className="text-xl font-extrabold font-heading text-white">
                  {imgItem.title}
                </h3>
                <p className="text-xs text-gray-200 mt-1 line-clamp-1">
                  {imgItem.subtitle}
                </p>
              </div>

              {/* Zoom Icon Button */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full text-center">
            <img
              src={filteredImages[activeLightboxIndex].src}
              alt={filteredImages[activeLightboxIndex].title}
              className="max-h-[75vh] w-auto mx-auto rounded-2xl shadow-2xl object-contain border-2 border-white/20"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 text-white">
              <h3 className="text-2xl font-bold font-heading">
                {filteredImages[activeLightboxIndex].title}
              </h3>
              <p className="text-sm text-gray-300 mt-1">
                {filteredImages[activeLightboxIndex].subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
