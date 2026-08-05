import React from 'react';
import { Flame, CheckCircle, Sparkles, Tag, ArrowRight } from 'lucide-react';
import { SpecialOffer } from '../types';

interface SpecialOfferSectionProps {
  offers: SpecialOffer[];
  selectedOfferId: string;
  onSelectOffer: (offer: SpecialOffer) => void;
  onScrollToOrder: () => void;
}

export const SpecialOfferSection: React.FC<SpecialOfferSectionProps> = ({
  offers,
  selectedOfferId,
  onSelectOffer,
  onScrollToOrder,
}) => {
  return (
    <section className="py-8 sm:py-12 bg-[#800000] text-white border-b border-rose-950">
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-white px-3.5 py-1 border border-white/20 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <Flame className="w-3.5 h-3.5 text-[#800000]" />
            বিশেষ অফার ও প্যাকেজ
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
            আজকের ধামাকা কম্বো সেভিং ডিল!
          </h2>
          <p className="text-xs sm:text-sm text-white/80">
            ১ টি ড্রেস নিলে ১২ ৯০৳ এবং ২ টি একসাথে নিলে পাবেন বিশেষ ছাড় সহ ফ্রি ডেলিভারি!
          </p>
        </div>

        {/* Offers Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {offers.map((off) => {
            const isSelected = selectedOfferId === off.id;
            return (
              <div
                key={off.id}
                onClick={() => {
                  onSelectOffer(off);
                  onScrollToOrder();
                }}
                className={`relative rounded-xs p-6 transition duration-200 cursor-pointer flex flex-col justify-between space-y-6 ${
                  off.isPopular
                    ? 'bg-black/40 border-2 border-amber-300 shadow-xl'
                    : 'bg-black/20 hover:bg-black/30 border border-white/20 shadow-md'
                }`}
              >
                {/* Popular Badge */}
                {off.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-300 text-[#111111] text-[10px] font-bold px-3 py-0.5 rounded-xs border border-white uppercase tracking-widest flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#111111]" />
                    MOST POPULAR DEAL
                  </div>
                )}

                <div className="space-y-4 pt-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-amber-300 uppercase leading-snug">
                        {off.title}
                      </h3>
                      <p className="text-xs text-white/80 font-medium mt-1">{off.subtitle}</p>
                    </div>
                    <span className="text-[10px] font-bold bg-white text-[#800000] px-2.5 py-1 rounded-xs uppercase">
                      {off.quantity} Pcs
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-black text-white">৳{off.price}</span>
                    <span className="text-sm text-white/60 line-through">৳{off.originalPrice}</span>
                  </div>

                  {/* Savings highlight */}
                  <div className="bg-white/10 text-amber-300 border border-white/20 px-3 py-1.5 rounded-xs text-xs font-bold uppercase flex items-center gap-2">
                    <Tag className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
                    <span>{off.savingsText}</span>
                  </div>

                  {/* Bullet points */}
                  <ul className="text-xs space-y-2 text-white/90 pt-1 font-medium">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>১০০% প্রিমিয়াম দুবাই চেরি কারচুপি থ্রি-পিস</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>সম্পূর্ণ ফ্রি হোম ডেলিভারি (আজকের অফারে)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>ক্যাশ অন ডেলিভারি (পণ্য দেখে মূল্য পরিশোধ)</span>
                    </li>
                  </ul>
                </div>

                <button
                  className={`w-full py-3 rounded-xs font-bold text-xs uppercase tracking-widest transition flex items-center justify-center gap-2 ${
                    off.isPopular
                      ? 'bg-amber-300 hover:bg-amber-400 text-black'
                      : 'bg-white hover:bg-gray-100 text-[#800000]'
                  }`}
                >
                  <span>এই প্যাকেজে অর্ডার করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
