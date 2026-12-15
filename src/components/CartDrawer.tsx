import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO, MenuItem } from '../data/restaurantData';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'takeaway' | 'delivery' | 'dinein'>('takeaway');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const parcelCharge = orderType !== 'dinein' && cartItems.length > 0 ? RESTAURANT_INFO.parcelCharge : 0;
  const grandTotal = subtotal + parcelCharge;

  const handlePlaceWhatsAppOrder = () => {
    if (cartItems.length === 0) return;

    const itemDetails = cartItems
      .map((ci) => `• ${ci.item.name} x ${ci.quantity} = ₹${ci.item.price * ci.quantity}`)
      .join('\n');

    const text = `*NEW ORDER - VAISHALI FOODS*\n\n` +
      `*Order Type:* ${orderType.toUpperCase()}\n` +
      `*Customer:* ${name || 'Valued Guest'}\n` +
      `*Phone:* ${phone || 'Not provided'}\n` +
      (orderType === 'delivery' ? `*Address:* ${address}\n` : '') +
      `\n*ITEMS:*\n${itemDetails}\n\n` +
      `*Subtotal:* ₹${subtotal}\n` +
      (parcelCharge > 0 ? `*Parcel Charge:* ₹${parcelCharge}\n` : '') +
      `*Grand Total:* ₹${grandTotal}\n\n` +
      `Please confirm my order. Thank you!`;

    window.open(`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-[#0B5E3B] to-[#07432A] text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h3 className="font-extrabold text-lg font-heading">Your Food Order</h3>
              <p className="text-xs text-emerald-200">{cartItems.reduce((a, b) => a + b.quantity, 0)} Items Selected</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-emerald-800 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-orange-50 text-[#F47C20] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-extrabold text-gray-800 text-lg">Your cart is empty</h4>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Add delicious Special Butter Pav Bhaji, Chinese Noodles or Cold Coffee from the menu!
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2.5 bg-[#F47C20] text-white rounded-xl text-xs font-bold hover:bg-[#D8630C] transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs text-gray-500 font-bold border-b pb-2">
                  <span>Selected Dishes</span>
                  <button onClick={onClearCart} className="text-red-500 hover:underline">Clear All</button>
                </div>

                {cartItems.map((ci) => (
                  <div key={ci.item.id} className="p-3 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <h5 className="font-bold text-gray-900 text-sm">{ci.item.name}</h5>
                      <span className="text-xs text-[#0B5E3B] font-extrabold">₹{ci.item.price} each</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden shadow-xs">
                        <button
                          onClick={() => onUpdateQuantity(ci.item.id, -1)}
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100 font-bold text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-gray-900">{ci.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(ci.item.id, 1)}
                          className="px-2 py-1 text-gray-600 hover:bg-gray-100 font-bold text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs font-extrabold text-gray-900 min-w-[45px] text-right">
                        ₹{ci.item.price * ci.quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Type Toggle */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-gray-700 block">Select Order Type:</label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setOrderType('takeaway')}
                    className={`py-2 px-2 rounded-xl font-bold border text-center ${
                      orderType === 'takeaway'
                        ? 'bg-[#F47C20] text-white border-[#F47C20]'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    Takeaway (+₹10)
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 px-2 rounded-xl font-bold border text-center ${
                      orderType === 'delivery'
                        ? 'bg-[#F47C20] text-white border-[#F47C20]'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    Delivery (+₹10)
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('dinein')}
                    className={`py-2 px-2 rounded-xl font-bold border text-center ${
                      orderType === 'dinein'
                        ? 'bg-[#F47C20] text-white border-[#F47C20]'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    }`}
                  >
                    Dine-In
                  </button>
                </div>
              </div>

              {/* Customer Info Input */}
              <div className="space-y-2.5 pt-2">
                <input
                  type="text"
                  placeholder="Your Name (Optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#F47C20]"
                />
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#F47C20]"
                />
                {orderType === 'delivery' && (
                  <textarea
                    placeholder="Delivery Address *"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={2}
                    className="w-full text-xs p-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#F47C20]"
                  />
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-gray-200 bg-gray-50 space-y-3">
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-bold text-gray-900">₹{subtotal}</span>
              </div>
              {parcelCharge > 0 && (
                <div className="flex justify-between text-amber-800 font-semibold">
                  <span>Parcel Charges:</span>
                  <span>₹{parcelCharge}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-gray-900 pt-2 border-t border-gray-200 font-heading">
                <span>Total Amount:</span>
                <span className="text-[#0B5E3B] text-xl">₹{grandTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <button
                onClick={handlePlaceWhatsAppOrder}
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs sm:text-sm py-3 rounded-xl shadow transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </button>

              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="w-full bg-[#F47C20] hover:bg-[#D8630C] text-white font-extrabold text-xs sm:text-sm py-2.5 rounded-xl shadow transition-all flex items-center justify-center gap-2 text-center"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 7066622112</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
