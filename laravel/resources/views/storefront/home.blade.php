<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $siteTitle ?? 'নূর ফ্যাশন হাউস (Noor Fashion) - বাংলাদেশের সেরা অনলাইন ফ্যাশন শপ' }}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Hind Siliguri', sans-serif; }
    </style>
</head>
<body class="bg-gray-100 text-gray-900 min-h-screen flex flex-col">

    <!-- Top Announcement Bar -->
    <div class="bg-gradient-to-r from-red-700 via-rose-700 to-amber-700 text-white text-xs sm:text-sm py-2 px-4 shadow-sm">
        <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 font-medium">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>🔥 ধামাকা অফার: সারা বাংলাদেশে ডেলিভারি সম্পূর্ণ ফ্রি! অগ্রিম কোনো পেমেন্ট লাগবে না।</span>
            </div>
            <div class="flex items-center gap-4">
                <a href="/track" class="underline hover:text-amber-200 font-bold">📦 অর্ডার ট্র্যাক করুন</a>
                <span class="hidden sm:inline">|</span>
                <a href="tel:01700000000" class="font-bold hover:text-amber-200">📞 হটলাইন: 01700-000000</a>
            </div>
        </div>
    </div>

    <!-- Main Header -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
            <!-- Brand Logo -->
            <a href="/" class="flex items-center gap-2.5">
                <div class="w-10 h-10 rounded-xl bg-rose-900 text-white flex items-center justify-center font-bold text-lg shadow-md">
                    নূ
                </div>
                <div>
                    <span class="text-xl sm:text-2xl font-black text-rose-900 tracking-tight block leading-none">
                        নূর ফ্যাশন হাউস
                    </span>
                    <span class="text-[11px] text-rose-600 font-semibold tracking-wider uppercase">
                        NOOR FASHION · PREMIUM STORE
                    </span>
                </div>
            </a>

            <!-- Search Bar -->
            <div class="w-full md:max-w-md">
                <form action="/" method="GET" class="relative">
                    <input
                        type="text"
                        name="q"
                        value="{{ request('q') }}"
                        placeholder="পণ্য বা ক্যাটাগরি সার্চ করুন (যেমন: থ্রি পিস, শিফন)..."
                        class="w-full pl-4 pr-24 py-2.5 bg-gray-50 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-rose-800 focus:bg-white"
                    />
                    <button type="submit" class="absolute right-1 top-1 bottom-1 px-5 bg-rose-900 hover:bg-rose-800 text-white text-xs font-bold rounded-full transition">
                        খুঁজুন
                    </button>
                </form>
            </div>

            <!-- Header Action Links -->
            <div class="flex items-center gap-3">
                <a href="/track" class="flex items-center gap-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full text-xs font-bold transition">
                    <span>📦 অর্ডার ট্র্যাক করুন</span>
                </a>
                <a href="/admin" class="flex items-center gap-1.5 px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-900 rounded-full text-xs font-bold transition border border-rose-200">
                    <span>🔒 অ্যাডমিন</span>
                </a>
            </div>
        </div>

        <!-- Categories Nav Bar -->
        <nav class="bg-gray-50 border-t border-gray-200">
            <div class="max-w-7xl mx-auto px-4 flex items-center gap-2 overflow-x-auto py-2 text-xs sm:text-sm font-semibold">
                <a href="/" class="px-3.5 py-1.5 rounded-full {{ !request('cat') ? 'bg-rose-900 text-white' : 'text-gray-700 hover:bg-gray-200' }} whitespace-nowrap">
                    সকল ড্রেস (All Products)
                </a>
                <a href="/?cat=Three+Piece" class="px-3.5 py-1.5 rounded-full {{ request('cat') == 'Three Piece' ? 'bg-rose-900 text-white' : 'text-gray-700 hover:bg-gray-200' }} whitespace-nowrap">
                    থ্রি-পিস সেট (3-Piece)
                </a>
                <a href="/?cat=Party+Wear" class="px-3.5 py-1.5 rounded-full {{ request('cat') == 'Party Wear' ? 'bg-rose-900 text-white' : 'text-gray-700 hover:bg-gray-200' }} whitespace-nowrap">
                    পার্টি ড্রেস (Party Wear)
                </a>
                <a href="/?cat=Chiffon" class="px-3.5 py-1.5 rounded-full {{ request('cat') == 'Chiffon' ? 'bg-rose-900 text-white' : 'text-gray-700 hover:bg-gray-200' }} whitespace-nowrap">
                    শিফন কালেকশন (Chiffon)
                </a>
                <a href="/?cat=Combo" class="px-3.5 py-1.5 rounded-full {{ request('cat') == 'Combo' ? 'bg-rose-900 text-white' : 'text-gray-700 hover:bg-gray-200' }} whitespace-nowrap">
                    কম্বো অফার (Combo Deals)
                </a>
            </div>
        </nav>
    </header>

    <!-- Main Content Area -->
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8 space-y-10">

        <!-- Hero eCommerce Banner / Carousel -->
        @if(!request('q') && !request('cat'))
        <div class="relative bg-gradient-to-r from-rose-900 via-rose-800 to-amber-800 rounded-3xl overflow-hidden shadow-xl text-white p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="space-y-4 max-w-xl text-center md:text-left">
                <span class="inline-block px-3 py-1 bg-amber-400 text-rose-950 font-extrabold text-xs rounded-full uppercase tracking-wider">
                    🎉 ঈদ ও পার্টি স্পেশাল কালেকশন
                </span>
                <h1 class="text-2xl sm:text-4xl font-black leading-tight">
                    রাজকীয় এক্সক্লুসিভ থ্রি-পিস ও পার্টি ড্রেস কালেকশন
                </h1>
                <p class="text-xs sm:text-sm text-rose-100">
                    ১০০% অরিজিনাল দুবাই চেরি ফ্যাব্রিক ও লাক্সারি কারচুপি কাজ। সারা বাংলাদেশে ফ্রি ডেলিভারি ও ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে পেমেন্ট)।
                </p>
                <div class="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
                    <a href="#products-section" class="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-rose-950 font-bold rounded-full shadow-lg transition">
                        সকল পণ্য দেখুন (Shop Now)
                    </a>
                    <a href="/track" class="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border border-white/30 transition">
                        অর্ডার ট্র্যাকিং
                    </a>
                </div>
            </div>
            <div class="w-full md:w-80 flex justify-center">
                <div class="relative bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/20">
                    <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80" alt="Featured Dress" class="w-64 h-64 sm:w-72 sm:h-72 object-cover rounded-xl shadow-md" />
                    <span class="absolute top-5 right-5 bg-red-600 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                        ৪৮% ছাড়!
                    </span>
                </div>
            </div>
        </div>
        @endif

        <!-- Products Section -->
        <section id="products-section">
            <div class="flex items-center justify-between border-b border-gray-200 pb-3 mb-6">
                <div>
                    <h2 class="text-xl sm:text-2xl font-black text-gray-900">
                        @if(request('q'))
                            "{{ request('q') }}"-এর অনুসন্ধান ফলাফল ({{ $pages->count() }}টি পণ্য)
                        @elseif(request('cat'))
                            {{ request('cat') }} কালেকশন ({{ $pages->count() }}টি পণ্য)
                        @else
                            জনপ্রিয় ও লেটেস্ট কালেকশন (FEATURED PRODUCTS)
                        @endif
                    </h2>
                    <p class="text-xs sm:text-sm text-gray-500">প্রতিটি পণ্যের কার্ডে ক্লিক করে ল্যান্ডিং পেজ দেখুন এবং অর্ডার করুন</p>
                </div>
                @if(request('q') || request('cat'))
                <a href="/" class="text-xs font-bold text-rose-700 underline">সকল পণ্য দেখুন</a>
                @endif
            </div>

            @if($pages->isEmpty())
            <div class="text-center py-16 bg-white rounded-3xl border border-gray-200 p-6">
                <div class="text-5xl mb-3">🛍️</div>
                <h3 class="text-lg font-bold text-gray-700">কোনো পণ্য পাওয়া যায়নি</h3>
                <p class="text-sm text-gray-500 mt-1">অন্য কোনো কিওয়ার্ড লিখে অনুসন্ধান করুন অথবা সকল কালেকশন দেখুন।</p>
                <a href="/" class="inline-block mt-4 px-6 py-2.5 bg-rose-900 text-white font-bold text-xs rounded-full">
                    সকল পণ্য দেখুন
                </a>
            </div>
            @else
            <!-- eCommerce Grid: 2 cols on mobile, 3 cols on tablet, 4 cols on desktop -->
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                @foreach($pages as $page)
                @php
                    $cfg = is_array($page->config_json) ? $page->config_json : json_decode($page->config_json, true);
                    $imageUrl = !empty($cfg['heroImages'][0]['url']) ? $cfg['heroImages'][0]['url'] : 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80';
                    $origPrice = (float)($cfg['originalPrice'] ?? 2500);
                    $discPrice = (float)($cfg['discountPrice'] ?? 1290);
                    $discountPct = $origPrice > $discPrice ? round((($origPrice - $discPrice) / $origPrice) * 100) : 0;
                @endphp
                <div class="bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col overflow-hidden group">
                    <!-- Image Box -->
                    <a href="/{{ $page->slug }}" class="relative aspect-[4/5] overflow-hidden bg-gray-100 block">
                        <img
                            src="{{ $imageUrl }}"
                            alt="{{ $cfg['title'] ?? $page->name }}"
                            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        @if($discountPct > 0)
                        <span class="absolute top-2.5 left-2.5 bg-red-600 text-white font-extrabold text-[10px] sm:text-xs px-2 py-0.5 rounded-full shadow">
                            -{{ $discountPct }}% OFF
                        </span>
                        @endif
                        <span class="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-md font-medium">
                            {{ $cfg['category'] ?? 'Three Piece' }}
                        </span>
                    </a>

                    <!-- Details Box -->
                    <div class="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                        <div>
                            <!-- Rating -->
                            <div class="flex items-center gap-1 text-amber-500 text-xs font-bold mb-1">
                                <span>★ {{ $cfg['rating'] ?? '4.9' }}</span>
                                <span class="text-gray-400 font-normal">({{ $cfg['totalReviewsCount'] ?? '480' }})</span>
                            </div>

                            <!-- Product Title -->
                            <a href="/{{ $page->slug }}" class="block">
                                <h3 class="font-bold text-gray-800 text-xs sm:text-sm line-clamp-2 group-hover:text-rose-800 transition-colors leading-snug">
                                    {{ $cfg['title'] ?? $page->name }}
                                </h3>
                            </a>
                        </div>

                        <div class="mt-3 pt-3 border-t border-gray-100">
                            <!-- Price Section -->
                            <div class="flex items-baseline justify-between gap-1 mb-3">
                                <div>
                                    <span class="text-base sm:text-lg font-black text-rose-900">৳{{ $discPrice }}</span>
                                    @if($origPrice > $discPrice)
                                    <span class="text-xs text-gray-400 line-through ml-1">৳{{ $origPrice }}</span>
                                    @endif
                                </div>
                                <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                    ফ্রি ডেলিভারি
                                </span>
                            </div>

                            <!-- Buttons -->
                            <div class="grid grid-cols-2 gap-1.5">
                                <a
                                    href="/{{ $page->slug }}"
                                    class="py-2 text-center bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-xl transition"
                                >
                                    বিস্তারিত
                                </a>
                                <a
                                    href="/{{ $page->slug }}#order-form-section"
                                    class="py-2 text-center bg-rose-900 hover:bg-rose-800 text-white text-xs font-bold rounded-xl shadow-sm transition"
                                >
                                    অর্ডার করুন
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                @endforeach
            </div>
            @endif
        </section>

        <!-- Trust Badges Section -->
        <section class="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
                    💵
                </div>
                <div>
                    <h4 class="font-bold text-sm text-gray-800">ক্যাশ অন ডেলিভারি</h4>
                    <p class="text-xs text-gray-500">পণ্য হাতে পেয়ে পেমেন্ট করুন</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
                    🛡️
                </div>
                <div>
                    <h4 class="font-bold text-sm text-gray-800">১০০% অরিজিনাল পণ্য</h4>
                    <p class="text-xs text-gray-500">প্রিমিয়াম কোয়ালিটি নিশ্চয়তা</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
                    🔄
                </div>
                <div>
                    <h4 class="font-bold text-sm text-gray-800">৩ দিনে সহজ রিটার্ন</h4>
                    <p class="text-xs text-gray-500">সমস্যা থাকলে এক্সচেঞ্জ সুবিধা</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold text-xl shrink-0">
                    🚚
                </div>
                <div>
                    <h4 class="font-bold text-sm text-gray-800">দ্রুত ডেলিভারি</h4>
                    <p class="text-xs text-gray-500">সারা বাংলাদেশে ২-৩ দিনে ডেলিভারি</p>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-gray-300 py-10 border-t border-gray-800 text-xs sm:text-sm">
        <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="space-y-3">
                <span class="text-lg font-black text-white block">নূর ফ্যাশন হাউস</span>
                <p class="text-xs text-gray-400">
                    বাংলাদেশের বিশ্বস্ত অনলাইন ফ্যাশন ই-কমার্স শপ। রাজকীয় ও আভিজাত্যপূর্ণ থ্রি-পিস এবং পার্টি কালেকশন।
                </p>
            </div>
            <div>
                <h4 class="font-bold text-white mb-3">গ্রাহক সেবা</h4>
                <ul class="space-y-2 text-xs">
                    <li><a href="/track" class="hover:text-white">অর্ডার ট্র্যাকিং (Track Order)</a></li>
                    <li><a href="/" class="hover:text-white">সকল পণ্য (All Products)</a></li>
                    <li><a href="/install" class="hover:text-white">সিস্টেম ইনস্টলার (System Installer)</a></li>
                </ul>
            </div>
            <div>
                <h4 class="font-bold text-white mb-3">যোগাযোগ</h4>
                <ul class="space-y-2 text-xs text-gray-400">
                    <li>হটলাইন: 01700-000000</li>
                    <li>হোয়াটসঅ্যাপ: 8801700000000</li>
                    <li>ঠিকানা: মিরপুর, ঢাকা, বাংলাদেশ</li>
                </ul>
            </div>
            <div>
                <h4 class="font-bold text-white mb-3">পেমেন্ট মেথড</h4>
                <p class="text-xs text-gray-400">
                    আমরা সারা বাংলাদেশে ১০০% ক্যাশ অন ডেলিভারি সুবিধা প্রদান করি।
                </p>
                <div class="mt-3 flex gap-2">
                    <span class="px-2 py-1 bg-gray-800 text-white rounded text-[10px] font-bold">COD</span>
                    <span class="px-2 py-1 bg-gray-800 text-white rounded text-[10px] font-bold">bKash</span>
                    <span class="px-2 py-1 bg-gray-800 text-white rounded text-[10px] font-bold">Nagad</span>
                </div>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-500">
            © 2026 নূর ফ্যাশন হাউস (Noor Fashion). All Rights Reserved. Designed in Laravel 11.
        </div>
    </footer>
</body>
</html>
