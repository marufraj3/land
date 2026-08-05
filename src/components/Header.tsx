import React, { useState, useEffect } from 'react';
import { Phone, ShieldAlert, Sparkles, Clock, PackageSearch } from 'lucide-react';
import { ProductConfig } from '../types';

interface HeaderProps {
  config: ProductConfig;
  onScrollToOrder: () => void;
  onOpenTracking?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ config, onScrollToOrder, onOpenTracking }) => {
  // Countdown timer calculation
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: config.countdownHours || 2,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 2, minutes: 45, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [config.countdownHours]);

  const pad = (num: number) => String(num).padStart(2, '0');

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-xs">
      {/* Top Urgency Bar */}
      <div className="bg-[#800000] text-white text-xs sm:text-sm py-2 px-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="text-white/90">অফার শেষ হতে বাকি:</span>
            <span className="bg-black/30 px-2 py-0.5 rounded border border-white/20 text-white font-mono font-bold tracking-wider">
              <Clock className="w-3 h-3 inline mr-1 text-amber-300" />
              {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-white/90 text-xs font-semibold uppercase tracking-wider">
            <span className="text-amber-300 font-bold">⚡ ফ্রি হোম ডেলিভারি</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-[#B76E79]" />
              ক্যাশ অন ডেলিভারি (পণ্য দেখে পেমেন্ট)
            </span>
          </div>

          <a
            href={`tel:${config.phoneNumber}`}
            className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white px-2.5 py-0.5 rounded text-xs transition border border-white/20 font-bold"
          >
            <Phone className="w-3 h-3 text-amber-300" />
            <span>হটলাইন: {config.phoneNumber}</span>
          </a>
        </div>
      </div>

      {/* Main Logo & Navigation */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xs bg-[#800000] text-white flex items-center justify-center font-bold text-base shadow-xs">
            নূ
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tighter text-[#111111] uppercase leading-tight">
              {config.brandName}
            </h1>
            <p className="text-[10px] sm:text-xs text-[#B76E79] font-medium uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#B76E79] inline" />
              প্রিমিয়াম উইমেন্স ফ্যাশন কালেকশন
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {onOpenTracking && (
            <button
              onClick={onOpenTracking}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-3.5 py-2 text-xs font-bold uppercase tracking-wide transition flex items-center gap-1.5 rounded-xs border border-gray-200"
              title="অর্ডার ট্র্যাক করুন"
            >
              <PackageSearch className="w-4 h-4 text-rose-600" />
              <span className="hidden sm:inline">অর্ডার ট্র্যাক করুন</span>
            </button>
          )}

          <button
            onClick={onScrollToOrder}
            className="bg-[#800000] hover:bg-[#600000] text-white px-5 py-2 text-xs font-bold uppercase tracking-wide transition flex items-center gap-1.5 shadow-md shadow-[#800000]/20 active:scale-95 rounded-xs"
          >
            <span>অর্ডার করুন</span>
          </button>
        </div>
      </div>
    </header>
  );
};
