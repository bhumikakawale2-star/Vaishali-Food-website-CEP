import React, { useState } from 'react';
import { Search, Flame, Sparkles, Plus, Minus, ShoppingBag, Check, Info } from 'lucide-react';
import { MENU_CATEGORIES, RESTAURANT_INFO, MenuItem } from '../data/restaurantData';
import { CartItem } from '../types';

interface MenuSectionProps {
  cartItems: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bestsellerOnly, setBestsellerOnly] = useState<boolean>(false);

  // Flatten all menu items
  const allMenuItems = MENU_CATEGORIES.flatMap((cat) => cat.items);

  // Filter logic
  const filteredItems = allMenuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' ||
      item.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesBestseller = !bestsellerOnly || Boolean(item.bestseller);

    return matchesCategory && matchesSearch && matchesBestseller;
  });

  const getItemQuantityInCart = (itemId: string) => {
    const found = cartItems.find((ci) => ci.item.id === itemId);
    return found ? found.quantity : 0;
  };

  return (
    <section id="menu" className="py-20 bg-[#FFFDF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-[#F47C20] px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Pure Veg Menu</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Our Delicious <span className="text-[#F47C20]">Food Menu</span>
          </h2>
          <div className="w-20 h-1 bg-[#F47C20] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            Savor authentic Pav Bhaji, buttery treats, sizzled noodles, fried rice, and cold coffee prepared fresh to order.
          </p>
        </div>

        {/* Search Bar & Bestseller Toggle */}
        <div className="max-w-3xl mx-auto mb-10 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes (e.g. Pav Bhaji, Noodles, Cold Coffee)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F47C20] focus:border-transparent text-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          <button
            onClick={() => setBestsellerOnly(!bestsellerOnly)}
            className={`whitespace-nowrap px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto ${
              bestsellerOnly
                ? 'bg-[#0B5E3B] text-white border-[#0B5E3B] shadow-md'
                : 'bg-white text-gray-700 border-gray-200 hover:bg-emerald-50 hover:text-[#0B5E3B]'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${bestsellerOnly ? 'text-[#D4AF37]' : 'text-gray-400'}`} />
            <span>Bestsellers Only</span>
          </button>
        </div>

        {/* Category Pills Navigation */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar justify-start md:justify-center">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#F47C20] text-white shadow-lg shadow-orange-500/20 scale-105'
                : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-[#F47C20] border border-gray-200'
            }`}
          >
            ALL ITEMS ({allMenuItems.length})
          </button>

          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory.toLowerCase() === cat.name.toLowerCase()
                  ? 'bg-[#F47C20] text-white shadow-lg shadow-orange-500/20 scale-105'
                  : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-[#F47C20] border border-gray-200'
              }`}
            >
              {cat.name} ({cat.items.length})
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-300 max-w-md mx-auto">
            <Info className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">No dishes match your search</h3>
            <p className="text-xs text-gray-500 mt-1">Try clearing your filters or search term.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setBestsellerOnly(false);
              }}
              className="mt-4 px-4 py-2 bg-[#F47C20] text-white rounded-xl text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const qty = getItemQuantityInCart(item.id);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-orange-100/80 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative group hover:border-[#F47C20]/40"
                >
                  <div>
                    {/* Header Badges */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        {/* Veg Green Icon */}
                        <span className="w-4 h-4 rounded-sm border border-emerald-600 flex items-center justify-center p-0.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-600" />
                        </span>

                        {item.bestseller && (
                          <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 border border-amber-200">
                            <Sparkles className="w-3 h-3 text-amber-600" />
                            Bestseller
                          </span>
                        )}

                        {item.isSpicy && (
                          <span className="bg-red-50 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 border border-red-200">
                            <Flame className="w-3 h-3 text-red-500" />
                            Spicy
                          </span>
                        )}
                      </div>

                      {/* Category Label */}
                      <span className="text-[10px] font-bold text-[#0B5E3B] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                    </div>

                    {/* Dish Name */}
                    <h3 className="text-lg font-extrabold text-gray-900 font-heading mb-1 group-hover:text-[#F47C20] transition-colors">
                      {item.name}
                    </h3>

                    {/* Description */}
                    {item.description && (
                      <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Price & Add to Cart Controls */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xs text-gray-400 block font-medium">Price</span>
                      <span className="text-xl font-extrabold text-[#0B5E3B] font-heading">
                        ₹{item.price}
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="bg-[#F47C20] hover:bg-[#D8630C] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                        <span>ADD</span>
                      </button>
                    ) : (
                      <div className="flex items-center bg-orange-50 border border-[#F47C20] rounded-xl overflow-hidden shadow-sm">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2.5 py-1.5 text-[#F47C20] hover:bg-orange-100 font-bold text-sm transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-extrabold text-gray-900">
                          {qty}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2.5 py-1.5 text-[#F47C20] hover:bg-orange-100 font-bold text-sm transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mandatory Footer Note */}
        <div className="mt-12 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center text-amber-900 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm max-w-xl mx-auto">
          <Info className="w-4 h-4 text-[#F47C20] shrink-0" />
          <span>Parcel Charges Extra ₹10 per order</span>
        </div>

      </div>
    </section>
  );
};
