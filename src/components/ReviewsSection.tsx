import React, { useState } from 'react';
import { Star, CheckCircle, ThumbsUp, MessageSquare, Image, Sparkles, UserCheck, Eye, ZoomIn, X } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews }) => {
  const [filter, setFilter] = useState<'all' | 'withPhoto' | 'facebook'>('all');
  const [visibleCount, setVisibleCount] = useState(9);
  const [activePhotoModal, setActivePhotoModal] = useState<string | null>(null);

  const filteredReviews = reviews.filter((r) => {
    if (filter === 'withPhoto') return !!r.photoUrl;
    if (filter === 'facebook') return !!r.isFacebookScreenshot;
    return true;
  });

  const displayedReviews = filteredReviews.slice(0, visibleCount);

  return (
    <section className="py-8 sm:py-12 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 space-y-6">
        
        {/* Section Header */}
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#800000] bg-gray-50 px-3 py-1 border border-gray-200 uppercase tracking-widest inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1 h-3 bg-[#800000]"></span>
            কাস্টমার রিভিউ ও ফিডব্যাক
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111]">
            আমাদের সম্মানিত ক্রেতাদের সতস্ফুর্ত মতামত
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            সারা বাংলাদেশ থেকে ১০০০+ হ্যাপি কাস্টমারদের সত্য ও যাচাইকৃত প্রোডাক্ট রিভিউ এবং ডেলিভারি পিকচার
          </p>
        </div>

        {/* Rating Overview Summary Banner */}
        <div className="bg-[#800000] text-white rounded-xs p-6 shadow-md border border-rose-950 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-4 text-center md:text-left space-y-1">
            <div className="text-4xl sm:text-5xl font-black text-amber-300">4.9 / 5.0</div>
            <div className="flex justify-center md:justify-start text-amber-300 my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-300 text-amber-300" />
              ))}
            </div>
            <p className="text-xs text-white/80 font-medium uppercase tracking-wider">
              ৪২৮+ জনের বেশি যাচাইকৃত ক্রেতার রেটিং
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3 text-center border-t md:border-t-0 md:border-l border-white/20 pt-4 md:pt-0 md:pl-6 text-xs font-bold uppercase">
            <div className="bg-black/20 p-3 rounded-xs border border-white/10">
              <span className="text-xl font-black text-amber-300 block">৯৯.৪%</span>
              <span className="text-white/80 text-[10px]">পজিটিভ ফিডব্যাক</span>
            </div>
            <div className="bg-black/20 p-3 rounded-xs border border-white/10">
              <span className="text-xl font-black text-amber-300 block">১০০%</span>
              <span className="text-white/80 text-[10px]">অরিজিনাল পিকচার ম্যাচ</span>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-black/20 p-3 rounded-xs border border-white/10">
              <span className="text-xl font-black text-amber-300 block">১০০০+</span>
              <span className="text-white/80 text-[10px]">সফল ডেলিভারি</span>
            </div>
          </div>

        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center flex-wrap gap-2 pt-2">
          <button
            onClick={() => {
              setFilter('all');
              setVisibleCount(9);
            }}
            className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider transition border ${
              filter === 'all'
                ? 'bg-[#800000] text-white border-[#800000]'
                : 'bg-white text-stone-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            সব রিভিউ ({reviews.length})
          </button>
          <button
            onClick={() => {
              setFilter('withPhoto');
              setVisibleCount(9);
            }}
            className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 border ${
              filter === 'withPhoto'
                ? 'bg-[#800000] text-white border-[#800000]'
                : 'bg-white text-stone-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <Image className="w-3.5 h-3.5" />
            ছবিসহ রিভিউ ({reviews.filter((r) => r.photoUrl).length})
          </button>
          <button
            onClick={() => {
              setFilter('facebook');
              setVisibleCount(9);
            }}
            className={`px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 border ${
              filter === 'facebook'
                ? 'bg-[#800000] text-white border-[#800000]'
                : 'bg-white text-stone-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            মেসেঞ্জার রিভিউ ({reviews.filter((r) => r.isFacebookScreenshot).length})
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedReviews.map((rev) => (
            <div
              key={rev.id}
              className={`p-5 rounded-xs border transition duration-200 flex flex-col justify-between space-y-4 shadow-2xs ${
                rev.isFacebookScreenshot
                  ? 'bg-blue-50/20 border-blue-200'
                  : 'bg-white border-gray-200/90'
              }`}
            >
              {/* Top Row: User Avatar & Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#800000] text-white font-bold flex items-center justify-center text-xs">
                      {rev.customerName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#111111] uppercase flex items-center gap-1">
                        <span>{rev.customerName}</span>
                        {rev.verified && (
                          <UserCheck className="w-3.5 h-3.5 text-blue-600 inline" title="Verified Customer" />
                        )}
                      </h4>
                      <p className="text-[10px] text-gray-500 font-medium">
                        {rev.city} • {rev.date}
                      </p>
                    </div>
                  </div>

                  {rev.verified && (
                    <span className="text-[9px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-xs flex items-center gap-1 border border-emerald-200 uppercase tracking-wider flex-shrink-0">
                      <CheckCircle className="w-3 h-3" />
                      VERIFIED
                    </span>
                  )}
                </div>

                {/* Star Rating */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {rev.colorPurchased && (
                    <span className="text-[10px] bg-gray-100 text-stone-700 px-2 py-0.5 rounded-xs font-bold uppercase">
                      COLOR: {rev.colorPurchased}
                    </span>
                  )}
                </div>

                {/* Review Text */}
                <p className="text-xs text-stone-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Customer Photo / FB Screenshot */}
              {rev.photoUrl && (
                <div
                  onClick={() => setActivePhotoModal(rev.photoUrl!)}
                  className="relative aspect-4/3 rounded-xs overflow-hidden bg-gray-50 border border-gray-200 group cursor-pointer mt-2"
                >
                  <img
                    src={rev.photoUrl}
                    alt="Customer received dress"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-bold gap-1 uppercase">
                    <ZoomIn className="w-4 h-4" />
                    <span>ছবি বড় করে দেখুন</span>
                  </div>
                </div>
              )}

              {/* Facebook Message Badge if screenshot */}
              {rev.isFacebookScreenshot && (
                <div className="text-[10px] text-blue-800 bg-blue-100/60 p-2 rounded-xs flex items-center justify-between font-bold uppercase">
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                    মেসেঞ্জার ইনবক্স ফিডব্যাক
                  </span>
                  <span className="text-blue-900">VERIFIED</span>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Load More Reviews Button */}
        {displayedReviews.length < filteredReviews.length && (
          <div className="text-center pt-4">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="bg-[#800000] hover:bg-[#600000] text-white text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-xs transition shadow-xs"
            >
              আরো রিভিউ দেখুন ({filteredReviews.length - displayedReviews.length} টি বাকি)
            </button>
          </div>
        )}

      </div>

      {/* Photo Modal */}
      {activePhotoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setActivePhotoModal(null)}
        >
          <div className="relative max-w-xl w-full bg-white rounded-xs overflow-hidden p-2 shadow-2xl">
            <button
              onClick={() => setActivePhotoModal(null)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={activePhotoModal} alt="Enlarged review" className="w-full h-auto max-h-[80vh] object-contain rounded-xs" />
          </div>
        </div>
      )}
    </section>
  );
};
