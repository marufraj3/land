import React, { useState, useEffect } from 'react';
import { Search, Phone, PackageSearch, ShieldCheck, Truck, RotateCcw, Banknote, Sparkles, Download, ArrowRight, Heart } from 'lucide-react';
import { LandingPage } from '../types';
import { api } from '../api';

interface StorefrontHomeProps {
  onOpenTracking: () => void;
}

export const StorefrontHome: React.FC<StorefrontHomeProps> = ({ onOpenTracking }) => {
  const [pages, setPages] = useState<LandingPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  useEffect(() => {
    api.pages()
      .then(({ pages }) => {
        // Show published pages
        const pub = pages.filter((p) => p.status === 'published');
        setPages(pub);
      })
      .catch(() => setPages([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['সকল ড্রেস', 'Three Piece', 'Party Wear', 'Chiffon', 'Combo'];

  const filteredPages = pages.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    const title = (p.config.title || p.name).toLowerCase();
    const cat = (p.config.category || '').toLowerCase();
    const matchesSearch = !q || title.includes(q) || cat.includes(q);
    const matchesCategory =
      !selectedCategory ||
      selectedCategory === 'সকল ড্রেস' ||
      cat.includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans flex flex-col">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-red-700 via-rose-700 to-amber-700 text-white text-xs sm:text-sm py-2 px-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>🔥 ধামাকা অফার: সারা বাংলাদেশে ডেলিভারি সম্পূর্ণ ফ্রি! অগ্রিম কোনো পেমেন্ট লাগবে না।</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onOpenTracking} className="underline hover:text-amber-200 font-bold flex items-center gap-1">
              <PackageSearch className="w-3.5 h-3.5" />
              <span>অর্ডার ট্র্যাক করুন</span>
            </button>
            <span className="hidden sm:inline">|</span>
            <a href="tel:01700000000" className="font-bold hover:text-amber-200">
              📞 হটলাইন: 01700-000000
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-900 text-white flex items-center justify-center font-bold text-lg shadow-md">
              নূ
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-rose-900 tracking-tight block leading-none">
                নূর ফ্যাশন হাউস
              </span>
              <span className="text-[11px] text-rose-600 font-semibold tracking-wider uppercase block mt-0.5">
                NOOR FASHION · LIVESHOPPING.COM.BD STYLE
              </span>
            </div>
          </a>

          {/* Search Bar */}
          <div className="w-full md:max-w-md">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="পণ্য বা ক্যাটাগরি সার্চ করুন (যেমন: থ্রি পিস, শিফন)..."
                className="w-full pl-4 pr-24 py-2.5 bg-gray-50 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-rose-800 focus:bg-white transition"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-16 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button
                onClick={() => {}}
                className="absolute right-1 top-1 bottom-1 px-5 bg-rose-900 hover:bg-rose-800 text-white text-xs font-bold rounded-full transition"
              >
                খুঁজুন
              </button>
            </div>
          </div>

          {/* Header Action Links */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenTracking}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full text-xs font-bold transition"
            >
              <PackageSearch className="w-4 h-4 text-rose-700" />
              <span>অর্ডার ট্র্যাক করুন</span>
            </button>
            <a
              href="/download/laravel-zip"
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full text-xs font-bold transition shadow-sm"
              title="Download clean fresh Laravel 11 PHP ZIP"
            >
              <Download className="w-4 h-4" />
              <span>Laravel 11 ZIP</span>
            </a>
            <a
              href="/admin"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-900 rounded-full text-xs font-bold transition border border-rose-200"
            >
              <span>🔒 অ্যাডমিন</span>
            </a>
          </div>
        </div>

        {/* Categories Nav Bar */}
        <nav className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 overflow-x-auto py-2 text-xs sm:text-sm font-semibold">
            {categories.map((cat) => {
              const isSelected =
                (!selectedCategory && cat === 'সকল ড্রেস') || selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat === 'সকল ড্রেস' ? '' : cat)}
                  className={`px-4 py-1.5 rounded-full transition whitespace-nowrap ${
                    isSelected
                      ? 'bg-rose-900 text-white font-bold shadow-xs'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8 space-y-10">
        {/* Hero eCommerce Banner / Carousel */}
        {!searchQuery && !selectedCategory && (
          <div className="relative bg-gradient-to-r from-rose-900 via-rose-800 to-amber-800 rounded-3xl overflow-hidden shadow-xl text-white p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <span className="inline-block px-3.5 py-1 bg-amber-400 text-rose-950 font-extrabold text-xs rounded-full uppercase tracking-wider shadow-xs">
                🎉 ঈদ ও পার্টি স্পেশাল কালেকশন
              </span>
              <h1 className="text-2xl sm:text-4xl font-black leading-tight">
                রাজকীয় এক্সক্লুসিভ থ্রি-পিস ও পার্টি ড্রেস কালেকশন
              </h1>
              <p className="text-xs sm:text-sm text-rose-100 leading-relaxed">
                ১০০% অরিজিনাল দুবাই চেরি ফ্যাব্রিক ও লাক্সারি কারচুপি কাজ। সারা বাংলাদেশে ফ্রি ডেলিভারি ও ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে পেমেন্ট)।
              </p>
              <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
                <a
                  href="#products-section"
                  className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-rose-950 font-bold rounded-full shadow-lg transition flex items-center gap-1.5"
                >
                  <span>সকল পণ্য দেখুন</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/download/laravel-zip"
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border border-white/30 transition flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Laravel 11 ZIP ডাউনলোড</span>
                </a>
              </div>
            </div>

            <div className="w-full md:w-80 flex justify-center">
              <div className="relative bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
                  alt="Featured Dress"
                  className="w-64 h-64 sm:w-72 sm:h-72 object-cover rounded-xl shadow-md"
                />
                <span className="absolute top-5 right-5 bg-red-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                  ৪৮% ছাড়!
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Products Section */}
        <section id="products-section">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900">
                {searchQuery ? (
                  <span>"{searchQuery}"-এর অনুসন্ধান ফলাফল ({filteredPages.length}টি পণ্য)</span>
                ) : selectedCategory ? (
                  <span>{selectedCategory} কালেকশন ({filteredPages.length}টি পণ্য)</span>
                ) : (
                  <span>জনপ্রিয় ও লেটেস্ট কালেকশন (FEATURED PRODUCTS)</span>
                )}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                প্রতিটি পণ্যের কার্ডে ক্লিক করে ল্যান্ডিং পেজ দেখুন এবং ক্যাশ অন ডেলিভারিতে অর্ডার করুন
              </p>
            </div>
            {(searchQuery || selectedCategory) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                }}
                className="text-xs font-bold text-rose-700 underline hover:text-rose-900"
              >
                সকল পণ্য দেখুন
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-16 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-rose-900 border-t-transparent rounded-full mx-auto mb-2" />
              <p className="text-sm text-gray-500 font-medium">পণ্য লোড করা হচ্ছে...</p>
            </div>
          ) : filteredPages.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-6">
              <div className="text-5xl mb-3">🛍️</div>
              <h3 className="text-lg font-bold text-gray-700">কোনো পণ্য পাওয়া যায়নি</h3>
              <p className="text-sm text-gray-500 mt-1">
                অন্য কোনো কিওয়ার্ড লিখে অনুসন্ধান করুন অথবা সকল কালেকশন দেখুন।
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                }}
                className="inline-block mt-4 px-6 py-2.5 bg-rose-900 text-white font-bold text-xs rounded-full"
              >
                সকল পণ্য দেখুন
              </button>
            </div>
          ) : (
            /* eCommerce Grid: 2 cols on mobile, 3 cols on tablet, 4 cols on desktop */
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredPages.map((page) => {
                const cfg = page.config;
                const imageUrl =
                  cfg.heroImages?.[0]?.url ||
                  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80';
                const origPrice = Number(cfg.originalPrice || 2500);
                const discPrice = Number(cfg.discountPrice || 1290);
                const discountPct =
                  origPrice > discPrice
                    ? Math.round(((origPrice - discPrice) / origPrice) * 100)
                    : 0;

                return (
                  <div
                    key={page.id}
                    className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col overflow-hidden group"
                  >
                    {/* Image Box */}
                    <a
                      href={`/${page.slug}`}
                      className="relative aspect-[4/5] overflow-hidden bg-gray-100 block"
                    >
                      <img
                        src={imageUrl}
                        alt={cfg.title || page.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {discountPct > 0 && (
                        <span className="absolute top-2.5 left-2.5 bg-red-600 text-white font-extrabold text-[10px] sm:text-xs px-2 py-0.5 rounded-full shadow">
                          -{discountPct}% OFF
                        </span>
                      )}
                      <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-md font-medium">
                        {cfg.category || 'Three Piece'}
                      </span>
                    </a>

                    {/* Details Box */}
                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Rating */}
                        <div className="flex items-center gap-1 text-amber-500 text-xs font-bold mb-1">
                          <span>★ {cfg.rating || '4.9'}</span>
                          <span className="text-gray-400 font-normal">
                            ({cfg.totalReviewsCount || '480'})
                          </span>
                        </div>

                        {/* Product Title */}
                        <a href={`/${page.slug}`} className="block">
                          <h3 className="font-bold text-gray-800 text-xs sm:text-sm line-clamp-2 group-hover:text-rose-800 transition-colors leading-snug">
                            {cfg.title || page.name}
                          </h3>
                        </a>
                      </div>

                      <div className="mt-3 pt-3 border-t border-gray-100">
                        {/* Price Section */}
                        <div className="flex items-baseline justify-between gap-1 mb-3">
                          <div>
                            <span className="text-base sm:text-lg font-black text-rose-900">
                              ৳{discPrice}
                            </span>
                            {origPrice > discPrice && (
                              <span className="text-xs text-gray-400 line-through ml-1">
                                ৳{origPrice}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            ফ্রি ডেলিভারি
                          </span>
                        </div>

                        {/* Buttons */}
                        <div className="grid grid-cols-2 gap-1.5">
                          <a
                            href={`/${page.slug}`}
                            className="py-2 text-center bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition"
                          >
                            বিস্তারিত
                          </a>
                          <a
                            href={`/${page.slug}#order-form-section`}
                            className="py-2 text-center bg-rose-900 hover:bg-rose-800 text-white text-xs font-bold rounded-xl shadow-xs transition"
                          >
                            অর্ডার করুন
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Trust Badges Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 bg-white rounded-3xl border border-gray-200 p-6 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
              <Banknote className="w-6 h-6 text-rose-800" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800">ক্যাশ অন ডেলিভারি</h4>
              <p className="text-xs text-gray-500">পণ্য হাতে পেয়ে পেমেন্ট করুন</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
              <ShieldCheck className="w-6 h-6 text-rose-800" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800">১০০% অরিজিনাল পণ্য</h4>
              <p className="text-xs text-gray-500">প্রিমিয়াম কোয়ালিটি নিশ্চয়তা</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
              <RotateCcw className="w-6 h-6 text-rose-800" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800">৩ দিনে সহজ রিটার্ন</h4>
              <p className="text-xs text-gray-500">সমস্যা থাকলে এক্সচেঞ্জ সুবিধা</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
              <Truck className="w-6 h-6 text-rose-800" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-800">দ্রুত ডেলিভারি</h4>
              <p className="text-xs text-gray-500">সারা বাংলাদেশে ২-৩ দিনে ডেলিভারি</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-10 border-t border-gray-800 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="text-lg font-black text-white block">নূর ফ্যাশন হাউস</span>
            <p className="text-xs text-gray-400">
              বাংলাদেশের বিশ্বস্ত অনলাইন ফ্যাশন ই-কমার্স শপ। রাজকীয় ও আভিজাত্যপূর্ণ থ্রি-পিস এবং পার্টি কালেকশন।
            </p>
            <div className="pt-2">
              <a
                href="/download/laravel-zip"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-xl text-xs transition shadow"
              >
                <Download className="w-4 h-4" />
                <span>Laravel 11 PHP প্রজেক্ট জিপ ডাউনলোড করুন</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">গ্রাহক সেবা</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onOpenTracking} className="hover:text-white underline">
                  অর্ডার ট্র্যাকিং (Track Order)
                </button>
              </li>
              <li>
                <a href="/" className="hover:text-white">
                  সকল পণ্য (All Products)
                </a>
              </li>
              <li>
                <a href="/install" className="hover:text-white">
                  সিস্টেম ইনস্টলার উইজার্ড (Installer)
                </a>
              </li>
              <li>
                <a href="/admin" className="hover:text-white">
                  অ্যাডমিন ড্যাশবোর্ড (Admin Panel)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">যোগাযোগ</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>হটলাইন: 01700-000000</li>
              <li>হোয়াটসঅ্যাপ: 8801700000000</li>
              <li>ঠিকানা: মিরপুর, ঢাকা, বাংলাদেশ</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3">পেমেন্ট মেথড</h4>
            <p className="text-xs text-gray-400">
              আমরা সারা বাংলাদেশে ১০০% ক্যাশ অন ডেলিভারি সুবিধা প্রদান করি।
            </p>
            <div className="mt-3 flex gap-2">
              <span className="px-2 py-1 bg-gray-800 text-white rounded text-[10px] font-bold">
                COD
              </span>
              <span className="px-2 py-1 bg-gray-800 text-white rounded text-[10px] font-bold">
                bKash
              </span>
              <span className="px-2 py-1 bg-gray-800 text-white rounded text-[10px] font-bold">
                Nagad
              </span>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
          © 2026 নূর ফ্যাশন হাউস (Noor Fashion) · E-commerce & Landing Builder Platform.
        </div>
      </footer>
    </div>
  );
};
