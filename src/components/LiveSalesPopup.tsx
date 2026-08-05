import React, { useState, useEffect } from 'react';
import { ShoppingBag, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LiveSalesPopupProps {
  enabled?: boolean;
  brandName?: string;
}

interface SaleNotification {
  name: string;
  location: string;
  product: string;
  color: string;
  timeAgo: string;
}

const SAMPLE_NOTIFICATIONS: SaleNotification[] = [
  { name: 'সানজিদা ইসলাম', location: 'মিরপুর, ঢাকা', product: '৩-পিস সেট', color: 'মেরুন রয়াল', timeAgo: '২ মিনিট আগে' },
  { name: 'নুসরাত জাহান তানিয়া', location: 'চট্টগ্রাম', product: '২টি ড্রেস অফার', color: 'এমারেল্ড গ্রীন', timeAgo: '৫ মিনিট আগে' },
  { name: 'ফারজানা আক্তার রুমি', location: 'সিলেট', product: '৩-পিস সেট', color: 'রয়াল নেভি ব্লু', timeAgo: '১০ মিনিট আগে' },
  { name: 'মেহজাবিন মেহু', location: 'উত্তরা, ঢাকা', product: '১টি ড্রেস প্যাকেজ', color: 'রোজ গোল্ড চেরি', timeAgo: '১৪ মিনিট আগে' },
  { name: 'সাবরিনা সুলতানা', location: 'রাজশাহী', product: '২টি ড্রেস ধামাকা অফার', color: 'মেরুন রয়াল', timeAgo: '১৮ মিনিট আগে' },
  { name: 'তানজিনা আক্তার', location: 'কুমিল্লা', product: '৩-পিস সেট', color: 'এমারেল্ড গ্রীন', timeAgo: '২৫ মিনিট আগে' },
  { name: 'রাবেয়া বসরি', location: 'খুলনা', product: '১টি ড্রেস প্যাকেজ', color: 'রয়াল নেভি ব্লু', timeAgo: '৩২ মিনিট আগে' },
];

export const LiveSalesPopup: React.FC<LiveSalesPopupProps> = ({ enabled = true }) => {
  const [visible, setVisible] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const showInterval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % SAMPLE_NOTIFICATIONS.length);
      setVisible(true);

      const hideTimeout = setTimeout(() => {
        setVisible(false);
      }, 5500);

      return () => clearTimeout(hideTimeout);
    }, 14000);

    // Initial show after 3 seconds
    const initialTimer = setTimeout(() => {
      setVisible(true);
      setTimeout(() => setVisible(false), 5500);
    }, 3000);

    return () => {
      clearInterval(showInterval);
      clearTimeout(initialTimer);
    };
  }, [enabled]);

  if (!enabled) return null;

  const currentSale = SAMPLE_NOTIFICATIONS[currentIdx];

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs sm:max-w-sm pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.35 }}
            className="bg-white/95 backdrop-blur-md border border-rose-100 shadow-xl rounded-2xl p-3 sm:p-3.5 pointer-events-auto flex items-start gap-3 relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shrink-0 shadow-sm">
              <ShoppingBag className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0 pr-5">
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mb-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>ভেরিফাইড অর্ডার</span>
                <span className="text-gray-400 font-normal">({currentSale.timeAgo})</span>
              </div>

              <p className="text-sm font-bold text-gray-900 truncate">
                {currentSale.name} <span className="text-xs font-normal text-gray-500">({currentSale.location})</span>
              </p>

              <p className="text-xs text-gray-600 mt-0.5">
                অর্ডার করেছেন: <span className="font-semibold text-rose-600">{currentSale.product}</span>
                {currentSale.color && <span className="text-gray-500"> ({currentSale.color})</span>}
              </p>
            </div>

            <button
              onClick={() => setVisible(false)}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 rounded-full transition-colors"
              aria-label="Close popup"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
