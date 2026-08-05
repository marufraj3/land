import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, ShoppingBag, X } from 'lucide-react';

interface FloatingWidgetsProps {
  whatsappNumber: string;
  phoneNumber: string;
  productTitle: string;
}

const SAMPLE_RECENT_ORDERS = [
  { name: 'তাসনিমা আক্তার', area: 'উত্তরা, ঢাকা', time: '১ মিনিট আগে', color: 'মেরুন রয়াল' },
  { name: 'রাবেয়া সুলতানা', area: 'সিলেট সদর', time: '৩ মিনিট আগে', color: 'এমারেল্ড গ্রীন' },
  { name: 'ফারজানা মেহজাবিন', area: 'পাহাড়তলী, চট্টগ্রাম', time: '৫ মিনিট আগে', color: 'রয়াল নেভি ব্লু' },
  { name: 'শারমিন রহমান', area: 'মিরপুর, ঢাকা', time: '৭ মিনিট আগে', color: 'রোজ গোল্ড' },
  { name: 'আফরিন জাহান', area: 'বগুড়া শহর', time: '১০ মিনিট আগে', color: 'মেরুন রয়াল' },
];

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  whatsappNumber,
  phoneNumber,
  productTitle,
}) => {
  const [currentOrderIndex, setCurrentOrderIndex] = useState(0);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show toast notification every 12 seconds
    const interval = setInterval(() => {
      setShowNotification(true);
      setCurrentOrderIndex((prev) => (prev + 1) % SAMPLE_RECENT_ORDERS.length);

      // Hide after 5 seconds
      setTimeout(() => {
        setShowNotification(false);
      }, 5000);
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const activeToast = SAMPLE_RECENT_ORDERS[currentOrderIndex];

  return (
    <>
      {/* Floating Call & WhatsApp Action Buttons (Right side) */}
      <div className="fixed bottom-20 sm:bottom-8 right-4 z-40 flex flex-col items-end gap-2.5">
        
        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `হ্যালো, আমি আপনার ${productTitle} প্রোডাক্টটি অর্ডার করতে চাই!`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 border border-white"
          title="হোয়াটসঅ্যাপে সরাসরি চ্যাট করুন"
        >
          <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold uppercase tracking-wider whitespace-nowrap pr-1">
            হোয়াটসঅ্যাপে মেসেজ দিন
          </span>
        </a>

        {/* Call Button */}
        <a
          href={`tel:${phoneNumber}`}
          className="group flex items-center gap-2 bg-[#800000] hover:bg-[#600000] text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 border border-white"
          title="সরাসরি কল দিন"
        >
          <Phone className="w-5 h-5 text-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 text-xs font-bold uppercase tracking-wider whitespace-nowrap pr-1">
            কল করুন: {phoneNumber}
          </span>
        </a>

      </div>

      {/* Recent Order Notification Toast (Bottom Left) */}
      {showNotification && activeToast && (
        <div className="fixed bottom-20 sm:bottom-6 left-4 z-40 max-w-xs bg-white rounded-xs p-3 shadow-xl border border-gray-200 animate-in slide-in-from-bottom duration-300 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xs bg-[#800000]/10 text-[#800000] flex items-center justify-center flex-shrink-0 border border-[#800000]/20">
            <ShoppingBag className="w-4 h-4 text-[#800000]" />
          </div>

          <div className="flex-1 text-xs">
            <p className="font-bold text-[#111111] uppercase leading-tight">
              {activeToast.name} <span className="font-normal text-gray-500 text-[10px]">({activeToast.area})</span>
            </p>
            <p className="text-[10px] text-[#800000] font-bold uppercase mt-0.5">
              {activeToast.time} ১টি ড্রেস অর্ডার করেছেন!
            </p>
          </div>

          <button
            onClick={() => setShowNotification(false)}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </>
  );
};
