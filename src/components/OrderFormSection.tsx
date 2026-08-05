import React, { useState, useEffect } from 'react';
import { ShoppingCart, ShieldCheck, MapPin, Phone, User, CheckCircle2, Truck, Sparkles, Tag, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ProductConfig, ColorOption, SizeOption, SpecialOffer, CustomerOrder } from '../types';
import { api } from '../api';

interface OrderFormSectionProps {
  config: ProductConfig;
  selectedColor: ColorOption;
  selectedSize: SizeOption;
  selectedOffer: SpecialOffer;
  onSelectColor: (color: ColorOption) => void;
  onSelectSize: (size: SizeOption) => void;
  onSelectOffer: (offer: SpecialOffer) => void;
  onOrderSuccess: (order: CustomerOrder) => void;
  pageSlug: string;
}

export const OrderFormSection: React.FC<OrderFormSectionProps> = ({
  config,
  selectedColor,
  selectedSize,
  selectedOffer,
  onSelectColor,
  onSelectSize,
  onSelectOffer,
  onOrderSuccess,
  pageSlug,
}) => {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [address, setAddress] = useState('');
  const [cityArea, setCityArea] = useState<'inside_dhaka' | 'outside_dhaka'>('inside_dhaka');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [upsellChecked, setUpsellChecked] = useState(false);

  // Delivery charges: 0 for promotional free delivery, or from config
  const deliveryFee =
    cityArea === 'inside_dhaka' ? config.deliveryChargeInside : config.deliveryChargeOutside;

  const productPrice = selectedOffer ? selectedOffer.price : config.discountPrice;
  const upsellFee = upsellChecked && config.upsellOffer?.enabled ? config.upsellOffer.price : 0;
  const totalAmount = productPrice + deliveryFee + upsellFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Form validations
    if (!fullName.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }

    const cleanMobile = mobileNumber.trim();
    if (!cleanMobile || cleanMobile.length < 11 || !/^01[3-9]\d{8}$/.test(cleanMobile)) {
      setErrorMessage('অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)।');
      return;
    }

    if (!address.trim() || address.trim().length < 8) {
      setErrorMessage('অনুগ্রহ করে সম্পূর্ণ ঠিকানা লিখুন (যেমন: বাসা/রোড নম্বর, থানা, জেলা)।');
      return;
    }

    if (!selectedColor) {
      setErrorMessage('অনুগ্রহ করে পছন্দসই কালার সিলেক্ট করুন।');
      return;
    }

    if (!selectedSize) {
      setErrorMessage('অনুগ্রহ করে সঠিক সাইজ সিলেক্ট করুন।');
      return;
    }

    setIsSubmitting(true);

    try {
      const { order } = await api.placeOrder(pageSlug, {
        fullName: fullName.trim(), mobileNumber: cleanMobile, address: address.trim(), cityArea,
        colorId: selectedColor.id, sizeId: selectedSize.id, offerId: selectedOffer.id,
        upsellAdded: upsellChecked,
        upsellPrice: upsellFee,
      });
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
      });
      onOrderSuccess(order);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'অর্ডার সম্পন্ন হয়নি, আবার চেষ্টা করুন।');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="order-form-section" className="py-8 sm:py-12 bg-gray-50 border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        
        {/* Section Title */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-white px-3.5 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <ShoppingCart className="w-3.5 h-3.5 text-[#800000]" />
            সহজ ১-পেজ অর্ডার ফর্ম
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            অর্ডার কনফার্ম করতে তথ্য প্রদান করুন
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            অগ্রিম ১ টাকাও দেওয়া লাগবে না! ক্যাশ অন ডেলিভারিতে পণ্য বুঝে পেয়ে টাকা পরিশোধ করুন।
          </p>
        </div>

        {/* Order Card Container */}
        <div className="bg-white rounded-xs border border-gray-200 shadow-md overflow-hidden">
          
          {/* Header Banner */}
          <div className="bg-[#800000] text-white p-4 sm:p-5 text-center space-y-1 border-b border-rose-950">
            <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-amber-300 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{config.title}</span>
            </h3>
            <p className="text-xs text-white/80 font-medium">
              অর্ডার করতে আপনার নাম, মোবাইল নম্বর ও ঠিকানা দিয়ে নিচের লাল বোতামে ক্লিক করুন।
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-6">
            
            {/* Error Notification */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-500 text-red-900 p-3.5 rounded-xs text-xs sm:text-sm font-bold flex items-center gap-2 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Step 1: Offer Selection */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider">
                ১. প্যাকেজ পছন্দ করুন (SELECT PACKAGE):
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {config.specialOffers.map((off) => {
                  const isSel = selectedOffer?.id === off.id;
                  return (
                    <button
                      type="button"
                      key={off.id}
                      onClick={() => onSelectOffer(off)}
                      className={`p-3.5 rounded-xs border text-left transition flex items-center justify-between gap-2 ${
                        isSel
                          ? 'border-2 border-[#800000] bg-rose-50/50 shadow-2xs'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold text-[#111111] uppercase block">{off.title}</span>
                        <span className="text-[10px] text-[#800000] font-bold uppercase block">{off.savingsText}</span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-base font-black text-[#800000] block">৳{off.price}</span>
                        <span className="text-[10px] text-gray-400 line-through">৳{off.originalPrice}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Color and Size Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              
              {/* Color selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider">
                  ২. পছন্দসই কালার (SELECT COLOR):
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {config.colors.map((color) => {
                    const isSelected = selectedColor?.id === color.id;
                    return (
                      <button
                        type="button"
                        key={color.id}
                        onClick={() => onSelectColor(color)}
                        className={`p-2.5 rounded-xs border flex items-center gap-2 transition ${
                          isSelected
                            ? 'border-2 border-[#800000] bg-[#800000] text-white font-bold'
                            : 'border-gray-200 hover:border-gray-300 bg-gray-50 text-stone-800'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/50 flex-shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-xs uppercase truncate">{color.bnName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider">
                  ৩. সাইজ (SELECT SIZE):
                </label>

                <div className="grid grid-cols-4 gap-2">
                  {config.sizes.map((sz) => {
                    const isSelected = selectedSize?.id === sz.id;
                    return (
                      <button
                        type="button"
                        key={sz.id}
                        onClick={() => onSelectSize(sz)}
                        className={`py-2 px-1 rounded-xs border text-center transition ${
                          isSelected
                            ? 'border-2 border-[#800000] bg-[#800000] text-white font-bold'
                            : 'border-gray-200 hover:border-gray-300 bg-gray-50 text-stone-800 font-bold'
                        }`}
                      >
                        <div className="text-xs uppercase">{sz.name}</div>
                        <div className="text-[9px] opacity-80">{sz.chest}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Step 3: Delivery Area */}
            <div className="space-y-2 pt-1">
              <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider">
                ৪. ডেলিভারি এলাকা সিলেক্ট করুন (DELIVERY LOCATION):
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCityArea('inside_dhaka')}
                  className={`p-3 rounded-xs border text-left transition flex items-center justify-between ${
                    cityArea === 'inside_dhaka'
                      ? 'border-2 border-[#800000] bg-rose-50/50 font-bold text-[#111111]'
                      : 'border-gray-200 hover:border-gray-300 bg-white text-stone-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#800000]" />
                    <span className="text-xs uppercase">ঢাকার ভেতরে (INSIDE DHAKA)</span>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-xs uppercase">FREE</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCityArea('outside_dhaka')}
                  className={`p-3 rounded-xs border text-left transition flex items-center justify-between ${
                    cityArea === 'outside_dhaka'
                      ? 'border-2 border-[#800000] bg-rose-50/50 font-bold text-[#111111]'
                      : 'border-gray-200 hover:border-gray-300 bg-white text-stone-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#800000]" />
                    <span className="text-xs uppercase">ঢাকার বাইরে (OUTSIDE DHAKA)</span>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-xs uppercase">FREE</span>
                </button>
              </div>
            </div>

            {/* Step 4: Customer Details Inputs */}
            <div className="space-y-3 pt-1">
              <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider">
                ৫. ক্রেতার ডেলিভারি তথ্য (DELIVERY DETAILS):
              </label>

              <div className="space-y-3">
                
                {/* Full Name Input */}
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    আপনার নাম (Full Name) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="আপনার সম্পূর্ণ নাম লিখুন"
                      className="w-full pl-10 pr-4 py-3 rounded-xs border border-gray-300 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] outline-none text-xs sm:text-sm text-[#111111] bg-gray-50/50"
                      required
                    />
                  </div>
                </div>

                {/* Mobile Number Input */}
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    মোবাইল নম্বর (Mobile Number) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="১১ ডিজিটের মোবাইল নম্বর (যেমন: 01712345678)"
                      maxLength={11}
                      className="w-full pl-10 pr-4 py-3 rounded-xs border border-gray-300 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] outline-none text-xs sm:text-sm text-[#111111] bg-gray-50/50"
                      required
                    />
                  </div>
                </div>

                {/* Full Address Input */}
                <div>
                  <label className="block text-xs font-bold text-[#111111] mb-1">
                    সম্পূর্ণ ঠিকানা (Full Delivery Address) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    <textarea
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="বাসা/রোড নম্বর, এলাকা, থানা ও জেলা উল্লেখ করুন"
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 rounded-xs border border-gray-300 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] outline-none text-xs sm:text-sm text-[#111111] bg-gray-50/50"
                      required
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Optional Upsell / Add-on Product Option */}
            {config.upsellOffer?.enabled && (
              <div
                onClick={() => setUpsellChecked(!upsellChecked)}
                className={`p-4 rounded-xs border-2 cursor-pointer transition flex items-start gap-3 ${
                  upsellChecked
                    ? 'border-[#800000] bg-rose-50/70 shadow-2xs'
                    : 'border-dashed border-amber-500 bg-amber-50/40 hover:bg-amber-50/70'
                }`}
              >
                <input
                  type="checkbox"
                  checked={upsellChecked}
                  onChange={(e) => setUpsellChecked(e.target.checked)}
                  className="w-5 h-5 text-[#800000] rounded border-gray-300 focus:ring-[#800000] mt-0.5 cursor-pointer"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[#800000] flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-[#800000]" />
                      {config.upsellOffer.title || '🎁 স্পেশাল অফার: ম্যাচিং প্রিমিয়াম ইনার/হিজাব সাথে নিতে চান?'}
                    </span>
                    <span className="text-sm font-black text-[#800000] whitespace-nowrap">+ ৳{config.upsellOffer.price}</span>
                  </div>
                  {config.upsellOffer.description && (
                    <p className="text-[11px] text-gray-600 mt-1 font-medium">{config.upsellOffer.description}</p>
                  )}
                </div>
              </div>
            )}

            {/* Order Summary Calculation Box */}
            <div className="bg-gray-50 p-4 rounded-xs border border-gray-200 space-y-2 text-xs font-semibold text-[#111111]">
              <div className="flex justify-between">
                <span>পণ্য মূল্য ({selectedOffer ? selectedOffer.title : '১ পিস'}):</span>
                <span>৳{productPrice}</span>
              </div>
              {upsellChecked && config.upsellOffer?.enabled && (
                <div className="flex justify-between text-rose-700 bg-rose-50/80 px-2 py-1 rounded">
                  <span>+ ম্যাচিং ইনার/হিজাব অ্যাড-অন:</span>
                  <span>৳{upsellFee}</span>
                </div>
              )}
              <div className="flex justify-between text-emerald-800">
                <span>ডেলিভারি চার্জ (হোম ডেলিভারি):</span>
                <span>{deliveryFee === 0 ? 'ফ্রি (৳০)' : `৳${deliveryFee}`}</span>
              </div>
              <div className="border-t border-gray-300 pt-2 flex justify-between text-base font-black text-[#800000]">
                <span className="uppercase">সর্বমোট মূল্য:</span>
                <span className="text-[#800000] font-black text-xl">৳{totalAmount}</span>
              </div>
              <p className="text-[10px] text-gray-500 pt-1 text-center font-normal">
                * ডেলিভারি ম্যানের সামনে পণ্য দেখে তারপর টাকা পরিশোধ করুন।
              </p>
            </div>

            {/* Submit Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-[#800000] hover:bg-[#600000] text-white font-bold text-base sm:text-lg uppercase tracking-widest rounded-xs shadow-md transition border border-rose-950 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>অর্ডার প্রসেসিং হচ্ছে...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5 text-amber-300" />
                  <span>অর্ডার কনফার্ম করুন (৳{totalAmount})</span>
                </>
              )}
            </button>

            {/* Trust Footer */}
            <div className="flex items-center justify-center gap-4 text-xs text-gray-500 font-medium pt-1">
              <span className="flex items-center gap-1 uppercase text-[10px] font-bold">
                <ShieldCheck className="w-4 h-4 text-[#800000]" />
                ১০০% নিরাপদ ডেলিভারি
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 uppercase text-[10px] font-bold">
                <Truck className="w-4 h-4 text-[#800000]" />
                ক্যাশ অন ডেলিভারি
              </span>
            </div>

          </form>

        </div>

      </div>
    </section>
  );
};
