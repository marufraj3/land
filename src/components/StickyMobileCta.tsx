import React from 'react';
import { ShoppingBag, ArrowUp } from 'lucide-react';
import { ProductConfig } from '../types';

interface StickyMobileCtaProps {
  config: ProductConfig;
  onScrollToOrder: () => void;
}

export const StickyMobileCta: React.FC<StickyMobileCtaProps> = ({ config, onScrollToOrder }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 p-2.5 px-4 shadow-xl flex items-center justify-between gap-3">
      <div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-black text-[#800000]">৳{config.discountPrice}</span>
          <span className="text-xs text-gray-400 line-through">৳{config.originalPrice}</span>
        </div>
        <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          FREE DELIVERY
        </p>
      </div>

      <button
        onClick={onScrollToOrder}
        className="flex-1 max-w-[200px] py-2.5 bg-[#800000] hover:bg-[#600000] text-white font-bold text-xs uppercase tracking-widest rounded-xs shadow-md border border-rose-950 flex items-center justify-center gap-1.5 active:scale-95 transition"
      >
        <ShoppingBag className="w-4 h-4 text-white" />
        <span>অর্ডার করুন</span>
      </button>
    </div>
  );
};
