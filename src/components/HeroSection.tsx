import React, { useState } from 'react';
import { Star, ShieldCheck, Truck, Check, Eye, Flame, ShoppingBag, ArrowDown, ZoomIn } from 'lucide-react';
import { ProductConfig, ColorOption } from '../types';

interface HeroSectionProps {
  config: ProductConfig;
  selectedColor: ColorOption;
  onSelectColor: (color: ColorOption) => void;
  onScrollToOrder: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  config,
  selectedColor,
  onSelectColor,
  onScrollToOrder,
}) => {
  // Gallery active index
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Active image source: use color image if specific, otherwise from heroImages
  const images = config.heroImages;
  const currentImage = selectedColor?.imageUrl || images[activeImageIndex]?.url || images[0]?.url;

  const savingsAmount = config.originalPrice - config.discountPrice;
  const discountPercent = Math.round((savingsAmount / config.originalPrice) * 100);

  return (
    <section className="py-6 sm:py-8 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          
          {/* Left Column: Image Gallery with Thumbnails */}
          <div className="lg:col-span-6 space-y-3">
            {/* Main Image View with Zoom Overlay option */}
            <div
              className="relative aspect-4/5 w-full rounded-sm overflow-hidden bg-[#f8f8f8] border border-gray-100 shadow-xs group cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={currentImage}
                alt={config.title}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105'
                }`}
                loading="eager"
              />

              {/* Discount Tag Badge & New Arrival */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 tracking-wider shadow-xs">
                  SAVE {discountPercent}%
                </span>
                <span className="bg-white border border-gray-200 text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-2xs">
                  New Arrival
                </span>
              </div>

              {/* Zoom Hint */}
              <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-black text-[10px] font-bold uppercase px-2.5 py-1 rounded-sm border border-gray-200 flex items-center gap-1 shadow-xs">
                <ZoomIn className="w-3.5 h-3.5 text-[#800000]" />
                <span>{isZoomed ? 'Zoom Out' : 'Click to Zoom'}</span>
              </div>

              {/* Rating overlay badge */}
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-md shadow-xs border border-gray-100 flex items-center gap-1.5">
                <div className="flex text-[#B76E79]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#B76E79] text-[#B76E79]" />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-[#111111]">
                  {config.rating}/5 ({config.totalReviewsCount}+ Reviews)
                </span>
              </div>
            </div>

            {/* Thumbnail Gallery Row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative flex-shrink-0 w-16 h-20 rounded-xs overflow-hidden border-2 transition ${
                    activeImageIndex === idx
                      ? 'border-[#800000] ring-1 ring-[#800000]/40'
                      : 'border-gray-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Guarantee Footer Strip */}
            <div className="bg-[#800000] p-3 rounded-xs flex justify-between items-center text-white text-center">
              <div className="flex-1 border-r border-white/20">
                <div className="text-[9px] uppercase tracking-wider opacity-80 font-medium">Cash On Delivery</div>
                <div className="text-xs font-bold">Pay When Received</div>
              </div>
              <div className="flex-1 border-r border-white/20">
                <div className="text-[9px] uppercase tracking-wider opacity-80 font-medium">Delivery Time</div>
                <div className="text-xs font-bold">2-3 Working Days</div>
              </div>
              <div className="flex-1">
                <div className="text-[9px] uppercase tracking-wider opacity-80 font-medium">Guarantee</div>
                <div className="text-xs font-bold">7 Days Exchange</div>
              </div>
            </div>
          </div>

          {/* Right Column: Product Specs & Conversion Details */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Category */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-[#800000] inline-block"></span>
              <span className="text-xs font-bold text-[#800000] uppercase tracking-widest">
                {config.category}
              </span>
            </div>

            {/* Product Title */}
            <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] leading-tight">
              {config.title}
            </h1>

            {/* Tagline */}
            <p className="text-[#B76E79] text-xs sm:text-sm font-medium uppercase tracking-widest italic leading-relaxed">
              {config.tagline}
            </p>

            {/* Price Box */}
            <div className="flex items-center gap-3 py-2 border-y border-gray-100">
              <span className="text-3xl font-black text-[#800000]">
                ৳ {config.discountPrice}
              </span>
              <span className="text-lg text-gray-400 line-through font-semibold">
                ৳ {config.originalPrice}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-900 rounded border border-amber-300 uppercase tracking-wider">
                Best Price (Save ৳{savingsAmount})
              </span>
            </div>

            {/* Delivery Info */}
            <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
              <Truck className="w-4 h-4 text-[#800000]" />
              <span>
                আজকের অফারে <strong className="text-[#800000] font-bold">ফ্রি হোম ডেলিভারি</strong> প্রযোজ্য!
              </span>
            </div>

            {/* Color Selector */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#111111]">
                <span className="w-1 h-3 bg-[#800000] inline-block"></span>
                <span>Select Color: <span className="text-[#800000]">{selectedColor?.bnName}</span></span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {config.colors.map((color) => {
                  const isSelected = selectedColor?.id === color.id;
                  return (
                    <button
                      key={color.id}
                      onClick={() => onSelectColor(color)}
                      className={`h-11 border text-xs font-bold uppercase transition flex items-center justify-center gap-2 px-2 ${
                        isSelected
                          ? 'border-2 border-[#800000] bg-[#800000] text-white'
                          : 'border-gray-200 hover:border-black text-stone-800 bg-white'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-gray-300 flex-shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span className="truncate">{color.bnName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Low Stock Alert */}
            <div className="p-3 bg-red-50 border border-red-100 rounded-xs space-y-1.5">
              <div className="flex justify-between items-center text-[11px] font-bold text-red-700 uppercase">
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-red-600 animate-bounce" />
                  Hurry! Stock is low
                </span>
                <span>Only {config.stockCount} pieces left</span>
              </div>
              <div className="w-full bg-red-200 h-1.5 rounded-full overflow-hidden">
                <div className="bg-red-600 h-full w-1/4"></div>
              </div>
            </div>

            {/* Value Badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-gray-50 border border-gray-100 rounded-xs flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs text-[#800000] font-bold">
                  ✔
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#111111]">Premium Quality</div>
                  <div className="text-[10px] text-gray-500">Export Grade Fabric</div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 border border-gray-100 rounded-xs flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs text-[#800000] font-bold">
                  ↺
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#111111]">Easy Returns</div>
                  <div className="text-[10px] text-gray-500">7 Day Exchange</div>
                </div>
              </div>
            </div>

            {/* Order CTA Button */}
            <div className="pt-2 space-y-2">
              <button
                onClick={onScrollToOrder}
                className="w-full bg-[#800000] hover:bg-[#600000] text-white py-4 font-black text-base sm:text-lg uppercase tracking-widest shadow-lg shadow-[#800000]/30 transition flex items-center justify-center gap-2 rounded-xs group"
              >
                <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>অর্ডার কনফার্ম করুন (৳{config.discountPrice})</span>
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </button>

              <p className="text-center text-xs text-gray-500 font-medium">
                🔒 কোনো অগ্রিম টাকা ছাড়াই ক্যাশ অন ডেলিভারিতে অর্ডার করুন
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
