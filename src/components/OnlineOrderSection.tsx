import React, { useState } from 'react';
import { ShoppingBag, Phone, Send, ArrowRight, ExternalLink, CheckCircle, Utensils, MessageCircle, AlertCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { CartItem } from '../types';

interface OnlineOrderSectionProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
}

export const OnlineOrderSection: React.FC<OnlineOrderSectionProps> = ({
  cartItems,
  onOpenCart,
}) => {
  const [orderType, setOrderType] = useState<'delivery' | 'takeaway' | 'dinein'>('takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const itemsSubtotal = cartItems.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const parcelCharge = orderType !== 'dinein' && cartItems.length > 0 ? RESTAURANT_INFO.parcelCharge : 0;
  const grandTotal = itemsSubtotal + parcelCharge;

  const handleSendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert('Please add at least 1 item to your order from the menu above!');
      return;
    }

    const itemSummary = cartItems
      .map((ci) => `• ${ci.item.name} x ${ci.quantity} = ₹${ci.item.price * ci.quantity}`)
      .join('\n');

    const message = `*NEW ORDER - VAISHALI FOODS*\n\n` +
      `*Order Type:* ${orderType.toUpperCase()}\n` +
      `*Customer Name:* ${customerName || 'Valued Customer'}\n` +
      `*Phone:* ${customerPhone || 'Not provided'}\n` +
      (orderType === 'delivery' ? `*Address:* ${customerAddress}\n` : '') +
      `\n*ITEMS ORDERED:*\n${itemSummary}\n\n` +
      `*Subtotal:* ₹${itemsSubtotal}\n` +
      (parcelCharge > 0 ? `*Parcel Charges:* ₹${parcelCharge}\n` : '') +
      `*Grand Total:* ₹${grandTotal}\n\n` +
      `Please confirm my order. Thank you!`;

    const encodedMsg = encodeURIComponent(message);
    window.open(`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodedMsg}`, '_blank');
  };

  return (
    <section id="online-order" className="py-20 bg-gradient-to-b from-white via-orange-50/40 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0B5E3B] font-bold uppercase text-xs tracking-widest block mb-2">
            Fast Doorstep Delivery & Pickup
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 font-heading tracking-tight">
            Order <span className="text-[#F47C20]">Online</span>
          </h2>
          <div className="w-20 h-1 bg-[#F47C20] mx-auto my-4 rounded-full" />
          <p className="text-gray-600 text-base sm:text-lg">
            Order directly through our partners Zomato and Swiggy, or place a direct order via WhatsApp!
          </p>
        </div>

        {/* 2 Food Aggregator Partner Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          
          {/* ZOMATO CARD */}
          <div className="p-8 rounded-3xl bg-white border border-red-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full -z-0" />
            
            <div className="relative z-10 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black text-xl shadow-md tracking-tighter">
                  zomato
                </div>
                <span className="text-xs font-extrabold bg-red-50 text-red-600 px-3 py-1 rounded-full border border-red-200">
                  4.8 ★ Partner
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-gray-900 font-heading mb-2">
                Order on Zomato
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Enjoy fast delivery, live tracking, and special platform discounts on Zomato for Vaishali Foods Nagpur.
              </p>
            </div>

            <a
              href={RESTAURANT_INFO.zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]"
            >
              <span>Order on Zomato</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* SWIGGY CARD */}
          <div className="p-8 rounded-3xl bg-white border border-orange-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full -z-0" />
            
            <div className="relative z-10 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FC8019] text-white flex items-center justify-center font-black text-sm shadow-md tracking-tighter uppercase">
                  Swiggy
                </div>
                <span className="text-xs font-extrabold bg-orange-50 text-orange-600 px-3 py-1 rounded-full border border-orange-200">
                  30 Min Delivery
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-gray-900 font-heading mb-2">
                Order on Swiggy
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Get piping hot Pav Bhaji, Chinese noodles & rice delivered directly to your home via Swiggy.
              </p>
            </div>

            <a
              href={RESTAURANT_INFO.swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#FC8019] hover:bg-[#e06c09] text-white font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]"
            >
              <span>Order on Swiggy</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Direct WhatsApp Quick Ordering System */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#0B5E3B] to-[#07432A] p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden border border-[#D4AF37]/30">
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-emerald-700/60 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D4AF37] uppercase tracking-wider mb-1">
                  <MessageCircle className="w-4 h-4" />
                  Instant Direct Ordering
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                  Direct WhatsApp Order Builder
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100 mt-1">
                  Select your items from the menu, customize details, and send directly to our kitchen!
                </p>
              </div>

              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="self-start md:self-auto bg-[#F47C20] hover:bg-[#D8630C] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Call +91 7066622112
              </a>
            </div>

            {/* Selected Items Summary */}
            {cartItems.length === 0 ? (
              <div className="text-center py-8 bg-emerald-900/40 rounded-2xl border border-emerald-700/50 mb-8">
                <ShoppingBag className="w-10 h-10 text-emerald-300 mx-auto mb-2 opacity-60" />
                <p className="text-sm font-semibold text-emerald-100">Your order cart is currently empty.</p>
                <p className="text-xs text-emerald-300 mt-1">Scroll up to the menu section to add your favorite Pav Bhaji, Noodles, or Beverages!</p>
                <a
                  href="#menu"
                  className="mt-4 inline-block bg-[#F47C20] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Browse Menu
                </a>
              </div>
            ) : (
              <div className="mb-8 bg-emerald-900/50 rounded-2xl p-5 border border-emerald-700/60">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-sm text-amber-200 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Selected Items ({cartItems.reduce((a, b) => a + b.quantity, 0)})
                  </h4>
                  <button
                    onClick={onOpenCart}
                    className="text-xs text-amber-300 underline font-bold hover:text-white"
                  >
                    Edit Cart
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar text-xs text-emerald-100">
                  {cartItems.map((ci) => (
                    <div key={ci.item.id} className="flex justify-between items-center py-1 border-b border-emerald-800/60">
                      <span>{ci.item.name} <strong className="text-amber-200">x{ci.quantity}</strong></span>
                      <span className="font-bold text-white">₹{ci.item.price * ci.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-emerald-700 flex justify-between items-center text-sm font-bold">
                  <span>Subtotal:</span>
                  <span className="text-white">₹{itemsSubtotal}</span>
                </div>
                {orderType !== 'dinein' && (
                  <div className="flex justify-between items-center text-xs text-emerald-200 mt-1">
                    <span>Parcel Charges:</span>
                    <span>₹{RESTAURANT_INFO.parcelCharge}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-base font-extrabold text-amber-300 mt-2 pt-2 border-t border-emerald-700">
                  <span>Grand Total:</span>
                  <span className="text-xl">₹{grandTotal}</span>
                </div>
              </div>
            )}

            {/* Quick Order Form */}
            <form onSubmit={handleSendWhatsAppOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setOrderType('takeaway')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    orderType === 'takeaway'
                      ? 'bg-[#F47C20] text-white border-[#F47C20] shadow'
                      : 'bg-emerald-900/60 text-emerald-100 border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  Takeaway / Parcel (+₹10)
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    orderType === 'delivery'
                      ? 'bg-[#F47C20] text-white border-[#F47C20] shadow'
                      : 'bg-emerald-900/60 text-emerald-100 border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  Home Delivery (+₹10)
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('dinein')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    orderType === 'dinein'
                      ? 'bg-[#F47C20] text-white border-[#F47C20] shadow'
                      : 'bg-emerald-900/60 text-emerald-100 border-emerald-700 hover:bg-emerald-800'
                  }`}
                >
                  Dine-In Table Booking
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="bg-emerald-900/80 border border-emerald-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-emerald-300 focus:outline-none focus:border-[#F47C20]"
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="bg-emerald-900/80 border border-emerald-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-emerald-300 focus:outline-none focus:border-[#F47C20]"
                />
              </div>

              {orderType === 'delivery' && (
                <textarea
                  placeholder="Delivery Address in Nagpur *"
                  required
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  className="w-full bg-emerald-900/80 border border-emerald-700 rounded-xl px-4 py-2 text-xs text-white placeholder-emerald-300 focus:outline-none focus:border-[#F47C20]"
                />
              )}

              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Order via WhatsApp (+91 7066622112)</span>
              </button>
            </form>

          </div>
        </div>

      </div>
    </section>
  );
};
