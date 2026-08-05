import React from 'react';
import { ShoppingBag, Flame, Clock, Sparkles } from 'lucide-react';

interface FinalCtaBannerProps {
  onScrollToOrder: () => void;
  stockCount: number;
}

export const FinalCtaBanner: React.FC<FinalCtaBannerProps> = ({ onScrollToOrder, stockCount }) => {
  return (
    <section className="py-10 bg-[#800000] text-white text-center border-t border-rose-950">
      <div className="max-w-4xl mx-auto px-4 space-y-4">
        
        <span className="inline-flex items-center gap-1.5 bg-white text-[#800000] px-3.5 py-1 rounded-xs text-xs font-bold uppercase tracking-widest shadow-2xs">
          <Flame className="w-3.5 h-3.5 text-[#800000]" />
          স্টক খুব সীমিত (মাত্র {stockCount} টি বাকি!)
        </span>

        <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
          স্টক শেষ হওয়ার আগেই আপনার পছন্দের ড্রেসটি অর্ডার করুন!
        </h2>

        <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto">
          অফারের মেয়াদ শেষ হতে আর সামান্য সময় বাকি। কোনো প্রকার অগ্রিম পেমেন্ট ছাড়া ক্যাশ অন ডেলিভারিতে এখনই অর্ডার সম্পন্ন করুন।
        </p>

        <div className="pt-2">
          <button
            onClick={onScrollToOrder}
            className="inline-flex items-center gap-2 bg-amber-300 hover:bg-amber-400 text-[#111111] font-bold text-base sm:text-lg uppercase tracking-widest px-8 py-3.5 rounded-xs shadow-md transition border border-white"
          >
            <ShoppingBag className="w-5 h-5 text-[#111111]" />
            <span>এখনই অর্ডার করুন (৳১২৯০)</span>
          </button>
        </div>

      </div>
    </section>
  );
};
