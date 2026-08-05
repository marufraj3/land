import React, { useState } from 'react';
import { ZoomIn, Eye, Sparkles, CheckCircle2, X } from 'lucide-react';
import { ProductImage } from '../types';

interface ImageGallerySectionProps {
  images: ProductImage[];
}

export const ImageGallerySection: React.FC<ImageGallerySectionProps> = ({ images }) => {
  const [selectedZoomImg, setSelectedZoomImg] = useState<ProductImage | null>(null);

  const getTypeLabel = (type: ProductImage['type']) => {
    switch (type) {
      case 'front':
        return 'সামনের আউটলুক';
      case 'fabric':
        return 'সূক্ষ্ম কারচুপি ও কাপড়ের ডিটেইল';
      case 'model':
        return 'মডেল পরা অবস্থায় লুক';
      case 'back':
        return 'পেছনের ব্যাক ভিউ';
      case 'packaging':
        return 'প্রিমিয়াম গিফট প্যাকিং';
      default:
        return 'প্রোডাক্ট গ্যালািি';
    }
  };

  return (
    <section className="py-8 sm:py-12 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-gray-50 px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            পণ্য প্রদর্শনী ও গ্যালািি
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            প্রতিটি ডিটেইল কাছে থেকে দেখে নিশ্চিত হোন
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            আমাদের নিজস্ব ডিজাইনার দ্বারা তৈরি প্রতিটি সেটের সুতা, কাজ ও ফ্যাব্রিক অত্যন্ত নিখুঁত।
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {images.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedZoomImg(img)}
              className="group relative aspect-3/4 overflow-hidden bg-gray-50 border border-gray-100 shadow-2xs hover:shadow-md transition duration-300 cursor-pointer"
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

              {/* Type Badge */}
              <div className="absolute top-2 left-2 bg-[#800000] text-white px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                {getTypeLabel(img.type)}
              </div>

              {/* Caption & Zoom Indicator */}
              <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between gap-1 text-white">
                <p className="text-[11px] font-semibold leading-tight line-clamp-2">
                  {img.caption}
                </p>
                <span className="bg-white/20 p-1.5 rounded-full backdrop-blur-xs group-hover:bg-[#800000] group-hover:text-white transition">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Banner inside gallery */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xs flex flex-wrap items-center justify-around gap-4 text-xs font-bold text-[#111111] uppercase tracking-wide text-center">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#800000]" />
            ছবি ও বাস্তব পণ্যে ১০০% মিল পাবেন
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#800000]" />
            অরিজিনাল দুবাই চেরি ও কারচুপি এম্ব্রয়ডারি
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#800000]" />
            ডেলিভারি ম্যানের সামনে চেক করে নেয়ার সুযোগ
          </span>
        </div>

      </div>

      {/* Lightbox / Zoom Modal */}
      {selectedZoomImg && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedZoomImg(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-700"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedZoomImg(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-stone-900/80 hover:bg-stone-900 text-white flex items-center justify-center transition shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[75vh] overflow-hidden bg-stone-950 flex items-center justify-center">
              <img
                src={selectedZoomImg.url}
                alt={selectedZoomImg.caption}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>

            <div className="p-4 bg-stone-900 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-400 font-bold uppercase">
                  {getTypeLabel(selectedZoomImg.type)}
                </span>
                <p className="text-sm font-bold text-stone-100">{selectedZoomImg.caption}</p>
              </div>
              <button
                onClick={() => setSelectedZoomImg(null)}
                className="text-xs bg-rose-900 hover:bg-rose-800 text-amber-300 font-bold px-3 py-1.5 rounded-lg border border-amber-400/30"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
